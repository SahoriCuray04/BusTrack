# 🚌 BusTrack

BusTrack es un sistema web para monitorear flotas de transporte público.
Permite registrar buses, reportar su ubicación y visualizar en tiempo real el estado y ocupación de cada unidad.

Fue desarrollado como prueba técnica para la posición de Fullstack Developer.

---

## ¿Qué puede hacer el sistema?

- Ver todos los buses de la flota con su estado y ocupación actual.
- Buscar un bus por código, placa o modelo.
- Filtrar buses por estado: activos, llenos o en mantenimiento.
- Agregar nuevos buses a la flota.
- Hacer clic en un bus para ver su ubicación exacta en el mapa.
- Registrar un nuevo reporte seleccionando la ubicación directo en el mapa.
- Simulación automática de movimiento cada 30 segundos para los buses activos.
- La interfaz se actualiza sola sin necesidad de refrescar la página.

---

## Tecnologías usadas

Frontend:           React, Leaflet, Axios
Backend:            Node.js, Express
Base de datos:      PostgreSQL 15
Infraestructura:    Docker, Docker Compose

---

## Requisitos para correrlo

- [Node.js](https://nodejs.org/) v18 o superior
- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

---

## Cómo levantar el proyecto

**1. Clona el repositorio**
```bash
git clone <url-del-repositorio>
cd BusTrack
```

**2. Levanta la base de datos**
```bash
docker-compose up -d
```

**3. Inicia el backend**
```bash
cd backend
npm install
npm run dev
```

**4. Inicia el frontend** (otra terminal)
```bash
cd frontend
npm install
npm start
```

**5. Abre el navegador en:**
http://localhost:3001

---

## Endpoints disponibles

| Método | Ruta | Qué hace |

| GET | /api/buses | Lista todos los buses |
| POST | /api/buses | Crea un nuevo bus |
| POST | /api/reportes | Registra un reporte de ubicación |
| GET | /api/reportes/estado | Último estado de cada bus |
| GET | /api/reportes/historial/:id | Historial de reportes de un bus |

---

## Base de datos

El sistema tiene dos tablas:

**buses** — guarda la información fija de cada bus
| Campo | Descripción |

| id | Identificador único |
| codigo | Código interno del bus (ej: MET-001) |
| placa | Placa del bus (ej: F1A-234) |
| capacidad | Máximo de pasajeros permitidos |
| modelo | Modelo del bus |
| estado | activo / inactivo / mantenimiento |
| fecha_registro | Cuándo se registró en el sistema |


**reportes** — guarda el historial de ubicaciones y ocupación
| Campo | Descripción |

| id | Identificador único |
| bus_id | A qué bus pertenece el reporte |
| latitud | Latitud de la ubicación |
| longitud | Longitud de la ubicación |
| cantidad_pasajeros | Pasajeros en ese momento |
| timestamp | Fecha y hora del reporte |

---

## Decisiones que tomé durante el desarrollo

- **Agregué los campos `placa`, `modelo`, `estado` y `fecha_registro`** a la tabla de buses porque el enunciado pedía los mínimos, pero omitirlos haría el sistema poco realista. En cualquier flota real estos datos son esenciales.

- **Usé `LEFT JOIN LATERAL`** en la consulta de último estado para traer el reporte más reciente de cada bus de forma eficiente sin repetir consultas.

- **Separé el código del backend en rutas, controllers y middlewares** para que sea más fácil de mantener y escalar.

- **El formulario de reporte usa un mapa interactivo** en lugar de campos de texto para latitud y longitud, porque es más intuitivo y reduce errores al ingresar coordenadas.

- **La simulación de movimiento tiene límites geográficos** definidos sobre el corredor del Metropolitano de Lima para que los buses no aparezcan fuera de la ciudad.

- **Elegí el nombre BusTrack** porque describe directo lo que hace el sistema: hacer seguimiento de buses.

---

## Uso de IA durante el desarrollo

Durante el desarrollo utilicé **Claude** como herramienta de apoyo, principalmente para optimizar tiempos en tareas puntuales y validar decisiones técnicas. El flujo de desarrollo, la arquitectura del sistema y las decisiones de diseño fueron definidas por mí.

**Dónde me apoyé en IA:**
- Revisión y optimización de consultas SQL.
- Validación de la configuración del docker-compose.
- Sugerencias de estructura de carpetas para mantener el código modular.
- Revisión de buenas prácticas en el manejo de errores del backend.

**Lo que desarrollé de forma independiente:**
- Diseño de la base de datos y decisión de agregar campos más allá de los mínimos requeridos (placa, modelo, estado, fecha_registro) pensando en un caso real.
- Arquitectura general del proyecto separando rutas, controllers y middlewares.
- Diseño visual de la interfaz, paleta de colores y flujo de navegación.
- Decisión de reemplazar los campos de texto de coordenadas por un mapa interactivo para mejorar la experiencia del usuario.
- Implementación de los filtros, buscador y modales.
- Configuración de límites geográficos en la simulación para mantener los buses dentro del corredor real del Metropolitano de Lima.
- Elección del stack tecnológico y nombre del proyecto.

---

## Autora

**Sahori Curay Odiaga**
Lima, Perú