import Link from 'next/link';

export async function Navbar() {
  return (
    <nav className="sticky top-0 z-50 border-b border-white/5 bg-[#070d16]/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 lg:px-8">
        <Link href="/" prefetch={true} className="shrink-0 flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4 text-white">
              <path d="M13.5 4.06c0-1.336-1.616-2.005-2.56-1.06l-4.5 4.5H4.508c-1.141 0-2.318.664-2.66 1.905A9.76 9.76 0 0 0 1.5 12c0 .898.121 1.768.35 2.595.341 1.24 1.518 1.905 2.659 1.905h1.93l4.5 4.5c.945.945 2.561.276 2.561-1.06V4.06ZM18.584 5.106a.75.75 0 0 1 1.06 0c3.808 3.807 3.808 9.98 0 13.788a.75.75 0 0 1-1.06-1.06 8.25 8.25 0 0 0 0-11.668.75.75 0 0 1 0-1.06Z" />
              <path d="M15.932 7.757a.75.75 0 0 1 1.061 0 6 6 0 0 1 0 8.486.75.75 0 0 1-1.06-1.061 4.5 4.5 0 0 0 0-6.364.75.75 0 0 1 0-1.061Z" />
            </svg>
          </span>
          <span className="font-[family-name:var(--font-heading)] text-lg font-black tracking-tight text-white">
            ECHO<span className="text-brand-400">REPEL</span>
          </span>
        </Link>

        <Link
          href="/#protect"
          className="shrink-0 whitespace-nowrap rounded-lg border border-brand-600 bg-brand-600 px-5 py-2 text-sm font-bold text-white transition-all hover:bg-brand-500 hover:border-brand-500"
        >
          Protect My Car →
        </Link>
      </div>
    </nav>
  );
}
