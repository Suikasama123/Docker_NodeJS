# NodeJS Express Server - Sistemas Distribuidos

Proyecto de NodeJS con Express para Sistemas Distribuidos - Tercer Parcial.

## 🚀 Inicio Rápido

```bash
# Iniciar todo con un solo comando
sudo docker compose up -d

# Probar que funciona
curl http://localhost:31663/

# Ver logs
sudo docker compose logs -f
```

**¡Listo! El servidor está corriendo en http://localhost:31663**

---

## 👨‍🎓 Información del Estudiante

- **Nombre:** CARLOS DANIEL OCHOA MOLINA
- **Node:** 10.1.2.166
- **Puerto SSH (22):** 11661
- **Puerto MQTT (1883):** 21662
- **Puerto App (8888):** 31663

## 🚀 Características

- Servidor HTTP con Express
- Endpoints RESTful (GET, POST, PUT, DELETE)
- Body-parser para manejar JSON y URL-encoded
- Health check endpoint
- Dockerizado con Docker Compose
- Puerto configurado: 8888 (interno) -> 31663 (externo)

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

## 🌐 Endpoints Disponibles

### 1. Ruta Principal
```bash
GET http://localhost:31663/
```
Respuesta: Información del servidor y estudiante

### 2. Información del Path
```bash
GET http://localhost:31663/path?param=value
```
Respuesta: Detalles de la URL, método, path y query params

### 3. Saludo Personalizado
```bash
GET http://localhost:31663/api/hello/:name
```
Ejemplo: `GET http://localhost:31663/api/hello/Carlos`

### 4. Crear Datos (POST)
```bash
POST http://localhost:31663/api/data
Content-Type: application/json

{
  "nombre": "Ejemplo",
  "valor": 123
}
```

### 5. Actualizar Datos (PUT)
```bash
PUT http://localhost:31663/api/data/:id
Content-Type: application/json

{
  "nombre": "Actualizado",
  "valor": 456
}
```

### 6. Eliminar Datos (DELETE)
```bash
DELETE http://localhost:31663/api/data/:id
```

### 7. Health Check
```bash
GET http://localhost:31663/health
```
Respuesta: Estado del servidor y tiempo de actividad

## 🧪 Pruebas con cURL

```bash
# Test principal
curl http://localhost:31663/

# Test con parámetros
curl http://localhost:31663/api/hello/Carlos

# Test POST
curl -X POST http://localhost:31663/api/data \
  -H "Content-Type: application/json" \
  -d '{"nombre":"test","valor":100}'

# Test PUT
curl -X PUT http://localhost:31663/api/data/1 \
  -H "Content-Type: application/json" \
  -d '{"nombre":"actualizado","valor":200}'

# Test DELETE
curl -X DELETE http://localhost:31663/api/data/1

# Health check
curl http://localhost:31663/health
```

## 🔧 Desarrollo Local (sin Docker)

```bash
# Entrar a la carpeta app
cd app

# Instalar dependencias
npm install

# Ejecutar el servidor
npm start

# O en modo desarrollo con nodemon
npm run dev
```

El servidor estará disponible en `http://localhost:8888`

## 📝 Notas Importantes

- El contenedor expone el puerto **8888** internamente
- Docker Compose mapea el puerto **31663** del host al **8888** del contenedor
- La carpeta `node_modules` NO se incluye en el contenedor (se instala durante el build)
- El servidor escucha en todas las interfaces (`0.0.0.0`) para permitir conexiones externas
- Se incluye un health check que verifica el estado cada 30 segundos

## 🐳 Comandos Docker Útiles

```bash
# Ver contenedores en ejecución
docker ps

# Ver logs del contenedor
docker logs nodejs-express-server

# Entrar al contenedor
docker exec -it nodejs-express-server sh

# Reconstruir la imagen
docker compose build --no-cache

# Eliminar contenedores, redes e imágenes
docker compose down --rmi all
```

## 📊 Acceso desde el Cluster

Una vez desplegado en el nodo del cluster:

```
http://10.1.2.166:31663
```

## 🔐 Seguridad

- El contenedor corre con usuario no-root (`USER node`)
- Se usa Alpine Linux para una imagen más ligera y segura
- Las dependencias de desarrollo no se instalan en producción

## 📚 Referencias

- [NodeJS Official Documentation](https://nodejs.org/)
- [Express Documentation](https://expressjs.com/)
- [Docker Documentation](https://docs.docker.com/)

---

**Sistemas Distribuidos** - Tercer Parcial  
Universidad: [Tu Universidad]  
Fecha: Diciembre 2025
