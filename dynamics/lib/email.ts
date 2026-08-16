import nodemailer from 'nodemailer';

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_APP_PASSWORD,
  },
});

const getBaseTemplate = (title: string, content: string, preheader: string) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #f4f7f6; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; line-height: 1.6; color: #333333;">
  <span style="display: none !important; visibility: hidden; opacity: 0; color: transparent; height: 0; width: 0; font-size: 0px;">
    ${preheader}
  </span>
  <table border="0" cellpadding="0" cellspacing="0" width="100%" style="background-color: #f4f7f6; padding: 40px 0;">
    <tr>
      <td align="center">
        <table border="0" cellpadding="0" cellspacing="0" width="100%" style="max-width: 600px; background-color: #ffffff; border-radius: 8px; box-shadow: 0 4px 12px rgba(0,0,0,0.05); overflow: hidden;">
          <tr>
            <td align="center" style="background-color: #0A194A; padding: 40px 0;">
              <h1 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 700; letter-spacing: 1px;">LUNA DYNAMICS</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 40px 40px 30px;">
              ${content}
            </td>
          </tr>
          <tr>
            <td style="background-color: #f8f9fa; border-top: 1px solid #eeeeee; padding: 30px 40px; text-align: center;">
              <p style="margin: 0; font-size: 13px; color: #888888;">
                © ${new Date().getFullYear()} Luna Dynamics. All rights reserved.
              </p>
              <p style="margin: 10px 0 0; font-size: 13px; color: #888888;">
                Engineering Africa's Next Generation.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
`;

export const sendVerificationEmail = async (email: string, code: string) => {
  const content = `
    <h2 style="color: #0A194A; margin-top: 0; font-size: 20px;">Verify your email address</h2>
    <p style="color: #555555; font-size: 16px; margin-bottom: 24px;">
      Welcome to Luna Dynamics! Please use the verification code below to complete your registration.
    </p>
    <div style="background-color: #f4f7f6; border-left: 4px solid #0052cc; padding: 20px; text-align: center; margin-bottom: 24px; border-radius: 4px;">
      <span style="font-family: monospace; font-size: 32px; font-weight: bold; color: #0A194A; letter-spacing: 4px;">${code}</span>
    </div>
    <p style="color: #777777; font-size: 14px; margin-bottom: 0;">
      This code will expire in 30 minutes. If you didn't request this code, you can safely ignore this email.
    </p>
  `;

  const html = getBaseTemplate('Verify Your Email', content, `Your verification code is ${code}`);

  await transporter.sendMail({
    from: `"Luna Dynamics" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Your Luna Dynamics Verification Code',
    html,
  });
};

export const sendPasswordResetEmail = async (email: string, resetToken: string) => {
  const frontendUrl = process.env.NEXT_PUBLIC_FRONTEND_URL || 'http://localhost:3000';
  const resetUrl = `${frontendUrl}/auth/reset-password?token=${resetToken}`;

  const content = `
    <h2 style="color: #0A194A; margin-top: 0; font-size: 20px;">Reset Your Password</h2>
    <p style="color: #555555; font-size: 16px; margin-bottom: 24px;">
      We received a request to reset the password for your Luna Dynamics account. Click the button below to choose a new password.
    </p>
    <div style="text-align: center; margin-bottom: 30px;">
      <a href="${resetUrl}" style="background-color: #0052cc; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 4px; font-weight: bold; display: inline-block;">Reset Password</a>
    </div>
    <p style="color: #777777; font-size: 14px; margin-bottom: 0;">
      This link will expire in 1 hour. If you didn't request a password reset, please ignore this email or contact support if you have concerns.
    </p>
  `;

  const html = getBaseTemplate('Reset Your Password', content, 'Click the link to reset your Luna Dynamics password');

  await transporter.sendMail({
    from: `"Luna Dynamics" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Reset Your Luna Dynamics Password',
    html,
  });
};

export const sendNewsletterWelcome = async (email: string) => {
  const content = `
    <h2 style="color: #0A194A; margin-top: 0; font-size: 20px;">Welcome to the Luna Dynamics Newsletter</h2>
    <p style="color: #555555; font-size: 16px; margin-bottom: 24px;">
      Thank you for subscribing! You're now on the list to receive the latest updates, technical insights, and announcements from our engineering, aerospace, and research divisions.
    </p>
    <p style="color: #555555; font-size: 16px; margin-bottom: 0;">
      We're excited to have you with us on our journey to engineer Africa's next generation.
    </p>
  `;

  const html = getBaseTemplate('Welcome to Luna Dynamics', content, "You're subscribed to the Luna Dynamics newsletter");

  await transporter.sendMail({
    from: `"Luna Dynamics" <${process.env.GMAIL_USER}>`,
    to: email,
    subject: 'Welcome to the Luna Dynamics Newsletter',
    html,
  });
};

export const sendNewsletterBroadcast = async (email: string, subject: string, customHtml: string, unsubscribeToken: string) => {
  const frontendUrl = process.env.NEXT_PUBLIC_FRONTEND_URL || 'http://localhost:3000';
  const unsubscribeUrl = `${frontendUrl}/api/newsletter/unsubscribe?token=${unsubscribeToken}`;

  const content = `
    ${customHtml}
    
    <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #eeeeee; text-align: center;">
      <p style="font-size: 12px; color: #999999; margin: 0;">
        You are receiving this email because you subscribed to the Luna Dynamics newsletter.
      </p>
      <p style="font-size: 12px; color: #999999; margin: 5px 0 0;">
        <a href="${unsubscribeUrl}" style="color: #0052cc; text-decoration: underline;">Unsubscribe</a>
      </p>
    </div>
  `;

  const html = getBaseTemplate(subject, content, subject);

  await transporter.sendMail({
    from: `"Luna Dynamics" <${process.env.GMAIL_USER}>`,
    to: email,
    subject,
    html,
  });
};
