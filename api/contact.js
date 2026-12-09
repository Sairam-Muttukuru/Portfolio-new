import nodemailer from 'nodemailer'
import {
  BRAND_S_LOGO_B64,
  HERO_CONNECT_DEV_B64,
  HERO_CONFIRM_PNG_B64,
  BADGE_USER_B64,
  SHIELD_CHECK_B64,
  SOCIAL_GITHUB_B64,
  SOCIAL_LINKEDIN_B64,
  SOCIAL_WEB_B64
} from './emailAssets.js'

const OWNER_EMAIL_DEFAULT = 'sairammuttukuru@gmail.com'
const GITHUB_URL = 'https://github.com/Sairam-Muttukuru'
const LINKEDIN_URL = 'https://www.linkedin.com/in/sairammuttukuru'

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function sendJson(res, statusCode, payload) {
  if (typeof res.status === 'function' && typeof res.json === 'function') {
    return res.status(statusCode).json(payload)
  }
  res.statusCode = statusCode
  res.setHeader('Content-Type', 'application/json')
  res.end(JSON.stringify(payload))
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body
  }
  if (typeof req.body === 'string') {
    return JSON.parse(req.body || '{}')
  }
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 1e6) reject(new Error('Payload too large'))
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch (err) {
        reject(err)
      }
    })
    req.on('error', reject)
  })
}

function buildSocialRowHtml(portfolioUrl) {
  const safeUrl = escapeHtml(portfolioUrl)
  return `<table role="presentation" cellspacing="0" cellpadding="0" align="center">
    <tr>
      <td style="padding:0 6px;">
        <a href="${GITHUB_URL}" target="_blank" rel="noreferrer" style="text-decoration:none;display:inline-block;">
          <img src="cid:social-github" alt="GitHub" width="34" height="34" style="width:34px;height:34px;display:block;border:0;border-radius:50%;" />
        </a>
      </td>
      <td style="padding:0 6px;">
        <a href="${LINKEDIN_URL}" target="_blank" rel="noreferrer" style="text-decoration:none;display:inline-block;">
          <img src="cid:social-linkedin" alt="LinkedIn" width="34" height="34" style="width:34px;height:34px;display:block;border:0;border-radius:50%;" />
        </a>
      </td>
      <td style="padding:0 6px;">
        <a href="${safeUrl}" target="_blank" rel="noreferrer" style="text-decoration:none;display:inline-block;">
          <img src="cid:social-web" alt="Portfolio" width="34" height="34" style="width:34px;height:34px;display:block;border:0;border-radius:50%;" />
        </a>
      </td>
    </tr>
  </table>`
}

function buildOwnerInquiryHtml({ name, email, subject, projectType, message, portfolioUrl }) {
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSubject = escapeHtml(subject)
  const safeProjectType = escapeHtml(projectType)
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />')
  const safeUrl = escapeHtml(portfolioUrl)
  const cleanUrl = safeUrl.replace(/\/$/, '')
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Connection Request — Sairam.dev</title>
</head>
<body style="margin:0;padding:0;background-color:#edeef7;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#edeef7;padding:26px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:22px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 18px 46px rgba(79,70,229,0.1);">

          <!-- 1. CLEAN WHITE TOP HEADER -->
          <tr>
            <td style="padding:22px 28px 10px;background-color:#ffffff;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding-right:10px;vertical-align:middle;">
                          <img src="cid:brand-s-logo" alt="Sairam.dev Logo" width="36" height="36" style="width:36px;height:36px;display:block;border:0;" />
                        </td>
                        <td style="vertical-align:middle;">
                          <div style="font-size:19px;font-weight:800;color:#0f172a;letter-spacing:-0.02em;line-height:1.15;">
                            Sairam<span style="color:#4f46e5;">.dev</span>
                          </div>
                          <div style="font-size:11px;color:#64748b;font-weight:500;margin-top:2px;">
                            Build &bull; Code &bull; Innovate
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" style="vertical-align:middle;font-size:12px;font-weight:600;color:#475569;">
                    <a href="${cleanUrl}" style="color:#475569;text-decoration:none;">Portfolio</a>
                    <span style="color:#cbd5e1;padding:0 5px;">&bull;</span>
                    <a href="${cleanUrl}/#projects" style="color:#475569;text-decoration:none;">Projects</a>
                    <span style="color:#cbd5e1;padding:0 5px;">&bull;</span>
                    <a href="${cleanUrl}/#contact" style="color:#4f46e5;text-decoration:none;">Connect</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 2. HERO BANNER ("Hey Sairam! Someone wants to connect with you!" + Dev Illustration) -->
          <tr>
            <td style="padding:18px 28px 20px;background:radial-gradient(circle at 80% 45%,rgba(221,214,254,0.34) 0%,rgba(255,255,255,0) 68%);">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="vertical-align:middle;width:58%;padding-right:8px;">
                    <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#ede9fe;border:1px solid #ddd6fe;color:#5b21b6;font-size:11.5px;font-weight:700;margin-bottom:14px;">
                      &#9993;&nbsp; New Connection Request
                    </span>
                    <h1 style="margin:0 0 6px;font-size:28px;line-height:1.15;font-weight:800;color:#0f172a;letter-spacing:-0.025em;">
                      Hey Sairam! &#128075;
                    </h1>
                    <h2 style="margin:0 0 12px;font-size:24px;line-height:1.22;font-weight:800;color:#0f172a;letter-spacing:-0.02em;">
                      Someone wants to <span style="color:#7c3aed;border-bottom:3px solid #a78bfa;padding-bottom:1px;">connect</span> with you!
                    </h2>
                    <p style="margin:0;font-size:13.5px;line-height:1.58;color:#475569;">
                      A new message has been received through your portfolio website.
                    </p>
                  </td>
                  <td align="right" style="vertical-align:middle;width:42%;">
                    <img src="cid:hero-connect-dev" alt="Developer Connection Illustration" width="225" style="width:225px;max-width:100%;height:auto;display:block;border:0;" />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 3. MESSAGE DETAILS CARD -->
          <tr>
            <td style="padding:0 26px 20px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#fcfbff;border:1px solid #e2e8f0;border-radius:16px;padding:20px 22px;box-shadow:0 6px 22px rgba(15,23,42,0.04);">
                <!-- Header -->
                <tr>
                  <td style="padding-bottom:14px;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding-right:10px;vertical-align:middle;">
                          <img src="cid:badge-user" alt="User" width="32" height="32" style="width:32px;height:32px;border-radius:50%;display:block;border:0;" />
                        </td>
                        <td style="vertical-align:middle;font-size:17px;font-weight:800;color:#0f172a;">
                          Message Details
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Details Key/Value Table -->
                <tr>
                  <td>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="width:98px;padding:6px 8px 6px 0;font-size:13.5px;color:#475569;font-weight:500;vertical-align:middle;">From:</td>
                        <td style="padding:6px 0;font-size:15px;font-weight:800;color:#0f172a;vertical-align:middle;">
                          ${safeName}&nbsp;
                          <span style="display:inline-block;width:16px;height:16px;line-height:16px;text-align:center;border-radius:50%;background-color:#3b82f6;color:#ffffff;font-size:10px;font-weight:800;vertical-align:middle;">&#10003;</span>
                        </td>
                      </tr>
                      <tr>
                        <td style="width:98px;padding:6px 8px 6px 0;font-size:13.5px;color:#475569;font-weight:500;vertical-align:middle;">Email:</td>
                        <td style="padding:6px 0;font-size:14px;font-weight:600;color:#5b21b6;vertical-align:middle;">
                          &#9993;&nbsp; <a href="mailto:${safeEmail}" style="color:#5b21b6;text-decoration:none;">${safeEmail}</a>
                        </td>
                      </tr>
                      <tr>
                        <td style="width:98px;padding:6px 8px 6px 0;font-size:13.5px;color:#475569;font-weight:500;vertical-align:middle;">Subject:</td>
                        <td style="padding:6px 0;font-size:14px;font-weight:700;color:#0f172a;vertical-align:middle;">
                          ${safeSubject}
                          <span style="display:inline-block;margin-left:8px;padding:2px 9px;border-radius:999px;background-color:#ede9fe;color:#6d28d9;font-size:11px;font-weight:700;vertical-align:middle;">${safeProjectType}</span>
                        </td>
                      </tr>
                      <tr>
                        <td colspan="2" style="padding:10px 0 8px;font-size:13.5px;color:#475569;font-weight:500;">
                          Message:
                        </td>
                      </tr>
                      <tr>
                        <td colspan="2" style="background-color:#f1effc;border-radius:12px;padding:16px 18px;border:1px solid #e9d5ff;">
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                            <tr>
                              <td style="width:28px;vertical-align:top;font-size:24px;line-height:1;font-weight:800;color:#7c3aed;">&ldquo;</td>
                              <td style="font-size:13.5px;line-height:1.65;color:#1e293b;">
                                ${safeMessage}
                              </td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 4. DUAL PILL CTA BUTTONS ROW -->
          <tr>
            <td align="center" style="padding:0 26px 20px;">
              <table role="presentation" cellspacing="0" cellpadding="0" align="center">
                <tr>
                  <td style="padding:0 6px;">
                    <a href="${replyHref}" style="display:inline-block;padding:12px 26px;border-radius:999px;background:linear-gradient(135deg,#7c3aed 0%,#5b21b6 100%);color:#ffffff;font-size:13.5px;font-weight:700;text-decoration:none;box-shadow:0 8px 20px rgba(109,40,217,0.28);">
                      &#128172;&nbsp; Reply to Message &rsaquo;
                    </a>
                  </td>
                  <td style="padding:0 6px;">
                    <a href="${cleanUrl}" target="_blank" rel="noreferrer" style="display:inline-block;padding:11px 24px;border-radius:999px;background-color:#ffffff;border:1.5px solid #7c3aed;color:#4c1d95;font-size:13.5px;font-weight:700;text-decoration:none;">
                      &#8599;&nbsp; View Your Portfolio
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 5. GENUINE INTEREST SHIELD BANNER -->
          <tr>
            <td style="padding:0 26px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f2fc;border:1px solid #ede9fe;border-radius:14px;padding:14px 18px;">
                <tr>
                  <td style="width:44px;vertical-align:middle;">
                    <img src="cid:shield-check" alt="Verified Interest" width="32" height="32" style="width:32px;height:32px;display:block;border:0;" />
                  </td>
                  <td style="vertical-align:middle;">
                    <div style="font-size:13.5px;font-weight:800;color:#0f172a;">Your portfolio is receiving genuine interest!</div>
                    <div style="font-size:12.5px;color:#475569;margin-top:2px;">Keep building. The right opportunities will find you. &#128156;</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 6. FOOTER SOCIAL CIRCLES & SIGNATURE WITH SOFT LAVENDER BASE -->
          <tr>
            <td align="center" style="padding:18px 26px 26px;border-top:1px solid #f1f5f9;background:linear-gradient(180deg,#ffffff 0%,#f5f3ff 65%,#e0e7ff 100%);">
              ${buildSocialRowHtml(cleanUrl)}
              <div style="margin-top:14px;font-size:13px;font-weight:600;color:#1e293b;">
                Thanks for being awesome! &#128640;
              </div>
              <div style="margin-top:4px;font-size:12px;color:#64748b;">
                &mdash; Sairam | Portfolio Owner
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function buildSenderAutoReplyHtml({ name, subject, projectType, message, portfolioUrl }) {
  const firstName = escapeHtml(String(name).trim().split(/\s+/)[0] || 'there')
  const safeSubject = escapeHtml(subject)
  const safeProjectType = escapeHtml(projectType)
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />')
  const cleanUrl = escapeHtml(portfolioUrl).replace(/\/$/, '')

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Message Received — Sairam.dev</title>
</head>
<body style="margin:0;padding:0;background-color:#edeef7;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#edeef7;padding:26px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:22px;overflow:hidden;border:1px solid #e2e8f0;box-shadow:0 18px 46px rgba(79,70,229,0.1);">

          <!-- Top White Brand Bar -->
          <tr>
            <td style="padding:22px 28px 10px;background-color:#ffffff;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding-right:10px;vertical-align:middle;">
                          <img src="cid:brand-s-logo" alt="Sairam.dev Logo" width="36" height="36" style="width:36px;height:36px;display:block;border:0;" />
                        </td>
                        <td style="vertical-align:middle;">
                          <div style="font-size:19px;font-weight:800;color:#0f172a;letter-spacing:-0.02em;line-height:1.15;">
                            Sairam<span style="color:#4f46e5;">.dev</span>
                          </div>
                          <div style="font-size:11px;color:#64748b;font-weight:500;margin-top:2px;">
                            Build &bull; Code &bull; Innovate
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#ecfdf5;border:1px solid #a7f3d0;color:#047857;font-size:11.5px;font-weight:700;">
                      &#10003;&nbsp; Message Received
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero Greeting -->
          <tr>
            <td style="padding:18px 28px 18px;background:radial-gradient(circle at 80% 45%,rgba(221,214,254,0.34) 0%,rgba(255,255,255,0) 68%);">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="vertical-align:middle;width:58%;padding-right:8px;">
                    <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#ede9fe;border:1px solid #ddd6fe;color:#5b21b6;font-size:11.5px;font-weight:700;margin-bottom:14px;">
                      &#9993;&nbsp; Inquiry Confirmation
                    </span>
                    <h1 style="margin:0 0 6px;font-size:27px;line-height:1.15;font-weight:800;color:#0f172a;">
                      Hi ${firstName}! &#128075;
                    </h1>
                    <h2 style="margin:0 0 12px;font-size:22px;line-height:1.25;font-weight:800;color:#0f172a;">
                      <span style="color:#7c3aed;border-bottom:3px solid #a78bfa;padding-bottom:1px;">Thank you</span> for reaching out!
                    </h2>
                    <p style="margin:0;font-size:13.5px;line-height:1.58;color:#475569;">
                      I&apos;ve received your message and will review it and reply as soon as possible.
                    </p>
                  </td>
                  <td align="right" style="vertical-align:middle;width:42%;">
                    <img src="cid:hero-confirm" alt="Confirmation Envelope" width="195" style="width:195px;max-width:100%;height:auto;display:block;border:0;" />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Summary Card -->
          <tr>
            <td style="padding:0 26px 20px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#fcfbff;border:1px solid #e2e8f0;border-radius:16px;padding:20px 22px;box-shadow:0 6px 22px rgba(15,23,42,0.04);">
                <tr>
                  <td style="padding-bottom:12px;font-size:15px;font-weight:800;color:#0f172a;">
                    &#10003;&nbsp; Summary of Your Message
                  </td>
                </tr>
                <tr>
                  <td>
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="width:105px;padding:5px 8px 5px 0;font-size:13px;color:#475569;font-weight:500;">Subject:</td>
                        <td style="padding:5px 0;font-size:14px;font-weight:700;color:#0f172a;">${safeSubject}</td>
                      </tr>
                      <tr>
                        <td style="width:105px;padding:5px 8px 10px 0;font-size:13px;color:#475569;font-weight:500;">Project Type:</td>
                        <td style="padding:5px 0 10px;">
                          <span style="display:inline-block;padding:2px 10px;border-radius:999px;background-color:#ede9fe;color:#6d28d9;font-size:11.5px;font-weight:700;">${safeProjectType}</span>
                        </td>
                      </tr>
                      <tr>
                        <td colspan="2" style="background-color:#f1effc;border-radius:12px;padding:14px 16px;border:1px solid #e9d5ff;">
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                            <tr>
                              <td style="width:26px;vertical-align:top;font-size:22px;line-height:1;font-weight:800;color:#7c3aed;">&ldquo;</td>
                              <td style="font-size:13.5px;line-height:1.62;color:#1e293b;">${safeMessage}</td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Dual Action Buttons -->
          <tr>
            <td align="center" style="padding:0 26px 20px;">
              <table role="presentation" cellspacing="0" cellpadding="0" align="center">
                <tr>
                  <td style="padding:0 6px;">
                    <a href="${cleanUrl}" target="_blank" rel="noreferrer" style="display:inline-block;padding:12px 24px;border-radius:999px;background:linear-gradient(135deg,#7c3aed 0%,#5b21b6 100%);color:#ffffff;font-size:13.5px;font-weight:700;text-decoration:none;box-shadow:0 8px 20px rgba(109,40,217,0.28);">
                      Visit My Portfolio &rsaquo;
                    </a>
                  </td>
                  <td style="padding:0 6px;">
                    <a href="${GITHUB_URL}" target="_blank" rel="noreferrer" style="display:inline-block;padding:11px 24px;border-radius:999px;background-color:#ffffff;border:1.5px solid #7c3aed;color:#4c1d95;font-size:13.5px;font-weight:700;text-decoration:none;">
                      Explore GitHub &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Shield Note -->
          <tr>
            <td style="padding:0 26px 24px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#f4f2fc;border:1px solid #ede9fe;border-radius:14px;padding:14px 18px;">
                <tr>
                  <td style="width:44px;vertical-align:middle;">
                    <img src="cid:shield-check" alt="Fast Response" width="32" height="32" style="width:32px;height:32px;display:block;border:0;" />
                  </td>
                  <td style="vertical-align:middle;">
                    <div style="font-size:13.5px;font-weight:800;color:#0f172a;">I typically respond within 24 hours.</div>
                    <div style="font-size:12.5px;color:#475569;margin-top:2px;">Feel free to explore my live demos &amp; LinkedIn in the meantime! &#128156;</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td align="center" style="padding:18px 26px 26px;border-top:1px solid #f1f5f9;background:linear-gradient(180deg,#ffffff 0%,#f5f3ff 65%,#e0e7ff 100%);">
              ${buildSocialRowHtml(cleanUrl)}
              <div style="margin-top:14px;font-size:13px;font-weight:600;color:#1e293b;">
                Let&apos;s turn great ideas into reality! &#128640;
              </div>
              <div style="margin-top:4px;font-size:12px;color:#64748b;">
                &mdash; Sairam Muttukuru | Full-Stack Developer
              </div>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    return sendJson(res, 200, { ok: true })
  }

  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed. Use POST.' })
  }

  try {
    const body = await readJsonBody(req)
    const name = String(body.name || '').trim()
    const email = String(body.email || '').trim()
    const subject = String(body.subject || '').trim()
    const projectType = String(body.projectType || 'Full-Stack Development').trim()
    const message = String(body.message || '').trim()

    if (!name || !email || !subject || !message) {
      return sendJson(res, 400, { error: 'Please fill in your name, email, subject, and message.' })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return sendJson(res, 400, { error: 'Please enter a valid email address.' })
    }

    const gmailUser = String(process.env.GMAIL_USER || process.env.EMAIL_USER || OWNER_EMAIL_DEFAULT).trim()
    const gmailPass = String(process.env.GMAIL_APP_PASSWORD || process.env.EMAIL_PASS || '')
      .replace(/\s+/g, '')
      .replace(/^["']|["']$/g, '')
      .trim()
    const ownerInbox = String(process.env.OWNER_EMAIL || gmailUser).trim()

    if (!gmailPass) {
      return sendJson(res, 500, {
        error: 'Email service is not configured yet. Set GMAIL_USER and GMAIL_APP_PASSWORD in your environment variables.'
      })
    }

    const hostHeader = req.headers?.host
    const proto = req.headers?.['x-forwarded-proto'] || (hostHeader?.includes('localhost') ? 'http' : 'https')
    const inferredOrigin = hostHeader ? `${proto}://${hostHeader}` : 'https://sairam-portfolio-latest.vercel.app'
    const portfolioUrl = process.env.PORTFOLIO_URL || req.headers?.origin || inferredOrigin

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass
      }
    })

    const sharedSocialAttachments = [
      {
        filename: 'brand-s-logo.png',
        content: Buffer.from(BRAND_S_LOGO_B64, 'base64'),
        cid: 'brand-s-logo',
        contentDisposition: 'inline'
      },
      {
        filename: 'shield-check.png',
        content: Buffer.from(SHIELD_CHECK_B64, 'base64'),
        cid: 'shield-check',
        contentDisposition: 'inline'
      },
      {
        filename: 'social-github.png',
        content: Buffer.from(SOCIAL_GITHUB_B64, 'base64'),
        cid: 'social-github',
        contentDisposition: 'inline'
      },
      {
        filename: 'social-linkedin.png',
        content: Buffer.from(SOCIAL_LINKEDIN_B64, 'base64'),
        cid: 'social-linkedin',
        contentDisposition: 'inline'
      },
      {
        filename: 'social-web.png',
        content: Buffer.from(SOCIAL_WEB_B64, 'base64'),
        cid: 'social-web',
        contentDisposition: 'inline'
      }
    ]

    const ownerMail = {
      from: `"Sairam.dev Portfolio" <${gmailUser}>`,
      to: ownerInbox,
      replyTo: `"${name}" <${email}>`,
      subject: `[Sairam.dev] ${subject} — from ${name}`,
      text: `Hey Sairam! Someone wants to connect with you.\nFrom: ${name} (${email})\nSubject: ${subject} (${projectType})\n\nMessage:\n${message}`,
      html: buildOwnerInquiryHtml({ name, email, subject, projectType, message, portfolioUrl }),
      attachments: [
        ...sharedSocialAttachments,
        {
          filename: 'hero-connect-dev.png',
          content: Buffer.from(HERO_CONNECT_DEV_B64, 'base64'),
          cid: 'hero-connect-dev',
          contentDisposition: 'inline'
        },
        {
          filename: 'badge-user.png',
          content: Buffer.from(BADGE_USER_B64, 'base64'),
          cid: 'badge-user',
          contentDisposition: 'inline'
        }
      ]
    }

    const senderAutoReply = {
      from: `"Sairam Muttukuru" <${gmailUser}>`,
      to: email,
      replyTo: ownerInbox,
      subject: `Thanks for reaching out, ${name.split(/\s+/)[0]}! — Sairam.dev`,
      text: `Hi ${name},\n\nThank you for reaching out! I've received your message ("${subject}") and will reply as soon as possible.\n\nYour message:\n"${message}"\n\n— Sairam Muttukuru | Full-Stack Developer`,
      html: buildSenderAutoReplyHtml({ name, subject, projectType, message, portfolioUrl }),
      attachments: [
        ...sharedSocialAttachments,
        {
          filename: 'hero-confirm.png',
          content: Buffer.from(HERO_CONFIRM_PNG_B64, 'base64'),
          cid: 'hero-confirm',
          contentDisposition: 'inline'
        }
      ]
    }

    await Promise.all([
      transporter.sendMail(ownerMail),
      transporter.sendMail(senderAutoReply)
    ])

    return sendJson(res, 200, {
      ok: true,
      message: 'Message delivered! A confirmation email has also been sent to your inbox.'
    })
  } catch (err) {
    console.error('[contact-api] Failed to send email:', err)
    const msg =
      err?.code === 'EAUTH'
        ? 'Gmail authentication failed. Please verify GMAIL_USER and GMAIL_APP_PASSWORD in .env / Vercel.'
        : 'Unable to send email right now. Please try again or email sairammuttukuru@gmail.com directly.'
    return sendJson(res, 500, { error: msg })
  }
}
