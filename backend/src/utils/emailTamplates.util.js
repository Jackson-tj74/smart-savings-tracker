
const escapeHtml = (value = "") => String(value).replace(/[&<>"']/g, (character) => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

export const verifyAccountTemplate = (receiverEmail, action, link) => {
  const safeLink = escapeHtml(link);
  return {
    to: receiverEmail,
    subject: `SMART SAVINGS TRACKER ${action}`,
    from: `SMART SAVINGS TRACKER <${process.env.SMTP_GMAIL_SENDER_EMAIL}>`,
    text: 'Welcome to Smart Savings Tracker! Please verify your email address to complete your registration.',
    html: `<table cellpadding="20" cellspacing="0" border="0" width="100%" style="background: linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%);">
      <tr>
        <td align="center" style="padding: 20px 0;">
          <table style="max-width: 600px; width: 85%; background-color: #FFFFFF; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); overflow: hidden;">

            <tr>
              <td style="background: #16A34A; padding: 12px; text-align: center;">
                <span style="color: #FFFFFF; margin:0; font-size: 22px; font-weight:600;">SMART SAVINGS TRACKER</span>
              </td>
            </tr>

            <tr>
              <td style="padding: 20px 30px;">
                <h2 style="color: #16A34A; margin: 0 0 10px 0; font-size: 24px; font-weight: 600; text-align: center;">Verify Your Email Address</h2>

                <p style="color: #5A6C7D; font-size: 15px; line-height: 1.5; margin: 0 0 20px 0; text-align: center;">
                  Welcome to SMART SAVINGS TRACKER! We're excited to help you manage your savings, set financial goals, and track your progress. Please verify your email address to complete your registration.
                </p>

                <div style="text-align: center;">
                  <a href="${safeLink}"
                    style="display: inline-block; background: #16A34A; color: #FFFFFF; text-decoration: none; padding: 12px 28px; border-radius: 8px; font-weight: 600; font-size: 15px; box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);">
                    Verify Email
                  </a>
                </div>
              </td>
            </tr>

            <tr>
              <td style="background-color: #F8FAFC; padding: 15px; text-align: center; border-top: 1px solid #E2E8F0;">
                <p style="color: #94A3B8; font-size: 13px; margin: 0 0 5px 0;">
                  Need help? Contact our support team at
                  <a href="mailto:support@smartsavingstracker.com" style="color: #16A34A; text-decoration: none;">support@smartsavingstracker.com</a>
                </p>
                <p style="color: #CBD5E1; font-size: 11px; margin: 0;">
                  © 2026 SMART SAVINGS TRACKER. All rights reserved.
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>`
  };
};

export const forgotPasswordTemplate = (receiverEmail, action, link) => {
  const safeLink = escapeHtml(link);
  return {
    to: receiverEmail,
    subject: `SMART SAVINGS TRACKER ${action}`,
    from: `SMART SAVINGS TRACKER <${process.env.SMTP_GMAIL_SENDER_EMAIL}>`,
    text: 'We received a request to reset your Smart Savings Tracker account password.',
    html: `<table cellpadding="20" cellspacing="0" border="0" width="100%" style="background: linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%);">
      <tr>
        <td align="center" style="padding: 20px 0;">
          <table style="max-width: 600px; width: 85%; background-color: #FFFFFF; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); overflow: hidden;">

            <tr>
              <td style="background: #16A34A; padding: 12px; text-align: center;">
                <span style="color: #FFFFFF; margin:0; font-size: 22px; font-weight:600;">SMART SAVINGS TRACKER</span>
              </td>
            </tr>

            <tr>
              <td style="padding: 20px 30px;">
                <h2 style="color: #16A34A; margin: 0 0 10px 0; font-size: 24px; font-weight: 600; text-align: center;">Reset Your Password</h2>

                <p style="color: #5A6C7D; font-size: 15px; line-height: 1.5; margin: 0 0 20px 0; text-align: center;">
                  We received a request to reset your SMART SAVINGS TRACKER account password. Click the button below to create a new password and continue managing your savings goals.
                </p>

                <div style="text-align: center;">
                  <a href="${safeLink}"
                    style="display: inline-block; background: #16A34A; color: #FFFFFF; text-decoration: none; padding: 12px 28px; border-radius: 8px; font-weight: 600; font-size: 15px; box-shadow: 0 4px 12px rgba(22, 163, 74, 0.3);">
                    Reset Password
                  </a>
                </div>
              </td>
            </tr>

            <tr>
              <td style="background-color: #F8FAFC; padding: 15px; text-align: center; border-top: 1px solid #E2E8F0;">
                <p style="color: #94A3B8; font-size: 13px; margin: 0 0 5px 0;">
                  Need help? Contact our support team at
                  <a href="mailto:support@smartsavingstracker.com" style="color: #16A34A; text-decoration: none;">support@smartsavingstracker.com</a>
                </p>
                <p style="color: #CBD5E1; font-size: 11px; margin: 0;">
                  © 2026 SMART SAVINGS TRACKER. All rights reserved.
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>`
  };
};

export const ContactUsTemplate = (receiverEmail, fullName, email, subject, message) => {
  const safeFullName = escapeHtml(fullName);
  const safeEmail = escapeHtml(email);
  const safeSubject = escapeHtml(subject);
  const safeMessage = escapeHtml(message).replace(/\r?\n/g, "<br>");
  return {
    from: `SMART SAVINGS TRACKER <${process.env.SMTP_GMAIL_SENDER_EMAIL}>`,
    replyTo: email,
    to: receiverEmail,
    subject: `New Contact Us Message: ${String(subject).replace(/[\r\n]/g, " ")}`,
    text: `New contact message from ${fullName} (${email}). Message: ${message}`,

    html: `
    <table cellpadding="20" cellspacing="0" border="0" width="100%" style="background: linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%);">
      <tr>
        <td align="center" style="padding: 20px 0;">
          <table style="max-width: 600px; width: 85%; background-color: #FFFFFF; border-radius: 16px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); overflow: hidden;">

            <tr>
              <td style="background: #16A34A; padding: 12px; text-align: center;">
                <span style="color: #FFFFFF; font-size: 22px; font-weight:600;">SMART SAVINGS TRACKER</span>
              </td>
            </tr>

            <tr>
              <td style="padding: 25px 30px;">
                <h2 style="color: #16A34A; margin-bottom: 20px; font-size: 24px; text-align: center;">
                  New Contact Message
                </h2>

                <table width="100%" style="font-size:15px; color:#5A6C7D;">
                  <tr>
                    <td style="padding:8px 0;"><strong>Full Name:</strong></td>
                    <td>${safeFullName}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;"><strong>Email:</strong></td>
                    <td>${safeEmail}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0;"><strong>Subject:</strong></td>
                    <td>${safeSubject}</td>
                  </tr>
                  <tr>
                    <td style="padding:8px 0; vertical-align:top;"><strong>Message:</strong></td>
                    <td>${safeMessage}</td>
                  </tr>
                </table>

              </td>
            </tr>

            <tr>
              <td style="background-color: #F8FAFC; padding: 15px; text-align: center; border-top: 1px solid #E2E8F0;">
                <p style="color: #94A3B8; font-size: 13px; margin: 0 0 5px 0;">
                  This message was sent through the SMART SAVINGS TRACKER contact form.
                </p>
                <p style="color: #CBD5E1; font-size: 11px; margin: 0;">
                  © ${new Date().getFullYear()} SMART SAVINGS TRACKER. All rights reserved.
                </p>
              </td>
            </tr>

          </table>
        </td>
      </tr>
    </table>
    `
  };
};
