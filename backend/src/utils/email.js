const nodemailer = require('nodemailer');

// ─────────────────────────────────────────
// Transporter
// ─────────────────────────────────────────
const createTransporter = () => {
    return nodemailer.createTransport({
        service: 'gmail',
        auth: {
            user: process.env.GMAIL_USER,
            pass: process.env.GMAIL_APP_PASSWORD, // Gmail App Password (not your main password)
        },
    });
};

// ─────────────────────────────────────────
// Base branded email wrapper
// ─────────────────────────────────────────
const brandedEmail = (title, body) => `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0"/>
  <title>${title}</title>
</head>
<body style="margin:0;padding:0;background:#F8FAFF;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F8FAFF;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">
          <!-- Header -->
          <tr>
            <td style="background:linear-gradient(135deg,#0B1220 0%,#0A194A 100%);padding:36px 48px;border-radius:16px 16px 0 0;">
              <h1 style="margin:0;color:#ffffff;font-size:24px;font-weight:800;letter-spacing:-0.5px;">
                LUNA <span style="color:#60A5FA;">DYNAMICS</span>
              </h1>
              <p style="margin:6px 0 0;color:rgba(255,255,255,0.6);font-size:12px;letter-spacing:2px;text-transform:uppercase;">
                Engineering Africa's Next Generation
              </p>
            </td>
          </tr>
          <!-- Body -->
          <tr>
            <td style="background:#ffffff;padding:48px;border:1px solid #E8EEF8;border-top:none;border-radius:0 0 16px 16px;">
              ${body}
              <hr style="border:none;border-top:1px solid #E8EEF8;margin:40px 0 24px;" />
              <p style="margin:0;color:#8FA3BF;font-size:12px;text-align:center;">
                Luna Dynamics · Engineering Africa's Next Generation<br/>
                You received this email because you interacted with our platform.
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

// ─────────────────────────────────────────
// Send OTP Verification Email
// ─────────────────────────────────────────
const sendOTPEmail = async (email, firstName, code) => {
    const transporter = createTransporter();

    const body = `
      <h2 style="margin:0 0 8px;color:#0B1220;font-size:28px;font-weight:800;">Verify Your Email</h2>
      <p style="margin:0 0 32px;color:#5A7394;font-size:16px;line-height:1.6;">
        Hi ${firstName}, welcome to Luna Dynamics! Use the code below to complete your registration.
        This code expires in <strong>15 minutes</strong>.
      </p>
      <!-- OTP Box -->
      <div style="text-align:center;margin:0 0 32px;">
        <div style="display:inline-block;background:#F0F4FF;border:2px solid #1240AB;border-radius:16px;padding:28px 48px;">
          <p style="margin:0 0 8px;color:#1240AB;font-size:12px;font-weight:700;letter-spacing:3px;text-transform:uppercase;">Your verification code</p>
          <p style="margin:0;color:#0B1220;font-size:48px;font-weight:900;letter-spacing:16px;font-family:'Courier New',monospace;">${code}</p>
        </div>
      </div>
      <p style="margin:0;color:#5A7394;font-size:14px;text-align:center;">
        If you did not create an account, you can safely ignore this email.
      </p>`;

    await transporter.sendMail({
        from: `"Luna Dynamics" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: `${code} is your Luna Dynamics verification code`,
        html: brandedEmail('Email Verification', body),
    });
};

// ─────────────────────────────────────────
// Send Password Reset Email
// ─────────────────────────────────────────
const sendPasswordResetEmail = async (email, firstName, resetToken) => {
    const transporter = createTransporter();
    const resetUrl = `${process.env.FRONTEND_URL}/auth/reset-password?token=${resetToken}`;

    const body = `
      <h2 style="margin:0 0 8px;color:#0B1220;font-size:28px;font-weight:800;">Reset Your Password</h2>
      <p style="margin:0 0 32px;color:#5A7394;font-size:16px;line-height:1.6;">
        Hi ${firstName}, we received a request to reset your Luna Dynamics password.
        Click the button below — this link expires in <strong>1 hour</strong>.
      </p>
      <div style="text-align:center;margin:0 0 32px;">
        <a href="${resetUrl}"
           style="display:inline-block;background:#1240AB;color:#ffffff;font-size:16px;font-weight:700;
                  padding:16px 40px;border-radius:50px;text-decoration:none;letter-spacing:0.3px;">
          Reset Password
        </a>
      </div>
      <p style="margin:0;color:#8FA3BF;font-size:13px;text-align:center;">
        Or copy this link: <span style="color:#1240AB;">${resetUrl}</span>
      </p>
      <p style="margin:24px 0 0;color:#5A7394;font-size:14px;text-align:center;">
        If you did not request a password reset, please ignore this email. Your account is safe.
      </p>`;

    await transporter.sendMail({
        from: `"Luna Dynamics" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: 'Reset your Luna Dynamics password',
        html: brandedEmail('Password Reset', body),
    });
};

// ─────────────────────────────────────────
// Send Newsletter Welcome Email
// ─────────────────────────────────────────
const sendNewsletterWelcome = async (email, unsubscribeToken) => {
    const transporter = createTransporter();
    const unsubUrl = `${process.env.BACKEND_URL || 'http://localhost:5000'}/api/newsletter/unsubscribe?token=${unsubscribeToken}`;

    const body = `
      <h2 style="margin:0 0 8px;color:#0B1220;font-size:28px;font-weight:800;">You're In! 🚀</h2>
      <p style="margin:0 0 24px;color:#5A7394;font-size:16px;line-height:1.6;">
        Thanks for subscribing to the Luna Dynamics newsletter. You'll be among the first to hear about:
      </p>
      <ul style="margin:0 0 32px;padding:0 0 0 24px;color:#5A7394;font-size:15px;line-height:2;">
        <li>Breakthroughs in African aerospace and autonomous systems</li>
        <li>Our latest energy and infrastructure projects</li>
        <li>New partnerships, funding rounds, and career opportunities</li>
        <li>Technical deep-dives and engineering insights</li>
      </ul>
      <p style="margin:0 0 8px;color:#8FA3BF;font-size:12px;text-align:center;">
        Don't want to hear from us? <a href="${unsubUrl}" style="color:#1240AB;">Unsubscribe here</a>.
      </p>`;

    await transporter.sendMail({
        from: `"Luna Dynamics" <${process.env.GMAIL_USER}>`,
        to: email,
        subject: 'Welcome to the Luna Dynamics newsletter',
        html: brandedEmail('Newsletter Welcome', body),
    });
};

// ─────────────────────────────────────────
// Send Broadcast Newsletter to All Subscribers
// ─────────────────────────────────────────
const sendNewsletterBroadcast = async (subscribers, subject, htmlContent) => {
    const transporter = createTransporter();
    const results = { sent: 0, failed: 0, errors: [] };

    for (const subscriber of subscribers) {
        try {
            const unsubUrl = `${process.env.BACKEND_URL || 'http://localhost:5000'}/api/newsletter/unsubscribe?token=${subscriber.unsubscribeToken}`;
            const footer = `<p style="margin:24px 0 0;color:#8FA3BF;font-size:12px;text-align:center;">
              <a href="${unsubUrl}" style="color:#1240AB;">Unsubscribe</a> from Luna Dynamics updates.
            </p>`;

            await transporter.sendMail({
                from: `"Luna Dynamics" <${process.env.GMAIL_USER}>`,
                to: subscriber.email,
                subject,
                html: brandedEmail(subject, htmlContent + footer),
            });
            results.sent++;
        } catch (err) {
            results.failed++;
            results.errors.push({ email: subscriber.email, error: err.message });
        }
    }

    return results;
};

module.exports = {
    sendOTPEmail,
    sendPasswordResetEmail,
    sendNewsletterWelcome,
    sendNewsletterBroadcast,
};
