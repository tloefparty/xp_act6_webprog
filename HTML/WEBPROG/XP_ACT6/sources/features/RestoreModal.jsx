import Modal from "./Modal";

export default function RestoreModal({ deleted, onRestore, onClose }) {
  return (
    <Modal onClose={onClose}>
      <div className="mb-3 flex items-center justify-between">
        <h3 className="m-0 text-xl">📁 Deleted Quests Recovery</h3>
        <button onClick={onClose} aria-label="Close" className="cursor-pointer border-none bg-transparent text-xl text-ink-soft hover:text-coral">✕</button>
      </div>
      <p className="mb-4 text-[0.88rem] text-ink-soft">
        Select any previously deleted quest to restore it back to the main active board.
      </p>
      <div className="grid max-h-[300px] gap-2.5 overflow-y-auto">
        {deleted.length === 0 ? (
          <p className="p-3 text-center font-mono text-[0.82rem] text-ink-soft">No deleted quests to restore.</p>
        ) : (
          deleted.map((q) => (
            <div key={q.id} className="flex items-center justify-between gap-3 rounded-[10px] border border-line bg-bg px-3.5 py-2.5">
              <div>
                <strong>{q.title}</strong>
                <div className="text-[0.78rem] text-ink-soft">{q.org} (+{q.xp} XP)</div>
              </div>
              <button onClick={() => onRestore(q.id)} className="cursor-pointer rounded-full bg-gold px-3.5 py-2 text-[0.82rem] font-bold text-[#34327A] hover:brightness-110">
                Restore
              </button>
            </div>
          ))
        )}
      </div>
    </Modal>
  );
}
