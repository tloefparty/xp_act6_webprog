import { useState } from "react";

export default function AddQuestForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [org, setOrg] = useState("");
  const [tier, setTier] = useState("free");
  const [amount, setAmount] = useState(0);
  const [xp, setXp] = useState(100);
  const [timeHours, setTimeHours] = useState(2);
  const [location, setLocation] = useState("on-campus");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newQuest = {
      id: `custom-${Date.now()}`,
      tier,
      title: title.trim(),
      org: org.trim() || "Student Submission",
      description:
        description.trim() ||
        "Custom quest added directly to the XP Quest Board.",
      xp: Number(xp) || 50,
      time_hours: Number(timeHours) || 1,
      location,
      ...(tier === "premium"
        ? { cost: Number(amount) || 0 }
        : { payout: tier === "paid" ? Number(amount) || 0 : 0 }),
    };

    onAdd(newQuest);

    // Reset form fields
    setTitle("");
    setOrg("");
    setDescription("");
    setAmount(0);
    setXp(100);
    setTimeHours(2);
  };

  return (
    <section id="add-quest" className="mx-auto max-w-[1100px] px-5 py-11">
      <div className="rounded-3xl border border-line bg-linear-to-br from-surface-2 to-surface p-6 shadow-card md:p-8">
        <p className="mb-2 text-center font-mono text-[0.75rem] uppercase tracking-[0.12em] text-primary-deep">
          Post a Side Quest
        </p>
        <h2 className="mb-1 text-center text-2xl md:text-3xl">Create a New Quest</h2>
        <p className="mx-auto mb-6 max-w-[52ch] text-center text-sm text-ink-soft">
          Add a paid gig, free community event, or skill workshop straight onto the live quest board.
        </p>

        <form onSubmit={handleSubmit} className="grid gap-4">
          <div className="grid gap-4 md:grid-cols-2">
            <label className="grid gap-1 text-[0.8rem] font-semibold text-ink-soft">
              Quest Title *
              <input
                type="text"
                required
                placeholder="e.g. WebProg Activity 6 Peer Reviewer"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="rounded-xl border-[1.5px] border-line bg-bg px-3 py-2.5 text-[0.9rem] text-ink outline-none focus:border-primary"
              />
            </label>

            <label className="grid gap-1 text-[0.8rem] font-semibold text-ink-soft">
              Organizer / Client
              <input
                type="text"
                placeholder="e.g. SoCIT Student Council"
                value={org}
                onChange={(e) => setOrg(e.target.value)}
                className="rounded-xl border-[1.5px] border-line bg-bg px-3 py-2.5 text-[0.9rem] text-ink outline-none focus:border-primary"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <label className="grid gap-1 text-[0.8rem] font-semibold text-ink-soft">
              Quest Tier
              <select
                value={tier}
                onChange={(e) => setTier(e.target.value)}
                className="rounded-xl border-[1.5px] border-line bg-bg px-3 py-2.5 text-[0.9rem] text-ink outline-none focus:border-primary"
              >
                <option value="free">Free (Just for fun)</option>
                <option value="paid">Paid (Earn PHP)</option>
                <option value="premium">Premium (Paid entry)</option>
              </select>
            </label>

            <label className="grid gap-1 text-[0.8rem] font-semibold text-ink-soft">
              Location
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="rounded-xl border-[1.5px] border-line bg-bg px-3 py-2.5 text-[0.9rem] text-ink outline-none focus:border-primary"
              >
                <option value="on-campus">On-Campus</option>
                <option value="local">Local</option>
                <option value="remote">Remote</option>
              </select>
            </label>

            <label className="grid gap-1 text-[0.8rem] font-semibold text-ink-soft">
              XP Reward
              <input
                type="number"
                min="10"
                step="10"
                value={xp}
                onChange={(e) => setXp(e.target.value)}
                className="rounded-xl border-[1.5px] border-line bg-bg px-3 py-2.5 text-[0.9rem] text-ink outline-none focus:border-primary"
              />
            </label>

            <label className="grid gap-1 text-[0.8rem] font-semibold text-ink-soft">
              Est. Hours (1–16)
              <input
                type="number"
                min="1"
                max="16"
                value={timeHours}
                onChange={(e) => setTimeHours(e.target.value)}
                className="rounded-xl border-[1.5px] border-line bg-bg px-3 py-2.5 text-[0.9rem] text-ink outline-none focus:border-primary"
              />
            </label>
          </div>

          {tier !== "free" && (
            <label className="grid gap-1 text-[0.8rem] font-semibold text-ink-soft">
              {tier === "paid" ? "Payout Amount (₱ PHP)" : "Registration Cost (₱ PHP)"}
              <input
                type="number"
                min="0"
                step="50"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                className="rounded-xl border-[1.5px] border-line bg-bg px-3 py-2.5 text-[0.9rem] text-ink outline-none focus:border-primary"
              />
            </label>
          )}

          <label className="grid gap-1 text-[0.8rem] font-semibold text-ink-soft">
            Description
            <textarea
              rows={2}
              placeholder="Briefly describe what the student will do..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="rounded-xl border-[1.5px] border-line bg-bg px-3 py-2.5 text-[0.9rem] text-ink outline-none focus:border-primary"
            />
          </label>

          <div className="mt-2 flex justify-center">
            <button
              type="submit"
              className="cursor-pointer rounded-full bg-gold px-6 py-2.5 text-[0.9rem] font-bold text-[#34327A] shadow-sm transition hover:brightness-110"
            >
              + Add Quest to Board
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}