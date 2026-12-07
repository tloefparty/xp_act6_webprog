import { TIER_LABELS } from "../prop_data/quests";

const TIER_BORDER = {
  paid: "border-t-sky",
  free: "border-t-mint",
  premium: "border-t-coral",
};

function MoneyTag({ quest }) {
  if (quest.tier === "premium") return <span className="font-bold text-primary-deep">₱{quest.cost || 0} entry fee</span>;
  if (quest.tier === "paid") return <span className="font-bold text-primary-deep">₱{quest.payout || 0} (Gets Paid)</span>;
  return <span className="font-bold text-mint">Free (Just for fun)</span>;
}

export default function QuestCard({ quest, onOpen, onDelete }) {
  // Bold the first two words of the title for readability
  const words = quest.title.split(" ");
  const boldPart = words.slice(0, 2).join(" ");
  const rest = words.slice(2).join(" ");

  return (
    <article
      onClick={() => onOpen(quest)}
      className={`relative flex cursor-pointer flex-col gap-2 rounded-2xl border border-t-[5px] border-line bg-surface-2 p-5 transition hover:-translate-y-0.5 hover:shadow-card ${TIER_BORDER[quest.tier]}`}
    >
      <button
        onClick={(e) => { e.stopPropagation(); onDelete(quest.id); }}
        aria-label="Delete quest"
        title="Delete quest"
        className="absolute right-3 top-3 cursor-pointer border-none bg-transparent text-[0.95rem] text-coral"
      >
        ✕
      </button>

      <div className="flex items-start justify-between gap-2 pr-5">
        <div>
          <p className="m-0 font-display text-base font-semibold text-ink">
            <strong>{boldPart}</strong> {rest}
          </p>
          <p className="mt-0.5 text-[0.8rem] text-ink-soft">{quest.org}</p>
        </div>
        <span className="whitespace-nowrap rounded-full bg-surface px-2 py-1 font-mono text-[0.75rem] text-primary-deep">
          +{quest.xp} XP
        </span>
      </div>

      <p className="grow text-[0.88rem] text-ink-soft">{quest.description}</p>

      <div className="flex flex-wrap gap-1.5 border-t border-dashed border-line pt-2.5 font-mono text-[0.75rem] text-ink-soft [&>span]:rounded-full [&>span]:bg-surface [&>span]:px-2 [&>span]:py-[3px]">
        <span>{TIER_LABELS[quest.tier]}</span>
        <span>{quest.location.replace("-", " ")}</span>
        <span>{quest.time_hours} hrs</span>
        <MoneyTag quest={quest} />
      </div>
    </article>
  );
}
