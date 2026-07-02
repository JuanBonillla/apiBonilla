const emailService = require('../services/email.service');

exports.enviar = async (req, res) => {

    const { nombre, correo, asunto, mensaje } = req.body;

    console.log("Datos recibidos:");
    console.log(req.body);

    try {

        await emailService.sendContactEmail(
            nombre,
            correo,
            asunto,
            mensaje
        );

        console.log("Correo enviado correctamente");

        res.send("Correo enviado correctamente");

    } catch (error) {

        console.error("Error al enviar:");
        console.error(error);

        res.status(500).send(error.message);

    }

};