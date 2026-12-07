const TIER_CHIPS = [
  { value: "all", label: "All" },
  { value: "paid", label: "Paid" },
  { value: "free", label: "Free Tasks" },
  { value: "premium", label: "Premium" },
];

export default function FilterBar({ filters, onChange }) {
  const { tier, location, maxHours } = filters;

  return (
    <div className="mb-3 flex flex-col items-stretch gap-4 rounded-3xl border border-line bg-surface-2 px-6 py-[18px] md:flex-row md:flex-wrap md:items-center md:justify-center md:gap-[18px]">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Quest tier">
        {TIER_CHIPS.map((c) => (
          <button
            key={c.value}
            onClick={() => onChange({ tier: c.value })}
            className={`cursor-pointer rounded-full border-[1.5px] px-3.5 py-2 text-[0.82rem] font-semibold ${
              tier === c.value
                ? "border-primary-deep bg-primary-deep text-bg"
                : "border-line bg-surface-2 text-ink-soft"
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 border-line md:border-l md:pl-[18px]">
        <label htmlFor="location-select" className="text-[0.82rem] font-semibold text-ink-soft">Where</label>
        <select
          id="location-select"
          value={location}
          onChange={(e) => onChange({ location: e.target.value })}
          className="rounded-lg border-[1.5px] border-line bg-surface-2 px-2.5 py-[7px] text-[0.9rem] text-ink"
        >
          <option value="all">Anywhere</option>
          <option value="on-campus">On campus</option>
          <option value="local">Local / nearby</option>
          <option value="remote">Remote</option>
        </select>
      </div>

      <div className="flex items-center gap-2 border-line md:border-l md:pl-[18px]">
        <label htmlFor="hours-range" className="text-[0.82rem] font-semibold text-ink-soft">
          Time I have: {maxHours >= 16 ? "Any" : `${maxHours} hrs or less`}
        </label>
        <input
          type="range" id="hours-range" min="0" max="16" step="1"
          value={maxHours}
          onChange={(e) => onChange({ maxHours: Number(e.target.value) })}
        />
      </div>
    </div>
  );
}
