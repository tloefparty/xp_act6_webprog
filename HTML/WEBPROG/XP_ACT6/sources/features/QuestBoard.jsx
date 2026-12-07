import FilterBar from "./FilterBar";
import QuestCard from "./QuestCard";

export default function QuestBoard({ quests, filters, onFilterChange, deletedCount, onOpenQuest, onDeleteQuest, onOpenRestore }) {
  return (
    <section id="quests" className="mx-auto max-w-[1100px] px-5 py-11">
      <p className="mb-2.5 text-center font-mono text-[0.75rem] uppercase tracking-[0.12em] text-primary-deep">Quest Board</p>
      <h2 className="mb-1 text-center text-3xl">Find a quest that fits you</h2>
      <p className="mx-auto mb-7 max-w-[50ch] text-center text-ink-soft">
        Filtered instantly right in your browser. Narrow your hunt down to paid tasks, free events, or location targets.
      </p>

      <FilterBar filters={filters} onChange={onFilterChange} />

      <div className="mb-5 text-center">
        <button
          onClick={onOpenRestore}
          className="cursor-pointer rounded-full border-2 border-primary-deep bg-transparent px-3.5 py-2 text-[0.82rem] font-bold text-primary-deep hover:bg-surface-2"
        >
          📁 View/Restore Deleted Quests ({deletedCount})
        </button>
      </div>

      <p className="my-3.5 text-center font-mono text-[0.8rem] text-ink-soft">{quests.length} quests match</p>

      <div className="grid gap-[18px] md:grid-cols-2 lg:grid-cols-3" aria-live="polite">
        {quests.length === 0 ? (
          <p className="col-span-full px-5 py-10 text-center font-mono text-ink-soft">
            No tasks or events match your current view filters.
          </p>
        ) : (
          quests.map((q) => (
            <QuestCard key={q.id} quest={q} onOpen={onOpenQuest} onDelete={onDeleteQuest} />
          ))
        )}
      </div>
    </section>
  );
}
