const layers = [
  {
    number: '01',
    title: 'Variable-Frequency Ultrasonic',
    tech: '8 kHz — 56 kHz',
    description:
      'Rats adapt to constant-frequency sound within days. Echo Repel continuously sweeps the full ultrasonic range — which is why it keeps working months after naphthalene and sprays have long stopped.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06ZM18.584 5.106a.75.75 0 0 1 1.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 0 1-1.06-1.06 8.25 8.25 0 0 0 0-11.668.75.75 0 0 1 0-1.06Z" />
        <path d="M15.932 7.757a.75.75 0 0 1 1.061 0 6 6 0 0 1 0 8.486.75.75 0 0 1-1.06-1.061 4.5 4.5 0 0 0 0-6.364.75.75 0 0 1 0-1.061Z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Dual-Color LED Strobe',
    tech: 'Red + White Flash',
    description:
      'Rats are nocturnal and instinctively avoid sudden flashing light. The red and white LED strobe activates alongside the ultrasonic to disrupt their approach path to your engine bay.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.172 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591ZM6.75 12a.75.75 0 0 0-.75-.75H3.75a.75.75 0 0 0 0 1.5H6a.75.75 0 0 0 .75-.75ZM6.166 6.106a.75.75 0 0 0 1.06 1.06l1.59-1.59a.75.75 0 0 0-1.06-1.061l-1.59 1.59Z" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Vibration-Activated Smart Cycle',
    tech: 'Auto On / Off',
    description:
      'Detects when your engine stops. Waits 5 minutes, then activates automatically. No remote. No app. No daily check-ins. Install it once and never think about it again.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.818a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .845-.143Z" clipRule="evenodd" />
      </svg>
    ),
  },
];

const installSteps = [
  { n: '1', text: 'Open the bonnet' },
  { n: '2', text: 'Mount with the included bracket between battery and air intake' },
  { n: '3', text: 'Connect to 12V terminals, 4×AA batteries, or USB' },
  { n: '4', text: 'Close bonnet. You\'re done.' },
];

export function HowItWorks() {
  return (
    <section className="bg-[#111827] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-brand-400">
            How it works
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            Three-layer protection
          </h2>
          <p className="mt-5 text-neutral-400">
            Unlike naphthalene or sprays that rats adapt to within weeks, Echo Repel uses variable-frequency deterrents that cannot be tuned out.
          </p>
        </div>

        {/* Layer cards */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 lg:grid-cols-3">
          {layers.map((layer) => (
            <div key={layer.number} className="relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/70 p-6 transition-colors hover:border-brand-700/50">
              {/* Layer number watermark */}
              <span className="pointer-events-none absolute right-4 top-3 font-[family-name:var(--font-heading)] text-7xl font-black text-neutral-800 select-none">
                {layer.number}
              </span>
              <div className="relative">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-brand-900/60 text-brand-400">
                  {layer.icon}
                </div>
                <div className="mb-1 inline-block rounded-md border border-brand-800/60 bg-brand-900/40 px-2 py-0.5 text-[10px] font-black uppercase tracking-wider text-brand-400">
                  {layer.tech}
                </div>
                <h3 className="mt-2 text-lg font-bold text-white">{layer.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-400">{layer.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Install strip */}
        <div className="mx-auto mt-10 max-w-5xl rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 sm:p-8">
          <h3 className="mb-6 text-center text-lg font-bold text-white">
            Install in under 5 minutes — no mechanic needed
          </h3>
          <div className="grid gap-4 sm:grid-cols-4">
            {installSteps.map((s, i) => (
              <div key={i} className="flex items-start gap-3 sm:flex-col sm:items-center sm:text-center">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-brand-700/60 bg-brand-900/50 text-sm font-black text-brand-400">
                  {s.n}
                </div>
                <p className="text-sm text-neutral-400">{s.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-neutral-600">
            Compatible with every car sold in India — Maruti, Hyundai, Tata, Mahindra, Honda, Kia, Mercedes, BMW, and all EVs.
          </p>
        </div>

      </div>
    </section>
  );
}
