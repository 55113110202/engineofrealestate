"use client"

export function PropertySourcingFlow() {
  return (
    <>
      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes dash-flow {
          to { stroke-dashoffset: -30; }
        }
        .node-group {
          cursor: pointer;
          transition: all 0.3s ease;
        }
        .node-group:hover .bg-rect {
          stroke-width: 4px;
          fill: #f8fafc;
        }
        .node-group:hover .icon-circle {
          fill: #000;
          stroke: #000;
        }
        .node-group:hover .icon-path {
          stroke: #fff;
          fill: none;
        }
        .connector-path {
          fill: none;
          stroke: #000000;
          stroke-width: 2;
          stroke-dasharray: 10 5;
          animation: dash-flow 1s linear infinite;
          stroke-linecap: round;
        }
        .bg-rect {
          fill: #ffffff;
          stroke: #000000;
          stroke-width: 2.5px;
          transition: all 0.3s ease;
        }
        .icon-circle {
          fill: #ffffff;
          stroke: #000000;
          stroke-width: 2px;
          transition: all 0.3s ease;
        }
        .icon-path {
          fill: none;
          stroke: #000000;
          stroke-width: 2px;
          stroke-linecap: round;
          stroke-linejoin: round;
          transition: all 0.3s ease;
        }
        .diamond-shape {
          fill: #ffffff;
          stroke: #000000;
          stroke-width: 3px;
        }
        .accent-line {
          stroke: #000000;
          stroke-width: 4px;
          stroke-linecap: round;
        }
        .title-text {
          font-weight: 700;
          font-size: 16px;
        }
        .sub-text {
          font-weight: 400;
          font-size: 12px;
          opacity: 0.8;
        }
        .match-text {
          font-weight: 800;
          font-size: 13px;
          fill: #000;
        }
        .label-bg {
          fill: #fff;
          stroke: #000;
          stroke-width: 1.5px;
        }
        .property-sourcing-flow svg text {
          user-select: none;
          pointer-events: none;
          fill: #000000;
        }
      `}} />

      {/* Desktop View */}
      <div className="hidden md:flex w-full justify-center items-center relative property-sourcing-flow">
        <svg viewBox="0 0 1200 600" preserveAspectRatio="xMidYMid meet" className="w-full h-full max-w-full">
          <defs>
            <marker id="arrowhead" markerWidth="12" markerHeight="12" refX="10" refY="6" orient="auto">
              <path d="M2,2 L10,6 L2,10 L2,2" fill="#000000" />
            </marker>
          </defs>

          {/* === CONNECTIONS LAYER === */}
          {/* 1 -> 2 */}
          <path d="M 280 120 L 380 120" className="connector-path" markerEnd="url(#arrowhead)" />
          {/* 2 -> 3 */}
          <path d="M 640 120 L 740 120" className="connector-path" markerEnd="url(#arrowhead)" />
          {/* 3 -> Diamond */}
          <path d="M 1000 120 L 1030 120 Q 1060 120 1060 150 L 1060 250" className="connector-path" markerEnd="url(#arrowhead)" />
          {/* Diamond -> 5 (Match) */}
          <path d="M 1060 350 L 1060 400 Q 1060 430 1030 430 L 1000 430" className="connector-path" markerEnd="url(#arrowhead)" />
          <text x="1080" y="380" className="match-text">MATCH</text>
          {/* Diamond -> 1 (No Match - Loop Back) */}
          <path d="M 1010 300 L 150 300 L 150 170" className="connector-path" markerEnd="url(#arrowhead)" />

          {/* No Match Label */}
          <g transform="translate(450, 285)">
            <rect className="label-bg" x="0" y="0" width="100" height="30" rx="15" />
            <text x="50" y="20" className="match-text" textAnchor="middle" dominantBaseline="middle">NO MATCH</text>
          </g>

          {/* 5 -> 6 */}
          <path d="M 740 430 L 640 430" className="connector-path" markerEnd="url(#arrowhead)" />
          {/* 6 -> 7 */}
          <path d="M 380 430 L 280 430" className="connector-path" markerEnd="url(#arrowhead)" />

          {/* === NODES LAYER === */}
          {/* Node 1: Needs Profiling */}
          <g className="node-group" transform="translate(20, 70)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <path className="icon-path" d="M215 45 a 5 5 0 1 1 10 0 a 5 5 0 1 1 -10 0 M225 55 l 5 5" />
            <text x="20" y="65" className="title-text">Needs Profiling</text>
            <text x="20" y="85" className="sub-text">& Refinement</text>
          </g>

          {/* Node 2: Generate Options */}
          <g className="node-group" transform="translate(380, 70)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <path className="icon-path" d="M212 58 L212 50 M218 58 L218 42 M224 58 L224 46" />
            <text x="20" y="65" className="title-text">Property Options</text>
            <text x="20" y="85" className="sub-text">w/ Data-Backed Insights</text>
          </g>

          {/* Node 3: Digital Showcasing */}
          <g className="node-group" transform="translate(740, 70)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <path className="icon-path" d="M210 50 Q220 40 230 50 Q220 60 210 50 M220 50 L220 50" />
            <circle cx="220" cy="50" r="2" fill="#000" />
            <text x="20" y="65" className="title-text">Digital Showcasing</text>
            <text x="20" y="85" className="sub-text">& Assisted Site Visits</text>
          </g>

          {/* Decision Node: Diamond */}
          <g transform="translate(1010, 250)">
            <polygon className="diamond-shape" points="50,0 100,50 50,100 0,50" />
            <text x="50" y="55" className="match-text" textAnchor="middle">MATCH?</text>
          </g>

          {/* Node 5: Negotiations */}
          <g className="node-group" transform="translate(740, 380)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <path className="icon-path" d="M210 55 L215 50 L220 55 M220 55 L225 45 L230 50" />
            <text x="20" y="65" className="title-text">Support in</text>
            <text x="20" y="85" className="sub-text">Negotiations</text>
          </g>

          {/* Node 6: Finalization */}
          <g className="node-group" transform="translate(380, 380)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <path className="icon-path" d="M212 50 L218 56 L228 44" />
            <text x="20" y="65" className="title-text">Property</text>
            <text x="20" y="85" className="sub-text">Finalization</text>
          </g>

          {/* Node 7: Documentation (End) */}
          <g className="node-group" transform="translate(20, 380)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            {/* Custom Document Icon */}
            <rect x="212" y="40" width="16" height="20" rx="2" className="icon-path" strokeWidth="2" />
            <line x1="216" y1="46" x2="224" y2="46" stroke="#000" strokeWidth="2" />
            <line x1="216" y1="52" x2="224" y2="52" stroke="#000" strokeWidth="2" />
            <text x="20" y="55" className="title-text">Registry & Docs</text>
            <text x="20" y="75" className="sub-text">Compliances &</text>
            <text x="20" y="90" className="sub-text">Completion</text>
          </g>
        </svg>
      </div>

      {/* Mobile View */}
      <div className="flex md:hidden w-3/4 mx-auto justify-center items-center relative property-sourcing-flow">
        <svg viewBox="0 0 400 1000" preserveAspectRatio="xMidYMid meet" className="w-full h-full max-w-full">
          <defs>
            <marker id="arrowhead-mobile" markerWidth="10" markerHeight="10" refX="8" refY="5" orient="auto">
              <path d="M2,2 L8,5 L2,8 L2,2" fill="#000000" />
            </marker>
          </defs>

          {/* Connections */}
          {/* 1 -> 2 */}
          <path d="M 200 120 L 200 160" className="connector-path" markerEnd="url(#arrowhead-mobile)" />
          {/* 2 -> 3 */}
          <path d="M 200 260 L 200 300" className="connector-path" markerEnd="url(#arrowhead-mobile)" />
          {/* 3 -> Diamond */}
          <path d="M 200 400 L 200 440" className="connector-path" markerEnd="url(#arrowhead-mobile)" />

          {/* Diamond -> 5 (Match) */}
          <path d="M 200 540 L 200 580" className="connector-path" markerEnd="url(#arrowhead-mobile)" />
          <text x="210" y="565" className="match-text" fontSize="12">MATCH</text>

          {/* Diamond -> 1 (No Match Loop) */}
          <path d="M 150 490 L 30 490 L 30 70 L 70 70" className="connector-path" markerEnd="url(#arrowhead-mobile)" />

          {/* No Match Label */}
          <g transform="translate(30, 280)">
            <rect className="label-bg" x="-40" y="-15" width="80" height="30" rx="15" transform="rotate(-90)" />
            <text x="0" y="0" className="match-text" textAnchor="middle" dominantBaseline="middle" transform="rotate(-90)">NO MATCH</text>
          </g>

          {/* 5 -> 6 */}
          <path d="M 200 680 L 200 720" className="connector-path" markerEnd="url(#arrowhead-mobile)" />
          {/* 6 -> 7 */}
          <path d="M 200 820 L 200 860" className="connector-path" markerEnd="url(#arrowhead-mobile)" />

          {/* Nodes */}
          {/* Node 1 */}
          <g className="node-group" transform="translate(70, 20)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <path className="icon-path" d="M215 45 a 5 5 0 1 1 10 0 a 5 5 0 1 1 -10 0 M225 55 l 5 5" />
            <text x="20" y="65" className="title-text">Needs Profiling</text>
            <text x="20" y="85" className="sub-text">& Refinement</text>
          </g>

          {/* Node 2 */}
          <g className="node-group" transform="translate(70, 160)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <path className="icon-path" d="M212 58 L212 50 M218 58 L218 42 M224 58 L224 46" />
            <text x="20" y="65" className="title-text">Property Options</text>
            <text x="20" y="85" className="sub-text">w/ Data-Backed Insights</text>
          </g>

          {/* Node 3 */}
          <g className="node-group" transform="translate(70, 300)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <path className="icon-path" d="M210 50 Q220 40 230 50 Q220 60 210 50 M220 50 L220 50" />
            <circle cx="220" cy="50" r="2" fill="#000" />
            <text x="20" y="65" className="title-text">Digital Showcasing</text>
            <text x="20" y="85" className="sub-text">& Assisted Site Visits</text>
          </g>

          {/* Diamond */}
          <g transform="translate(150, 440)">
            <polygon className="diamond-shape" points="50,0 100,50 50,100 0,50" />
            <text x="50" y="55" className="match-text" textAnchor="middle">MATCH?</text>
          </g>

          {/* Node 5 */}
          <g className="node-group" transform="translate(70, 580)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <path className="icon-path" d="M210 55 L215 50 L220 55 M220 55 L225 45 L230 50" />
            <text x="20" y="65" className="title-text">Support in</text>
            <text x="20" y="85" className="sub-text">Negotiations</text>
          </g>

          {/* Node 6 */}
          <g className="node-group" transform="translate(70, 720)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <path className="icon-path" d="M212 50 L218 56 L228 44" />
            <text x="20" y="65" className="title-text">Property</text>
            <text x="20" y="85" className="sub-text">Finalization</text>
          </g>

          {/* Node 7 */}
          <g className="node-group" transform="translate(70, 860)">
            <rect className="bg-rect" x="0" y="0" width="260" height="100" rx="12" />
            <line className="accent-line" x1="20" y1="30" x2="60" y2="30" />
            <circle className="icon-circle" cx="220" cy="50" r="24" />
            <rect x="212" y="40" width="16" height="20" rx="2" className="icon-path" strokeWidth="2" />
            <line x1="216" y1="46" x2="224" y2="46" stroke="#000" strokeWidth="2" />
            <line x1="216" y1="52" x2="224" y2="52" stroke="#000" strokeWidth="2" />
            <text x="20" y="55" className="title-text">Registry & Docs</text>
            <text x="20" y="75" className="sub-text">Compliances &</text>
            <text x="20" y="90" className="sub-text">Completion</text>
          </g>
        </svg>
      </div>
    </>
  )
}
