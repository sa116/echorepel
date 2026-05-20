const claimSteps = [
  {
    step: '01',
    title: 'Take your car to any mechanic',
    desc: 'Authorized service center or trusted local mechanic — your choice.',
  },
  {
    step: '02',
    title: 'Get a written rat-damage diagnosis',
    desc: 'Written confirmation that damage was caused by rats or rodents.',
  },
  {
    step: '03',
    title: 'Email us the bill + photos',
    desc: 'Send to hello@echorepel.in. That\'s all we need.',
  },
  {
    step: '04',
    title: 'Full refund in 7 business days',
    desc: 'Full ₹2,899 back to your original payment method. No delays.',
  },
];

export function Benefits() {
  return (
    <section className="bg-[#0d1117] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-brand-400">
            The guarantee
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            180-Day Rat Damage Refund
          </h2>
          <p className="mt-5 text-neutral-400">
            The only damage refund policy in the Indian car rat repellent category. We checked every competitor — CARCAT, Ratguard, Kettech, MAK7, every Amazon listing. <strong className="text-white font-semibold">No one else offers this.</strong>
          </p>
        </div>

        {/* Main guarantee card */}
        <div className="mt-10 overflow-hidden rounded-2xl border border-brand-700/40 bg-gradient-to-br from-brand-950/60 via-brand-900/20 to-transparent">
          <div className="px-6 py-8 sm:px-10 sm:py-10 text-center">
            <p className="text-xl font-black leading-snug text-white sm:text-2xl">
              If rats damage your car&apos;s wiring<br className="hidden sm:block" />
              within 180 days of installing Echo Repel —
            </p>
            <p className="mt-3 text-2xl font-black text-brand-400 sm:text-3xl">
              we refund your full ₹2,899.
            </p>
            <p className="mx-auto mt-4 max-w-md text-sm text-neutral-400">
              No fine print. No &ldquo;we&apos;ll review and get back to you in 90 days.&rdquo; Documented rat damage = full refund. Full stop.
            </p>
          </div>
        </div>

        {/* How to claim */}
        <div className="mt-10">
          <h3 className="mb-6 text-center text-base font-bold uppercase tracking-widest text-neutral-500">
            How to claim
          </h3>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {claimSteps.map((s) => (
              <div key={s.step} className="rounded-xl border border-neutral-800 bg-neutral-900/60 p-4">
                <div className="mb-3 text-2xl font-black text-neutral-700">{s.step}</div>
                <p className="text-sm font-semibold text-white">{s.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-neutral-500">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Why we offer it */}
        <div className="mt-8 rounded-xl border border-neutral-800 bg-neutral-900/40 p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mt-0.5 h-5 w-5 shrink-0 text-brand-500">
              <path fillRule="evenodd" d="M12.516 2.17a.75.75 0 0 0-1.032 0 11.209 11.209 0 0 1-7.877 3.08.75.75 0 0 0-.722.515A12.74 12.74 0 0 0 2.25 9.75c0 5.942 4.064 10.933 9.563 12.348a.749.749 0 0 0 .374 0c5.499-1.415 9.563-6.406 9.563-12.348 0-1.39-.223-2.73-.635-3.985a.75.75 0 0 0-.722-.516l-.143.001c-2.996 0-5.717-1.17-7.734-3.08Z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="text-sm font-semibold text-white">Why we can offer this</p>
              <p className="mt-1 text-sm text-neutral-400">
                We tested Echo Repel in real Thane parking conditions before launching. We know what it does. If we&apos;re wrong in your case, we&apos;d rather refund you than argue. Beyond 180 days, your{' '}
                <span className="text-neutral-300 font-medium">12-month device warranty</span>{' '}
                covers any hardware failures — email us a photo and we send a replacement at no cost.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
