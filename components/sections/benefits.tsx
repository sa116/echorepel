const claimSteps = [
  {
    step: '01',
    title: 'Take your car to any mechanic',
    desc: 'Authorized service center or trusted local mechanic — your choice.',
  },
  {
    step: '02',
    title: 'Get a written diagnosis',
    desc: 'A written confirmation that the damage was caused by rats or rodents.',
  },
  {
    step: '03',
    title: 'Email us the bill + photos',
    desc: 'Send the mechanic\'s bill and before/after photos to hello@echorepel.in.',
  },
  {
    step: '04',
    title: 'Refund in 7 business days',
    desc: 'Full ₹2,899 refunded to your original payment method. No delays.',
  },
];

export function Benefits() {
  return (
    <section className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
              The guarantee
            </p>
            <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
              180-Day Rat Damage Refund
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-neutral-500">
              This is the only damage refund policy in the Indian car rat repellent category. We verified across CARCAT, Ratguard, Kettech, MAK7, and every other ultrasonic device on Amazon and D2C.{' '}
              <strong className="text-neutral-900">No one else offers this.</strong>
            </p>
          </div>

          {/* Main guarantee box */}
          <div className="mt-8 rounded-2xl border-2 border-brand-600 bg-brand-50 p-6 sm:p-8">
            <p className="text-center text-xl font-extrabold text-neutral-900 sm:text-2xl">
              If rats damage your car&apos;s wiring within 180 days of installing Echo Repel,{' '}
              <span className="text-brand-700">we refund your full ₹2,899.</span>
            </p>
            <p className="mt-3 text-center text-sm text-neutral-500">
              No fine print. No &quot;we&apos;ll review and get back to you in 90 days.&quot; If the damage is documented and rat-caused, you get your money back.
            </p>
          </div>

          {/* How to claim */}
          <div className="mt-10">
            <h3 className="mb-6 text-center text-lg font-bold text-neutral-900">How to claim</h3>
            <div className="grid gap-4 sm:grid-cols-2">
              {claimSteps.map((s) => (
                <div key={s.step} className="flex items-start gap-4 rounded-xl border border-neutral-200 bg-neutral-50 p-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-sm font-black text-white">
                    {s.step}
                  </span>
                  <div>
                    <p className="font-semibold text-neutral-900">{s.title}</p>
                    <p className="mt-0.5 text-sm text-neutral-500">{s.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Why we offer it */}
          <div className="mt-8 rounded-xl border border-neutral-200 bg-neutral-50 p-5">
            <p className="text-sm text-neutral-600">
              <strong className="text-neutral-900">Why we can offer this:</strong> We tested Echo Repel in real Thane parking conditions before launching, and we know what it does. If we&apos;re wrong in your case, we&apos;d rather refund you than argue.
            </p>
            <p className="mt-2 text-sm text-neutral-600">
              Beyond 180 days, your <strong className="text-neutral-900">12-month device warranty</strong> covers any device-side failures — email us the issue + a photo and we send a replacement at no cost.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
