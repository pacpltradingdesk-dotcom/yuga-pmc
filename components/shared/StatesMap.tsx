interface StatesMapProps {
  states: string[];
}

export function StatesMap({ states }: StatesMapProps): React.ReactElement {
  return (
    <div className="flex flex-col gap-6">
      {/* Header */}
      <div className="flex flex-col gap-1">
        <p
          className="font-display text-2xl font-bold text-text"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {states.length} States
        </p>
        <p className="text-muted text-sm">
          Pan-India footprint across India&apos;s road-building states.
        </p>
      </div>

      {/* Chip grid */}
      <ul className="flex flex-wrap gap-2" aria-label="States covered">
        {states.map((state) => (
          <li
            key={state}
            className="bg-surface border border-border rounded-full px-3 py-1 text-sm text-muted
              transition-colors duration-[var(--duration)]
              hover:text-text hover:border-accent/60 hover:bg-surface-2
              cursor-default select-none"
          >
            {state}
          </li>
        ))}
      </ul>
    </div>
  );
}
