import React from 'react';
import { THREAT_NODES, type ThreatNode } from '../data/portfolio';

export const HeroNetworkMesh: React.FC = () => (
  <svg
    viewBox="0 0 680 340"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className="absolute left-0 top-0 w-[640px] h-[340px] pointer-events-none opacity-40 select-none"
    aria-hidden="true"
  >
    <g stroke="#18d2ff" strokeOpacity="0.18" strokeWidth="0.8">
      <line x1="20" y1="70" x2="115" y2="35" />
      <line x1="115" y1="35" x2="210" y2="95" />
      <line x1="20" y1="70" x2="90" y2="150" />
      <line x1="90" y1="150" x2="210" y2="95" />
      <line x1="48" y1="245" x2="90" y2="150" />
      <line x1="48" y1="245" x2="160" y2="290" />
      {/* Right side constellation near radar */}
      <line x1="440" y1="90" x2="520" y2="48" />
      <line x1="520" y1="48" x2="600" y2="110" />
      <line x1="440" y1="90" x2="510" y2="155" />
      <line x1="510" y1="155" x2="600" y2="110" />
      <line x1="510" y1="155" x2="590" y2="225" />
      <line x1="600" y1="110" x2="650" y2="185" />
      <line x1="590" y1="225" x2="650" y2="185" />
      <line x1="520" y1="48" x2="555" y2="120" />
      <line x1="555" y1="120" x2="590" y2="225" />
    </g>
    <g fill="#18d2ff">
      <circle cx="20" cy="70" r="2" fillOpacity="0.6" />
      <circle cx="115" cy="35" r="2.2" fillOpacity="0.65" />
      <circle cx="90" cy="150" r="1.8" fillOpacity="0.5" />
      <circle cx="48" cy="245" r="2" fillOpacity="0.55" />
      <circle cx="440" cy="90" r="2" fillOpacity="0.5" />
      <circle cx="520" cy="48" r="2.5" fillOpacity="0.7" />
      <circle cx="600" cy="110" r="2.2" fillOpacity="0.65" />
      <circle cx="510" cy="155" r="2.4" fillOpacity="0.75" />
      <circle cx="555" cy="120" r="2" fillOpacity="0.6" />
      <circle cx="590" cy="225" r="2.2" fillOpacity="0.6" />
      <circle cx="650" cy="185" r="1.8" fillOpacity="0.55" />
    </g>
  </svg>
);

export const MiniSparkline: React.FC<{
  data: number[];
  color?: string;
  id: string;
}> = ({ data, color = '#22c55e', id }) => {
  const width = 92;
  const height = 22;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;

  const points = data.map((v, i) => {
    const x = (i / (data.length - 1)) * width;
    const y = height - ((v - min) / range) * (height - 4) - 2;
    return [x, y] as const;
  });

  const linePath = points
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`)
    .join(' ');
  const areaPath = `${linePath} L ${width} ${height} L 0 ${height} Z`;
  const last = points[points.length - 1];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="w-full h-5 overflow-visible"
      style={{ filter: `drop-shadow(0 0 5px ${color}88)` }}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`spark-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.34" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill={`url(#spark-${id})`} />
      <path d={linePath} fill="none" stroke={color} strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last[0]} cy={last[1]} r="1.9" fill={color} />
    </svg>
  );
};

export const HeroRadarAnalyst: React.FC<{ animated?: boolean }> = ({ animated = true }) => (
  <div className="relative w-[228px] h-[228px] xl:w-[264px] xl:h-[264px] mx-auto select-none">
    {/* Outer cyan radial halo */}
    <div
      className="absolute -inset-8 rounded-full pointer-events-none blur-md"
      style={{
        background:
          'radial-gradient(circle, rgba(24,210,255,0.28) 0%, rgba(14,116,144,0.12) 45%, rgba(3,7,13,0) 72%)',
      }}
      aria-hidden="true"
    />

    {/* Subtle outer rotating dashed ring */}
    <svg
      viewBox="0 0 300 300"
      className={`absolute -inset-2.5 w-[calc(100%+20px)] h-[calc(100%+20px)] pointer-events-none ${
        animated ? 'animate-radar-ring-slow' : ''
      }`}
      aria-hidden="true"
    >
      <circle
        cx="150"
        cy="150"
        r="145"
        fill="none"
        stroke="#18d2ff"
        strokeOpacity="0.28"
        strokeWidth="1"
        strokeDasharray="10 12"
      />
    </svg>

    {/* Circular hero frame with generated glowing cyan SOC radar HUD */}
    <div className="relative z-10 w-full h-full rounded-full overflow-hidden border border-cyan-400/40 shadow-[0_0_50px_rgba(24,210,255,0.25)] bg-[#03070d]">
      <img
        src="/soc-radar-hero.png"
        alt="Glowing cyan hooded SOC analyst radar HUD"
        className="w-full h-full object-cover object-center scale-[1.2] mix-blend-screen select-none pointer-events-none"
      />
      <div
        className="absolute inset-0 rounded-full pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, transparent 62%, rgba(3, 7, 13, 0.38) 100%)',
        }}
        aria-hidden="true"
      />
    </div>
  </div>
);

export const ThreatWorldMap: React.FC<{
  animated?: boolean;
  activeNodeId?: string | null;
  onSelectNode?: (node: ThreatNode | null) => void;
}> = ({ animated = true, activeNodeId = null, onSelectNode }) => (
  <svg viewBox="0 0 360 152" className="w-full h-full" role="img" aria-label="Interactive simulated global threat map">
    <defs>
      <radialGradient id="mapGlowCyan" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#18d2ff" stopOpacity="0.95" />
        <stop offset="100%" stopColor="#18d2ff" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="mapGlowPurple" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#a855f7" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
      </radialGradient>
      <radialGradient id="mapGlowGreen" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor="#22c55e" stopOpacity="0.9" />
        <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Stylized world continents */}
    <g fill="#162d4b" stroke="#22446e" strokeWidth="0.6">
      <path d="M22 30 L52 20 L84 20 L108 32 L102 48 L88 58 L82 72 L66 78 L58 66 L42 56 L30 44 Z" />
      <path d="M116 14 L138 12 L144 26 L124 30 Z" />
      <path d="M76 80 L98 84 L110 100 L100 124 L86 140 L76 132 L74 110 L70 94 Z" />
      <path d="M156 28 L188 22 L206 32 L202 48 L182 54 L164 52 L154 42 Z" />
      <path d="M158 58 L194 56 L210 70 L214 90 L198 120 L182 126 L168 106 L158 86 L152 70 Z" />
      <path d="M206 24 L254 20 L296 28 L320 42 L308 60 L290 70 L268 78 L254 90 L242 82 L226 72 L214 58 L204 44 Z" />
      <path d="M242 66 L256 68 L254 88 L246 92 L240 78 Z" fill="#1d446f" stroke="#18d2ff" strokeOpacity="0.45" />
      <path d="M282 102 L316 100 L328 116 L316 132 L288 128 L278 114 Z" />
    </g>

    {/* Animated dashed vector arcs */}
    <g
      fill="none"
      strokeWidth="1"
      strokeDasharray="4 4"
      opacity="0.62"
      className={animated ? 'animate-dash-flow' : ''}
      style={{ filter: 'drop-shadow(0 0 4px rgba(24,210,255,0.4))' }}
    >
      <path d="M72 48 Q160 12 248 78" stroke="#18d2ff" />
      <path d="M178 40 Q216 32 248 78" stroke="#22c55e" />
      <path d="M294 50 Q278 58 248 78" stroke="#18d2ff" />
      <path d="M90 100 Q174 86 248 78" stroke="#18d2ff" />
    </g>

    {/* Interactive Nodes */}
    {THREAT_NODES.map((n) => {
      const isActive = activeNodeId === n.id;
      const fill = n.kind === 'green' ? '#22c55e' : n.kind === 'purple' ? '#c084fc' : '#18d2ff';
      return (
        <g
          key={n.id}
          role="button"
          tabIndex={0}
          aria-label={`${n.region}: ${n.vector} (${n.mitre})`}
          className="cursor-pointer outline-none"
          onMouseEnter={() => onSelectNode?.(n)}
          onFocus={() => onSelectNode?.(n)}
          onClick={() => onSelectNode?.(isActive ? null : n)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectNode?.(isActive ? null : n);
            }
          }}
        >
          <circle cx={n.x} cy={n.y} r="13" fill="transparent" />
          <circle
            cx={n.x}
            cy={n.y}
            r={n.primary || isActive ? 14 : 9}
            fill={
              n.kind === 'green'
                ? 'url(#mapGlowGreen)'
                : n.kind === 'purple'
                  ? 'url(#mapGlowPurple)'
                  : 'url(#mapGlowCyan)'
            }
          />
          {isActive && (
            <circle cx={n.x} cy={n.y} r="8.2" fill="none" stroke={fill} strokeWidth="1.2" strokeOpacity="0.9" />
          )}
          <circle
            cx={n.x}
            cy={n.y}
            r={n.primary || isActive ? 4 : 2.6}
            fill={fill}
            style={{ filter: `drop-shadow(0 0 6px ${fill})` }}
            className={animated ? 'animate-pulse-node' : ''}
          />
        </g>
      );
    })}
  </svg>
);

export const AboutAnalystSideArt: React.FC = () => (
  <div className="relative w-full h-full overflow-hidden pointer-events-none select-none" aria-hidden="true">
    <img
      src="/soc-radar-hero.png"
      alt=""
      aria-hidden="true"
      className="w-full h-full object-cover object-bottom opacity-35 mix-blend-lighten scale-[1.35] translate-y-2 translate-x-2"
    />
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          'linear-gradient(to right, #08111e 0%, rgba(8, 17, 30, 0.55) 38%, rgba(8, 17, 30, 0) 100%)',
      }}
    />
    <div
      className="absolute inset-0 pointer-events-none"
      style={{
        background:
          'linear-gradient(to bottom, #08111e 0%, rgba(8, 17, 30, 0) 28%)',
      }}
    />
  </div>
);

export const AboutAnalystBanner: React.FC = () => (
  <svg
    viewBox="0 0 420 120"
    className="w-full h-[112px] object-cover rounded-lg border border-cyan-400/18"
    preserveAspectRatio="xMidYMid slice"
    aria-label="Cybersecurity analyst workstation illustration"
  >
    <rect width="420" height="120" fill="#040e1c" />
    <ellipse cx="210" cy="68" rx="140" ry="52" fill="#18d2ff" fillOpacity="0.16" />
    <rect x="26" y="20" width="110" height="66" rx="4" fill="#06182c" stroke="#18d2ff" strokeOpacity="0.4" />
    <rect x="284" y="20" width="110" height="66" rx="4" fill="#06182c" stroke="#18d2ff" strokeOpacity="0.4" />
    <path d="M158 120 C162 90 176 74 210 70 C244 74 258 90 262 120 Z" fill="#030a14" stroke="#18d2ff" strokeOpacity="0.55" />
    <path d="M184 68 C182 40 192 20 210 18 C228 20 238 40 236 68 C230 78 220 84 210 84 C200 84 190 78 184 68 Z" fill="#030912" stroke="#38e8ff" strokeOpacity="0.72" />
    <ellipse cx="200" cy="50" rx="5.5" ry="2.2" fill="#7cf3ff" />
    <ellipse cx="220" cy="50" rx="5.5" ry="2.2" fill="#7cf3ff" />
  </svg>
);

export const ProjectPreview: React.FC<{
  type: 'usb-monitor' | 'threat-intel' | 'soc-dashboard';
  compact?: boolean;
}> = ({ type, compact = false }) => {
  const heightClass = compact ? 'h-12' : 'h-24';

  if (type === 'threat-intel') {
    return (
      <svg
        viewBox="0 0 180 78"
        className={`w-full ${heightClass} rounded-md border border-cyan-400/22`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="tiBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#091a30" />
            <stop offset="100%" stopColor="#040c18" />
          </linearGradient>
        </defs>
        <rect width="180" height="78" fill="url(#tiBg)" />
        <g stroke="#18d2ff" strokeOpacity="0.1" strokeWidth="0.6">
          <line x1="0" y1="26" x2="180" y2="26" />
          <line x1="0" y1="52" x2="180" y2="52" />
          <line x1="60" y1="0" x2="60" y2="78" />
          <line x1="120" y1="0" x2="120" y2="78" />
        </g>
        {/* Network feed nodes */}
        <g stroke="#18d2ff" strokeOpacity="0.55" strokeWidth="1">
          <line x1="34" y1="24" x2="90" y2="39" />
          <line x1="34" y1="56" x2="90" y2="39" />
          <line x1="146" y1="22" x2="90" y2="39" />
          <line x1="146" y1="56" x2="90" y2="39" />
        </g>
        <circle cx="90" cy="39" r="9" fill="#0b2440" stroke="#18d2ff" strokeWidth="1.4" />
        <circle cx="90" cy="39" r="3.2" fill="#22c55e" />
        <circle cx="34" cy="24" r="4.5" fill="#091f36" stroke="#18d2ff" />
        <circle cx="34" cy="56" r="4.5" fill="#091f36" stroke="#eab308" />
        <circle cx="146" cy="22" r="4.5" fill="#091f36" stroke="#22c55e" />
        <circle cx="146" cy="56" r="4.5" fill="#091f36" stroke="#c084fc" />
      </svg>
    );
  }

  if (type === 'usb-monitor') {
    return (
      <svg
        viewBox="0 0 180 78"
        className={`w-full ${heightClass} rounded-md border border-cyan-400/22`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="usbBg2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#08182d" />
            <stop offset="100%" stopColor="#030a15" />
          </linearGradient>
        </defs>
        <rect width="180" height="78" fill="url(#usbBg2)" />
        <g stroke="#18d2ff" strokeOpacity="0.1" strokeWidth="0.6">
          <line x1="0" y1="26" x2="180" y2="26" />
          <line x1="0" y1="52" x2="180" y2="52" />
        </g>
        <rect x="12" y="22" width="24" height="32" rx="3" fill="#0b2440" stroke="#18d2ff" strokeWidth="1.2" />
        <rect x="17" y="13" width="14" height="10" rx="1.2" fill="#0e3458" stroke="#18d2ff" strokeWidth="1" />
        <circle cx="24" cy="38" r="4" fill="#eab308" fillOpacity="0.3" stroke="#eab308" />
        <path
          d="M48 60 L72 48 L92 52 L114 30 L138 38 L166 18"
          fill="none"
          stroke="#18d2ff"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="114" cy="30" r="3" fill="#eab308" />
        <circle cx="166" cy="18" r="3" fill="#22c55e" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 180 78"
      className={`w-full ${heightClass} rounded-md border border-cyan-400/22`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="socBg2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#091b31" />
          <stop offset="100%" stopColor="#030a14" />
        </linearGradient>
      </defs>
      <rect width="180" height="78" fill="url(#socBg2)" />
      <rect x="10" y="10" width="48" height="22" rx="3" fill="#091f36" stroke="#18d2ff" strokeOpacity="0.4" />
      <rect x="66" y="10" width="48" height="22" rx="3" fill="#082026" stroke="#22c55e" strokeOpacity="0.4" />
      <rect x="122" y="10" width="48" height="22" rx="3" fill="#201d0a" stroke="#eab308" strokeOpacity="0.4" />
      {[12, 22, 10, 20, 26, 15, 19, 24, 12, 20].map((h, i) => {
        const fill = i === 4 || i === 7 ? '#22c55e' : i === 6 ? '#eab308' : '#18d2ff';
        return (
          <rect
            key={i}
            x={14 + i * 15.5}
            y={68 - h}
            width="9"
            height={h}
            rx="1.5"
            fill={fill}
            fillOpacity="0.88"
          />
        );
      })}
    </svg>
  );
};

export const GlowingPadlockArt: React.FC = () => (
  <div className="relative w-full h-full min-h-[120px] flex items-center justify-center">
    {/* Soft ambient cyan glow matching portfolio.png */}
    <div
      className="absolute w-24 h-24 rounded-full bg-[#18d2ff]/25 blur-[32px] pointer-events-none"
      aria-hidden="true"
    />
    <svg
      viewBox="0 0 112 128"
      className="w-[92px] h-[108px] relative z-10"
      aria-label="Glowing cybersecurity shield and padlock graphic"
    >
      <defs>
        <linearGradient id="shieldOutline" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#7cf3ff" />
          <stop offset="55%" stopColor="#18d2ff" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
        <linearGradient id="shieldBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0b2d4d" />
          <stop offset="100%" stopColor="#041528" />
        </linearGradient>
      </defs>
      {/* Faint circuit lines around shield */}
      <g stroke="#18d2ff" strokeOpacity="0.28" strokeWidth="1" fill="none">
        <path d="M4 42 H14" />
        <path d="M98 42 H108" />
        <path d="M6 84 H16" />
        <path d="M96 84 H106" />
      </g>
      {/* Main shield */}
      <path
        d="M56 10 L96 26 V64 C96 92 78 110 56 118 C34 110 16 92 16 64 V26 Z"
        fill="url(#shieldBody)"
        stroke="url(#shieldOutline)"
        strokeWidth="2.6"
        style={{ filter: 'drop-shadow(0 0 14px rgba(24,210,255,0.45))' }}
      />
      <path
        d="M56 19 L88 32 V63 C88 86 73 102 56 109 C39 102 24 86 24 63 V32 Z"
        fill="#082440"
        stroke="#5eeeff"
        strokeOpacity="0.28"
        strokeWidth="1"
      />
      {/* Lock shackle */}
      <path
        d="M44 58 V47 C44 39 49.4 34 56 34 C62.6 34 68 39 68 47 V58"
        fill="none"
        stroke="#7cf3ff"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      {/* Lock body */}
      <rect
        x="36"
        y="56"
        width="40"
        height="31"
        rx="6"
        fill="#0f4f78"
        stroke="#7cf3ff"
        strokeWidth="1.9"
      />
      {/* Keyhole */}
      <circle cx="56" cy="69" r="3.8" fill="#e0f9ff" />
      <path d="M54 71 L53 80 H59 L58 71 Z" fill="#e0f9ff" />
    </svg>
  </div>
);
