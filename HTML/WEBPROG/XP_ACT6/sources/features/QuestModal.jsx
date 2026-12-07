import Modal from "./Modal";
import { TIER_LABELS } from "../prop_data/quests";

export default function QuestModal({ quest, onClose, onAccept }) {
  const money =
    quest.tier === "premium" ? `₱${quest.cost || 0} entry fee`
    : quest.tier === "paid" ? `₱${quest.payout || 0} payout`
    : "Free task";

  const meta = [
    `Tier: ${TIER_LABELS[quest.tier]}`,
    `Location: ${quest.location.replace("-", " ")}`,
    `Duration: ${quest.time_hours} hrs`,
    `Award: +${quest.xp} XP`,
    money,
  ];

  return (
    <Modal onClose={onClose}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="m-0 text-xl">{quest.title}</h3>
        <button onClick={onClose} aria-label="Close" className="cursor-pointer border-none bg-transparent text-xl text-ink-soft hover:text-coral">✕</button>
      </div>
      <p className="mb-3 text-[0.8rem] text-ink-soft">Organizer: {quest.org}</p>
      <p className="mb-5 text-[0.95rem] text-ink-soft">{quest.description}</p>
      <div className="mb-5 flex flex-wrap gap-1.5 font-mono text-[0.75rem] text-ink-soft [&>span]:rounded-full [&>span]:bg-surface [&>span]:px-2 [&>span]:py-[3px]">
        {meta.map((m) => <span key={m}>{m}</span>)}
      </div>
      <div className="flex justify-end gap-2.5">
        <button onClick={() => onAccept(quest)} className="cursor-pointer rounded-full bg-gold px-3.5 py-2 text-[0.82rem] font-bold text-[#34327A] hover:brightness-110">
          Accept Quest & Start
        </button>
        <button onClick={onClose} className="cursor-pointer rounded-full border-2 border-primary-deep bg-transparent px-3.5 py-2 text-[0.82rem] font-bold text-primary-deep">
          Close
        </button>
      </div>
    </Modal>
  );
}
