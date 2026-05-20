export function AnnouncementBar() {
  const items = [
    '180-Day Rat Damage Refund',
    'Free Shipping on Prepaid',
    '12-Month Device Warranty',
    'Trademark Registered in India',
    '5-Minute Install — No Mechanic',
    'Works on All Cars + EVs',
  ];

  const content = items.map((item, i) => (
    <span key={i} className="flex shrink-0 items-center gap-2 px-5 text-xs font-semibold uppercase tracking-widest">
      <span className="h-1 w-1 rounded-full bg-brand-400 shrink-0" />
      {item}
    </span>
  ));

  return (
    <div className="overflow-hidden bg-brand-900 py-2 text-white">
      <div className="flex w-max animate-marquee">
        {content}
        {content}
      </div>
    </div>
  );
}
