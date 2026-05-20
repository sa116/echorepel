export const metadata = { title: "Payment Successful — Drawspire" };

export default async function PaymentSuccessPage(props: {
  searchParams: Promise<{ amount?: string; order?: string; pid?: string; fn?: string; ln?: string }>;
}) {
  const sp = await props.searchParams;
  const amount = sp.amount ?? "";
  const orderName = sp.order ?? "";
  const paymentId = sp.pid ?? "";
  const firstName = sp.fn ?? "";
  const lastName = sp.ln ?? "";
  const name = [firstName, lastName].filter(Boolean).join(" ");

  return (
    <>
      <style>{`nav, [data-sticky-cta], [data-announcement] { display: none !important; }`}</style>
      <div className="flex min-h-screen flex-col items-center justify-center bg-gradient-to-b from-green-50 via-white to-white px-4 py-12">
        <div className="mx-auto w-full max-w-md">

          {/* Success icon */}
          <div className="mb-6 flex justify-center">
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-green-100 ring-8 ring-green-50">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-12 w-12 text-green-600">
                <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z" clipRule="evenodd" />
              </svg>
            </div>
          </div>

          {/* Title */}
          <div className="mb-6 text-center">
            <h1 className="text-3xl font-black text-neutral-900">Payment Successful!</h1>
            {name && <p className="mt-1 text-base text-neutral-500">Thank you, <span className="font-semibold text-neutral-800">{name}</span></p>}
          </div>

          {/* Order details card */}
          <div className="mb-5 overflow-hidden rounded-2xl border border-neutral-200 bg-white shadow-sm">
            <div className="border-b border-neutral-100 bg-neutral-50 px-5 py-3">
              <p className="text-xs font-bold uppercase tracking-widest text-neutral-500">Order Details</p>
            </div>
            <div className="divide-y divide-neutral-100">
              {orderName && (
                <div className="flex items-center justify-between px-5 py-3.5">
                  <span className="text-sm text-neutral-500">Order Number</span>
                  <span className="font-bold text-neutral-900">{orderName}</span>
                </div>
              )}
              {amount && (
                <div className="flex items-center justify-between px-5 py-3.5">
                  <span className="text-sm text-neutral-500">Amount Paid</span>
                  <span className="font-bold text-green-700">₹{parseFloat(amount).toLocaleString("en-IN", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}</span>
                </div>
              )}
              <div className="flex items-center justify-between px-5 py-3.5">
                <span className="text-sm text-neutral-500">Payment Method</span>
                <span className="font-semibold text-neutral-800">Online (5% OFF applied)</span>
              </div>
              <div className="flex items-center justify-between px-5 py-3.5">
                <span className="text-sm text-neutral-500">Delivery</span>
                <span className="font-semibold text-neutral-800">4–7 business days</span>
              </div>
              {paymentId && (
                <div className="flex items-center justify-between px-5 py-3.5">
                  <span className="text-sm text-neutral-500">Payment ID</span>
                  <span className="font-mono text-xs text-neutral-400">{paymentId}</span>
                </div>
              )}
            </div>
          </div>

          {/* What happens next */}
          <div className="mb-6 rounded-2xl border border-blue-100 bg-blue-50 px-5 py-4">
            <p className="mb-3 text-sm font-bold text-blue-800">What happens next?</p>
            <div className="space-y-2.5">
              {[
                { step: "1", text: "Your order is confirmed & being packed" },
                { step: "2", text: "You'll receive an SMS with tracking details" },
                { step: "3", text: "Delivered in 4–7 business days" },
              ].map((s) => (
                <div key={s.step} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-600 text-[11px] font-bold text-white">{s.step}</span>
                  <span className="text-sm text-blue-900">{s.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <a
            href="/"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-4 text-base font-bold text-white shadow-md transition-colors hover:bg-brand-700"
          >
            Back to Home
          </a>

          <p className="mt-4 text-center text-xs text-neutral-400">
            Questions? Email us at{" "}
            <a href="mailto:support@drawspire.in" className="underline underline-offset-2">support@drawspire.in</a>
          </p>
        </div>
      </div>
    </>
  );
}
