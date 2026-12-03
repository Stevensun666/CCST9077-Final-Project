/** Original code-native pixel illustrations, sharing the game's SVG palette and grid. */
const labels: Record<string, string> = {
  Prologue: 'A broken clock opens a path between 2026 and Princeton in 1955',
  'Chapter 1': 'A brass quantum box releases two possible states into a dark laboratory',
  'Chapter 2': 'Two correlated photons above separated cells, linked by a classical heating pipe',
  'Chapter 3': 'Ivory dice float above a Bell experiment and its classical boundary',
  'Final Chapter': 'The DEUS reactor ignites a newborn universe between copper coils',
};

function Stars() {
  return <>{Array.from({ length: 65 }, (_, i) => <rect key={i}
    x={(i * 73 + 19) % 318} y={(i * 31 + 7) % 126} width={i % 7 === 0 ? 2 : 1} height={i % 7 === 0 ? 2 : 1}
    fill={i % 3 === 0 ? '#f5ce82' : '#839fba'} opacity={0.3 + (i % 4) * 0.15} />)}</>;
}

function Ground() {
  return <g><rect y="139" width="320" height="41" fill="#101c2b" />
    {[147, 159, 177].map(y => <rect key={y} y={y} width="320" height="1" fill="#243747" />)}
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M${160 + (i - 6) * 23} 139 L${160 + (i - 6) * 60} 180`} stroke="#243747" />)}
  </g>;
}

function ClockScene() {
  return <g>
    <rect y="89" width="320" height="50" fill="#172034" />
    {[10, 36, 64, 244, 274].map((x, i) => <g key={x}>
      <rect x={x} y={83 - i % 2 * 13} width="28" height="56" fill="#293040" />
      <rect x={x + 3} y={77 - i % 2 * 13} width="22" height="6" fill="#343b4b" />
      {[0, 1, 2].map(j => <rect key={j} x={x + 7 + j % 2 * 11} y={93 + j * 12} width="5" height="7" fill="#c7955e" />)}
    </g>)}
    <path d="M142 24h36v6h14v12h10v50h-10v14h-14v6h-36v-6h-14V92h-10V42h10V30h14z" fill="#9a754e" />
    <path d="M144 31h32v7h12v14h7v31h-7v14h-12v7h-32v-7h-12V83h-7V52h7V38h12z" fill="#1b293e" />
    <path d="M145 38h28v7h12v14h4v20h-10v12h-24v-8h9V72h-10V58h-9z" fill="#73dce6" opacity=".18" />
    <path d="M159 40v28h-22" fill="none" stroke="#f6dfa2" strokeWidth="3" />
    <path d="M174 29l-12 22 7 16-19 20 7 24-15 28" fill="none" stroke="#69edf2" strokeWidth="3" />
    {[0, 1, 2, 3, 4].map(i => <rect key={i} x={148 - i * 6} y={112 + i * 8} width={24 + i * 12} height="3" fill="#4896ac" opacity={.8 - i * .1} />)}
    <text x="59" y="54" fill="#cbbf9e" fontSize="13">1955</text>
    <text x="221" y="54" fill="#6cbdc8" fontSize="13">2026</text>
    <rect x="156" y="137" width="8" height="9" fill="#f2d0a4" />
    <rect x="151" y="146" width="18" height="20" fill="#657a9a" />
    <path d="M153 166v10m13-10v10" stroke="#9eb4c7" strokeWidth="4" />
  </g>;
}

function BoxScene() {
  return <g>
    <path d="M20 32h69v2H20zm211 0h69v2h-69z" fill="#3c4a58" />
    <rect x="38" y="130" width="244" height="7" fill="#5c6672" />
    <rect x="48" y="137" width="7" height="43" fill="#2e3c50" />
    <rect x="267" y="137" width="7" height="43" fill="#2e3c50" />
    <path d="M120 100l14-24h65l14 24z" fill="#c38f50" />
    <path d="M129 94l10-13h54l9 13z" fill="#0b1825" />
    <rect x="120" y="101" width="93" height="29" fill="#64442e" />
    <rect x="125" y="105" width="83" height="21" fill="#9a6b3e" />
    <rect x="158" y="109" width="15" height="11" fill="#f5d995" />
    <rect x="164" y="112" width="3" height="5" fill="#503b2f" />
    <path d="M137 89V64h-9V46m64 43V66h9V40" stroke="#58cadc" strokeWidth="2" fill="none" />
    <path d="M147 88V51h22V27h17m-9 61V60h-24V31h-13" stroke="#b49bee" strokeWidth="2" fill="none" />
    <rect x="105" y="26" width="27" height="27" fill="#203c4c" />
    <text x="112" y="46" fontSize="21" fill="#92f2eb">0</text>
    <rect x="197" y="23" width="27" height="27" fill="#363052" />
    <text x="204" y="43" fontSize="21" fill="#d1b9ff">1</text>
    {[0, 1, 2, 3, 4].map(i => <rect key={i} x={143 + i * 11} y={70 - (i % 3) * 13} width="3" height="3" fill="#e6d5a5" />)}
    <rect x="62" y="119" width="30" height="10" fill="#d4c8aa" /><rect x="67" y="122" width="19" height="2" fill="#53687c" />
  </g>;
}

function EntanglementScene() {
  return <g>
    <path d="M19 89h105v50H19zm177 0h105v50H196z" fill="#233347" />
    <path d="M26 94h91v45H26zm177 0h91v45h-91z" fill="#111c2b" />
    {[35, 53, 71, 89, 212, 230, 248, 266].map(x => <rect key={x} x={x} y="94" width="4" height="45" fill="#3e5166" />)}
    <path d="M0 154h320v8H0z" fill="#886746" /><rect y="154" width="320" height="2" fill="#d5a46b" />
    <path d="M67 54h37v-7h30v-7h52v7h30v7h37" stroke="#47627b" strokeWidth="2" strokeDasharray="3 5" fill="none" />
    {[63, 251].map((x, i) => <g key={x}>
      <rect x={x - 16} y="47" width="33" height="26" fill={i ? '#302d52' : '#193d50'} />
      <rect x={x - 10} y="41" width="21" height="38" fill={i ? '#4f4385' : '#246a7a'} />
      <rect x={x - 8} y="49" width="17" height="22" fill={i ? '#ba9eff' : '#76e7e8'} />
      <rect x={x - 3} y="54" width="7" height="12" fill="#f4f4d5" />
      <path d={`M${x} 80v9`} stroke="#607e99" strokeWidth="2" />
    </g>)}
    <text x="58" y="114" fontSize="12" fill="#76e7e8">A</text><text x="246" y="114" fontSize="12" fill="#ba9eff">B</text>
    {[131, 140, 149, 168, 183].map((x, i) => <rect key={x} x={x} y="167" width={i > 2 ? 9 : 3} height="3" fill="#f5d69b" />)}
  </g>;
}

function DiceScene() {
  return <g>
    <path d="M45 130h230v5H45zm10 5h210v18H55z" fill="#30445a" />
    <path d="M69 119V91h17v28zm32 0V80h17v39zm32 0V69h17v50z" fill="#73a3b2" />
    <path d="M184 119V67h20v52zm34 0V52h20v67z" fill="#ac93e0" />
    <path d="M61 76h193" stroke="#d7ad6b" strokeWidth="2" strokeDasharray="4 4" />
    <g transform="translate(87 20)">
      <path d="M0 8L14 0h33v33l-14 9H0z" fill="#887a71" />
      <rect y="8" width="33" height="34" fill="#ecdfbb" />
      <path d="M0 8L14 0h33l-14 8z" fill="#fff0ce" />
      {[[7,15],[22,15],[7,29],[22,29]].map(([x,y]) => <rect key={`${x}-${y}`} x={x} y={y} width="5" height="5" fill="#29354a" />)}
    </g>
    <g transform="translate(178 17)">
      <path d="M0 0h27l10 10v27H10L0 27z" fill="#8d7d77" />
      <rect x="10" y="10" width="27" height="27" fill="#f2e4c6" />
      {[[15,15],[22,22],[29,29]].map(([x,y]) => <rect key={x} x={x} y={y} width="4" height="4" fill="#29354a" />)}
    </g>
    <text x="76" y="166" fontSize="10" fill="#b8cddd">75%</text><text x="194" y="166" fontSize="10" fill="#d1b5ff">85.4%</text>
  </g>;
}

function GenesisScene() {
  return <g>
    {[70, 235].map(x => <g key={x}><rect x={x} y="33" width="15" height="105" fill="#70442e" />
      {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={x - 3} y={38 + i * 8} width="21" height="4" fill="#ce8751" /><rect x={x - 3} y={38 + i * 8} width="21" height="1" fill="#f6c184" /></g>)}
    </g>)}
    {[0, 1, 2, 3].map(i => <path key={i} d={`M${137-i*10} ${26+i*3}h${46+i*20}v10h12v${65-i*4}h-12v10h-${46+i*20}v-10h-12V${36+i*3}h12z`} fill="none" stroke={['#d9fbe3','#70e9e2','#3b9fae','#23546d'][i]} strokeWidth="3" />)}
    <path d="M147 55h26v10h10v24h-10v10h-26V89h-10V65h10z" fill="#9cf0dd" />
    <rect x="150" y="63" width="20" height="29" fill="#fff6c6" />
    <path d="M160 10v21m0 84v28M91 76h20m98 0h20M113 36l14 14m66 48 14 14" stroke="#b0f3ee" strokeWidth="2" />
    <rect x="67" y="139" width="186" height="17" fill="#34475d" />
    {[91, 116, 141, 166, 191, 216].map((x,i) => <rect key={x} x={x} y="145" width="13" height="3" fill={i % 2 ? '#b6a2e8' : '#7fe4d9'} />)}
    <path d="M151 158h18v7h15v7h18v8h-84v-8h18v-7h15z" fill="#426c7a" />
  </g>;
}

export function ChapterArtwork({ chapter }: { chapter: string }) {
  return <svg className="chapter-artwork" viewBox="0 0 320 180" role="img"
    aria-label={labels[chapter] ?? chapter} shapeRendering="crispEdges" fontFamily="monospace">
    <rect width="320" height="180" fill="#0b1221" /><rect y="60" width="320" height="79" fill="#111d30" />
    <Stars /><Ground />
    {chapter === 'Prologue' ? <ClockScene /> : chapter === 'Chapter 1' ? <BoxScene /> :
      chapter === 'Chapter 2' ? <EntanglementScene /> : chapter === 'Chapter 3' ? <DiceScene /> : <GenesisScene />}
    <rect x="3" y="3" width="314" height="174" fill="none" stroke="#b99761" opacity=".4" />
  </svg>;
}
