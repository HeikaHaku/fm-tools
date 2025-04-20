import nodemailer from 'nodemailer';

/*
TODO: For later use, you can set up SMTP configuration in your .env file and access it using runtimeConfig.

SMTP_HOST=smtp.yourprovider.com
SMTP_PORT=587
SMTP_USER=your@email.com
SMTP_PASS=your_password

runtimeConfig: {
  smtp: {
    host: process.env.SMTP_HOST,
    port: process.env.SMTP_PORT,
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  }
}

const config = useRuntimeConfig();
*/

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: process.env.SMTP_SECURE === 'true', // true for port 465, false for other ports
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export async function sendEmail({
  to,
  subject,
  text,
  html,
}: {
  to: string;
  subject: string;
  text?: string;
  html?: string;
}) {
  try {
    await transporter.sendMail({
      from: `"${process.env.SMTP_FROM || 'FM Tools'}" <noreply@${process.env.BASE_URL || 'omnious.org'}>`,
      to,
      subject,
      text,
      html,
    });
    console.log(`Email sent to ${to}`);
  } catch (error) {
    console.error('Error sending email:', error);
    throw new Error('Failed to send email');
  }
}

export async function sendMagicLink(email: string, magicLink: string) {
  const expiry = '1 hour'; // Set the expiry time for the magic link

  const subject = 'Your Magic Link';
  const text = `Click the link to log in: ${magicLink}`;
  const html = `<p>Click the link to log in: <a href="${magicLink}">${magicLink}</a></p><p>This link will expire in ${expiry}</p>`;

  await sendEmail({ to: email, subject, text, html });
}
