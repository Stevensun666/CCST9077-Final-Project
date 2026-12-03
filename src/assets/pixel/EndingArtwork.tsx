import type { EndingId } from '../../types/story';
import { CharacterSprite } from './characters/CharacterSprite';

const endings: Record<EndingId, { label: string; closing: string }> = {
  'end-1-reality': {
    label: 'The student returns to a sunlit lecture hall, with a quantum formula on the blackboard',
    closing: 'Reality remains uncertain, and that is its promise.',
  },
  'end-2-genius': {
    label: 'The student bids farewell to Einstein beside the darkened DEUS reactor',
    closing: 'The world survives, but its rescue carries a cost.',
  },
  'end-3-perfect': {
    label: 'The student and Einstein face a luminous, perfectly ordered universe',
    closing: 'In a perfect universe, uncertainty has no place to hide.',
  },
  'end-4-zero': {
    label: 'The DEUS reactor fractures in a burst of light as the universe disappears',
    closing: 'In the end, even silence has nothing left to hold.',
  },
};

function Portrait({ character, x, y, width, expression = 'calm' }: {
  character: 'you' | 'einstein';
  x: number;
  y: number;
  width: number;
  expression?: 'calm' | 'weary' | 'worried';
}) {
  return (
    <svg x={x} y={y} width={width} height={width * 1.07} viewBox="0 0 32 34" aria-hidden="true">
      <CharacterSprite character={character} expression={expression} />
    </svg>
  );
}

function Stars({ color = '#b2d8e6', count = 55 }: { color?: string; count?: number }) {
  return <g>{Array.from({ length: count }, (_, i) =>
    <rect key={i} x={(i * 73 + 19) % 310 + 5} y={(i * 47 + 11) % 139 + 5}
      width={i % 9 === 0 ? 2 : 1} height={i % 9 === 0 ? 2 : 1}
      fill={color} opacity={.25 + (i % 4) * .17} />)}</g>;
}

function RealityScene() {
  return <g>
    <rect width="320" height="180" fill="#141b2a" />
    <rect y="11" width="320" height="99" fill="#222c3c" />
    <path d="M0 10h320v5H0zM0 108h320v7H0z" fill="#111a28" />
    {[12, 222].map(x => <g key={x}>
      <rect x={x} y="22" width="84" height="70" fill="#493e3a" />
      <rect x={x + 4} y="26" width="76" height="62" fill="#92bec8" />
      <rect x={x + 4} y="54" width="76" height="34" fill="#e2bb83" />
      <path d={`M${x + 4} 80l16-15 17 10 16-14 27 19v8H${x + 4}z`} fill="#c49d7d" />
      <path d={`M${x + 42} 26v62M${x + 4} 55h76`} stroke="#594d48" strokeWidth="4" />
      <rect x={x + 4} y="86" width="76" height="2" fill="#f3d09a" />
    </g>)}
    <rect x="101" y="24" width="118" height="67" fill="#7e6a51" />
    <rect x="105" y="28" width="110" height="59" fill="#152d30" />
    <rect x="108" y="31" width="104" height="53" fill="#1b3738" />
    <text x="160" y="52" textAnchor="middle" fill="#a2d8cf" fontSize="10" fontFamily="monospace">|ψ⟩ = α|0⟩ + β|1⟩</text>
    <path d="M122 61h75M131 68h36M174 68h18M125 75h62" stroke="#799e98" strokeWidth="1" opacity=".8" />
    <path d="M24 91l74 0 79 74h-56z" fill="#f8d8a2" opacity=".09" />
    <rect y="114" width="320" height="66" fill="#27313b" />
    {[0, 1, 2].map(i => <g key={i}>
      <path d={`M0 ${116 + i * 19}h320v7H0z`} fill={i % 2 ? '#594536' : '#73553e'} />
      <path d={`M0 ${116 + i * 19}h320v2H0z`} fill="#aa805a" />
      {Array.from({ length: 10 }, (_, j) => <rect key={j} x={j * 33 + (i % 2) * 10} y={123 + i * 19} width="21" height="10" fill="#303744" />)}
    </g>)}
    <Portrait character="you" x={137} y={84} width={48} />
    <rect x="118" y="142" width="87" height="8" fill="#976e4d" />
    <rect x="118" y="142" width="87" height="2" fill="#d3a476" />
    <path d="M149 137h17v4h-17z" fill="#d8cbb1" />
    <rect x="153" y="138" width="9" height="1" fill="#607179" />
  </g>;
}

function GeniusScene() {
  return <g>
    <rect width="320" height="180" fill="#101825" />
    <rect y="15" width="320" height="112" fill="#1c2834" />
    {[12, 35, 285, 308].map(x => <g key={x}>
      <rect x={x} y="9" width="5" height="129" fill="#35414b" />
      <rect x={x + 1} y="9" width="1" height="129" fill="#71818a" opacity=".5" />
    </g>)}
    <path d="M0 35h320M0 55h320M0 98h320" stroke="#42515b" strokeWidth="2" />
    <path d="M69 106V36h14V24h154v12h14v70" fill="#263746" stroke="#596b73" strokeWidth="3" />
    <path d="M91 96V45h14V35h110v10h14v51h-14v10H105V96z" fill="#0c1a27" stroke="#576972" strokeWidth="3" />
    <path d="M112 92V50h12V42h72v8h12v42h-12v8h-72v-8z" fill="#1b2b38" stroke="#71878c" strokeWidth="2" />
    <path d="M139 55h42v8h8v23h-8v8h-42v-8h-8V63h8z" fill="#425863" />
    <path d="M151 62h18v6h6v15h-6v5h-18v-5h-6V68h6z" fill="#799398" opacity=".65" />
    {[48, 257].map(x => <g key={x}>
      <rect x={x} y="37" width="13" height="75" fill="#5b4b42" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={x - 3} y={42 + i * 7} width="19" height="3" fill="#a98366" />)}
    </g>)}
    <path d="M20 6h54l79 125h-42zM246 6h36l-68 125h-31z" fill="#c2dbda" opacity=".06" />
    <Stars color="#c7d7d3" count={28} />
    <rect y="125" width="320" height="55" fill="#19242d" />
    <path d="M0 138h320M0 158h320M160 125l-86 55M160 125l86 55" stroke="#364a52" />
    <Portrait character="you" x={68} y={91} width={51} expression="worried" />
    <Portrait character="einstein" x={197} y={96} width={54} expression="weary" />
    <rect x="122" y="140" width="75" height="13" fill="#303e47" />
    <rect x="126" y="136" width="67" height="5" fill="#687b7e" />
    <path d="M160 136v-18m0 9-7-5" stroke="#879d84" strokeWidth="2" />
    <path d="M156 117h8v5h-8zM158 115h4v9h-4z" fill="#e6d9bb" />
  </g>;
}

function PerfectScene() {
  return <g>
    <rect width="320" height="180" fill="#0c1026" />
    <rect y="102" width="320" height="78" fill="#151a38" />
    <Stars color="#bbdcf0" />
    {[0, 1, 2, 3].map(i => <path key={i}
      d={`M${125 - i * 9} ${24 - i * 4}h${70 + i * 18}v${8 + i * 2}h${8 + i * 2}v${60 + i * 2}h-${8 + i * 2}v${8 + i * 2}h-${70 + i * 18}v-${8 + i * 2}h-${8 + i * 2}v-${60 + i * 2}h${8 + i * 2}z`}
      fill="none" stroke={['#d8fbec', '#7fe4e1', '#9d8bd4', '#405a8c'][i]} strokeWidth="2" opacity={1 - i * .12} />)}
    <path d="M160 22v105M101 76h118M119 35l82 82M201 35l-82 82" stroke="#79c9db" strokeWidth="1" opacity=".5" />
    <path d="M145 48h30v8h8v35h-8v8h-30v-8h-8V56h8z" fill="#73d9da" />
    <path d="M151 53h18v6h6v28h-6v7h-18v-7h-6V59h6z" fill="#d4f4d9" />
    <rect x="155" y="61" width="10" height="24" fill="#fff5ce" />
    <path d="M0 126h320M0 139h320M0 156h320M160 122L42 180M160 122l118 58M160 122v58" stroke="#465b87" strokeWidth="1" />
    {[23, 55, 247, 279].map((x, i) => <g key={x}>
      <path d={`M${x} 61h12v39H${x}z`} fill="#202c4a" stroke="#586b91" />
      <rect x={x + 3} y={68} width="6" height="20" fill={i % 2 ? '#a593d9' : '#76cdd3'} opacity=".65" />
    </g>)}
    <Portrait character="you" x={78} y={111} width={48} />
    <Portrait character="einstein" x={195} y={109} width={50} />
    <path d="M0 173h320v7H0z" fill="#11182c" />
  </g>;
}

function ZeroScene() {
  return <g>
    <rect width="320" height="180" fill="#0a0c19" />
    <rect y="118" width="320" height="62" fill="#171522" />
    <Stars color="#d5bcc5" count={38} />
    <path d="M0 46l71 13 19 29-20 15L0 98zM320 27l-77 30-16 30 25 20 68-11z" fill="#222b37" />
    <path d="M0 54l65 12M320 38l-70 27M0 101l72 8M320 100l-67 13" stroke="#73535c" strokeWidth="3" />
    {[32, 54, 255, 277].map(x => <g key={x}>
      <rect x={x} y="42" width="11" height="80" fill="#463640" />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={x - 3} y={47 + i * 9} width="17" height="3" fill="#a65c61" />)}
    </g>)}
    <path d="M112 31h96l23 24v54l-23 23h-96l-23-23V55z" fill="#293340" stroke="#6b6069" strokeWidth="4" />
    <path d="M119 40h82l20 20v43l-20 20h-82l-20-20V60z" fill="#1a2433" stroke="#b37c7c" strokeWidth="2" />
    <path d="M124 47h72l17 17v35l-17 17h-72l-17-17V64z" fill="#963f51" opacity=".18" />
    <path d="M132 55h56l17 17v19l-17 17h-56l-17-17V72z" fill="#ee987d" opacity=".13" />
    <path d="M125 54l20-12 15 13 19-17 20 16 17 23-19 18 2 22-24 2-17 17-17-16-23-3 4-23-19-17z" fill="#e2b9a7" opacity=".25" />
    <path d="M145 36l-8 29 15 8-20 42 30-27 9 22 3-29 26-15-28 3 6-31-18 25z" fill="#f8e6ca" />
    <path d="M159 4l-3 38M117 25l19 35M203 20l-29 43M80 79l53-5M241 80l-57-4M104 137l36-43M213 145l-39-55" stroke="#f4bca7" strokeWidth="2" opacity=".75" />
    <path d="M113 52l-12-9-9 5M206 53l13-14 8 4M118 103l-13 12 4 11M204 102l14 10-3 13" fill="none" stroke="#d88883" strokeWidth="2" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => <g key={i}>
      <rect x={72 + (i * 41) % 178} y={18 + (i * 29) % 119} width={i % 3 === 0 ? 4 : 2}
        height={i % 3 === 0 ? 4 : 2} fill={i % 2 ? '#f5c2aa' : '#c8757d'} />
    </g>)}
    {[0, 1, 2, 3, 4, 5, 6, 7].map(i => <rect key={i} x={22 + i * 41} y={124 + (i % 3) * 12}
      width={6 + (i % 2) * 5} height="4" fill={i % 2 ? '#805d68' : '#a66f6d'} />)}
    <path d="M0 162l45-9 37 10 35-8 37 11 31-10 42 8 34-13 59 12v17H0z" fill="#10111d" />
    <path d="M14 161h29v-7h14v4h13v6H14zM231 163h15v-8h22v4h23v7h-60z" fill="#30303b" />
    <path d="M23 159h14M247 159h12" stroke="#9c6670" strokeWidth="2" />
  </g>;
}

export function EndingArtwork({ endingId }: { endingId: EndingId }) {
  const { label, closing } = endings[endingId];
  return (
    <figure className="ending-art">
      <svg viewBox="0 0 320 180" role="img" aria-label={label} shapeRendering="crispEdges">
        {endingId === 'end-1-reality' ? <RealityScene /> :
          endingId === 'end-2-genius' ? <GeniusScene /> :
            endingId === 'end-3-perfect' ? <PerfectScene /> : <ZeroScene />}
        <rect x="3" y="3" width="314" height="174" fill="none" stroke="#b99761" opacity=".65" />
        <path d="M8 17V8h9M303 8h9v9M8 163v9h9M303 172h9v-9" fill="none" stroke="#e1c18b" opacity=".75" />
      </svg>
      <figcaption>{closing}</figcaption>
    </figure>
  );
}
