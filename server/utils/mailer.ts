import { type CreateEmailOptions, Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

const {
  public: { baseUrl },
} = useRuntimeConfig();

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

export async function sendMagicLink(
  email: string,
  magicLink: string,
  token: string,
) {
  const expiry = '1 hour';

  const subject = 'Your Login Link for FM Tools';
  const text =
    `Hi there,\n\n` +
    `Click the link below to log in. This link will expire in ${expiry}:\n\n` +
    `${magicLink}\n\n` +
    `If the link doesn’t work, go to the page below and enter the token manually:\n\n` +
    `${baseUrl}/magic\n\n` +
    `Token:\n${token}\n\n` +
    `If you didn’t request this, you can safely ignore this email.\n\n` +
    `Thanks,\nFM Tools Team`;

  const html = `
    <div style="font-family: sans-serif; font-size: 16px; line-height: 1.6;">
      <p>Hi there,</p>
      <p>Click the button below to log in. This link will expire in <strong>${expiry}</strong>.</p>
      <p>
        <a href="${magicLink}" style="background: #4f46e5; color: white; padding: 10px 20px; border-radius: 6px; text-decoration: none;">
          Log In
        </a>
      </p>
      <p>If the button doesn’t work, copy and paste this URL into your browser:</p>
      <p><a href="${magicLink}">${magicLink}</a></p>
      <p>Or visit <a href="${baseUrl}/magic">${baseUrl}magic</a> and enter this token:</p>
      <pre style="background: #f4f4f4; padding: 10px; border-radius: 4px;">${token}</pre>
      <p>If you didn’t request this, you can safely ignore this email.</p>
      <p style="margin-top: 2em;">Thanks,<br>FM Tools Team</p>
    </div>
  `;

  await sendEmail({ to: email, subject, text, html });
}

export async function sendChangeEmailLink(
  email: string,
  newEmail: string,
  magicLink: string,
  token: string,
) {
  const expiry = '1 hour';

  const subject = 'Confirm Your Email Change for FM Tools';
  const text =
    `Hi there,\n\n` +
    `You requested to change your email address to: ${newEmail}.\n\n` +
    `Click the link below to confirm this change. The link will expire in ${expiry}:\n\n` +
    `${magicLink}\n\n` +
    `If the link doesn’t work, go to the page below and enter the token manually:\n\n` +
    `${baseUrl}/magic\n\n` +
    `Token:\n${token}\n\n` +
    `If you didn’t request this change, you can safely ignore this email.\n\n` +
    `Thanks,\nFM Tools Team`;

  const html = `
    <div style="font-family: sans-serif; font-size: 16px; line-height: 1.6;">
      <p>Hi there,</p>
      <p>You requested to change your email address to: <strong>${newEmail}</strong>.</p>
      <p>Click the button below to confirm this change. This link will expire in <strong>${expiry}</strong>.</p>
      <p>
        <a href="${magicLink}" style="background: #4f46e5; color: white; padding: 10px 20px; border-radius: 6px; text-decoration: none;">
          Confirm Email Change
        </a>
      </p>
      <p>If the button doesn’t work, copy and paste this URL into your browser:</p>
      <p><a href="${magicLink}">${magicLink}</a></p>
      <p>Or visit <a href="${baseUrl}/magic">${baseUrl}/magic</a> and enter this token:</p>
      <pre style="background: #f4f4f4; padding: 10px; border-radius: 4px;">${token}</pre>
      <p>If you didn’t request this change, you can safely ignore this email.</p>
      <p style="margin-top: 2em;">Thanks,<br>FM Tools Team</p>
    </div>
  `;

  await sendEmail({ to: email, subject, text, html });
}
