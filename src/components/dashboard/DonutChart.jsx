export default function DonutChart({ value, color }) {
  const r = 42;
  const c = 2 * Math.PI * r;

  return (
    <svg className="donut" viewBox="0 0 100 100" role="img" aria-label={`${value}%`}>
      <circle cx="50" cy="50" r={r} fill="none" stroke="#E5E5E5" strokeWidth="10" />
      <circle
        cx="50"
        cy="50"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="10"
        strokeDasharray={`${(value / 100) * c} ${c}`}
        transform="rotate(-90 50 50)"
      />
      <text x="50" y="56" textAnchor="middle" fontSize="20" fontWeight="500">
        {value}%
      </text>
    </svg>
  );
}