import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  const { user_id, plan_requested, status } = req.body;

  const transporter = nodemailer.createTransport({
    host: "smtp.mail.yahoo.com",
    port: 587,
    secure: false,
    auth: {
      user: "distroangola.strikingly@yahoo.com",
      pass: "SUA_SENHA_DE_APP_YAHOO"
    }
  });

  await transporter.sendMail({
    from: '"Distro Angola" <distroangola.strikingly@yahoo.com>',
    to: "distroangola.strikingly@yahoo.com",
    subject: "Nova solicitação de upload",
    text: `Usuário ${user_id} solicitou liberação para o plano ${plan_requested}. Status: ${status}`
  });

  res.status(200).json({ success: true });
         }
