import { NextResponse } from 'next/server';
import { Resend } from 'resend';

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phoneOrZalo, corridor, notes } = body;

    if (!name || !phoneOrZalo) {
      return NextResponse.json(
        { error: 'Principal name and secure contact are required.' },
        { status: 400 }
      );
    }

    const receiverEmail = process.env.INQUIRY_RECEIVER_EMAIL || 'luu.a.nghiem@gmail.com';

    const { data, error } = await resend.emails.send({
      from: 'Indochine Private Desk <concierge@indochineprivate.com>',
      to: [receiverEmail],
      subject: `[VIP INQUIRY] ${name} — ${corridor}`,
      html: `
        <div style="font-family: Georgia, serif; background-color: #07080A; color: #F8FAFC; padding: 32px; border: 1px solid #C5A880;">
          <p style="color: #C5A880; font-size: 11px; letter-spacing: 3px; text-transform: uppercase; margin-bottom: 4px;">Indochine Private Travel Office</p>
          <h2 style="color: #FFFFFF; font-weight: normal; margin-top: 0; border-bottom: 1px solid #222630; padding-bottom: 16px;">New Confidential Client Dispatch</h2>
          
          <table style="width: 100%; border-collapse: collapse; margin-top: 20px; font-family: Arial, sans-serif; font-size: 14px;">
            <tr>
              <td style="padding: 10px 0; color: #94A3B8; width: 160px;"><strong>Principal / Family:</strong></td>
              <td style="padding: 10px 0; color: #FFFFFF;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #94A3B8;"><strong>Phone / Zalo / WhatsApp:</strong></td>
              <td style="padding: 10px 0; color: #C5A880; font-weight: bold;">${phoneOrZalo}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #94A3B8;"><strong>Corridor / Dossier:</strong></td>
              <td style="padding: 10px 0; color: #FFFFFF;">${corridor}</td>
            </tr>
          </table>

          <div style="margin-top: 24px; padding: 16px; background-color: #0D0F12; border-left: 3px solid #C5A880; font-family: Arial, sans-serif;">
            <p style="color: #94A3B8; font-size: 12px; text-transform: uppercase; margin: 0 0 8px 0;">Preliminary Scope & Preferences:</p>
            <p style="color: #E2E8F0; font-size: 14px; line-height: 1.6; margin: 0;">${notes || 'No additional notes provided.'}</p>
          </div>
        </div>
      `,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ success: true, id: data?.id });
  } catch (err) {
    return NextResponse.json(
      { error: 'Failed to dispatch confidential inquiry.' },
      { status: 500 }
    );
  }
}