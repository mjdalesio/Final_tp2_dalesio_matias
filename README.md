# Sistema de Seguimiento de Corredores por GPS

Sistema backend para recibir, almacenar y procesar coordenadas enviadas por corredores participantes de una maratón, implementando detección automática de proximidad (alertas < 50 metros).

## Descripción

Este sistema permite:
- Registrar y actualizar la posición GPS de corredores en tiempo real
- Detectar automáticamente corredores a menos de 50 metros
- Listar todos los corredores almacenados
- Persistir datos usando MEM o File System (FS) mediante una DAO Factory


## Requisitos Previos

- Node.js (versión 18 o superior)
- npm

## Instalación

1. Clonar el repositorio o descargar el proyecto

2. Instalar las dependencias:
```bash
npm install
```

3. Crear un archivo `.env` en la raíz del proyecto (opcional, para configuraciones adicionales):
```
PORT=8080
PERSISTENCE=FS
```

## Ejecución

### Modo desarrollo (con auto-reload)
```bash
npm run watch
```

### Modo producción
```bash
npm start
```

El servidor se ejecutará por defecto en `http://localhost:8080`

### Ejecutar tests
```bash
npm run test
```

## Endpoints

### 1. Registrar/Actualizar corredor

**POST** `/corredores`

Registra un nuevo corredor o actualiza su posición GPS.
Automáticamente revisa si existen corredores a < 50 metros.

**Body (JSON):**
```json
{
  "id": "COR123",
  "latitud": -34.6037,
  "longitud": -58.3816
}
```

**Validaciones:**
- `id`: 6 caracteres alfanuméricos (ej: COR123)
- `latitud` : número válido
- `longitud` : número válido

**Respuesta exitosa (201):**
```json
[
  {
  "status": "success",
  "message": "Corredor almacenado/actualizado correctamente.",
  "data": {
    "id": "COR123",
    "latitud": -34.6037,
    "longitud": -58.3816,
    "alertaProximidad": []
  }
}
]
```

### 2. Listar todos los corredores

**GET** `/corredores`

Devuelve todos los corredores almacenados (MEM o FS según configuración)

**Respuesta exitosa (200):**
```json
[
  {
    "id": "COR123",
    "latitud": -34.6037,
    "longitud": -58.3816
  },
  {
    "id": "COR124",
    "latitud": -34.60371,
    "longitud": -58.38161
  }
]
```

## Estructura del Proyecto MVC adaptado para APIs REST

```
FINAL_TP2_DALESIO_MATIAS/
├── src/
│   ├── controller/
│   │     └── corredores.controller.js
│   ├── middleware/
│   │     └── validation.middleware.js
│   ├── models/
│   │     ├── DAO/
│   │     │     ├── corredor.model.js
│   │     │     ├── corredor.fs.js
│   │     │     └── Dao.factory.js
│   ├── routes/
│   │     └── corredores.route.js
│   ├── services/
│   │     └── corredores.service.js
│   └── test/
├── corredores.json
├── .env
├── index.js
├── package.json
└── README.md
```

## Autor

Matias Dalesio

## Licencia

MIT