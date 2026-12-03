export function ScienceArtwork({ noteId }: { noteId: string }) {
  return <svg viewBox="0 0 160 90" className="science-artwork" role="img" shapeRendering="crispEdges"
    aria-label={noteId === 'magic-box-superposition' ? 'A qubit rotated from superposition to zero' :
      noteId === 'no-signaling-entanglement' ? 'Two correlated detectors with locally random results' : 'CHSH bars: classical 75 percent, quantum 85.4 percent'}>
    {noteId === 'magic-box-superposition' ? <g>
      <path d="M13 30h42v32H13z" fill="#c39154" /><path d="M17 34h34v23H17z" fill="#182c40" />
      <text x="20" y="50" fontFamily="monospace" fontSize="11" fill="#8ae8e1">|+⟩</text>
      <path d="M62 45h31m-7-6 7 6-7 6" stroke="#f7d899" fill="none" strokeWidth="2" />
      <text x="72" y="32" fontSize="10" fill="#e8d0a1">H</text>
      <rect x="104" y="30" width="42" height="32" fill="#c39154" /><rect x="108" y="34" width="34" height="23" fill="#182c40" />
      <text x="111" y="50" fontFamily="monospace" fontSize="11" fill="#8ae8e1">|0⟩</text>
    </g> : noteId === 'no-signaling-entanglement' ? <g>
      <path d="M36 36h88" stroke="#d6b272" strokeWidth="2" strokeDasharray="2 5" />
      {[25, 115].map((x,i) => <g key={x}><rect x={x} y="24" width="20" height="24" fill={i ? '#bba2f2' : '#83e8e1'} />
        <rect x={x + 6} y="30" width="8" height="12" fill="#f4edc8" />
        <text x={x + 10} y="66" textAnchor="middle" fontFamily="monospace" fontSize="10" fill="#dfdbcc">50/50</text></g>)}
    </g> : <g>
      <path d="M24 12v62h116" fill="none" stroke="#c8b58d" strokeWidth="2" />
      <rect x="43" y="29" width="26" height="44" fill="#80c4cf" /><rect x="96" y="22" width="26" height="51" fill="#b9a1ef" />
      <path d="M25 29h116" stroke="#f9d99a" strokeDasharray="3 3" />
      <text x="56" y="86" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#e6d4af">75%</text>
      <text x="109" y="86" textAnchor="middle" fontFamily="monospace" fontSize="9" fill="#e6d4af">85.4%</text>
    </g>}
  </svg>;
}
