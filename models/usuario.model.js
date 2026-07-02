const mongoose = require('../config/connectiondb');

const UsuarioSchema = new mongoose.Schema({
    
    email: {
        type: String,
        required: [true,'El correo es obligatorio'],
        unique: [true, 'El correo debe ser unico']
    },

    password: {
        type: String,
        required: true,
        minLenght: [7, 'Ingresaste una contraseña muy corta'],
        maxLenght: [10, 'Ingresaste una contraseña muy larga']
    },

    Rol: {
        type: String,
        default: 'invitado',
        enum: ['cliente', 'empleado', 'administrador']
    }


}, { versionKey: false });

module.exports = mongoose.model('Cliente', clienteSchema);