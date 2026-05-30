import Stripe from "stripe";
import { Resend } from "resend";
import { readFileSync } from "fs";
import { join } from "path";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
const resend = new Resend(process.env.RESEND_API_KEY);

const CALENDAR_LINK = "https://calendar.app.google/QeM7fF7LtEeVZ3iE9";

export async function POST(request) {
  const body = await request.text();
  const sig = request.headers.get("stripe-signature");

  let event;
  try {
    event = stripe.webhooks.constructEvent(
      body,
      sig,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    return Response.json({ error: `Webhook error: ${err.message}` }, { status: 400 });
  }

  if (event.type === "checkout.session.completed") {
    const session = event.data.object;
    const customerEmail = session.customer_details?.email;
    const customerName = session.customer_details?.name || "Leader";
    const amount = `£${(session.amount_total / 100).toFixed(2)}`;
    const paidAt = new Date(session.created * 1000).toLocaleString("en-GB", {
      dateStyle: "full",
      timeStyle: "short",
      timeZone: "Europe/London",
    });

    // Notify Ruth
    const { error: ruthError } = await resend.emails.send({
      from: process.env.RESEND_FROM_EMAIL,
      to: process.env.NOTIFICATION_EMAIL,
      subject: `New Payment — ${customerName} (${amount})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 560px; margin: 0 auto; color: #1b1c1b;">
          <h2 style="color: #03100d; border-bottom: 2px solid #C19A5B; padding-bottom: 8px;">
            New Payment Received
          </h2>
          <table style="width: 100%; border-collapse: collapse; margin-top: 16px;">
            <tr><td style="padding: 8px 0; color: #424846; width: 140px;">Name</td><td style="padding: 8px 0; font-weight: bold;">${customerName}</td></tr>
            <tr><td style="padding: 8px 0; color: #424846;">Email</td><td style="padding: 8px 0;"><a href="mailto:${customerEmail}">${customerEmail}</a></td></tr>
            <tr><td style="padding: 8px 0; color: #424846;">Amount</td><td style="padding: 8px 0; font-weight: bold;">${amount}</td></tr>
            <tr><td style="padding: 8px 0; color: #424846;">Product</td><td style="padding: 8px 0;">Leadership Reflection Experience</td></tr>
            <tr><td style="padding: 8px 0; color: #424846;">Paid at</td><td style="padding: 8px 0;">${paidAt}</td></tr>
            <tr><td style="padding: 8px 0; color: #424846;">Session ID</td><td style="padding: 8px 0; font-size: 12px; color: #737876;">${session.id}</td></tr>
          </table>
        </div>
      `,
    });
    if (ruthError) console.error("Ruth email error:", ruthError);

    // Confirm to customer
    const workbookPath = join(process.cwd(), "public", "images", "Separate Your WHO from Your Do - Workbook.pdf");
    const workbookContent = readFileSync(workbookPath);

    const { error: customerError } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL,
        to: customerEmail,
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
              Welcome, ${customerName}.
            </h1>
            <p style="color: #C19A5B; font-style: italic; margin-top: 0;">
              Lead Without Losing Yourself
            </p>
            <p>
              Your payment of <strong>${amount}</strong> is confirmed. We're looking
              forward to having you join the
              <strong>Leadership Reflection Experience</strong>.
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
              This is reflective event designed to help leaders reconnect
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
    if (customerError) console.error("Customer email error:", customerError);

    // Add to mailing list
    const [firstName, ...rest] = customerName.trim().split(" ");
    const { error: contactError } = await resend.contacts.create({
      email: customerEmail,
      firstName: firstName || undefined,
      lastName: rest.join(" ") || undefined,
      unsubscribed: false,
      audienceId: process.env.RESEND_AUDIENCE_ID,
    });
    if (contactError) console.error("Contact error:", contactError);
  }

  return Response.json({ received: true });
}
