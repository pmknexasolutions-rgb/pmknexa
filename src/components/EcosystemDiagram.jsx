export default function EcosystemDiagram() {
  const nodes = [
    { step: '01', label: 'Resources' },
    { step: '02', label: 'Vendors' },
    { step: '03', label: 'Professionals' },
    { step: '04', label: 'Businesses' },
    { step: '05', label: 'Opportunities' },
    { step: '06', label: 'Growth' }
  ]

  return (
    <div className="ecosystemFlow" aria-label="Connected Ecosystem Flow">
      <svg
        className="ecosystemSvg"
        viewBox="0 0 960 130"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M 50 96 C 210 92, 320 68, 480 62 C 640 56, 760 36, 905 26"
          stroke="#d2e4f8"
          strokeWidth="3"
        />
        <path
          d="M 50 96 C 210 92, 320 68, 480 62 C 640 56, 760 36, 905 26"
          stroke="#034da9"
          strokeWidth="3"
          strokeDasharray="6 6"
        />
        {[
          { x: 50, y: 96, r: 7, c: '#034da9' },
          { x: 220, y: 83, r: 7, c: '#80d954' },
          { x: 390, y: 67, r: 8, c: '#034da9' },
          { x: 560, y: 56, r: 8, c: '#80d954' },
          { x: 730, y: 42, r: 9, c: '#034da9' },
          { x: 905, y: 26, r: 12, c: '#80d954' }
        ].map((n, idx) => (
          <g key={idx}>
            <circle cx={n.x} cy={n.y} r={n.r + 5} fill={n.c} fillOpacity="0.16" />
            <circle cx={n.x} cy={n.y} r={n.r} fill={n.c} />
          </g>
        ))}
      </svg>

      <div className="ecosystemSteps">
        {nodes.map(n => (
          <div key={n.step} className="ecosystemNode">
            <span>Stage {n.step}</span>
            {n.label}
          </div>
        ))}
      </div>
    </div>
  )
}
