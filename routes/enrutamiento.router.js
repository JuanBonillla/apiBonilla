const express = require('express');
const router = express.Router();

const clienteController = require('../controllers/cliente.controller');
const contactoController = require('../controllers/contacto.controller');


router.get('/formulario', (req, res) => {
    res.send('Formulario OK');
});


router.get('/clientes/:correo', clienteController.consultarId);

router.post('/clientes', clienteController.registrar);

router.post(
    '/clientes/editar/:correo',
    clienteController.actualizar
);

router.post(
    '/clientes/eliminar/:correo',
    clienteController.eliminar
);

router.post('/contacto', contactoController.enviar);

console.log(clienteController);
console.log(contactoController);

module.exports = router;