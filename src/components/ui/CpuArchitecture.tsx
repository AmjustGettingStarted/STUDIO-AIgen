"use client";
export default function CpuArchitecture() {
  const gradientId = "cpu-grad";
  const textGradId = "cpu-text-grad";

  const paths = [
    "M 10 20 h 79.5 q 5 0 5 5 v 30",
    "M 10 70 h 79.5 q 5 0 5 -5 v -30",
    "M 190 20 h -79.5 q -5 0 -5 5 v 30",
    "M 190 70 h -79.5 q -5 0 -5 -5 v -30",
    "M 60 0 v 19.5 q 0 5 5 5 h 30",
    "M 100 0 v 24.5",
    "M 140 0 v 19.5 q 0 5 -5 5 h -30",
    "M 60 90 v -19.5 q 0 -5 5 -5 h 30",
    "M 100 90 v -24.5",
    "M 140 90 v -19.5 q 0 -5 -5 -5 h -30",
  ];

  return (
    <svg viewBox="0 0 200 90" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-[320px]">
      <defs>
        <radialGradient id={gradientId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#8b5cf6" />
        </radialGradient>
        <linearGradient id={textGradId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#666666">
            <animate attributeName="offset" values="-2; -1; 0" dur="5s" repeatCount="indefinite" />
          </stop>
          <stop offset="25%" stopColor="white">
            <animate attributeName="offset" values="-1; 0; 1" dur="5s" repeatCount="indefinite" />
          </stop>
          <stop offset="50%" stopColor="#666666">
            <animate attributeName="offset" values="0; 1; 2" dur="5s" repeatCount="indefinite" />
          </stop>
        </linearGradient>
        {paths.map((p, i) => (
          <mask key={i} id={`cpu-mask-${i+1}`}>
            <path d={p} stroke="white" strokeWidth="16" fill="none" />
          </mask>
        ))}
      </defs>

      {/* Circuit paths */}
      {paths.map((p, i) => (
        <path key={i} d={p} stroke="#e4e4e7" strokeWidth="1.5" fill="none" />
      ))}

      {/* Center chip */}
      <rect x="85" y="24.5" width="30" height="41" rx="3" fill="#09090b" />
      <text x="100" y="49" textAnchor="middle" fontSize="6" fontWeight="600" fontFamily="monospace" fill={`url(#${textGradId})`}>
        STUDIO
      </text>
      <text x="100" y="57" textAnchor="middle" fontSize="4" fontFamily="monospace" fill="#666">
        v2.0
      </text>

      {/* Animated dots */}
      {paths.map((_, i) => (
        <g key={i} mask={`url(#cpu-mask-${i+1})`}>
          <circle
            className={`cpu-architecture cpu-line-${i+1}`}
            r="5"
            fill={`url(#${gradientId})`}
          />
        </g>
      ))}
    </svg>
  );
}
