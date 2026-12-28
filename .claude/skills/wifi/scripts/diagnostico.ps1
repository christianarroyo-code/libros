# Diagnóstico de wifi para Windows (PowerShell 5.1 o posterior).
# Solo lee: no cambia nada en el PC ni en el router y no pide contraseñas.
param(
    [double]$Contratada = 0,      # Mbps de la tarifa (0 = no se sabe)
    [string]$Lugar = '',          # p. ej. "a 2 m del router"
    [switch]$Escritorio,          # pregunta los datos y guarda el informe en el Escritorio
    [switch]$SinAparatos,         # no busca aparatos en la red
    [switch]$SinVelocidad,        # no hace el test (gasta hasta unos 300 MB)
    [switch]$SoloFunciones        # para las pruebas: define las funciones y sale
)
$ErrorActionPreference = 'Stop'

# ---------- Lectura de netsh (Windows en español o en inglés) ----------

function ConvertTo-Numero([string]$Texto) {
    [double]::Parse($Texto.Replace(',', '.'), [Globalization.CultureInfo]::InvariantCulture)
}

function Get-Banda([int]$Canal, [string]$Texto) {
    if ($Texto -match '(?m)^\s*Band\w*\s*:\s*([\d.,]+)\s*GHz') { return $Matches[1].Replace(',', '.') }
    if ($Canal -le 14) { return '2.4' }
    return '5'
}

function ConvertFrom-Interfaces([string]$Texto) {
    foreach ($b in [regex]::Split($Texto, '(?m)^(?=\s*(?:Nombre|Name)\s*:)')) {
        if ($b -notmatch '(?m)^\s*(?:Canal|Channel)\s*:\s*(\d+)') { continue }
        $r = @{ Canal = [int]$Matches[1]; Senal = $null; Ssid = ''; Radio = ''; Bajada = $null; Subida = $null }
        $r.Banda = Get-Banda $r.Canal $b
        if ($b -match '(?m)^\s*(?:Se\S{0,3}al|Signal)\s*:\s*(\d+)\s*%') { $r.Senal = [int]$Matches[1] }
        if ($b -match '(?m)^\s*SSID\s*:[ \t]*([^\r\n]*)') { $r.Ssid = $Matches[1].Trim() }
        if ($b -match '802\.11\w+') { $r.Radio = $Matches[0] }
        $v = [regex]::Matches($b, '\(Mbps\)\s*:\s*([\d.,]+)')
        if ($v.Count -ge 1) { $r.Bajada = ConvertTo-Numero $v[0].Groups[1].Value }
        if ($v.Count -ge 2) { $r.Subida = ConvertTo-Numero $v[1].Groups[1].Value }
        return $r
    }
    return $null
}

function ConvertFrom-Redes([string]$Texto) {
    foreach ($red in [regex]::Split($Texto, '(?m)^(?=SSID \d+\s*:)')) {
        if ($red -notmatch '^SSID \d+\s*:[ \t]*([^\r\n]*)') { continue }
        $ssid = $Matches[1].Trim()
        foreach ($b in ([regex]::Split($red, '(?m)^(?=\s*BSSID \d+\s*:)') | Select-Object -Skip 1)) {
            if ($b -notmatch '(?m)^\s*(?:Canal|Channel)\s*:\s*(\d+)') { continue }
            $canal = [int]$Matches[1]
            $senal = 0
            if ($b -match '(?m)^\s*(?:Se\S{0,3}al|Signal)\s*:\s*(\d+)\s*%') { $senal = [int]$Matches[1] }
            [pscustomobject]@{ Ssid = $ssid; Canal = $canal; Senal = $senal; Banda = (Get-Banda $canal $b) }
        }
    }
}

# Reparte el peso de las redes vecinas entre los tres canales de 2,4 GHz que no se pisan.
function Get-MejorCanal24($Vecinas) {
    $mejor = $null
    foreach ($c in 1, 6, 11) {
        $peso = 0
        foreach ($v in $Vecinas) {
            if ($v.Banda -eq '2.4' -and [math]::Abs($v.Canal - $c) -lt 5) { $peso += $v.Senal }
        }
        if ($null -eq $mejor -or $peso -lt $mejor.Peso) { $mejor = @{ Canal = $c; Peso = $peso } }
    }
    return $mejor.Canal
}

# ---------- Medidas ----------

function Measure-Latencia([string]$Destino, [int]$Veces = 20) {
    $ping = New-Object Net.NetworkInformation.Ping
    $t = @()
    for ($i = 0; $i -lt $Veces; $i++) {
        try {
            $r = $ping.Send($Destino, 1000)
            if ($r.Status -eq 'Success') { $t += [double]$r.RoundtripTime }
        } catch { }
        Start-Sleep -Milliseconds 150
    }
    $res = @{ Perdida = [math]::Round(100 * ($Veces - $t.Count) / $Veces); Media = $null; Maxima = $null }
    if ($t.Count) {
        $m = $t | Measure-Object -Average -Maximum
        $res.Media = [math]::Round($m.Average, 1)
        $res.Maxima = $m.Maximum
    }
    return $res
}

function Start-Curl([string]$Argumentos) {
    $p = New-Object Diagnostics.ProcessStartInfo
    $p.FileName = 'curl.exe'
    $p.Arguments = $Argumentos
    $p.UseShellExecute = $false
    $p.RedirectStandardOutput = $true
    $p.CreateNoWindow = $true
    return [Diagnostics.Process]::Start($p)
}

# Suma los bytes de varias descargas (o subidas) a la vez: "bytes segundos codigo_http" por proceso.
function ConvertTo-Mbps([string[]]$Salidas) {
    $bytes = 0.0; $seg = 0.0
    foreach ($s in $Salidas) {
        if ($s -match '^\s*([\d.,]+) ([\d.,]+) (\d+)') {
            $by = ConvertTo-Numero $Matches[1]; $se = ConvertTo-Numero $Matches[2]
            if ([int]$Matches[3] -ge 400) { continue }
            $bytes += $by
            if ($se -gt $seg) { $seg = $se }
        }
    }
    if ($bytes -lt 100000 -or $seg -le 0) { return $null }
    return [math]::Round($bytes * 8 / $seg / 1e6, 1)
}

function Measure-Velocidad {
    $res = @{ Bajada = $null; Subida = $null; PingCargado = $null }
    $url = 'https://speed.cloudflare.com'
    $ps = 1..4 | ForEach-Object {
        Start-Curl "-s -m 8 -o NUL -w `"%{size_download} %{time_total} %{http_code}`" `"$url/__down?bytes=50000000`""
    }
    Start-Sleep -Milliseconds 700
    # El ping solo vale como "con la línea llena" mientras siga alguna descarga.
    $ping = New-Object Net.NetworkInformation.Ping
    $t = @()
    while (@($ps | Where-Object { -not $_.HasExited }).Count) {
        try { $r = $ping.Send('1.1.1.1', 1000); if ($r.Status -eq 'Success') { $t += [double]$r.RoundtripTime } } catch { }
        Start-Sleep -Milliseconds 150
    }
    $res.Bajada = ConvertTo-Mbps @($ps | ForEach-Object { $_.StandardOutput.ReadToEnd() })
    if ($t.Count -ge 3) { $res.PingCargado = [math]::Round(($t | Measure-Object -Average).Average, 1) }

    $tmp = [IO.Path]::GetTempFileName()
    try {
        [IO.File]::WriteAllBytes($tmp, (New-Object byte[] 25000000))
        $ps = 1..4 | ForEach-Object {
            Start-Curl "-s -m 8 -o NUL -H `"Expect:`" -w `"%{size_upload} %{time_total} %{http_code}`" --data-binary `"@$tmp`" `"$url/__up`""
        }
        $res.Subida = ConvertTo-Mbps @($ps | ForEach-Object { $_.StandardOutput.ReadToEnd() })
        $ps | ForEach-Object { $_.WaitForExit() }
    } finally { Remove-Item $tmp -Force -ErrorAction SilentlyContinue }
    return $res
}

function Get-Aparatos([string]$MiIp, [string]$Router, [int]$Interfaz) {
    $base = $MiIp -replace '\.\d+$', ''
    $tareas = 1..254 | ForEach-Object { (New-Object Net.NetworkInformation.Ping).SendPingAsync("$base.$_", 1000) }
    try { [void][Threading.Tasks.Task]::WaitAll([Threading.Tasks.Task[]]$tareas, 8000) } catch { }
    $vecinos = @(Get-NetNeighbor -AddressFamily IPv4 -InterfaceIndex $Interfaz -ErrorAction SilentlyContinue |
        Where-Object { $_.IPAddress -like "$base.*" -and $_.IPAddress -notlike '*.255' -and
                       $_.State -ne 'Unreachable' -and $_.State -ne 'Incomplete' -and
                       $_.LinkLayerAddress -and $_.LinkLayerAddress -notmatch '^(00-){5}00$|^FF-' } |
        Sort-Object { [int]($_.IPAddress -split '\.')[3] })
    $nombres = @{}
    foreach ($v in $vecinos) { $nombres[$v.IPAddress] = [Net.Dns]::GetHostEntryAsync($v.IPAddress) }
    try { [void][Threading.Tasks.Task]::WaitAll([Threading.Tasks.Task[]]@($nombres.Values), 5000) } catch { }
    foreach ($v in $vecinos) {
        $n = ''
        if ($nombres[$v.IPAddress].Status -eq 'RanToCompletion') { $n = $nombres[$v.IPAddress].Result.HostName }
        if ($v.IPAddress -eq $Router) { $n = 'Tu router' }
        elseif (-not $n -or $n -eq $v.IPAddress) {
            # Segundo dígito 2, 6, A o E: MAC aleatoria, típica de móviles y tablets.
            if ($v.LinkLayerAddress -match '^.[26AEae]') { $n = 'Sin nombre (dirección privada: suele ser un móvil o tablet)' }
            else { $n = 'Sin nombre' }
        }
        [pscustomobject]@{ Ip = $v.IPAddress; Nombre = $n }
    }
}

function Get-ConexionesPorApp {
    Get-NetTCPConnection -State Established -ErrorAction SilentlyContinue |
        Where-Object { $_.RemoteAddress -notmatch '^(127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|::1|fe80)' } |
        Group-Object OwningProcess | ForEach-Object {
            $p = Get-Process -Id $_.Name -ErrorAction SilentlyContinue
            if ($p) { [pscustomobject]@{ App = $p.ProcessName; N = $_.Count } }
        } | Group-Object App | ForEach-Object {
            [pscustomobject]@{ App = $_.Name; N = ($_.Group | Measure-Object N -Sum).Sum }
        } | Sort-Object N -Descending | Select-Object -First 6
}

function Get-Datos {
    $d = @{ Avisos = @(); Wifi = $null; Vecinas = @(); Aparatos = @(); Apps = @(); Vpn = $false; PorCable = $false
            Router = $null; Internet = $null; Velocidad = $null; UsoPrevio = $null; Radios = ''; Ruta = $null }
    function Paso([string]$Que, [scriptblock]$Hacer) {
        Write-Host "  - $Que..."
        try { . $Hacer } catch { $d.Avisos += "No se pudo medir: $Que ($($_.Exception.Message))" }
    }

    Paso 'Buscando tu conexión' {
        $d.Ruta = Get-NetRoute -DestinationPrefix '0.0.0.0/0' | Where-Object { $_.NextHop -ne '0.0.0.0' } |
            Sort-Object { $_.RouteMetric + $_.InterfaceMetric } | Select-Object -First 1
        $d.PorCable = (Get-NetAdapter -InterfaceIndex $d.Ruta.InterfaceIndex).NdisPhysicalMedium -eq 14
        $d.Vpn = @(Get-NetAdapter | Where-Object { $_.Status -eq 'Up' -and
            $_.InterfaceDescription -match 'VPN|TAP-|WireGuard|Wintun|Tunnel' }).Count -gt 0
    }
    Paso 'Leyendo señal, banda y canal' {
        $d.Wifi = ConvertFrom-Interfaces ((netsh wlan show interfaces) -join "`n")
        $d.Vecinas = @(ConvertFrom-Redes ((netsh wlan show networks mode=bssid) -join "`n"))
        $drv = (netsh wlan show drivers) -join "`n"
        $d.Radios = (@([regex]::Matches($drv, '802\.11\w+') | ForEach-Object { $_.Value } | Select-Object -Unique) -join ' ')
        if (-not $d.Wifi -and -not $d.PorCable) {
            $d.Avisos += 'Windows no ha dejado leer la señal del wifi. Activa Configuración > Privacidad y seguridad > Ubicación (también para aplicaciones de escritorio) y repite.'
        }
    }
    if ($d.Ruta) {
        Paso 'Mirando qué usa internet ahora en este PC' {
            $a = Get-NetAdapter -InterfaceIndex $d.Ruta.InterfaceIndex
            $antes = ($a | Get-NetAdapterStatistics).ReceivedBytes
            Start-Sleep -Seconds 4
            $d.UsoPrevio = [math]::Round((($a | Get-NetAdapterStatistics).ReceivedBytes - $antes) * 8 / 4 / 1e6, 1)
            $d.Apps = @(Get-ConexionesPorApp)
        }
        Paso 'Midiendo la respuesta del router' { $d.Router = Measure-Latencia $d.Ruta.NextHop }
    }
    Paso 'Midiendo la respuesta de internet' { $d.Internet = Measure-Latencia '1.1.1.1' }
    if (-not $SinVelocidad) { Paso 'Test de velocidad (unos 20 segundos)' {
            $d.Velocidad = Measure-Velocidad
            if ($null -eq $d.Velocidad.Bajada) { $d.Avisos += 'El test de velocidad no ha dado resultado: hazlo en speedtest.net.' }
        }
    }
    if ($d.Ruta -and -not $SinAparatos) {
        Paso 'Buscando aparatos conectados' {
            $ip = (Get-NetIPAddress -InterfaceIndex $d.Ruta.InterfaceIndex -AddressFamily IPv4 | Select-Object -First 1).IPAddress
            $d.Aparatos = @(Get-Aparatos $ip $d.Ruta.NextHop $d.Ruta.InterfaceIndex)
        }
    }
    return $d
}

# ---------- Conclusiones ----------

function Get-Arreglos($d, [double]$Contratada) {
    $w = $d.Wifi; $v = $d.Velocidad
    $lista = New-Object Collections.ArrayList
    function Anade([int]$Peso, [string]$Problema, [string]$Arreglo) {
        [void]$lista.Add([pscustomobject]@{ Peso = $Peso; Problema = $Problema; Arreglo = $Arreglo })
    }
    if ($d.PorCable) { Anade 95 'Este PC está saliendo por cable, no por wifi' 'Desconecta el cable y repite si quieres medir el wifi. Lo de abajo mide el cable.' }
    if ($d.Vpn) { Anade 70 'Hay una VPN o un túnel activo' 'Desconéctalo y repite la prueba: puede frenar la conexión y falsear el test.' }

    $wifiMal = $false
    if ($w -and -not $d.PorCable) {
        if ($w.Banda -eq '2.4') {
            $wifiMal = $true
            Anade 90 "Estás en la banda lenta (2,4 GHz, canal $($w.Canal))" 'Conéctate a la red de 5 GHz del router (en los Movistar suele llevar PLUS en el nombre).'
            if ($d.Radios -and $d.Radios -notmatch '802\.11(a|ac|ax|be)\b') {
                Anade 85 'La tarjeta wifi de este PC no parece admitir 5 GHz' 'Usa un cable o un adaptador USB wifi de doble banda.'
            }
            $otras = @($d.Vecinas | Where-Object { $_.Ssid -ne $w.Ssid })
            $pisan = @($otras | Where-Object { $_.Banda -eq '2.4' -and [math]::Abs($_.Canal - $w.Canal) -lt 5 }).Count
            $mejor = Get-MejorCanal24 $otras
            if ($pisan -ge 3 -and $mejor -ne $w.Canal) {
                Anade 50 "$pisan redes vecinas pisan tu canal" "Si tienes que seguir en 2,4 GHz, pon el canal $mejor en el panel del router."
            }
        } elseif ($null -ne $w.Senal -and $w.Senal -ge 60) {
            $mismo = @($d.Vecinas | Where-Object { $_.Ssid -ne $w.Ssid -and $_.Canal -eq $w.Canal -and $_.Senal -ge 40 }).Count
            if ($mismo -ge 2) { Anade 30 "$mismo redes vecinas usan tu mismo canal ($($w.Canal))" 'Prueba otro canal de 5 GHz en el panel del router.' }
        }
        if ($null -ne $w.Senal -and $w.Senal -lt 60) {
            $wifiMal = $true
            Anade 80 "Llega poca señal ($($w.Senal) %)" 'Acércate, pon el router en alto y despejado o instala un sistema mesh.'
        }
    }
    if ($d.Router -and $null -ne $d.Router.Media -and ($d.Router.Perdida -ge 5 -or $d.Router.Media -gt 20)) {
        $wifiMal = $true
        Anade 75 "La conexión con el router es inestable ($($d.Router.Media) ms, $($d.Router.Perdida) % perdido)" 'Prueba junto al router o con cable. Si allí va bien, es cobertura o interferencias.'
    }
    if ($d.Internet -and -not $wifiMal -and ($d.Internet.Perdida -ge 5 -or $d.Internet.Media -gt 60)) {
        Anade 65 "Internet responde mal ($($d.Internet.Media) ms, $($d.Internet.Perdida) % perdido) sin que se vea un fallo en el wifi" 'Reinicia el router. Si sigue, llama a la operadora con este informe.'
    }
    if ($d.UsoPrevio -ge 20) {
        Anade 60 "Este PC ya estaba descargando a $($d.UsoPrevio) Mbps antes del test" 'Pausa descargas, copias en la nube y actualizaciones, y repite.'
    }
    if ($v -and $null -ne $v.PingCargado -and $d.Internet -and $null -ne $d.Internet.Media -and ($v.PingCargado - $d.Internet.Media) -gt 80) {
        Anade 45 "La espera sube de $($d.Internet.Media) a $($v.PingCargado) ms cuando hay descargas" 'Evita descargas grandes durante juegos o videollamadas, o activa QoS si tu router lo tiene.'
    }
    if ($v -and $null -ne $v.Bajada -and $Contratada -gt 0 -and $v.Bajada -lt 0.5 * $Contratada -and -not $wifiMal) {
        if ($w -and $w.Bajada -and $v.Bajada -gt 0.4 * $w.Bajada) {
            Anade 55 "El enlace wifi ($($w.Bajada) Mbps teóricos) ya no da más de sí" 'Para pasar de aquí, usa cable o acércate al router.'
        } else {
            Anade 55 "Bajan $($v.Bajada) Mbps de $Contratada contratados y el wifi parece correcto" 'Para los demás aparatos y repite. Si sigue, prueba con cable: si también va lento, es la línea o el router.'
        }
    }
    return @($lista | Sort-Object Peso -Descending)
}

function Format-Informe($d, $Arreglos, [double]$Contratada, [string]$Lugar) {
    function Dato($x, [string]$Unidad) { if ($null -eq $x) { 'sin dato' } else { "$x $Unidad" } }
    $o = New-Object Collections.ArrayList
    function L([string]$t = '') { [void]$o.Add($t) }
    L "INFORME DE WIFI - $(Get-Date -Format 'dd/MM/yyyy HH:mm')"
    if ($Lugar) { L "Lugar: $Lugar" }
    L; L '== QUÉ ARREGLAR, DE MÁS A MENOS IMPACTO =='
    if ($Arreglos.Count) {
        $i = 0
        foreach ($a in $Arreglos) { $i++; L "$i. $($a.Problema)"; L "   -> $($a.Arreglo)" }
    } elseif ($d.Avisos.Count) { L 'No se ha encontrado un freno claro, pero faltan medidas (mira los avisos).' }
    else { L 'No se ha encontrado ningún freno claro en este punto de la casa.' }
    L; L '== WIFI =='
    if ($d.Wifi) {
        L "Red: $($d.Wifi.Ssid)"
        L "Banda: $($d.Wifi.Banda) GHz | Canal: $($d.Wifi.Canal) | Tipo: $($d.Wifi.Radio)"
        L "Señal: $(Dato $d.Wifi.Senal '%')"
        L "Enlace con el router: $(Dato $d.Wifi.Bajada 'Mbps') bajada / $(Dato $d.Wifi.Subida 'Mbps') subida (teóricos)"
    } else { L 'Sin datos de wifi' }
    if ($d.Radios) { L "La tarjeta admite: $($d.Radios)" }
    L; L '== VELOCIDAD =='
    if ($d.Velocidad) {
        L "Bajada: $(Dato $d.Velocidad.Bajada 'Mbps') | Subida: $(Dato $d.Velocidad.Subida 'Mbps')"
        L "Ping con la línea llena: $(Dato $d.Velocidad.PingCargado 'ms')"
    } else { L 'Test no realizado' }
    if ($Contratada -gt 0) { L "Contratada: $Contratada Mbps" }
    foreach ($p in @(@('Router', $d.Router), @('Internet', $d.Internet))) {
        if ($p[1]) { L "Ping a $($p[0]): media $(Dato $p[1].Media 'ms'), máximo $(Dato $p[1].Maxima 'ms'), perdido $($p[1].Perdida) %" }
    }
    L; L '== ESTE PC =='
    L "Descargando antes del test: $(Dato $d.UsoPrevio 'Mbps')"
    if ($d.Apps.Count) { L ('Apps con conexiones abiertas (no indica cuánto gastan): ' + (($d.Apps | ForEach-Object { "$($_.App) ($($_.N))" }) -join ', ')) }
    if ($d.Vecinas.Count) {
        L; L '== PUNTOS WIFI A LA VISTA, POR CANAL (incluye los tuyos) =='
        foreach ($g in ($d.Vecinas | Group-Object Banda, Canal | Sort-Object { ConvertTo-Numero ([string]$_.Group[0].Banda) }, { $_.Group[0].Canal })) {
            L "$($g.Group[0].Banda) GHz, canal $($g.Group[0].Canal): $($g.Count) (la más fuerte, $(($g.Group | Measure-Object Senal -Maximum).Maximum) %)"
        }
    }
    if ($d.Aparatos.Count) {
        L; L "== APARATOS QUE HAN RESPONDIDO, SIN CONTAR ESTE PC: $($d.Aparatos.Count) =="
        foreach ($a in $d.Aparatos) { L "$($a.Ip)  $($a.Nombre)" }
        L 'Sin nombre no quiere decir intruso: puede ser una tele, un enchufe o un móvil de casa.'
    }
    if ($d.Avisos.Count) { L; L '== AVISOS =='; foreach ($a in $d.Avisos) { L "- $a" } }
    return ($o -join "`r`n")
}

function Invoke-Diagnostico {
    if ($Escritorio) {
        Write-Host "`nDIAGNÓSTICO DE WIFI`nSolo lee datos: no cambia nada ni pide contraseñas.`nEl test de velocidad puede gastar unos 300 MB.`n"
        $r = Read-Host 'Velocidad contratada en Mbps (Intro si no la sabes)'
        if ($r -match '\d+') { $Contratada = [double]$Matches[0] }
        $Lugar = Read-Host 'Dónde estás (p. ej. junto al router, dormitorio)'
        Write-Host ''
    }
    $d = Get-Datos
    $texto = Format-Informe $d @(Get-Arreglos $d $Contratada) $Contratada $Lugar
    Write-Host ''
    Write-Output $texto
    if ($Escritorio) {
        $f = Join-Path ([Environment]::GetFolderPath('Desktop')) "informe-wifi-$(Get-Date -Format 'yyyyMMdd-HHmmss').txt"
        [IO.File]::WriteAllText($f, $texto, (New-Object Text.UTF8Encoding $true))
        try { Set-Clipboard -Value $texto; Write-Host "`nInforme copiado: pégalo en el chat con Ctrl+V." } catch { }
        Write-Host "Guardado en: $f"
    }
}

if (-not $SoloFunciones) { Invoke-Diagnostico }
