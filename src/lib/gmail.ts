/**
 * Gmail Workspace integration module
 */

import { getAccessToken, clearCachedToken } from './firebase';

interface SendEmailParams {
  name: string;
  email: string;
  message: string;
}

/**
 * Standard robust UTF-8 to Base64 encoder using unescape/encodeURIComponent
 * to handle emojis and non-Latin1 chars cleanly.
 */
const utf8ToBase64 = (str: string): string => {
  try {
    return btoa(unescape(encodeURIComponent(str)));
  } catch (error) {
    console.warn('Fallback base64 conversion used due to btoa error:', error);
    // Simple modern browser character mapping
    const bytes = new TextEncoder().encode(str);
    const binString = Array.from(bytes, (byte) => String.fromCharCode(byte)).join('');
    return btoa(binString);
  }
};

/**
 * Builds standard RFC 822 internet email formatted string and converts it to Base64URL
 */
const prepareRawEmail = (to: string, fromName: string, fromEmail: string, subject: string, bodyContent: string): string => {
  const boundary = 'foo_bar_baz_boundary';
  
  const headers = [
    `To: ${to}`,
    `Reply-To: ${fromName} <${fromEmail}>`,
    `Subject: =?utf-8?B?${utf8ToBase64(subject)}?=`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
    '',
  ].join('\r\n');

  // Multi-part content with structured plain text and luxurious HTML preview
  const plainPart = [
    `--${boundary}`,
    'Content-Type: text/plain; charset="utf-8"',
    'Content-Transfer-Encoding: base64',
    '',
    utf8ToBase64(`New Contact Message from ${fromName} (${fromEmail}):\n\n${bodyContent}`),
    '',
  ].join('\r\n');

  const htmlBody = `
    <div style="font-family: 'Inter', Helvetica, Arial, sans-serif; background-color: #0c0c0c; color: #d7e2ea; padding: 40px 20px; text-align: left; border-radius: 12px; max-width: 600px; margin: 0 auto; border: 1px solid rgba(215, 226, 234, 0.15);">
      <h2 style="color: #ffffff; font-size: 24px; font-weight: 700; text-transform: uppercase; margin-bottom: 24px; border-bottom: 2px solid rgba(215, 226, 234, 0.1); padding-bottom: 12px;">New Contact Request</h2>
      
      <p style="font-size: 16px; margin-bottom: 20px;">
        You've received a branding, 3D, or motion inquiry from your portfolio landing page:
      </p>
      
      <table style="width: 100%; border-collapse: collapse; margin-bottom: 30px;">
        <tr>
          <td style="padding: 10px 0; font-size: 14px; text-transform: uppercase; color: rgba(215, 226, 234, 0.4); width: 100px; font-weight: bold;">Sender:</td>
          <td style="padding: 10px 0; font-size: 16px; color: #ffffff; font-weight: 500;">${fromName}</td>
        </tr>
        <tr>
          <td style="padding: 10px 0; font-size: 14px; text-transform: uppercase; color: rgba(215, 226, 234, 0.4); font-weight: bold;">Email:</td>
          <td style="padding: 10px 0; font-size: 16px; color: #ffffff;"><a href="mailto:${fromEmail}" style="color: #ffffff; text-decoration: underline;">${fromEmail}</a></td>
        </tr>
      </table>
      
      <div style="background-color: #121212; padding: 24px; border-radius: 8px; border: 1px solid rgba(215, 226, 234, 0.05); margin-bottom: 24px;">
        <span style="font-size: 12px; text-transform: uppercase; color: rgba(215, 226, 234, 0.3); font-weight: bold; display: block; margin-bottom: 8px;">Message Content</span>
        <p style="font-size: 15px; line-height: 1.6; margin: 0; color: #d7e2ea; white-space: pre-wrap;">${bodyContent}</p>
      </div>
      
      <div style="text-align: center; margin-top: 32px; font-size: 11px; color: rgba(215, 226, 234, 0.3); text-transform: uppercase; letter-spacing: 1px;">
        Hari &copy; 2026 Portfolio Notification Hub
      </div>
    </div>
  `;

  const htmlPart = [
    `--${boundary}`,
    'Content-Type: text/html; charset="utf-8"',
    'Content-Transfer-Encoding: base64',
    '',
    utf8ToBase64(htmlBody),
    `--${boundary}--`,
  ].join('\r\n');

  const combined = [headers, plainPart, htmlPart].join('\r\n');

  // Convert to Base64URL form as strictly required by Gmail API send endpoint
  return btoa(unescape(encodeURIComponent(combined)))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
};

/**
 * Sends a high-fidelity email using the Gmail API
 * Targets zukarofficial@gmail.com
 */
export const sendContactEmail = async ({ name, email, message }: SendEmailParams): Promise<boolean> => {
  const token = await getAccessToken();
  if (!token) {
    throw new Error('Authentication token is missing. Please sign in via Google to send emails securely.');
  }

  // Cover the sole production contact email
  const recipient = 'zukarofficial@gmail.com';
  const subject = `Portfolio Contact Inquiry from ${name}`;
  
  const rawEmail = prepareRawEmail(recipient, name, email, subject, message);

  try {
    const response = await fetch('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        raw: rawEmail,
      }),
    });

    if (!response.ok) {
      if (response.status === 401) {
        clearCachedToken();
        throw new Error('Your Google session has expired. Please sign out and sign in again to refresh credentials.');
      }
      
      const errorDetails = await response.text();
      console.error('Gmail API Sending Error Response:', errorDetails);
      throw new Error(`Gmail API failure event (Status ${response.status}): ${response.statusText || 'Unknown Connection Failure'}`);
    }

    return true;
  } catch (error: any) {
    console.error('sendContactEmail Exception:', error);
    throw error;
  }
};
