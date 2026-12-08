const hill = (cx, cy, r) => (
  <g key={cx}>
    <circle cx={cx} cy={cy} r={r} fill="#b09781" stroke="#f2cdab" strokeWidth="2" />
    {[10, 14, 34, 56, 80].filter((d) => d < r).map((d) => (
      <circle key={d} cx={cx} cy={cy} r={r - d} fill="none" stroke="#f2cdab" strokeWidth={d < 20 ? 2 : 1} />
    ))}
  </g>
);

export function Waves() {
  return (
    <svg className="waves" viewBox="0 0 1440 280" aria-hidden="true">
      {[[45, 360, 205], [1385, 330, 290], [185, 330, 88], [1060, 340, 108], [1215, 330, 90], [1360, 335, 88]].map((h) => hill(...h))}
      <rect y="242" width="1440" height="40" fill="#b09781" />
    </svg>
  );
}
