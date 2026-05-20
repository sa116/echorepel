const stories = [
  {
    city: 'Mumbai',
    owner: 'Rajiv S.',
    detail: 'Apartment basement · 1 month parked',
    damage: 'Spark plug wires + coolant pipe chewed through',
    bill: '₹40,000',
    badgeColor: 'bg-red-500',
  },
  {
    city: 'Chennai',
    owner: 'Tata Tiago owner',
    detail: 'Full wiring harness replacement',
    damage: 'Rats nested in engine bay — harness destroyed overnight',
    bill: '₹60,000',
    badgeColor: 'bg-orange-500',
  },
  {
    city: 'Bangalore',
    owner: 'Mercedes GLC owner',
    detail: 'Steering rack + wiring damage',
    damage: 'Insurance claim disputed for six months straight',
    bill: '₹5,00,000',
    badgeColor: 'bg-yellow-500',
  },
];

export function PainPoints() {
  return (
    <section className="bg-[#0d1117] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-red-400">
            The real cost
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            It&apos;s happening in every<br className="hidden sm:block" /> Indian metro
          </h2>
          <p className="mt-5 text-neutral-400">
            The BMC exterminates 2,000+ rats per day in a single Mumbai ward. They keep coming back. And your parked car is exactly where they want to nest.
          </p>
        </div>

        {/* Story cards */}
        <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-3">
          {stories.map((s) => (
            <div key={s.city} className="group relative overflow-hidden rounded-2xl border border-neutral-800 bg-neutral-900/60 p-6 transition-colors hover:border-neutral-700">
              <div className="mb-4 flex items-center justify-between">
                <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500">{s.city}</span>
                <span className={`${s.badgeColor} rounded px-2 py-0.5 text-[10px] font-black text-white tracking-wide`}>
                  {s.bill} BILL
                </span>
              </div>
              <p className="text-sm font-bold leading-snug text-white">{s.damage}</p>
              <p className="mt-2 text-[11px] text-neutral-600">{s.detail}</p>
              <div className="mt-4 text-2xl font-black text-neutral-700">&ldquo;</div>
            </div>
          ))}
        </div>

        {/* Insurance warning */}
        <div className="mx-auto mt-6 max-w-5xl rounded-2xl border border-yellow-900/40 bg-yellow-950/20 p-5 sm:p-6">
          <div className="flex items-start gap-4">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-yellow-900/40">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-yellow-400">
                <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <p className="font-bold text-yellow-200">Comprehensive car insurance routinely disputes rat damage claims.</p>
              <p className="mt-1.5 text-sm text-yellow-200/60">
                Search &ldquo;rat damage insurance claim&rdquo; on Team-BHP — months of inspections and back-and-forth for ₹40,000+ payouts. Insurance is a backstop, not prevention. Echo Repel costs less than most deductibles.
              </p>
            </div>
          </div>
        </div>

        {/* CTA arrow */}
        <div className="mt-10 text-center">
          <p className="text-sm font-semibold text-brand-400">
            ↓ &nbsp;There&apos;s a smarter way to protect your car
          </p>
        </div>

      </div>
    </section>
  );
}
