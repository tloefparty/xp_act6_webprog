import { TIER_INFO } from "../prop_data/quests";

export default function TierCards() {
  return (
    <section id="how" className="mx-auto max-w-[1100px] px-5 py-11">
      <p className="mb-2.5 text-center font-mono text-[0.75rem] uppercase tracking-[0.12em] text-primary-deep">How XP works</p>
      <h2 className="mb-1 text-center text-3xl">Three quest tiers. One board.</h2>
      <p className="mx-auto mb-7 max-w-[50ch] text-center text-ink-soft">
        Every opportunity on XP is sorted into a tier so you always know what you're signing up for before you tap in.
      </p>
      <div className="mt-4 grid gap-[18px] md:grid-cols-3">
        {TIER_INFO.map((t) => (
          <div key={t.id} className={`rounded-3xl border border-line px-5 py-6 ${t.bg}`}>
            <span className="text-[1.6rem]">{t.icon}</span>
            <h3 className="mb-1.5 mt-2.5 text-[1.15rem]">{t.title}</h3>
            <p className="m-0 text-[0.9rem] text-ink-soft">{t.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
