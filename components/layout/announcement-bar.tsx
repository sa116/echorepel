export function AnnouncementBar() {
  const items = [
    '180-Day Rat Damage Refund',
    'Free Shipping on Prepaid',
    '12-Month Device Warranty',
    'Trademark Registered in India',
    '5-Min Install · No Mechanic',
    'Works on All Cars + EVs',
  ];

  const content = items.map((item, i) => (
    <span key={i} className="flex shrink-0 items-center gap-2.5 px-6 text-[10px] font-black uppercase tracking-[0.2em]">
      <span className="h-1 w-1 rounded-full bg-brand-400 shrink-0" />
      {item}
    </span>
  ));

  return (
    <div className="overflow-hidden border-b border-white/5 bg-[#070d16] py-2 text-neutral-400">
      <div className="flex w-max animate-marquee">
        {content}
        {content}
      </div>
    </div>
  );
}
