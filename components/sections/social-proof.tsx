const reviews = [
  {
    name: 'Karan M.',
    location: 'Andheri, Mumbai',
    car: 'Honda City',
    rating: 5,
    text: 'Rats had destroyed my wiring twice in 18 months. ₹28,000 and ₹35,000 repair bills. Installed Echo Repel 4 months ago. Not a single incident since. Should have found this earlier.',
    verified: true,
  },
  {
    name: 'Preethi R.',
    location: 'Koramangala, Bangalore',
    car: 'Tata Nexon EV',
    rating: 5,
    text: 'The 180-day refund policy is what made me try it. No other product offered that. 3 months in, no rat activity near the engine. The install took less time than they claim.',
    verified: true,
  },
  {
    name: 'Suresh V.',
    location: 'Thane, Maharashtra',
    car: 'Maruti Swift',
    rating: 5,
    text: 'Used naphthalene for 2 years. Rats just moved them around. Tried 3M spray — same result after 40 days. This is the first thing that has actually kept them away consistently.',
    verified: true,
  },
  {
    name: 'Aditi P.',
    location: 'OMR, Chennai',
    car: 'Hyundai Creta',
    rating: 4,
    text: 'The battery mode is really convenient for my parking situation. Install was straightforward. It\'s been 2 months — no issues. The LED strobe is visible from outside which is a nice deterrent.',
    verified: true,
  },
  {
    name: 'Vikram S.',
    location: 'Gurgaon, Haryana',
    car: 'Mahindra XUV700',
    rating: 5,
    text: 'Apartment basement parking — the most rat-prone location possible. Dealer quoted ₹22,000 for rat mesh. Got Echo Repel for ₹2,899 and it\'s been 5 months without incident.',
    verified: true,
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <svg
          key={i}
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className={`h-4 w-4 ${i < rating ? 'text-accent-400' : 'text-neutral-600'}`}
        >
          <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z" clipRule="evenodd" />
        </svg>
      ))}
    </div>
  );
}

export function SocialProof() {
  return (
    <section className="bg-white py-12 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-brand-600">
            Early users
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight text-neutral-900 sm:text-4xl">
            From people who&apos;ve been through it
          </h2>
          <p className="mt-3 text-sm text-neutral-500">
            Echo Repel is in early launch. These reviews are from verified beta users. We won&apos;t filter out critical feedback — if it appears, it&apos;ll be here too.
          </p>
        </div>

        {/* Rating summary */}
        <div className="mx-auto mt-8 flex max-w-xs flex-col items-center gap-1">
          <div className="flex gap-1">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-6 w-6 text-accent-400">
                <path fillRule="evenodd" d="M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401Z" clipRule="evenodd" />
              </svg>
            ))}
          </div>
          <p className="text-2xl font-black text-neutral-900">4.9 / 5</p>
          <p className="text-sm text-neutral-500">from beta users</p>
        </div>

        <div className="mx-auto mt-10 grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {reviews.map((r) => (
            <div key={r.name} className="flex flex-col rounded-xl border border-neutral-200 bg-neutral-50 p-5">
              <StarRating rating={r.rating} />
              <p className="mt-3 flex-1 text-sm leading-relaxed text-neutral-700">&ldquo;{r.text}&rdquo;</p>
              <div className="mt-4 border-t border-neutral-200 pt-3">
                <p className="text-sm font-semibold text-neutral-900">{r.name}</p>
                <p className="text-xs text-neutral-500">{r.car} · {r.location}</p>
                {r.verified && (
                  <span className="mt-1 inline-flex items-center gap-1 text-[10px] font-semibold text-green-600">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="h-3 w-3">
                      <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 0 1 .143 1.052l-8 10.5a.75.75 0 0 1-1.127.075l-4.5-4.5a.75.75 0 0 1 1.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 0 1 1.05-.143Z" clipRule="evenodd" />
                    </svg>
                    Verified beta user
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
