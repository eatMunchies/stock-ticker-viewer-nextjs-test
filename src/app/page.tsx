export default function Home() {
  return (
    <div className="space-y-4">
      <h1 className="text-3xl font-semibold">Markets, but bearable.</h1>
      <div className="rounded-card border border-border bg-surface p-6 shadow-card">
        <h2 className="text-2xl font-semibold">AAPL</h2>
        <p className="text-muted">Apple Inc.</p>
        <div className="mt-3 flex gap-2 font-mono tabular-nums text-sm">
          <span className="rounded-full bg-gain-soft px-2.5 py-1 text-gain">▲ 1.24%</span>
          <span className="rounded-full bg-loss-soft px-2.5 py-1 text-loss">▼ 0.87%</span>
          <span className="rounded-full bg-accent-soft px-2.5 py-1 text-accent">NASDAQ</span>
        </div>
        <button className="mt-4 rounded-full bg-brand px-4 py-2 text-brand-foreground">View details</button>
      </div>
      <div className="skeleton h-24 rounded-card" />
    </div>
  );
}