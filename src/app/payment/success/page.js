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
            Your payment is confirmed. Use the link below to join the event and check your email for confirmation.
          </p>
        </div>

        {/* Calendar CTA */}
        <a
          href="https://calendar.app.google/QeM7fF7LtEeVZ3iE9"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-[#c28b4e] text-white py-4 px-8 rounded-xl font-label-md text-sm hover:bg-[#a6763e] transition-all shadow-md"
        >
          <span className="material-symbols-outlined text-sm">calendar_month</span>
        Event Link
        </a>

        {/* Workbook download */}
        <div className="space-y-2">
          <p className="font-body-md text-xs text-on-surface-variant uppercase tracking-wider font-semibold">
            Your free reflection workbook
          </p>
          <a
            href="/images/Separate Your WHO from Your Do - Workbook.pdf"
            download="Separate Your WHO from Your Do - Workbook.pdf"
            className="inline-flex items-center gap-2 border border-[#c28b4e] text-[#c28b4e] py-3 px-6 rounded-xl font-label-md text-sm hover:bg-[#c28b4e] hover:text-white transition-all"
          >
            <span className="material-symbols-outlined text-sm">download</span>
            Download Workbook
          </a>
        </div>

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
