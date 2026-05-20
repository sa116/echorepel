const layers = [
  {
    number: 'Layer 1',
    title: 'Variable-Frequency Ultrasonic',
    tech: '8kHz to 56kHz',
    description: 'Rats adapt to constant-frequency sound within days. Echo Repel sweeps the entire ultrasonic range continuously — which is why it keeps working months after naphthalene and sprays have stopped.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06ZM18.584 5.106a.75.75 0 0 1 1.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 0 1-1.06-1.06 8.25 8.25 0 0 0 0-11.668.75.75 0 0 1 0-1.06Z" />
        <path d="M15.932 7.757a.75.75 0 0 1 1.061 0 6 6 0 0 1 0 8.486.75.75 0 0 1-1.06-1.061 4.5 4.5 0 0 0 0-6.364.75.75 0 0 1 0-1.061Z" />
      </svg>
    ),
  },
  {
    number: 'Layer 2',
    title: 'Dual-Color LED Strobe',
    tech: 'Red + White flash',
    description: 'Rats are nocturnal and avoid sudden flashing light. The red and white LED strobe activates alongside the ultrasonic to disrupt their entry path into your engine bay.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path d="M12 2.25a.75.75 0 0 1 .75.75v2.25a.75.75 0 0 1-1.5 0V3a.75.75 0 0 1 .75-.75ZM7.5 12a4.5 4.5 0 1 1 9 0 4.5 4.5 0 0 1-9 0ZM18.894 6.166a.75.75 0 0 0-1.06-1.06l-1.591 1.59a.75.75 0 1 0 1.06 1.061l1.591-1.59ZM21.75 12a.75.75 0 0 1-.75.75h-2.25a.75.75 0 0 1 0-1.5H21a.75.75 0 0 1 .75.75ZM17.834 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 1 0-1.061 1.06l1.59 1.591ZM12 18a.75.75 0 0 1 .75.75V21a.75.75 0 0 1-1.5 0v-2.25A.75.75 0 0 1 12 18ZM7.172 18.894a.75.75 0 0 0 1.06-1.06l-1.59-1.591a.75.75 0 0 0-1.061 1.06l1.59 1.591ZM6.75 12a.75.75 0 0 0-.75-.75H3.75a.75.75 0 0 0 0 1.5H6a.75.75 0 0 0 .75-.75ZM6.166 6.106a.75.75 0 0 0 1.06 1.06l1.59-1.59a.75.75 0 0 0-1.06-1.061l-1.59 1.59Z" />
      </svg>
    ),
  },
  {
    number: 'Layer 3',
    title: 'Vibration-Activated Smart Cycle',
    tech: 'Auto on/off',
    description: 'The device detects when your engine stops. It waits 5 minutes, then activates automatically. No remote. No app. No daily check-ins. You install it once and forget it.',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-6 w-6">
        <path fillRule="evenodd" d="M14.615 1.595a.75.75 0 0 1 .359.852L12.982 9.75h7.268a.75.75 0 0 1 .548 1.262l-10.5 11.25a.75.75 0 0 1-1.272-.71l1.992-7.302H3.818a.75.75 0 0 1-.548-1.262l10.5-11.25a.75.75 0 0 1 .845-.143Z" clipRule="evenodd" />
      </svg>
    ),
  },
];

const installSteps = [
  'Open the bonnet',
  'Mount using the included bracket (between battery and air intake)',
  'Connect to 12V terminals, 4xAA batteries, or USB',
  'Close the bonnet. Done.',
];

export function HowItWorks() {
  return (
    <section className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
            How it works
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            Three layers of protection, working together
          </h2>
          <p className="mt-4 text-neutral-500">
            Unlike naphthalene balls or sprays that rats adapt to, Echo Repel combines variable-frequency deterrents that cannot be tuned out.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 lg:grid-cols-3">
          {layers.map((layer) => (
            <div key={layer.number} className="group rounded-xl border border-neutral-200 bg-white p-6 shadow-sm transition-all hover:border-brand-300 hover:shadow-md">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-600 group-hover:bg-brand-100">
                  {layer.icon}
                </div>
                <span className="rounded-md bg-neutral-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                  {layer.tech}
                </span>
              </div>
              <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-brand-600">{layer.number}</p>
              <h3 className="mb-2 text-lg font-bold text-neutral-900">{layer.title}</h3>
              <p className="text-sm leading-relaxed text-neutral-500">{layer.description}</p>
            </div>
          ))}
        </div>

        {/* Install strip */}
        <div className="mx-auto mt-12 max-w-4xl">
          <div className="rounded-2xl border border-brand-100 bg-brand-50 p-6 sm:p-8">
            <h3 className="mb-6 text-center text-xl font-extrabold text-neutral-900">
              Install in under 5 minutes
            </h3>
            <div className="grid gap-3 sm:grid-cols-4">
              {installSteps.map((step, i) => (
                <div key={i} className="flex items-start gap-3 sm:flex-col sm:items-center sm:text-center">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-600 text-xs font-black text-white">
                    {i + 1}
                  </div>
                  <p className="text-sm font-medium text-neutral-700">{step}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-center text-sm text-neutral-500">
              No tools required. Works on every car sold in India — Maruti, Hyundai, Tata, Mahindra, Honda, Kia, Mercedes, BMW, and all EVs.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
