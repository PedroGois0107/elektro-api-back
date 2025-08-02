const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
  host: 'smtp.zoho.com', 
  port: 465,
  secure: true,
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

async function enviarEmail(destinatario, assunto, mensagemHtml) {
  try {
    const info = await transporter.sendMail({
      from: `"Elektro" <${process.env.EMAIL_USER}>`,
      to: destinatario,
      subject: assunto,
      html: mensagemHtml
    });
    console.log("Email enviado:", info.messageId);
  } catch (error) {
    console.error("Erro ao enviar email:", error);
    throw error;
  }
}

module.exports = { enviarEmail };
