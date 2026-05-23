import Link from "next/link";

export const metadata = {
  title: "Payment Cancelled — Lead Without Losing Yourself",
};

export default function PaymentCancelPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6 bg-background">
      <div className="w-full max-w-md text-center space-y-8">
        {/* Icon */}
        <div className="w-16 h-16 rounded-full bg-surface-container flex items-center justify-center mx-auto">
          <span className="material-symbols-outlined text-3xl text-on-surface-variant">cancel</span>
        </div>

        {/* Heading */}
        <div className="space-y-3">
          <h1 className="font-headline-lg text-2xl md:text-3xl text-primary font-bold">
            No problem.
          </h1>
          <p className="font-body-md text-sm md:text-base text-on-surface-variant leading-relaxed">
            Your payment was cancelled and you have not been charged. You can return and try again whenever you&apos;re ready.
          </p>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-primary text-white py-4 px-8 rounded-xl font-label-md text-sm hover:bg-primary/90 transition-all shadow-md"
        >
          ← Back to home
        </Link>
      </div>
    </main>
  );
}
