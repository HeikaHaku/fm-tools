import { type CreateEmailOptions, Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendEmail({
  to,
  subject,
  text = '',
  html = '',
}: Omit<CreateEmailOptions, 'from'>) {
  try {
    await resend.emails.send({
      from: 'FM Tools <no-reply@fm.omnious.org>',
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
  const html = `
  <div style="font-family: sans-serif; font-size: 16px; line-height: 1.6;">
    <p>Hi there,</p>
    <p>Click the button below to log in. This link is valid for ${expiry}:</p>
    <p>
      <a href="${magicLink}" style="background: #4f46e5; color: white; padding: 10px 20px; border-radius: 6px; text-decoration: none;">
        Log In
      </a>
    </p>
    <p>If the button doesn’t work, copy and paste this URL into your browser:</p>
    <p><a href="${magicLink}">${magicLink}</a></p>
  </div>
  `;

  await sendEmail({ to: email, subject, text, html });
}

export async function sendChangeEmailLink(
  email: string,
  newEmail: string,
  magicLink: string,
) {
  const expiry = '1 hour'; // Set the expiry time for the magic link

  const subject = 'Change Your Email Address';
  const text = `Click the link to change your email address: ${magicLink}`;
  const html = `
  <div style="font-family: sans-serif; font-size: 16px; line-height: 1.6;">
    <p>Hi there, you requested to change your email to ${newEmail}.</p>
    <p>Click the button below to change your email address. This link is valid for ${expiry}:</p>
    <p>
      <a href="${magicLink}" style="background: #4f46e5; color: white; padding: 10px 20px; border-radius: 6px; text-decoration: none;">
        Change Email
      </a>
    </p>
    <p>If the button doesn’t work, copy and paste this URL into your browser:</p>
    <p><a href="${magicLink}">${magicLink}</a></p>
    <p>If you did not request this change, please ignore this email.</p>
    <p>Thank you!</p>
    <p>FM Tools Team</p>
  </div>
  `;

  await sendEmail({ to: email, subject, text, html });
}
