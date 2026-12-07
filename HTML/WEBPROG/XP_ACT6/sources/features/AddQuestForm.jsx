import { useState } from "react";

export default function AddQuestForm({ onAdd }) {
  const [title, setTitle] = useState("");
  const [tier, setTier] = useState("Common");
  const [xp, setXp] = useState(50);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd?.({
      id: Date.now(),
      title: title.trim(),
      tier,
      xp: Number(xp) || 50,
      completed: false,
    });
    setTitle("");
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-wrap gap-2 my-4">
      <input
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="New quest title..."
        className="px-3 py-2 border rounded flex-1"
      />
      <select
        value={tier}
        onChange={(e) => setTier(e.target.value)}
        className="px-3 py-2 border rounded"
      >
        <option value="Common">Common</option>
        <option value="Rare">Rare</option>
        <option value="Epic">Epic</option>
        <option value="Legendary">Legendary</option>
      </select>
      <input
        type="number"
        value={xp}
        onChange={(e) => setXp(e.target.value)}
        min="10"
        step="10"
        className="w-24 px-3 py-2 border rounded"
      />
      <button
        type="submit"
        className="px-4 py-2 bg-indigo-600 text-white rounded font-semibold"
      >
        Add Quest
      </button>
    </form>
  );
}