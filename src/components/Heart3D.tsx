import React from 'react';

interface Heart3DProps {
  size?: number;
  showRays?: boolean;
  showOrbit?: boolean;
  className?: string;
}

const ORBIT_HEARTS = [
  { radius: 138, tilt: '-18deg', duration: '9s', delay: '0s', size: 16, color: '#fda4af' },
  { radius: 152, tilt: '16deg', duration: '11s', delay: '-3.5s', size: 13, color: '#f472b6' },
  { radius: 124, tilt: '-36deg', duration: '8s', delay: '-2s', size: 12, color: '#f9a8d4' },
  { radius: 160, tilt: '32deg', duration: '13s', delay: '-6s', size: 14, color: '#e879f9' },
  { radius: 145, tilt: '0deg', duration: '10s', delay: '-5s', size: 11, color: '#ffe4e6' },
];

export function Heart3D({
  size = 190,
  showRays = true,
  showOrbit = true,
  className = '',
}: Heart3DProps) {
  const scale = size / 190;

  return (
    <div
      className={`relative flex items-center justify-center select-none ${className}`}
      style={{ width: size * 1.6, height: size * 1.6 }}
    >
      {/* Soft rotating pink light rays */}
      {showRays && (
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full animate-ray-spin opacity-45 pointer-events-none"
          style={{
            background:
              'conic-gradient(from 0deg, transparent 0deg, rgba(244,63,94,0.28) 18deg, transparent 36deg, transparent 72deg, rgba(236,72,153,0.22) 90deg, transparent 108deg, transparent 144deg, rgba(251,113,133,0.25) 162deg, transparent 180deg, transparent 216deg, rgba(192,132,252,0.22) 234deg, transparent 252deg, transparent 288deg, rgba(244,63,94,0.26) 306deg, transparent 324deg)',
            maskImage: 'radial-gradient(circle, rgba(0,0,0,1) 18%, rgba(0,0,0,0) 70%)',
            WebkitMaskImage: 'radial-gradient(circle, rgba(0,0,0,1) 18%, rgba(0,0,0,0) 70%)',
          }}
        />
      )}

      {/* Ambient deep pink & purple aura */}
      <div
        aria-hidden="true"
        className="absolute rounded-full animate-heartbeat-soft pointer-events-none"
        style={{
          width: size * 1.35,
          height: size * 1.35,
          background:
            'radial-gradient(circle, rgba(244,63,94,0.52) 0%, rgba(219,39,119,0.26) 42%, rgba(168,85,247,0.12) 64%, transparent 78%)',
          filter: 'blur(26px)',
        }}
      />

      {/* 3D Orbiting tiny hearts */}
      {showOrbit && (
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center perspective-1200 preserve-3d pointer-events-none"
        >
          {ORBIT_HEARTS.map((orb, idx) => (
            <span
              key={idx}
              className="orbit-heart absolute flex items-center justify-center"
              style={
                {
                  '--orbit-radius': `${orb.radius * scale}px`,
                  '--orbit-tilt': orb.tilt,
                  animation: `orbit-3d ${orb.duration} linear ${orb.delay} infinite`,
                } as React.CSSProperties
              }
            >
              <svg
                viewBox="0 0 24 24"
                style={{
                  width: orb.size * scale,
                  height: orb.size * scale,
                  filter: `drop-shadow(0 0 8px ${orb.color})`,
                }}
                fill={orb.color}
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </span>
          ))}
        </div>
      )}

      {/* Main 3D sculpted heart */}
      <div
        className="relative z-10 animate-heartbeat will-change-transform"
        style={{ width: size, height: size }}
      >
        <svg
          viewBox="0 0 220 200"
          className="w-full h-full animate-glow-pulse overflow-visible"
          role="img"
          aria-label="قلب مضيء ثلاثي الأبعاد"
        >
          <defs>
            {/* Outer purple-pink luminous rim */}
            <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fbcfe8" />
              <stop offset="45%" stopColor="#f43f5e" />
              <stop offset="100%" stopColor="#a855f7" />
            </linearGradient>

            {/* Primary velvet 3D body gradient */}
            <radialGradient id="bodyGrad" cx="38%" cy="30%" r="72%">
              <stop offset="0%" stopColor="#fda4af" />
              <stop offset="28%" stopColor="#f43f5e" />
              <stop offset="68%" stopColor="#be123c" />
              <stop offset="100%" stopColor="#581c4f" />
            </radialGradient>

            {/* Deep inner sculptural shadow */}
            <radialGradient id="depthGrad" cx="62%" cy="72%" r="60%">
              <stop offset="0%" stopColor="#4c0519" stopOpacity="0.6" />
              <stop offset="100%" stopColor="#4c0519" stopOpacity="0" />
            </radialGradient>

            {/* Specular gloss highlights */}
            <radialGradient id="specLeft" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
              <stop offset="60%" stopColor="#ffe4e6" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#ffe4e6" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="edgeSheen" x1="15%" y1="0%" x2="85%" y2="100%">
              <stop offset="0%" stopColor="#fff1f2" stopOpacity="0.95" />
              <stop offset="40%" stopColor="#f9a8d4" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#c084fc" stopOpacity="0.85" />
            </linearGradient>
          </defs>

          {/* Back volumetric shadow layer */}
          <path
            d="M110 184 C105 179 20 122 20 68 C20 35 45 14 74 14 C92 14 104 24 110 38 C116 24 128 14 146 14 C175 14 200 35 200 68 C200 122 115 179 110 184 Z"
            fill="url(#rimGrad)"
            opacity="0.42"
            transform="translate(0, 7) scale(1.03)"
            style={{ transformOrigin: '110px 100px' }}
          />

          {/* Main volumetric heart */}
          <path
            d="M110 184 C105 179 20 122 20 68 C20 35 45 14 74 14 C92 14 104 24 110 38 C116 24 128 14 146 14 C175 14 200 35 200 68 C200 122 115 179 110 184 Z"
            fill="url(#bodyGrad)"
            stroke="url(#edgeSheen)"
            strokeWidth="2.5"
          />

          {/* Inner depth shading */}
          <path
            d="M110 184 C105 179 20 122 20 68 C20 35 45 14 74 14 C92 14 104 24 110 38 C116 24 128 14 146 14 C175 14 200 35 200 68 C200 122 115 179 110 184 Z"
            fill="url(#depthGrad)"
          />

          {/* Soft inner glossy bevel */}
          <path
            d="M110 166 C105 162 34 114 34 69 C34 44 53 28 74 28 C89 28 100 37 110 51 C120 37 131 28 146 28 C167 28 186 44 186 69 C186 114 115 162 110 166 Z"
            fill="none"
            stroke="rgba(255, 228, 230, 0.25)"
            strokeWidth="1.5"
          />

          {/* Left lobe specular highlight */}
          <ellipse
            cx="66"
            cy="55"
            rx="22"
            ry="13"
            transform="rotate(-32 66 55)"
            fill="url(#specLeft)"
          />

          {/* Right lobe soft bounce light */}
          <ellipse
            cx="154"
            cy="64"
            rx="14"
            ry="8"
            transform="rotate(28 154 64)"
            fill="url(#specLeft)"
            opacity="0.55"
          />

          {/* Crisp tiny twinkle highlight */}
          <circle cx="56" cy="48" r="4" fill="#ffffff" opacity="0.92" />
        </svg>
      </div>
    </div>
  );
}
