import nodemailer from 'nodemailer';

export const emailConfigurado = () => !!(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

// Envia o código de recuperação. Funciona com qualquer SMTP (ex.: Gmail com senha de app).
export async function enviarCodigo(para, codigo) {
  if (!emailConfigurado()) {
    console.log(`[FinanceQuest] SMTP não configurado. Código para ${para}: ${codigo}`);
    return false;
  }
  const t = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 465),
    secure: Number(process.env.SMTP_PORT || 465) === 465,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
  });
  await t.sendMail({
    from: process.env.EMAIL_FROM || `FinanceQuest <${process.env.SMTP_USER}>`,
    to: para,
    subject: `Seu código do FinanceQuest: ${codigo}`,
    text: `Seu código para criar uma nova senha é ${codigo}.\n\nEle vale por 10 minutos e só pode ser usado uma vez.\nSe você não pediu, ignore este e-mail.`,
    html: `<div style="font-family:Arial,sans-serif;font-size:16px;color:#0d1a2e"><p>Seu código para criar uma nova senha no <b>FinanceQuest</b> é:</p><p style="font-size:32px;letter-spacing:6px;font-weight:bold;color:#1d8acb">${codigo}</p><p>Ele vale por <b>10 minutos</b> e só pode ser usado uma vez.</p><p style="color:#5a6b85">Se você não pediu, ignore este e-mail.</p></div>`
  });
  return true;
}
