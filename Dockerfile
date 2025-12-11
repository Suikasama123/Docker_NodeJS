# Usar una imagen base de Node.js LTS
FROM node:16-alpine

# Instalar wget para health checks
RUN apk add --no-cache wget

# Establecer el directorio de trabajo
WORKDIR /usr/src/app

# Copiar solo package.json y package-lock.json primero (para aprovechar cache)
COPY app/package*.json ./

# Instalar dependencias
RUN npm install --production

# Copiar el resto de los archivos de la aplicación
COPY app/ .

# Exponer el puerto 8888
EXPOSE 8888

# Usuario no root para mayor seguridad
USER node

# Comando para ejecutar la aplicación
CMD ["node", "index.js"]