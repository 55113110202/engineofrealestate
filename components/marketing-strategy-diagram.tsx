"use client"

export function MarketingStrategyDiagram() {
  return (
    <div className="w-full max-w-4xl mx-auto py-12">
      <svg viewBox="0 0 800 600" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto overflow-visible">
        {/* Central Element: Marketing Strategy */}
        <g transform="translate(400, 300)">
          {/* Rough Oval */}
          <path 
            d="M-180,-80 C-80,-100 80,-100 180,-60 C 220,-40 220,40 180,70 C 80,110 -80,110 -180,80 C -220,50 -220,-50 -180,-80 Z" 
            fill="none" 
            stroke="#000" 
            strokeWidth="4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <text x="0" y="-15" fontSize="48" fontFamily="'Kalam', cursive" fontWeight="700" textAnchor="middle" dominantBaseline="middle" fill="#000">
            MARKETING
          </text>
          <text x="0" y="35" fontSize="48" fontFamily="'Kalam', cursive" fontWeight="700" textAnchor="middle" dominantBaseline="middle" fill="#000">
            Strategy
          </text>
        </g>

        {/* Top: Content (Moved to 12 o'clock position) */}
        <g transform="translate(400, 90)">
          {/* Paper Icon */}
          <path d="M-25,-35 L25,-35 L25,35 L-25,35 Z" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M-15,-15 L15,-15 M-15,0 L15,0 M-15,15 L15,15" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          <text x="0" y="65" fontSize="32" fontFamily="'Kalam', cursive" fontWeight="700" textAnchor="middle" dominantBaseline="middle" fill="#000">
            CONTENT
          </text>
        </g>

        {/* Top Left: WWW/Globe (Moved to ~10:30 position) */}
        <g transform="translate(240, 150)">
          <circle cx="0" cy="0" r="30" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          {/* Grid lines */}
          <path d="M-30,0 L30,0" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M0,-30 L0,30" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <ellipse cx="0" cy="0" rx="15" ry="30" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M-25,-10 L25,-10" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M-25,10 L25,10" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </g>

        {/* Top Right: SEO (Moved to ~1:30 position) */}
        <g transform="translate(560, 150)">
          <text x="-30" y="0" fontSize="42" fontFamily="'Kalam', cursive" fontWeight="700" textAnchor="middle" dominantBaseline="middle" fill="#000">
            SEO
          </text>
          {/* Magnifying Glass + Chart Arrow */}
          <g transform="translate(30, -10)">
            <circle cx="0" cy="0" r="18" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M12,12 L25,25" fill="none" stroke="#000" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            {/* Upward Arrow inside */}
            <path d="M-8,5 L-2,-5 L5,-8" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M5,-8 L5,-2 M5,-8 L-2,-8" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </g>

        {/* Left: Ads (Moved to 9 o'clock position) */}
        <g transform="translate(150, 300)">
          {/* Black Pill Shape */}
          <rect x="-40" y="-20" width="80" height="40" rx="20" fill="#1a1a1a" stroke="none"/>
          <text x="0" y="2" fontSize="24" fontFamily="'Kalam', cursive" fontWeight="700" textAnchor="middle" dominantBaseline="middle" fill="#fff">
            Ads
          </text>
          {/* Mouse Cursor */}
          <g transform="translate(10, 25)">
            <path d="M0,0 L12,12 L6,12 L8,18 L4,20 L2,14 L-4,14 Z" fill="#000" stroke="#000" strokeWidth="2" strokeLinejoin="round"/>
          </g>
        </g>

        {/* Right: Handshake (Moved to 3 o'clock position) */}
        <g transform="translate(650, 300)">
          {/* Icons above */}
          <g transform="translate(-5, -45)">
            {/* Right Bubble */}
            <path d="M5,5 L35,5 L35,-15 L5,-15 Z" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fillOpacity="0"/>
            <rect x="5" y="-15" width="30" height="20" fill="white"/>
            <path d="M10,-5 L20,-5 M10,-9 L25,-9" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            {/* Left Bubble with Check */}
            <path d="M-30,10 L-5,10 L-5,-10 L-30,-10 Z" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fillOpacity="0"/>
            <rect x="-30" y="-10" width="25" height="20" fill="white"/>
            <path d="M-25,0 L-20,5 L-10,-5" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          {/* The Handshake */}
          <g transform="translate(0, 5) scale(1.1)">
            {/* Left Sleeve */}
            <path d="M-35,-5 L-12,2 L-12,22 L-35,28" fill="white" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="-12" y1="2" x2="-12" y2="22" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            {/* Right Sleeve */}
            <path d="M35,-5 L12,2 L12,22 L35,28" fill="white" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <line x1="12" y1="2" x2="12" y2="22" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            {/* Hands Clasping */}
            <path d="M-12,2 Q0,-8 12,2 L12,22 Q0,32 -12,22 Z" fill="white" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            {/* Thumb line crossing */}
            <path d="M-12,8 Q0,18 12,8" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </g>

        {/* Bottom Right: Links (Moved to ~4:30 position) */}
        <g transform="translate(560, 450)">
          {/* Chain Links */}
          <g transform="rotate(-20)">
            <path d="M-20,0 A10,10 0 0,1 0,0 L15,0 A10,10 0 0,1 35,0 A10,10 0 0,1 15,0" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M-5,0 L10,0" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <text x="10" y="40" fontSize="36" fontFamily="'Kalam', cursive" fontWeight="700" textAnchor="middle" dominantBaseline="middle" fill="#000">
            LINKS
          </text>
        </g>

        {/* Bottom Left: Email (Moved to ~7:30 position) */}
        <g transform="translate(240, 450)">
          {/* Envelope Stack */}
          <g transform="translate(10, 10) rotate(5)">
            <rect x="-25" y="-18" width="50" height="36" rx="2" fill="white" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
          <g transform="translate(-5, -5) rotate(-5)">
            <rect x="-25" y="-18" width="50" height="36" rx="2" fill="white" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M-25,-18 L0,5 L25,-18" fill="none" stroke="#000" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
            {/* @ Symbol simplified */}
            <circle cx="0" cy="-5" r="6" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M0,-5 L2,-3" fill="none" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </g>
        </g>

        {/* Bottom Center: Planning/Hands (Moved to 6 o'clock position) */}
        <g transform="translate(400, 510)">
          {/* Paper/Table */}
          <rect x="-30" y="-35" width="60" height="70" fill="#fff" stroke="#000" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
          <text x="0" y="-10" fontSize="12" fontFamily="'Kalam', cursive" fontWeight="700" textAnchor="middle" dominantBaseline="middle" fill="#000">
            PLANS
          </text>
          {/* Simple representations of hands working */}
          {/* Left Hand */}
          <path d="M-40,20 L-20,0" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          <path d="M-20,0 L-10,5" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          {/* Right Hand with Tablet/Paper */}
          <path d="M40,30 L20,10" fill="none" stroke="#000" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
          <rect x="10" y="-5" width="20" height="30" transform="rotate(-20)" fill="white" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </g>
      </svg>
    </div>
  )
}

