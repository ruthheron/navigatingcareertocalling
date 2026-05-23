import Link from "next/link";

export const metadata = {
  title: "Payment Confirmed — Lead Without Losing Yourself",
};

export default function PaymentSuccessPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md text-center space-y-8">
        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-secondary/10 flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-3xl text-secondary">check_circle</span>
        </div>

        {/* Heading */}
        <div className="space-y-3">
          <h1 className="font-headline-lg text-2xl md:text-3xl text-primary font-bold">
            You&apos;re in. Welcome.
          </h1>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
            Your payment is confirmed. Here is your link to Join.
          </p>
        </div>

        {/* Calendar CTA */}
        <a
          href="https://calendar.app.google/L3SjAfznoBVVFs4h9"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-accent-gold text-white py-4 px-8 rounded-xl font-label-md text-sm hover:bg-[#a6824a] transition-all shadow-md"
        >
          <span className="material-symbols-outlined text-sm">calendar_month</span>
          Book Your Session
        </a>

        {/* Sub copy */}
        <p className="font-body-md text-xs text-on-surface-variant/60 leading-relaxed max-w-xs mx-auto">
          Lead Without Losing Yourself — a monthly reflection experience for leaders reconnecting with identity, purpose, and sustainable leadership.
        </p>

        <Link
          href="/"
          className="inline-block text-sm text-on-surface-variant hover:text-primary transition-colors font-label-md"
        >
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
