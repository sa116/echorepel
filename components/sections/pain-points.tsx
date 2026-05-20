const stories = [
  {
    city: 'Mumbai',
    owner: 'Rajiv',
    car: 'Apartment basement, 1 month parked',
    damage: 'Spark plug wires + coolant pipe chewed through',
    bill: '₹40,000',
    color: 'border-red-800/40 bg-red-950/20',
    billColor: 'text-red-400',
  },
  {
    city: 'Chennai',
    owner: 'Tata Tiago owner',
    car: 'Full wiring harness replacement',
    damage: 'Rats moved into engine bay, harness destroyed',
    bill: '₹60,000',
    color: 'border-orange-800/40 bg-orange-950/20',
    billColor: 'text-orange-400',
  },
  {
    city: 'Bangalore',
    owner: 'Mercedes GLC owner',
    car: 'Steering rack + wiring damage',
    damage: 'Insurance claim disputed for six months',
    bill: '₹5,00,000',
    color: 'border-yellow-800/40 bg-yellow-950/20',
    billColor: 'text-yellow-400',
  },
];

export function PainPoints() {
  return (
    <section className="bg-[#0a0f1e] py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-red-400">
            The real cost
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            It&apos;s happening in every Indian metro
          </h2>
          <p className="mt-4 text-neutral-400">
            Rat damage to parked cars is one of the most common — and most expensive — problems in Indian cities. The BMC kills 2,000+ rats per day in a single Mumbai ward. They still come back.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-4 sm:grid-cols-3">
          {stories.map((s) => (
            <div key={s.city} className={`rounded-xl border p-5 ${s.color}`}>
              <div className="mb-3 flex items-start justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-500">{s.city}</span>
                <span className={`text-2xl font-black ${s.billColor}`}>{s.bill}</span>
              </div>
              <p className="text-sm font-semibold text-white">{s.damage}</p>
              <p className="mt-1 text-xs text-neutral-500">{s.car}</p>
            </div>
          ))}
        </div>

        {/* Insurance callout */}
        <div className="mx-auto mt-8 max-w-3xl rounded-xl border border-neutral-700/50 bg-neutral-800/30 p-5">
          <div className="flex items-start gap-3">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="mt-0.5 h-5 w-5 shrink-0 text-yellow-500">
              <path fillRule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" />
            </svg>
            <div>
              <p className="font-bold text-white">Even comprehensive car insurance routinely disputes rat damage claims.</p>
              <p className="mt-1 text-sm text-neutral-400">
                You can pay ₹40,000/year in premiums and still be stuck with the full repair bill. Read any Team-BHP thread on disputed rat-damage claims — it&apos;s months of back and forth for a fraction of the payout.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 text-center">
          <p className="inline-flex items-center gap-2 rounded-full border border-brand-700 bg-brand-900/50 px-5 py-2.5 text-sm font-semibold text-brand-300">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
              <path fillRule="evenodd" d="M10 3a.75.75 0 0 1 .75.75v10.638l3.96-4.158a.75.75 0 1 1 1.08 1.04l-5.25 5.5a.75.75 0 0 1-1.08 0l-5.25-5.5a.75.75 0 1 1 1.08-1.04l3.96 4.158V3.75A.75.75 0 0 1 10 3Z" clipRule="evenodd" />
            </svg>
            There&apos;s a smarter way to protect your car
          </p>
        </div>
      </div>
    </section>
  );
}
