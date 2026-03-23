import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const { message, response } = await req.json();

  if (!response) {
    return NextResponse.json({ error: "Missing fields" }, { status: 400 });
  }

  const emoji = response === "yes" ? "🌸 YES" : "💕 Maybe later";
  console.log(`📬 Response: ${emoji} — ${message}`);

  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD;
  const notifyEmail = process.env.NOTIFY_EMAIL || gmailUser;

  if (gmailUser && gmailPass) {
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: { user: gmailUser, pass: gmailPass },
      });

      await transporter.sendMail({
        from: `"Maid of Honor App" <${gmailUser}>`,
        to: notifyEmail,
        subject: response === "yes" ? `🌸 SHE SAID YES!` : `💕 She needs to think about it`,
        html: `
          <div style="font-family:Georgia,serif;max-width:500px;margin:0 auto;padding:32px;background:#FBF5F0;border-radius:12px;">
            <h2 style="color:#5C3447;font-style:italic;text-align:center;">
              ${response === "yes" ? "She said YES! 🌸" : "A new response arrived 💕"}
            </h2>
            <p style="color:#7A4E63;text-align:center;font-size:1.1rem;">
              <span style="font-size:1.4rem;color:#C9879A;">${emoji}</span>
            </p>
            ${message ? `
            <p style="color:#7A4E63;font-size:1rem;margin-top:20px;padding:16px;background:white;border-radius:8px;border-left:3px solid #C9879A;font-style:italic;">
              "${message}"
            </p>` : ""}
            <p style="color:#C9879A;text-align:center;font-size:0.85rem;margin-top:24px;">
              ${new Date().toLocaleString()}
            </p>
          </div>
        `,
      });
    } catch (err) {
      console.error("Email error:", err);
    }
  } else {
    console.log("⚠️  Add GMAIL_USER and GMAIL_APP_PASSWORD to .env.local to receive email notifications.");
  }

  return NextResponse.json({ success: true });
}
