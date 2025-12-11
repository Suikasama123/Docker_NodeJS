var express = require('express');
var bodyParser = require('body-parser');
var app = express();
var port = 8888;

// Middleware para parsear JSON y URL-encoded
app.use(bodyParser.urlencoded({extended : true}));
app.use(bodyParser.json());

// Ruta principal
app.get('/', function(request, response) {
    response.json({
        message: 'Hello World! Express Server',
        student: 'CARLOS DANIEL OCHOA MOLINA',
        node: '10.1.2.166',
        port: port,
        timestamp: new Date().toISOString()
    });
});

// Ruta para mostrar información del path
app.get('/path', function(request, response) {
    response.json({
        url: request.url,
        method: request.method,
        path: request.path,
        query: request.query
    });
});

// Ruta GET con parámetros
app.get('/api/hello/:name', function(request, response) {
    response.json({
        message: `Hello ${request.params.name}!`,
        timestamp: new Date().toISOString()
    });
});

// Ruta POST para recibir datos
app.post('/api/data', function(request, response) {
    response.json({
        message: 'Data received successfully',
        receivedData: request.body,
        timestamp: new Date().toISOString()
    });
});

// Ruta PUT para actualizar datos
app.put('/api/data/:id', function(request, response) {
    response.json({
        message: `Data with id ${request.params.id} updated`,
        updatedData: request.body,
        timestamp: new Date().toISOString()
    });
});

// Ruta DELETE
app.delete('/api/data/:id', function(request, response) {
    response.json({
        message: `Data with id ${request.params.id} deleted`,
        timestamp: new Date().toISOString()
    });
});

// Ruta para health check
app.get('/health', function(request, response) {
    response.json({
        status: 'healthy',
        uptime: process.uptime(),
        timestamp: new Date().toISOString()
    });
});

// Iniciar el servidor
app.listen(port, '0.0.0.0', function() {
    console.log(`Server running on port ${port}`);
    console.log(`Student: CARLOS DANIEL OCHOA MOLINA`);
    console.log(`Node: 10.1.2.166`);
    console.log(`Access URLs:`);
    console.log(`  - Local: http://localhost:${port}`);
    console.log(`  - Cluster: http://10.1.2.166:31663`);
});
