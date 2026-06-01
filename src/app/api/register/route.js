import { Resend } from "resend";
import { readFileSync } from "fs";
import { join } from "path";

const resend = new Resend(process.env.RESEND_API_KEY);

const CALENDAR_LINK = "https://calendar.app.google/QeM7fF7LtEeVZ3iE9";

export async function POST(request) {
  const { name, email } = await request.json();

  if (!name || !email) {
    return Response.json({ error: "Name and email are required." }, { status: 400 });
  }

  const workbookPath = join(process.cwd(), "public", "images", "Separate Your WHO from Your Do - Workbook.pdf");
  const workbookContent = readFileSync(workbookPath);

  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL,
    to: email,
    subject: "You're in — Lead Without Losing Yourself",
    attachments: [
      {
        filename: "Separate Your WHO from Your Do - Workbook.pdf",
        content: workbookContent,
      },
    ],
    html: `
      <div style="font-family: Georgia, serif; max-width: 560px; margin: 0 auto; color: #1b1c1b; line-height: 1.7;">
        <h1 style="color: #03100d; font-size: 28px; margin-bottom: 4px;">
          Welcome, ${name}.
        </h1>
        <p style="color: #C19A5B; font-style: italic; margin-top: 0;">
          Lead Without Losing Yourself
        </p>
        <p>
          You&apos;re registered for the <strong>Leadership Reflection Experience</strong>.
        </p>
        <p>Your free reflection workbook is attached to this email. Use the link below to join the session:</p>
        <p style="text-align: center; margin: 32px 0;">
          <a href="${CALENDAR_LINK}"
             style="background: #C19A5B; color: white; padding: 14px 32px;
                    border-radius: 8px; text-decoration: none; font-family: Arial, sans-serif;
                    font-weight: bold; font-size: 15px; display: inline-block;">
            Event Link
          </a>
        </p>
        <p style="color: #424846; font-size: 14px; font-family: Arial, sans-serif;">
          This is a reflective experience designed to help leaders reconnect
          with identity, purpose, and sustainable leadership — without losing
          themselves underneath performance and pressure.
        </p>
        <p style="color: #424846; font-size: 14px; font-family: Arial, sans-serif;">
          If you have any questions, reply to this email.
        </p>
        <p style="margin-top: 32px;">
          — Ruth Heron<br />
          <span style="color: #C19A5B; font-size: 13px; font-family: Arial, sans-serif;">
            Leadership Reimagined
          </span>
        </p>
      </div>
    `,
  });

  if (error) {
    console.error("Register email error:", error);
    return Response.json({ error: "Failed to send email." }, { status: 500 });
  }

  return Response.json({ ok: true });
}
