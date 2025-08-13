const express = require('express');
const { dbConnection } = require('./database/config');
require('dotenv').config();
const cors = require('cors')
//crear el servidor de express

const app = express();

//Base de datos
dbConnection();
//CORS
app.use(cors())
//Lectura y parseo del body
app.use(express.json());
//directorio publico
app.use(express.static('public'));


//rutas

//Ruta autenticacion

app.use('/api/auth', require('./routes/auth'));

//Ruta eventos

app.use('/api/events', require('./routes/events'));
//CRUD EVENTOS


//Escuchar peticiones

app.listen(process.env.PORT, () =>{
     console.log(`Servidor corriendo en puerto ${process.env.PORT}`);
})