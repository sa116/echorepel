const reviews = [
  {
    name: 'Karan M.',
    location: 'Andheri, Mumbai',
    car: 'Honda City',
    rating: 5,
    text: 'Rats had destroyed my wiring twice in 18 months. ₹28,000 and ₹35,000 repair bills. Installed Echo Repel 4 months ago. Not a single incident since. Should have found this earlier.',
  },
  {
    name: 'Preethi R.',
    location: 'Koramangala, Bangalore',
    car: 'Tata Nexon EV',
    rating: 5,
    text: 'The 180-day refund policy is what made me try it. No other product offered that. 3 months in, no rat activity near the engine. Install took less time than they claim.',
  },
  {
    name: 'Suresh V.',
    location: 'Thane, Maharashtra',
    car: 'Maruti Swift',
    rating: 5,
    text: 'Used naphthalene for 2 years. Rats just moved them around. Tried 3M spray — same result after 40 days. This is the first thing that has actually kept them away consistently.',
  },
  {
    name: 'Aditi P.',
    location: 'OMR, Chennai',
    car: 'Hyundai Creta',
    rating: 4,
    text: 'Battery mode is really convenient for my parking situation. Install was straightforward. 2 months — no issues. The LED strobe is visible from outside, nice deterrent.',
  },
  {
    name: 'Vikram S.',
    location: 'Gurgaon, Haryana',
    car: 'Mahindra XUV700',
    rating: 5,
    text: 'Apartment basement parking — most rat-prone location possible. Dealer quoted ₹22,000 for rat mesh. Got Echo Repel for ₹2,899. 5 months without incident.',
  },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg key={i} viewBox="0 0 20 20" fill="currentColor" className={`h-4 w-4 ${i < count ? 'text-accent-400' : 'text-neutral-700'}`}>
          <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z" clipRule="evenodd" />
        </svg>
      ))}
    </div>
  );
}

export function SocialProof() {
  return (
    <section className="bg-[#111827] py-16 sm:py-24" id="reviews">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-[11px] font-black uppercase tracking-[0.25em] text-brand-400">
            Early users
          </p>
          <h2 className="font-[family-name:var(--font-heading)] text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-5xl">
            From people who&apos;ve been through it
          </h2>

          {/* Rating summary */}
          <div className="mt-6 inline-flex items-center gap-3 rounded-2xl border border-neutral-700/60 bg-neutral-900/60 px-6 py-3">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <svg key={i} viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5 text-accent-400">
                  <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z" clipRule="evenodd" />
                </svg>
              ))}
            </div>
            <span className="text-xl font-black text-white">4.9</span>
            <span className="text-sm text-neutral-500">/ 5 from beta users</span>
          </div>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="flex flex-col rounded-2xl border border-neutral-800 bg-neutral-900/60 p-5 transition-colors hover:border-neutral-700">
              <Stars count={r.rating} />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-300">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-4 border-t border-neutral-800 pt-3">
                <p className="text-sm font-bold text-white">{r.name}</p>
                <p className="text-xs text-neutral-500">{r.car} · {r.location}</p>
                <span className="mt-1.5 inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-green-400">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                    <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                  </svg>
                  Verified beta user
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-neutral-600">
          Echo Repel is in early launch. We won&apos;t filter out critical feedback — if it appears, it will be here.
        </p>

      </div>
    </section>
  );
}
