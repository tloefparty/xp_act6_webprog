import { useState } from "react";
import { AVATARS } from "../prop_data/quests";

export default function ProfileCard({ profile, activeQuests, onSave }) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(profile);

  const openEditor = () => {
    setDraft(profile);
    setEditing(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      name: draft.name.trim() || "Ajax",
      cls: draft.cls.trim() || "Second-year Student",
      avatar: draft.avatar,
    });
    setEditing(false);
  };

  const stats = [
    { label: "Active side quests", value: activeQuests },
    { label: "Free time / week", value: "~6 hrs" },
    { label: "Wallet Balance", value: "₱4,130", valueClass: "text-mint" },
    { label: "Currency", value: "PHP (₱)" },
  ];

  return (
    <div
      id="profile"
      aria-label="Your player profile"
      className="rounded-3xl border border-line bg-linear-to-br from-surface-2 to-surface p-6 shadow-card"
    >
      <div className="mb-3.5 flex items-center gap-3">
        <button
          onClick={openEditor}
          aria-label="Change avatar"
          title="Change avatar"
          className="flex h-12 w-12 shrink-0 cursor-pointer items-center justify-center rounded-[14px] border-none bg-sky-bg text-[1.4rem] hover:outline-2 hover:outline-primary"
        >
          {profile.avatar}
        </button>
        <div className="min-w-0">
          <p className="m-0 font-display text-[1.1rem] font-semibold [overflow-wrap:anywhere]">{profile.name}</p>
          <p className="m-0 text-[0.8rem] text-ink-soft [overflow-wrap:anywhere]">Class: {profile.cls}</p>
        </div>
        <span className="ml-auto shrink-0 rounded-full bg-primary-deep px-2.5 py-1 font-mono text-[0.82rem] text-bg">
          LV 7
        </span>
      </div>

      <div
        className="h-3 overflow-hidden rounded-full border border-line bg-surface"
        role="progressbar" aria-valuenow={64} aria-valuemin={0} aria-valuemax={100}
      >
        <div className="h-full w-[64%] rounded-full bg-linear-to-r from-gold to-[#ffd98a] transition-[width] duration-700" />
      </div>
      <p className="mb-4 mt-1.5 font-mono text-[0.75rem] text-ink-soft">640 / 1000 XP to next level</p>

      <ul className="mb-4 grid list-none gap-2 p-0">
        {stats.map((s) => (
          <li key={s.label} className="flex justify-between border-t border-dashed border-line pt-2 text-[0.85rem]">
            <span className="text-ink-soft">{s.label}</span>
            <strong className={s.valueClass}>{s.value}</strong>
          </li>
        ))}
      </ul>

      {!editing && (
        <button
          onClick={openEditor}
          className="cursor-pointer rounded-full border-2 border-primary-deep bg-transparent px-3.5 py-2 text-[0.82rem] font-bold text-primary-deep hover:bg-surface-2"
        >
          Edit profile
        </button>
      )}

      {editing && (
        <form onSubmit={handleSubmit} className="mt-3.5 grid gap-3 border-t border-dashed border-line pt-3.5">
          <label className="grid gap-1 text-[0.8rem] font-semibold text-ink-soft">
            Name
            <input
              type="text" maxLength={24} placeholder="Your name" autoFocus
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              className="rounded-lg border-[1.5px] border-line bg-bg px-2.5 py-2 text-[0.9rem] text-ink"
            />
          </label>
          <label className="grid gap-1 text-[0.8rem] font-semibold text-ink-soft">
            Class / role
            <input
              type="text" maxLength={30} placeholder="e.g. Second-year Student"
              value={draft.cls}
              onChange={(e) => setDraft({ ...draft, cls: e.target.value })}
              className="rounded-lg border-[1.5px] border-line bg-bg px-2.5 py-2 text-[0.9rem] text-ink"
            />
          </label>
          <fieldset className="m-0 border-none p-0">
            <legend className="mb-1 p-0 text-[0.8rem] font-semibold text-ink-soft">Avatar</legend>
            <div className="flex flex-wrap gap-1.5">
              {AVATARS.map((a) => (
                <button
                  key={a} type="button"
                  onClick={() => setDraft({ ...draft, avatar: a })}
                  className={`h-9 w-9 cursor-pointer rounded-[10px] border-[1.5px] text-base ${
                    draft.avatar === a ? "border-primary bg-sky-bg" : "border-line bg-bg"
                  }`}
                >
                  {a}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="flex gap-2">
            <button type="submit" className="cursor-pointer rounded-full bg-gold px-3.5 py-2 text-[0.82rem] font-bold text-[#34327A] hover:brightness-110">
              Save
            </button>
            <button type="button" onClick={() => setEditing(false)}
              className="cursor-pointer rounded-full border-2 border-primary-deep bg-transparent px-3.5 py-2 text-[0.82rem] font-bold text-primary-deep">
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
