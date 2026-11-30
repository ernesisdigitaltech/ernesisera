import { NextRequest, NextResponse } from 'next/server';

interface SupportPayload {
  full_name?: string;
  email?: string;
  phone_whatsapp?: string | null;
  industry?: string;
  budget_tier?: string | null;
  message?: string;
}

function normalizePhoneForWa(raw?: string | null): string {
  const digits = (raw || '').replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('0') && digits.length === 11) {
    return `234${digits.slice(1)}`;
  }
  return digits;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as SupportPayload;

    if (!body.full_name || !body.email || !body.message) {
      return NextResponse.json(
        { error: 'Missing required lead fields' },
        { status: 400 }
      );
    }

    const waDigits = normalizePhoneForWa(body.phone_whatsapp);
    const waLink = waDigits ? `https://wa.me/${waDigits}` : 'Not provided';

    const summaryLines = [
      '🔔 *New Ernesisera Lead Alert*',
      '*Company:* Ernesis Digital Tech (CAC)',
      `*Name:* ${body.full_name}`,
      `*Email:* ${body.email}`,
      `*WhatsApp:* ${body.phone_whatsapp || 'Not provided'}`,
      `*Industry:* ${body.industry || 'General'}`,
      `*Package:* ${body.budget_tier || 'Not specified'}`,
      `*Quick Reply:* ${waLink}`,
      `*Message:* ${body.message}`,
    ];

    const results: { telegram?: string; email?: string } = {};

    // 1. Optional Telegram Bot notification
    const tgToken = process.env.TELEGRAM_BOT_TOKEN;
    const tgChatId = process.env.TELEGRAM_CHAT_ID;

    if (tgToken && tgChatId) {
      const tgRes = await fetch(
        `https://api.telegram.org/bot${tgToken}/sendMessage`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: tgChatId,
            text: summaryLines.join('\n'),
            parse_mode: 'Markdown',
            disable_web_page_preview: true,
          }),
        }
      );
      results.telegram = tgRes.ok ? 'sent' : `failed (${tgRes.status})`;
    }

    // 2. Optional Email notification via Resend REST API (no SDK required)
    const resendKey = process.env.RESEND_API_KEY;
    const alertToEmail = process.env.ALERT_EMAIL_TO;
    const alertFromEmail =
      process.env.ALERT_EMAIL_FROM || 'alerts@ernesisera.com';

    if (resendKey && alertToEmail) {
      const mailRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: alertFromEmail,
          to: [alertToEmail],
          subject: `New Inquiry: ${body.full_name} (${body.budget_tier || body.industry || 'Project'})`,
          text: summaryLines.join('\n').replace(/\*/g, ''),
        }),
      });
      results.email = mailRes.ok ? 'sent' : `failed (${mailRes.status})`;
    }

    return NextResponse.json({ ok: true, notifications: results });
  } catch (err) {
    console.error('Lead notification error:', err);
    return NextResponse.json(
      { error: 'Failed to dispatch alert' },
      { status: 500 }
    );
  }
}