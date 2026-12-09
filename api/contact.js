import nodemailer from 'nodemailer'
import {
  HERO_INQUIRY_PNG_B64,
  HERO_CONFIRM_PNG_B64,
  AVATAR_USER_PNG_B64
} from './emailAssets.js'

const OWNER_EMAIL_DEFAULT = 'sairammuttukuru@gmail.com'

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function formatIstTimestamp(date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    }).formatToParts(date)

    const get = (t) => parts.find((p) => p.type === t)?.value || ''
    return `${get('day')} ${get('month')} ${get('year')} • ${get('hour')}:${get('minute')} ${get('dayPeriod').toUpperCase()}`
  } catch {
    return date.toUTCString()
  }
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

function buildOwnerInquiryHtml({ name, email, subject, projectType, message, portfolioUrl, receivedAt }) {
  const safeName = escapeHtml(name)
  const safeEmail = escapeHtml(email)
  const safeSubject = escapeHtml(subject)
  const safeProjectType = escapeHtml(projectType)
  const safeMessage = escapeHtml(message).replace(/\n/g, '<br />')
  const safeUrl = escapeHtml(portfolioUrl)
  const displayDomain = safeUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')
  const replyHref = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(`Re: ${subject}`)}`

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Portfolio Inquiry — SairamDev</title>
</head>
<body style="margin:0;padding:0;background-color:#ede9fe;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#ede9fe;background-image:linear-gradient(160deg,#ede9fe 0%,#f5f3ff 50%,#e0e7ff 100%);padding:26px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="620" cellspacing="0" cellpadding="0" style="max-width:620px;width:100%;background-color:#faf8ff;border-radius:22px;overflow:hidden;border:1px solid #ddd6fe;box-shadow:0 20px 48px rgba(76,29,149,0.14);">

          <!-- 1. TOP DARK OBSIDIAN HEADER BAR -->
          <tr>
            <td style="padding:16px 26px;background:linear-gradient(115deg,#090b14 0%,#161032 65%,#22114a 100%);border-bottom:2px solid #7c3aed;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding-right:10px;vertical-align:middle;font-family:Consolas,monospace;font-size:21px;font-weight:800;color:#8b5cf6;">
                          &lt;/&gt;
                        </td>
                        <td style="vertical-align:middle;">
                          <div style="font-size:18px;font-weight:800;color:#ffffff;letter-spacing:-0.02em;line-height:1.1;">
                            Sairam<span style="color:#a78bfa;">Dev</span>
                          </div>
                          <div style="font-size:11px;color:#cbd5e1;margin-top:2px;">Full-Stack Developer</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:6px 14px;border-radius:999px;background-color:rgba(15,23,42,0.88);border:1px solid rgba(167,139,250,0.45);color:#f8fafc;font-size:12px;font-weight:700;">
                      <span style="color:#22c55e;font-size:13px;vertical-align:middle;">&#9679;</span>&nbsp; New Inquiry
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 2. HERO BANNER WITH EMBEDDED ILLUSTRATION -->
          <tr>
            <td style="padding:26px 26px 18px;background:radial-gradient(circle at 82% 35%,rgba(196,181,253,0.34) 0%,rgba(250,248,255,0) 65%);">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="vertical-align:middle;width:58%;padding-right:10px;">
                    <span style="display:inline-block;padding:5px 12px;border-radius:999px;background-color:#ede9fe;border:1px solid #ddd6fe;color:#5b21b6;font-size:11.5px;font-weight:700;margin-bottom:12px;">
                      &#10022;&nbsp; New Project Inquiry
                    </span>
                    <h1 style="margin:0 0 10px;font-size:27px;line-height:1.18;font-weight:800;color:#0f172a;letter-spacing:-0.025em;">
                      Someone wants to <span style="color:#7c3aed;">connect</span> with you!
                    </h1>
                    <p style="margin:0 0 10px;font-size:13.5px;line-height:1.55;color:#475569;">
                      You&apos;ve received a new message directly through your portfolio contact form.
                    </p>
                    <div style="width:110px;height:3px;border-radius:99px;background:linear-gradient(90deg,#7c3aed 0%,#c4b5fd 100%);"></div>
                  </td>
                  <td align="right" style="vertical-align:middle;width:42%;">
                    <img src="cid:hero-inquiry" alt="Portfolio Inquiry Illustration" width="220" style="width:220px;max-width:100%;height:auto;display:block;border:0;" />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 3. INQUIRY DETAILS CARD -->
          <tr>
            <td style="padding:0 24px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#ffffff;border:1px solid #e9d5ff;border-radius:16px;box-shadow:0 6px 20px rgba(109,40,217,0.06);">
                <!-- Card Header Bar -->
                <tr>
                  <td style="padding:14px 18px 12px;border-bottom:1px solid #f1f5f9;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td align="left" style="vertical-align:middle;">
                          <span style="display:inline-block;padding:5px 13px;border-radius:999px;background-color:#f3e8ff;color:#4c1d95;font-size:13px;font-weight:800;">
                            &#128100;&nbsp; Inquiry Details
                          </span>
                        </td>
                        <td align="right" style="vertical-align:middle;font-size:11.5px;color:#475569;font-weight:600;">
                          &#128197;&nbsp; Received on: <span style="color:#1e293b;">${escapeHtml(receivedAt)}</span>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Card Split Content -->
                <tr>
                  <td style="padding:16px 18px 18px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <!-- Left Sender Column -->
                        <td style="width:48%;vertical-align:middle;padding-right:14px;border-right:1px solid #e2e8f0;">
                          <table role="presentation" cellspacing="0" cellpadding="0">
                            <tr>
                              <td style="padding-right:12px;vertical-align:middle;">
                                <img src="cid:avatar-user" alt="Sender Avatar" width="52" height="52" style="width:52px;height:52px;border-radius:50%;display:block;border:0;" />
                              </td>
                              <td style="vertical-align:middle;">
                                <div style="font-size:15px;font-weight:800;color:#0f172a;line-height:1.25;">${safeName}</div>
                                <div style="margin-top:4px;font-size:12.5px;color:#5b21b6;font-weight:600;word-break:break-word;">
                                  &#9993;&nbsp; <a href="mailto:${safeEmail}" style="color:#5b21b6;text-decoration:underline;">${safeEmail}</a>
                                </div>
                              </td>
                            </tr>
                          </table>
                        </td>

                        <!-- Right Metadata Column -->
                        <td style="width:52%;vertical-align:middle;padding-left:16px;">
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                            <tr>
                              <td style="padding:3px 0;font-size:12.5px;font-weight:700;color:#475569;width:96px;vertical-align:top;">
                                &#128188;&nbsp; Subject
                              </td>
                              <td style="padding:3px 0;font-size:13px;font-weight:700;color:#0f172a;vertical-align:top;">
                                :&nbsp; ${safeSubject}
                              </td>
                            </tr>
                            <tr>
                              <td style="padding:6px 0 0;font-size:12.5px;font-weight:700;color:#475569;width:96px;vertical-align:top;">
                                &#128218;&nbsp; Project Type
                              </td>
                              <td style="padding:6px 0 0;font-size:12.5px;font-weight:700;color:#6d28d9;vertical-align:top;">
                                :&nbsp; ${safeProjectType}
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

          <!-- 4. MESSAGE CARD -->
          <tr>
            <td style="padding:0 24px 20px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#ffffff;border:1px solid #e9d5ff;border-radius:16px;box-shadow:0 6px 20px rgba(109,40,217,0.06);">
                <tr>
                  <td style="padding:14px 18px 10px;">
                    <span style="display:inline-block;padding:5px 13px;border-radius:999px;background-color:#f3e8ff;color:#4c1d95;font-size:13px;font-weight:800;">
                      &#128172;&nbsp; Message
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding:0 18px 18px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="width:74%;vertical-align:middle;background-color:#f6f4ff;border:1px solid #ede9fe;border-radius:12px;padding:14px 16px;">
                          <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                            <tr>
                              <td style="width:24px;vertical-align:top;font-size:22px;line-height:1;font-weight:800;color:#a78bfa;">&ldquo;</td>
                              <td style="font-size:13.5px;line-height:1.6;color:#1e293b;">${safeMessage}</td>
                            </tr>
                          </table>
                        </td>
                        <td align="center" style="width:26%;vertical-align:middle;padding-left:12px;">
                          <div style="font-family:Georgia,'Times New Roman',serif;font-style:italic;font-weight:700;font-size:15px;line-height:1.25;color:#5b21b6;transform:rotate(-5deg);">
                            Let&apos;s<br/>Build Something<br/>Amazing!
                          </div>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 5. REPLY CTA BUTTON & NOTE -->
          <tr>
            <td align="center" style="padding:0 24px 22px;">
              <a href="${replyHref}" style="display:inline-block;padding:13px 32px;border-radius:999px;background:linear-gradient(135deg,#7c3aed 0%,#4f46e5 100%);color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;box-shadow:0 10px 24px rgba(109,40,217,0.34);">
                &#8617;&nbsp; Reply to this Inquiry
              </a>
              <div style="margin-top:12px;font-size:12px;color:#475569;">
                &#9432;&nbsp; This inquiry was received from your portfolio contact form.
              </div>
            </td>
          </tr>

          <!-- 6. DARK OBSIDIAN FOOTER PILL BANNER -->
          <tr>
            <td style="padding:0 18px 14px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:linear-gradient(115deg,#090b14 0%,#161032 65%,#22114a 100%);border-radius:14px;padding:14px 20px;">
                <tr>
                  <td align="left" style="vertical-align:middle;width:36%;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding-right:8px;vertical-align:middle;font-family:Consolas,monospace;font-size:17px;font-weight:800;color:#8b5cf6;">
                          &lt;/&gt;
                        </td>
                        <td style="vertical-align:middle;">
                          <div style="font-size:14px;font-weight:800;color:#ffffff;">
                            Sairam<span style="color:#a78bfa;">Dev</span>
                          </div>
                          <div style="font-size:10.5px;color:#cbd5e1;">Full-Stack Developer</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="center" style="vertical-align:middle;width:38%;font-size:12px;font-style:italic;color:#e2e8f0;border-left:1px solid rgba(255,255,255,0.16);padding:0 10px;">
                    Let&apos;s turn ideas into reality &#10024;
                  </td>
                  <td align="right" style="vertical-align:middle;width:26%;font-size:11.5px;font-weight:700;">
                    <a href="https://github.com/sairammuttukuru" style="color:#c4b5fd;text-decoration:none;margin-right:10px;">GitHub</a>
                    <a href="${safeUrl}" style="color:#c4b5fd;text-decoration:none;">Site</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- 7. BOTTOM COPYRIGHT STRIP -->
          <tr>
            <td align="center" style="padding:0 24px 18px;font-size:11.5px;color:#475569;">
              &copy; ${new Date().getFullYear()} SairamDev. All rights reserved. &nbsp;|&nbsp; Portfolio:
              <a href="${safeUrl}" style="color:#6d28d9;font-weight:700;text-decoration:underline;">${displayDomain}</a>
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
  const safeUrl = escapeHtml(portfolioUrl)
  const displayDomain = safeUrl.replace(/^https?:\/\//, '').replace(/\/$/, '')

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Thanks for reaching out — SairamDev</title>
</head>
<body style="margin:0;padding:0;background-color:#ede9fe;font-family:'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#ede9fe;background-image:linear-gradient(160deg,#ede9fe 0%,#f5f3ff 50%,#e0e7ff 100%);padding:26px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" width="620" cellspacing="0" cellpadding="0" style="max-width:620px;width:100%;background-color:#faf8ff;border-radius:22px;overflow:hidden;border:1px solid #ddd6fe;box-shadow:0 20px 48px rgba(76,29,149,0.14);">

          <!-- Top Header Bar -->
          <tr>
            <td style="padding:16px 26px;background:linear-gradient(115deg,#090b14 0%,#161032 65%,#22114a 100%);border-bottom:2px solid #7c3aed;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <table role="presentation" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="padding-right:10px;vertical-align:middle;font-family:Consolas,monospace;font-size:21px;font-weight:800;color:#8b5cf6;">
                          &lt;/&gt;
                        </td>
                        <td style="vertical-align:middle;">
                          <div style="font-size:18px;font-weight:800;color:#ffffff;letter-spacing:-0.02em;line-height:1.1;">
                            Sairam<span style="color:#a78bfa;">Dev</span>
                          </div>
                          <div style="font-size:11px;color:#cbd5e1;margin-top:2px;">Full-Stack Developer</div>
                        </td>
                      </tr>
                    </table>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block;padding:6px 14px;border-radius:999px;background-color:rgba(16,185,129,0.18);border:1px solid rgba(52,211,153,0.5);color:#6ee7b7;font-size:12px;font-weight:700;">
                      Message Received &#10003;
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Hero Greeting + Check Envelope -->
          <tr>
            <td style="padding:26px 26px 16px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                <tr>
                  <td align="left" style="vertical-align:middle;width:60%;padding-right:10px;">
                    <h1 style="margin:0 0 10px;font-size:27px;line-height:1.2;font-weight:800;color:#0f172a;">
                      Hi <span style="color:#7c3aed;">${firstName}</span>,<br/>Thank you for reaching out!
                    </h1>
                    <p style="margin:0;font-size:13.5px;line-height:1.6;color:#475569;">
                      I&apos;ve received your message and I&apos;ll get back to you as soon as possible.
                    </p>
                  </td>
                  <td align="right" style="vertical-align:middle;width:40%;">
                    <img src="cid:hero-confirm" alt="Message Received Confirmation" width="190" style="width:190px;max-width:100%;height:auto;display:block;border:0;" />
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Summary Card -->
          <tr>
            <td style="padding:0 24px 18px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background-color:#ffffff;border:1px solid #e9d5ff;border-radius:16px;padding:18px 20px;box-shadow:0 6px 20px rgba(109,40,217,0.06);">
                <tr>
                  <td style="padding-bottom:12px;border-bottom:1px solid #f1f5f9;">
                    <span style="display:inline-block;padding:5px 13px;border-radius:999px;background-color:#f3e8ff;color:#4c1d95;font-size:13px;font-weight:800;">
                      &#10003;&nbsp; Here&apos;s a quick summary of your message:
                    </span>
                  </td>
                </tr>
                <tr>
                  <td style="padding-top:12px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0">
                      <tr>
                        <td style="width:115px;padding:4px 8px 6px 0;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">Subject</td>
                        <td style="padding:4px 0 6px;font-size:13.5px;font-weight:700;color:#0f172a;">${safeSubject}</td>
                      </tr>
                      <tr>
                        <td style="width:115px;padding:4px 8px 10px 0;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">Project Type</td>
                        <td style="padding:4px 0 10px;font-size:13px;font-weight:700;color:#6d28d9;">${safeProjectType}</td>
                      </tr>
                      <tr>
                        <td style="width:115px;padding:4px 8px 0 0;font-size:13px;font-weight:700;color:#475569;vertical-align:top;">Your Message</td>
                        <td style="padding:10px 14px;font-size:13px;line-height:1.6;color:#1e293b;background-color:#f6f4ff;border-left:3.5px solid #7c3aed;border-radius:8px;">
                          &ldquo;${safeMessage}&rdquo;
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- What Happens Next -->
          <tr>
            <td style="padding:0 26px 22px;">
              <h2 style="margin:0 0 8px;font-size:16px;font-weight:800;color:#0f172a;">&#128640;&nbsp; What Happens Next?</h2>
              <p style="margin:0 0 18px;font-size:13.5px;line-height:1.6;color:#475569;">
                I&apos;ll review your inquiry and get back to you soon (typically within 24 hours). In the meantime, feel free to explore my portfolio and project architectures.
              </p>
              <table role="presentation" cellspacing="0" cellpadding="0" align="center">
                <tr>
                  <td align="center">
                    <a href="${safeUrl}" style="display:inline-block;padding:12px 28px;border-radius:999px;background:linear-gradient(135deg,#7c3aed 0%,#4f46e5 100%);color:#ffffff;font-size:14px;font-weight:800;text-decoration:none;box-shadow:0 10px 24px rgba(109,40,217,0.3);">
                      Visit My Portfolio &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Sign-Off Bar -->
          <tr>
            <td style="padding:0 18px 14px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:linear-gradient(115deg,#090b14 0%,#161032 65%,#22114a 100%);border-radius:14px;padding:16px 20px;">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <div style="font-style:italic;color:#c4b5fd;font-size:12px;margin-bottom:4px;">Let&apos;s turn great ideas into reality!</div>
                    <div style="color:#ffffff;font-weight:800;font-size:14px;">Sairam Muttukuru</div>
                    <div style="color:#cbd5e1;font-size:11px;">Full-Stack Developer</div>
                  </td>
                  <td align="right" style="vertical-align:middle;font-size:11.5px;font-weight:700;">
                    <a href="https://github.com/sairammuttukuru" style="color:#c4b5fd;text-decoration:none;margin-right:10px;">GitHub</a>
                    <a href="${safeUrl}" style="color:#c4b5fd;text-decoration:none;">Portfolio</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Bottom Copyright Strip -->
          <tr>
            <td align="center" style="padding:0 24px 18px;font-size:11.5px;color:#475569;">
              &copy; ${new Date().getFullYear()} SairamDev. All rights reserved. &nbsp;|&nbsp; Portfolio:
              <a href="${safeUrl}" style="color:#6d28d9;font-weight:700;text-decoration:underline;">${displayDomain}</a>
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
    const inferredOrigin = hostHeader ? `${proto}://${hostHeader}` : 'https://sairamdev.vercel.app'
    const portfolioUrl = process.env.PORTFOLIO_URL || req.headers?.origin || inferredOrigin
    const receivedAt = formatIstTimestamp(new Date())

    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: gmailUser,
        pass: gmailPass
      }
    })

    const ownerMail = {
      from: `"SairamDev Portfolio" <${gmailUser}>`,
      to: ownerInbox,
      replyTo: `"${name}" <${email}>`,
      subject: `[Portfolio Inquiry] ${subject} — from ${name}`,
      text: `New Portfolio Inquiry\nReceived on: ${receivedAt}\nFrom: ${name} (${email})\nSubject: ${subject}\nProject Type: ${projectType}\n\nMessage:\n${message}`,
      html: buildOwnerInquiryHtml({ name, email, subject, projectType, message, portfolioUrl, receivedAt }),
      attachments: [
        {
          filename: 'hero-inquiry.png',
          content: Buffer.from(HERO_INQUIRY_PNG_B64, 'base64'),
          cid: 'hero-inquiry',
          contentDisposition: 'inline'
        },
        {
          filename: 'avatar-user.png',
          content: Buffer.from(AVATAR_USER_PNG_B64, 'base64'),
          cid: 'avatar-user',
          contentDisposition: 'inline'
        }
      ]
    }

    const senderAutoReply = {
      from: `"Sairam Muttukuru" <${gmailUser}>`,
      to: email,
      replyTo: ownerInbox,
      subject: `Thanks for reaching out, ${name.split(/\s+/)[0]}! — SairamDev`,
      text: `Hi ${name},\n\nThank you for reaching out! I've received your message ("${subject}") and will reply as soon as possible.\n\nYour message:\n"${message}"\n\nBest regards,\nSairam Muttukuru\nFull-Stack Developer`,
      html: buildSenderAutoReplyHtml({ name, subject, projectType, message, portfolioUrl }),
      attachments: [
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
