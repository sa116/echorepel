const competitors = [
  {
    name: 'Echo Repel',
    highlight: true,
    cost: '₹2,899 one-time',
    reapply: 'Never',
    effective: 'Yes — months+',
    smell: 'None',
    install: '5 minutes',
    refund: '180-day damage refund',
    removable: 'Yes, portable',
  },
  {
    name: 'Naphthalene',
    highlight: false,
    cost: '₹200 (recurring)',
    reapply: 'Every 5-7 days',
    effective: 'No — rats adapt',
    smell: 'Strong, lingers',
    install: '1 min (every week)',
    refund: 'None',
    removable: 'n/a',
  },
  {
    name: 'Sprays (3M, Wurth)',
    highlight: false,
    cost: '₹500-₹1,500 recurring',
    reapply: 'Every 30-45 days',
    effective: '~50% per Amazon reviews',
    smell: 'Strong',
    install: '5 min (recurring)',
    refund: 'None',
    removable: 'n/a',
  },
  {
    name: 'Dealer Rat-Mesh',
    highlight: false,
    cost: '₹18,000-₹25,000',
    reapply: 'Never',
    effective: 'Yes',
    smell: 'None',
    install: '3-4 hrs at service center',
    refund: 'None',
    removable: 'No — permanent',
  },
];

const rows = [
  { key: 'cost', label: 'One-time cost' },
  { key: 'reapply', label: 'How often you reapply' },
  { key: 'effective', label: 'Effective after 1st month' },
  { key: 'smell', label: 'Smell in cabin' },
  { key: 'install', label: 'Install time' },
  { key: 'refund', label: 'Damage refund' },
  { key: 'removable', label: 'Removable / portable' },
];

export function ProductShowcase() {
  return (
    <section className="bg-[#0a0f1e] py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-400">
            The comparison
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Compared to what most people try first
          </h2>
          <p className="mt-4 text-neutral-400">
            Every other solution either stops working, costs too much, or both.
          </p>
        </div>

        {/* Desktop table */}
        <div className="mx-auto mt-10 max-w-5xl overflow-x-auto rounded-xl border border-neutral-700/50 hidden sm:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-neutral-700/50">
                <th className="bg-neutral-800/50 px-4 py-3 text-left text-xs font-bold uppercase tracking-widest text-neutral-400" />
                {competitors.map((c) => (
                  <th
                    key={c.name}
                    className={`px-4 py-3 text-center text-xs font-bold uppercase tracking-wide ${
                      c.highlight
                        ? 'bg-brand-900/60 text-brand-300'
                        : 'bg-neutral-800/30 text-neutral-400'
                    }`}
                  >
                    {c.name}
                    {c.highlight && (
                      <span className="ml-1.5 rounded bg-brand-700 px-1 py-0.5 text-[9px] text-brand-200">YOU</span>
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={row.key} className={`border-b border-neutral-800/50 ${ri % 2 === 0 ? '' : 'bg-neutral-800/10'}`}>
                  <td className="px-4 py-3 font-medium text-neutral-400">{row.label}</td>
                  {competitors.map((c) => (
                    <td
                      key={c.name}
                      className={`px-4 py-3 text-center ${
                        c.highlight ? 'font-semibold text-brand-300 bg-brand-900/20' : 'text-neutral-400'
                      }`}
                    >
                      {c[row.key as keyof typeof c] as string}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="mt-8 space-y-4 sm:hidden">
          {competitors.map((c) => (
            <div
              key={c.name}
              className={`rounded-xl border p-4 ${
                c.highlight
                  ? 'border-brand-600/50 bg-brand-900/30'
                  : 'border-neutral-700/40 bg-neutral-800/20'
              }`}
            >
              <h3 className={`mb-3 font-bold ${c.highlight ? 'text-brand-300' : 'text-neutral-300'}`}>
                {c.name}
                {c.highlight && <span className="ml-2 rounded bg-brand-700 px-1.5 py-0.5 text-[10px] text-brand-200">YOUR CHOICE</span>}
              </h3>
              <div className="space-y-1.5">
                {rows.map((row) => (
                  <div key={row.key} className="flex items-start justify-between gap-3 text-xs">
                    <span className="text-neutral-500">{row.label}</span>
                    <span className={`text-right font-medium ${c.highlight ? 'text-brand-300' : 'text-neutral-400'}`}>
                      {c[row.key as keyof typeof c] as string}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom note */}
        <p className="mt-6 text-center text-xs text-neutral-600">
          Competitor data sourced from Amazon listings, authorized service center quotes, and Team-BHP forum threads. Accurate as of May 2026.
        </p>
      </div>
    </section>
  );
}
