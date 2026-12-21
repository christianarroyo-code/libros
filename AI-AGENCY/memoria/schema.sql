-- Memoria compartida de la agencia. SQLite 3 (compatible con PostgreSQL con cambios mínimos).
-- Todas las tablas de negocio llevan proyecto_id para separar chrisarroyo, replicante y cada cliente.
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS proyectos (
  id            TEXT PRIMARY KEY,               -- 'chrisarroyo', 'replicante', 'cliente-<slug>'
  nombre        TEXT NOT NULL,
  tipo          TEXT NOT NULL CHECK (tipo IN ('propio','cliente')),
  url           TEXT,
  activo        INTEGER NOT NULL DEFAULT 1,
  config_json   TEXT,                           -- identidad verbal/visual, accesos permitidos (sin secretos)
  creado        TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS agentes (
  id            TEXT PRIMARY KEY,               -- 'director', 'seo', ...
  estado        TEXT NOT NULL DEFAULT 'disenado'
                CHECK (estado IN ('disenado','implementado','conectado','probado','operativo','pausado','error')),
  ultima_ejecucion TEXT,
  proxima_ejecucion TEXT,
  nota          TEXT
);

-- Registro de ejecuciones (lo escribe cada agente/script; lo lee el Supervisor)
CREATE TABLE IF NOT EXISTS ejecuciones (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  agente_id     TEXT NOT NULL REFERENCES agentes(id),
  proyecto_id   TEXT REFERENCES proyectos(id),
  clave_idempotencia TEXT UNIQUE,               -- p.ej. 'webmaster:2026-12-21' -> evita duplicados
  inicio        TEXT NOT NULL DEFAULT (datetime('now')),
  fin           TEXT,
  estado        TEXT NOT NULL DEFAULT 'en_curso' CHECK (estado IN ('en_curso','ok','error','omitida')),
  intento       INTEGER NOT NULL DEFAULT 1,
  tokens_entrada INTEGER DEFAULT 0,
  tokens_salida INTEGER DEFAULT 0,
  coste_eur     REAL DEFAULT 0,
  resumen       TEXT,
  error         TEXT
);

CREATE TABLE IF NOT EXISTS tareas (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  proyecto_id   TEXT NOT NULL REFERENCES proyectos(id),
  agente_origen TEXT REFERENCES agentes(id),
  agente_destino TEXT REFERENCES agentes(id),
  titulo        TEXT NOT NULL,
  detalle       TEXT,
  prioridad     TEXT NOT NULL DEFAULT 'media' CHECK (prioridad IN ('critica','alta','media','baja')),
  estado        TEXT NOT NULL DEFAULT 'pendiente'
                CHECK (estado IN ('pendiente','en_curso','esperando_aprobacion','hecha','rechazada','pausada','cancelada')),
  vence         TEXT,
  creado        TEXT NOT NULL DEFAULT (datetime('now')),
  actualizado   TEXT
);

CREATE TABLE IF NOT EXISTS aprobaciones (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  proyecto_id   TEXT NOT NULL REFERENCES proyectos(id),
  tarea_id      INTEGER REFERENCES tareas(id),
  accion        TEXT NOT NULL,                  -- 'publicar_entrada', 'programar_reel', 'enviar_email'...
  nivel         INTEGER NOT NULL CHECK (nivel IN (1,2,3)),
  payload_ref   TEXT,                           -- URL de vista previa / ruta del archivo
  estado        TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente','aprobada','rechazada','caducada')),
  decidido_por  TEXT,
  decidido_en   TEXT,
  comentario    TEXT,
  creado        TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS decisiones (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  proyecto_id   TEXT REFERENCES proyectos(id),
  fecha         TEXT NOT NULL DEFAULT (date('now')),
  decision      TEXT NOT NULL,
  motivo        TEXT,
  autor         TEXT NOT NULL                   -- 'christian' | id de agente
);

-- Contenidos (blog y Replicante comparten tabla; canal distingue)
CREATE TABLE IF NOT EXISTS contenidos (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  proyecto_id   TEXT NOT NULL REFERENCES proyectos(id),
  canal         TEXT NOT NULL CHECK (canal IN ('blog','instagram','tiktok','linkedin','otro')),
  titulo        TEXT NOT NULL,
  slug          TEXT,
  keyword_principal TEXT,
  keywords_secundarias TEXT,
  intencion     TEXT,
  estado        TEXT NOT NULL DEFAULT 'idea'
                CHECK (estado IN ('idea','planificado','investigando','redactando','revision','imagenes',
                                  'borrador_wp','esperando_aprobacion','programado','publicado','actualizar','descartado')),
  fecha_prevista TEXT,
  fecha_publicada TEXT,
  url           TEXT,
  wp_post_id    INTEGER,
  externo_id    TEXT,                           -- id en Metricool/TikTok/IG
  fuentes       TEXT,
  notas         TEXT,
  actualizado   TEXT,
  UNIQUE (proyecto_id, canal, slug)             -- impide duplicados
);

CREATE TABLE IF NOT EXISTS keywords (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  proyecto_id   TEXT NOT NULL REFERENCES proyectos(id),
  keyword       TEXT NOT NULL,
  cluster       TEXT,
  intencion     TEXT,
  url_objetivo  TEXT,
  fuente_dato   TEXT,                           -- 'gsc', 'semrush', 'estimacion' (nunca inventado)
  volumen       INTEGER,
  posicion      REAL,
  fecha_dato    TEXT,
  UNIQUE (proyecto_id, keyword)
);

CREATE TABLE IF NOT EXISTS imagenes (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  proyecto_id   TEXT NOT NULL REFERENCES proyectos(id),
  contenido_id  INTEGER REFERENCES contenidos(id),
  archivo       TEXT NOT NULL,
  alt           TEXT,
  ancho         INTEGER, alto INTEGER, peso_kb INTEGER,
  origen        TEXT NOT NULL,                  -- 'plantilla', 'higgsfield', 'foto-propia', 'stock:<licencia>'
  licencia      TEXT,
  prompt        TEXT,
  wp_media_id   INTEGER,
  estado        TEXT NOT NULL DEFAULT 'pendiente' CHECK (estado IN ('pendiente','generada','optimizada','subida','descartada'))
);

CREATE TABLE IF NOT EXISTS metricas (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  proyecto_id   TEXT NOT NULL REFERENCES proyectos(id),
  fuente        TEXT NOT NULL,                  -- 'ga4','gsc','metricool','jetpack','pagespeed'
  fecha         TEXT NOT NULL,
  dimension     TEXT NOT NULL DEFAULT 'total',  -- 'total', 'url:/x/', 'query:...', 'post:123'
  metrica       TEXT NOT NULL,
  valor         REAL,
  UNIQUE (proyecto_id, fuente, fecha, dimension, metrica)
);

CREATE TABLE IF NOT EXISTS competidores (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  proyecto_id   TEXT NOT NULL REFERENCES proyectos(id),
  dominio       TEXT NOT NULL,
  notas         TEXT,
  ultima_revision TEXT,
  UNIQUE (proyecto_id, dominio)
);

CREATE TABLE IF NOT EXISTS incidencias (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  proyecto_id   TEXT NOT NULL REFERENCES proyectos(id),
  url           TEXT NOT NULL,
  tipo          TEXT NOT NULL,                  -- 'caida','http_5xx','404','ssl','dominio','pagespeed','formulario','seguridad'...
  severidad     TEXT NOT NULL CHECK (severidad IN ('critica','alta','media','baja')),
  evidencia     TEXT,
  causa_probable TEXT,
  solucion      TEXT,
  estado        TEXT NOT NULL DEFAULT 'abierta' CHECK (estado IN ('abierta','notificada','en_curso','resuelta','ignorada')),
  huella        TEXT UNIQUE,                    -- hash(url+tipo) -> no notificar dos veces la misma
  detectada     TEXT NOT NULL DEFAULT (datetime('now')),
  resuelta      TEXT
);

CREATE TABLE IF NOT EXISTS leads (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  empresa       TEXT NOT NULL,
  web           TEXT,
  sector        TEXT,
  localidad     TEXT,
  fuente        TEXT,                           -- de dónde sale el dato (público)
  oportunidad   TEXT,
  potencial     TEXT CHECK (potencial IN ('alto','medio','bajo')),
  estado        TEXT NOT NULL DEFAULT 'detectado'
                CHECK (estado IN ('detectado','auditado','propuesta','contactado','seguimiento','ganado','perdido','descartado')),
  base_legal    TEXT,                           -- interés legítimo B2B, consentimiento... (RGPD/LSSI)
  proximo_paso  TEXT,
  fecha_proximo TEXT,
  UNIQUE (web)
);

CREATE TABLE IF NOT EXISTS costes (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  fecha         TEXT NOT NULL DEFAULT (date('now')),
  concepto      TEXT NOT NULL,                  -- 'api_claude','higgsfield','semrush_units','vps'...
  proyecto_id   TEXT REFERENCES proyectos(id),
  cantidad      REAL,
  unidad        TEXT,
  coste_eur     REAL NOT NULL DEFAULT 0,
  es_estimado   INTEGER NOT NULL DEFAULT 1
);

CREATE TABLE IF NOT EXISTS presupuestos (
  concepto      TEXT PRIMARY KEY,
  limite_mensual_eur REAL NOT NULL,
  accion_al_superar TEXT NOT NULL DEFAULT 'pausar' CHECK (accion_al_superar IN ('avisar','pausar'))
);

CREATE TABLE IF NOT EXISTS latidos (
  componente    TEXT PRIMARY KEY,
  ultimo        TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS ix_tareas_destino ON tareas(agente_destino, estado);
CREATE INDEX IF NOT EXISTS ix_contenidos_fecha ON contenidos(proyecto_id, fecha_prevista);
CREATE INDEX IF NOT EXISTS ix_incidencias_estado ON incidencias(estado, severidad);
CREATE INDEX IF NOT EXISTS ix_ejecuciones_agente ON ejecuciones(agente_id, inicio);
