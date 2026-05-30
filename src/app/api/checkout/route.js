import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export async function POST(request) {
  const { name, email } = await request.json();

  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    mode: "payment",
    customer_email: email || undefined,
    line_items: [
      {
        price_data: {
          currency: "gbp",
          unit_amount: 2700, // £27.00
          product_data: {
            name: "Leadership Reflection Experience",
            description: "Lead Without Losing Yourself — monthly reflection experience",
          },
        },
        quantity: 1,
      },
    ],
    metadata: { name: name || "", email: email || "" },
    success_url: `${baseUrl}/payment/success`,
    cancel_url: `${baseUrl}/payment/cancel`,
  });

  return Response.json({ url: session.url });
}
