const nodemailer = require('nodemailer');
require('dotenv').config();

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER, // Tu correo de Gmail
    pass: process.env.EMAIL_PASS, // Tu contraseña de aplicación de Google
  },
});

const sendVerificationEmail = async (to, token) => {
  const verificationUrl = `http://localhost:5173/verify-email?token=${token}`;

  const mailOptions = {
    from: `"ComicStore" <${process.env.EMAIL_USER}>`,
    to: to,
    subject: 'Verifica tu cuenta en ComicStore',
    html: `
      <h1>¡Bienvenido a ComicStore!</h1>
      <p>Gracias por registrarte. Por favor, haz clic en el siguiente enlace para verificar tu cuenta:</p>
      <a href="${verificationUrl}" style="background-color: #0891b2; color: white; padding: 10px 20px; text-decoration: none; border-radius: 5px;">Verificar mi cuenta</a>
      <p>Si no te registraste en nuestro sitio, por favor ignora este correo.</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log('Correo de verificación enviado a:', to);
  } catch (error) {
    console.error('Error al enviar el correo de verificación:', error);
  }
};

module.exports = { sendVerificationEmail };