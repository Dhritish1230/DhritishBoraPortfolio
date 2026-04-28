type Props = { items: string[] };

export default function Marquee({ items }: Props) {
  const row = [...items, ...items];
  return (
    <div className="overflow-hidden border-y hairline py-6">
      <div className="marquee-track flex gap-12 whitespace-nowrap">
        {row.map((t, i) => (
          <span
            key={i}
            className="font-display text-5xl md:text-7xl text-muted-foreground"
          >
            {t} <span className="text-foreground/30">✦</span>
          </span>
        ))}
      </div>
    </div>
  );
}
