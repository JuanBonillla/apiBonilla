const nodemailer = require("nodemailer");
require("dotenv").config();

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: process.env.MAIL,
        pass: process.env.GPASS,
    },
});

exports.sendContactEmail = async (nombre, correo, asunto, mensaje) => {

    const mailOptions = {
        from: process.env.MAIL,
        to: "juanestebanbonillatamayo7@gmail.com",
        subject: asunto,
        html: `
            <h2>Nuevo mensaje desde la Landing Page</h2>

            <p><strong>Nombre:</strong> ${nombre}</p>
            <p><strong>Correo:</strong> ${correo}</p>
            <p><strong>Asunto:</strong> ${asunto}</p>

            <p><strong>Mensaje:</strong></p>

            <p>${mensaje}</p>
        `
    };

    const info = await transporter.sendMail(mailOptions);
    console.log("Correo enviado:", info.response);

    return info;
};