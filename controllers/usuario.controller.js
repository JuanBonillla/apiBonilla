const modeloCliente = require('../models/cliente.model');

exports.listar = async (req, res) => {
    try {
        const users = await modeloUsuario.find();
        res.render('pages/listarUsuarios', {users:users});

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.registrar = async (req, res) => {
    try {

        await ListarUsuario.create({
            nombre: req.body.nombre,
            email: req.body.email,
            telefono: req.body.telefono
        });

        res.redirect('/');

    } catch (error) {
        res.status(500).json({
            error: error.message
        });
    }
};

exports.actualizar = async (req, res) => {

    try {

        await modeloUsuario.findOneAndUpdate(
            { email: req.params.correo },
            {
                nombre: req.body.nombre,
                telefono: req.body.telefono
            }
        );

        res.redirect('/');

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};

exports.eliminar = async (req, res) => {

    try {

        await modeloUsuario.findOneAndDelete({
            email: req.params.correo
        });

        res.redirect('/');

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }

};