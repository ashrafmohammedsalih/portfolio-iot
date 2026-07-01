"use client";

/**
 * Employee Purchase System — architecture diagram (Suprema-style).
 * Theme-aware: boxes use --card, text uses currentColor; connection
 * colors are fixed accents that read on both light and dark.
 */

const C = {
  tap: "#ec4899", // Badge tap (NFC/RFID)
  rs485: "#3b82f6", // RS-485
  api: "#10b981", // REST API / HTTPS
  wan: "#a855f7", // WAN / HTTPS
  serial: "#f59e0b", // Serial / Relay
};

function Node({
  x,
  y,
  w,
  h,
  title,
  sub,
  accent,
  children,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  sub?: string;
  accent: string;
  children?: React.ReactNode;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx={12}
        fill="var(--card)"
        stroke="currentColor"
        strokeOpacity={0.15}
      />
      <rect x={x} y={y} width={4} height={h} rx={2} fill={accent} />
      <g transform={`translate(${x + 16}, ${y + 22})`} stroke={accent} fill="none" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </g>
      <text x={x + 46} y={y + 26} fill="currentColor" fillOpacity={0.9} fontSize={14} fontWeight={600}>
        {title}
      </text>
      {sub && (
        <text x={x + 46} y={y + 44} fill="currentColor" fillOpacity={0.4} fontSize={11.5} fontFamily="ui-monospace, monospace">
          {sub}
        </text>
      )}
    </g>
  );
}

function Line({ d, color, dash }: { d: string; color: string; dash?: boolean }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={2}
      strokeDasharray={dash ? "5 5" : undefined}
      markerEnd="url(#arrow)"
    />
  );
}

function Label({ x, y, text, color }: { x: number; y: number; text: string; color: string }) {
  const w = text.length * 6.1 + 14;
  return (
    <g>
      <rect x={x - w / 2} y={y - 11} width={w} height={18} rx={5} fill="var(--card)" stroke={color} strokeOpacity={0.4} />
      <text x={x} y={y + 2} textAnchor="middle" fill={color} fontSize={10.5} fontFamily="ui-monospace, monospace">
        {text}
      </text>
    </g>
  );
}

export default function PurchaseSystemDiagram() {
  return (
    <div className="overflow-x-auto">
      <svg viewBox="0 0 1000 560" className="w-full min-w-[760px] text-foreground" role="img" aria-label="Employee purchase system architecture">
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill="context-stroke" />
          </marker>
        </defs>

        {/* ── Legend ── */}
        <g transform="translate(28, 26)">
          <rect x={-10} y={-16} width={250} height={54} rx={8} fill="var(--card)" stroke="currentColor" strokeOpacity={0.12} />
          {[
            { c: C.tap, t: "Badge Tap (NFC/RFID)" },
            { c: C.rs485, t: "RS-485" },
            { c: C.api, t: "REST API / HTTPS" },
            { c: C.wan, t: "WAN / HTTPS" },
            { c: C.serial, t: "Serial / Relay" },
          ].map((l, i) => {
            const col = i % 2;
            const row = Math.floor(i / 2);
            return (
              <g key={l.t} transform={`translate(${col * 120}, ${row * 17})`}>
                <line x1={0} y1={0} x2={18} y2={0} stroke={l.c} strokeWidth={2.5} />
                <text x={24} y={3.5} fill="currentColor" fillOpacity={0.55} fontSize={10} fontFamily="ui-monospace, monospace">
                  {l.t}
                </text>
              </g>
            );
          })}
        </g>

        {/* ── Connections (drawn first so nodes sit on top) ── */}
        {/* Employee → Access Control Device : tap */}
        <Line d="M175 300 C 210 300, 215 150, 250 130" color={C.tap} />
        {/* Access Control Device → BioStar : TCP/IP identity */}
        <Line d="M440 118 L 786 122" color={C.wan} dash />
        {/* Access Control Device → Vending : RS-485 payment device */}
        <Line d="M345 172 L 345 236" color={C.rs485} />
        {/* Vending → Web App : REST API */}
        <Line d="M442 342 L 516 322" color={C.api} />
        {/* Web App ↔ BioStar : identity API */}
        <Line d="M626 250 C 720 205, 780 185, 800 172" color={C.wan} dash />
        {/* Web App → Admin : HTTPS */}
        <Line d="M712 340 L 786 356" color={C.wan} />

        {/* Line labels */}
        <Label x={206} y={214} text="Tap" color={C.tap} />
        <Label x={612} y={108} text="TCP/IP · Identity" color={C.wan} />
        <Label x={345} y={204} text="RS-485" color={C.rs485} />
        <Label x={468} y={356} text="REST API · 4G/WiFi" color={C.api} />
        <Label x={726} y={214} text="Identity API" color={C.wan} />
        <Label x={742} y={330} text="HTTPS" color={C.wan} />

        {/* ── Nodes ── */}
        <Node x={30} y={248} w={145} h={104} title="Employee" sub="Access Badge" accent={C.tap}>
          <circle cx={8} cy={6} r={5} />
          <path d="M0 20c0-6 4-9 8-9s8 3 8 9" />
        </Node>

        <Node x={250} y={62} w={190} h={110} title="Access Control" sub="Suprema Reader" accent={C.rs485}>
          <rect x={0} y={0} width={16} height={22} rx={3} />
          <circle cx={8} cy={8} r={2.4} />
          <path d="M4 15h8" />
        </Node>

        <Node x={250} y={236} w={190} h={214} title="Vending Machine" sub="Android SBC + VMC" accent={C.serial}>
          <rect x={0} y={-2} width={17} height={24} rx={2} />
          <path d="M4 3h9M4 8h9M4 13h5" />
        </Node>
        {/* Vending internals */}
        <g fontFamily="ui-monospace, monospace" fontSize={11} fill="currentColor" fillOpacity={0.5}>
          <text x={268} y={330}>Android SBC (kiosk app)</text>
          <text x={268} y={352} fill={C.serial} fillOpacity={0.9}>↓ serial</text>
          <text x={268} y={374}>VMC controller</text>
          <text x={268} y={396} fill={C.serial} fillOpacity={0.9}>↓ relay</text>
          <text x={268} y={418}>Spiral motor · drop sensor</text>
          <text x={268} y={438} fillOpacity={0.35}>→ product dispensed</text>
        </g>

        <Node x={516} y={240} w={200} h={150} title="Web App Server" sub="Middleware" accent={C.api}>
          <rect x={0} y={0} width={18} height={7} rx={2} />
          <rect x={0} y={11} width={18} height={7} rx={2} />
          <circle cx={4} cy={3.5} r={1} />
          <circle cx={4} cy={14.5} r={1} />
        </Node>
        {/* Web app internals */}
        <g fontFamily="ui-monospace, monospace" fontSize={11} fill="currentColor" fillOpacity={0.5}>
          <text x={536} y={318}>• Identity / entitlement</text>
          <text x={536} y={338}>• Quota &amp; points engine</text>
          <text x={536} y={358}>• Balance &amp; category rules</text>
          <text x={536} y={378}>• Transaction logging</text>
        </g>

        <Node x={790} y={62} w={182} h={116} title="BioStar Server" sub="Identity & Access" accent={C.wan}>
          <path d="M8 0l8 3v5c0 5-4 8-8 10-4-2-8-5-8-10V3z" />
        </Node>
        <g fontFamily="ui-monospace, monospace" fontSize={11} fill="currentColor" fillOpacity={0.5}>
          <text x={810} y={140}>Employee directory</text>
          <text x={810} y={158}>Card ↔ identity map</text>
        </g>

        <Node x={790} y={300} w={182} h={116} title="Admin Dashboard" sub="Web Client" accent={C.wan}>
          <rect x={0} y={0} width={18} height={14} rx={2} />
          <path d="M0 4h18" />
        </Node>
        <g fontFamily="ui-monospace, monospace" fontSize={11} fill="currentColor" fillOpacity={0.5}>
          <text x={810} y={378}>Employees · machines</text>
          <text x={810} y={396}>Rules · reports</text>
        </g>
      </svg>
    </div>
  );
}
