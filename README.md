# NodeJS Express Server - Sistemas Distribuidos

Proyecto de NodeJS con Express para Sistemas Distribuidos - Tercer Parcial.



## 📁 Estructura del Proyecto

```
node-sample/
├── app/
│   ├── index.js          # Aplicación Express principal
│   └── package.json      # Dependencias y configuración
├── Dockerfile            # Imagen Docker optimizada
├── docker-compose.yml    # Configuración de Docker Compose
├── .dockerignore         # Archivos excluidos del build
└── README.md            # Este archivo
```

## 🛠️ Tecnologías

- **Node.js** v16 (Alpine Linux)
- **Express** v4.17.1
- **Body-parser** v1.19.0
- **Docker** & **Docker Compose**

## 📦 Instalación y Ejecución

### Requisitos Previos
- Docker
- Docker Compose

### Iniciar el Servidor

```bash
# Construir y ejecutar el contenedor
docker compose up

# Para ejecutar en segundo plano (detached mode)
docker compose up -d

# Ver logs
docker compose logs -f

# Detener el servidor
docker compose down
```

