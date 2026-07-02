const PORT = process.env.PORT || 3000;

require('./config/connectiondb');

const express = require('express');
const clienteController = require('./controllers/cliente.controller');
const servicioController = require('./controllers/servicio.controller');
const enrutamiento = require('./routes/enrutamiento.router');
const servicioEmail = require('./services/email.service');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.set('view engine', 'ejs');

app.use('/api/v1', enrutamiento);

// Clientes
app.get('/', clienteController.listar);

// Servicios
app.get('/servicios', servicioController.listar);
app.get('/servicios/:id', servicioController.consultarId);
app.post('/servicios', servicioController.registrar);
app.put('/servicios/:id', servicioController.actualizar);
app.delete('/servicios/:id', servicioController.eliminar);



// Enviar correo
app.get('/enviar', async (req, res) => {
    try {
        await servicioEmail.sendEmail(
            'juanestebanbonillatamayo7@gmail.com',
            'primer correo',
            'Holaa'
        );

        res.send('Correo enviado correctamente');
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al enviar el correo');
    }
});

app.listen(PORT, () => {
    console.log(`corriendo en puerto ${PORT}`);
});