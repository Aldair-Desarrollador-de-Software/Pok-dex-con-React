const MAX_STAT = 255;

const colorFor = (v: number) =>
  v < 50 ? "#ef4444" : v < 80 ? "#f59e0b" : v < 110 ? "#84cc16" : v < 150 ? "#22c55e" : "#06b6d4";

export function StatBar({ label, value }: { label: string; value: number }) {
  return (
    <div className="stat">
      <span className="stat__label">{label}</span>
      <span className="stat__value">{value}</span>
      <div
        className="stat__track"
        role="meter"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={MAX_STAT}
        aria-valuenow={value}
      >
        <div
          className="stat__fill"
          style={{ width: `${(value / MAX_STAT) * 100}%`, backgroundColor: colorFor(value) }}
        />
      </div>
    </div>
  );
}
