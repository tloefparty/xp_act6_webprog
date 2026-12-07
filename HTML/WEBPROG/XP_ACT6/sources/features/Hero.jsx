export default function Hero({ questCount, totalXp, children }) {
  return (
    <section className="mx-auto grid max-w-[1100px] items-center gap-8 px-5 py-12 md:grid-cols-[1.2fr_0.8fr]">
      <div>
        <p className="mb-2.5 font-mono text-[0.75rem] uppercase tracking-[0.12em] text-primary-deep">
          Student Side-Quest Tracker
        </p>
        <h1 className="mb-3 font-display text-4xl font-bold leading-tight md:text-5xl">
          Turn campus gigs & free time into XP.
        </h1>
        <p className="mb-6 max-w-[48ch] text-ink-soft">
          Browse paid student tasks, free weekend events, and skill bootcamps tailored to your schedule.
        </p>
        <div className="flex flex-wrap gap-3 font-mono text-[0.82rem]">
          <span className="rounded-full border border-line bg-surface px-3.5 py-1.5">
            🎯 {questCount} Quests Available
          </span>
          <span className="rounded-full border border-line bg-surface px-3.5 py-1.5">
            ⚡ {totalXp} Total XP Pool
          </span>
        </div>
      </div>

      {/* Renders <ProfileCard /> passed from App.jsx */}
      <div>{children}</div>
    </section>
  );
}