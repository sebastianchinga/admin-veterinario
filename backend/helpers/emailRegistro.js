import nodemailer from 'nodemailer';

const emailRegistro = async (datos) => {
    // Looking to send emails in production? Check out our Email API/SMTP product!
    const transporter = nodemailer.createTransport({
        host: process.env.EMAIL_HOST,
        port: process.env.EMAIL_PORT,
        auth: {
            user: process.env.EMAIL_USER,
            pass: process.env.EMAIL_PASS
        }
    });

    // Hacemos destructuring
    const { email, nombre, token } = datos;

    const info = await transporter.sendMail({
        from: 'APV - Administrador de Pacientes de Veterinaria',
        to: email,
        subject: 'Comprueba tu cuenta en APV',
        text: 'Comprueba tu cuenta en APV',
        html: `
            <p>Hola: ${nombre}, comprueba tu cuenta en APV</p>
            <p>Comprueba tu cuenta en: <a href="${process.env.FRONTEND_URL}/confirmar/${token}">Comprobar cuenta</a></p>
            <p>Si no creaste esta cuenta, ignora este mensaje</p>
        `
    });
    console.log("Mensaje enviado: %s", info.messageId);
    
}

export default emailRegistro;