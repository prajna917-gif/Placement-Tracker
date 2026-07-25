export default function ReadinessMeter({ value = 0 }) {
  const radius = 60;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  let color = "#ef4444"; // red
  if (value >= 70) color = "#22c55e"; // green
  else if (value >= 40) color = "#eab308"; // yellow

  return (
    <div className="readiness-meter">
      <svg width="150" height="150" viewBox="0 0 150 150">
        <circle cx="75" cy="75" r={radius} stroke="#2a2a2a" strokeWidth="12" fill="none" />
        <circle
          cx="75"
          cy="75"
          r={radius}
          stroke={color}
          strokeWidth="12"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform="rotate(-90 75 75)"
          style={{ transition: "stroke-dashoffset 0.6s ease" }}
        />
        <text x="75" y="82" textAnchor="middle" fontSize="28" fill="#fff" fontWeight="bold">
          {value}%
        </text>
      </svg>
      <p>Placement Readiness</p>
    </div>
  );
}
