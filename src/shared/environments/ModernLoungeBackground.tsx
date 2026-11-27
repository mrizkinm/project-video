import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';

export interface ModernLoungeBackgroundProps {
  showSofa?: boolean;
}

export const ModernLoungeBackground: React.FC<ModernLoungeBackgroundProps> = ({
  showSofa = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Gentle warm lamp glow pulse
  const lampPulse = interpolate(
    Math.sin((frame / fps) * Math.PI * 1.5),
    [-1, 1],
    [0.92, 1.0]
  );

  // Digital clock subtle colon blink
  const showColon = Math.floor(frame / 15) % 2 === 0;

  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden' }}>
      <svg
        viewBox="0 0 1080 1920"
        style={{
          width: '100%',
          height: '100%',
          fontFamily: '"Plus Jakarta Sans", sans-serif',
        }}
      >
        <defs>
          {/* Deep modern wall gradient */}
          <linearGradient id="loungeWallGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0b172a" />
            <stop offset="60%" stopColor="#08101d" />
            <stop offset="100%" stopColor="#050a12" />
          </linearGradient>

          {/* Hardwood parquet floor */}
          <linearGradient id="loungeFloorGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#1e222d" />
            <stop offset="30%" stopColor="#151922" />
            <stop offset="100%" stopColor="#0c0e14" />
          </linearGradient>

          {/* Warm floor lamp cone */}
          <radialGradient id="archLampGlow" cx="50%" cy="0%" r="80%">
            <stop offset="0%" stopColor="#fef08a" stopOpacity={0.45 * lampPulse} />
            <stop offset="50%" stopColor="#f59e0b" stopOpacity={0.18 * lampPulse} />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity={0} />
          </radialGradient>

          {/* Modern Mid-Century Cognac Leather Sofa Gradients */}
          <linearGradient id="sofaLeatherGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#9a4a1c" />
            <stop offset="35%" stopColor="#7c3714" />
            <stop offset="100%" stopColor="#4f2109" />
          </linearGradient>

          <linearGradient id="sofaCushionGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#a85220" />
            <stop offset="55%" stopColor="#833c16" />
            <stop offset="100%" stopColor="#54230b" />
          </linearGradient>

          {/* Luxury Emerald Accent Cushion Gradient */}
          <linearGradient id="emeraldCushionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#10b981" />
            <stop offset="100%" stopColor="#047857" />
          </linearGradient>

          {/* Warm Mustard Gold Accent Cushion Gradient */}
          <linearGradient id="mustardCushionGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fbbf24" />
            <stop offset="100%" stopColor="#d97706" />
          </linearGradient>
        </defs>

        {/* 1. Base Wall Background (Y = 0 to 1060) */}
        <rect width="1080" height="1060" fill="url(#loungeWallGrad)" />

        {/* 2. Vertical Acoustic Wooden Slat Paneling (Left Side: X = 0 to 220, down to baseboard) */}
        <g opacity="0.35">
          {[15, 45, 75, 105, 135, 165, 195].map((sx, idx) => (
            <rect
              key={idx}
              x={sx}
              y="0"
              width="14"
              height="1060"
              fill="#334155"
              stroke="#1e293b"
              strokeWidth="1.5"
            />
          ))}
        </g>

        {/* 3. Framed Modern Minimalist Wall Poster (Center-Right: X = 680, Y = 270) */}
        <g transform="translate(680, 270)">
          {/* Frame */}
          <rect x="-140" y="-170" width="280" height="340" rx="14" fill="#0f172a" stroke="#334155" strokeWidth="6" />
          {/* Inner Canvas */}
          <rect x="-124" y="-154" width="248" height="308" rx="8" fill="#091322" />
          {/* Minimalist Graphic Art: Sun & Waves */}
          <circle cx="20" cy="-40" r="55" fill="#f59e0b" opacity="0.85" />
          <path d="M -124 60 Q -40 20 20 60 T 124 60 L 124 154 L -124 154 Z" fill="#0284c7" opacity="0.7" />
          <path d="M -124 100 Q -60 70 0 100 T 124 100 L 124 154 L -124 154 Z" fill="#0369a1" />
        </g>

        {/* 4. Floating Wall Shelf with Books & Digital Clock (Center-Left: X = 340, Y = 370) */}
        <g transform="translate(340, 370)">
          {/* Shelf Plank */}
          <rect x="-160" y="0" width="320" height="16" rx="6" fill="#1e293b" stroke="#334155" strokeWidth="2" />
          {/* Books */}
          <rect x="-140" y="-60" width="16" height="60" rx="3" fill="#0284c7" />
          <rect x="-122" y="-52" width="14" height="52" rx="3" fill="#f59e0b" />
          <rect x="-106" y="-66" width="18" height="66" rx="3" fill="#10b981" />
          <rect x="-86" y="-56" width="15" height="56" rx="3" fill="#ec4899" />
          {/* Mini Potted Succulent Plant */}
          <path d="M 100 0 L 105 -22 L 135 -22 L 140 0 Z" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1.5" />
          <circle cx="120" cy="-30" r="14" fill="#10b981" />
          <circle cx="112" cy="-38" r="10" fill="#34d399" />
          <circle cx="128" cy="-38" r="10" fill="#34d399" />
          <circle cx="120" cy="-46" r="8" fill="#6ee7b7" />
          {/* Digital LED Clock (Late night phone session indicator) */}
          <rect x="-35" y="-36" width="90" height="36" rx="8" fill="#020617" stroke="#1e293b" strokeWidth="2" />
          <text
            x="10"
            y="-12"
            fontSize="20"
            fontWeight="900"
            fill="#38bdf8"
            textAnchor="middle"
            fontFamily="'Courier New', monospace"
            letterSpacing="1"
          >
            23{showColon ? ':' : ' '}42
          </text>
        </g>

        {/* 5. Modern Baseboard Skirting Board (Wall-Floor Junction at Y = 1044 to 1060) */}
        <rect x="0" y="1044" width="1080" height="18" fill="#0d1522" stroke="#1e293b" strokeWidth="2" />
        <line x1="0" y1="1044" x2="1080" y2="1044" stroke="#334155" strokeWidth="2.5" />

        {/* 6. Hardwood Parquet Floor (Ground Plane: Y = 1060 to 1920) */}
        <rect x="0" y="1060" width="1080" height="860" fill="url(#loungeFloorGrad)" />
        {/* Floor Planks Perspective Lines */}
        {[1160, 1270, 1390, 1530, 1690, 1850].map((py, i) => (
          <line key={i} x1="0" y1={py} x2="1080" y2={py} stroke="#1e293b" strokeWidth="2.5" opacity="0.65" />
        ))}

        {/* 7. Modern Lounge Area Rug (Grounded Platform centered at Y = 1205) */}
        {/* Rug Ambient Floor Shadow */}
        <ellipse cx="540" cy="1214" rx="490" ry="175" fill="#020617" opacity="0.75" />
        {/* Rug Main Woven Fabric */}
        <ellipse cx="540" cy="1205" rx="480" ry="170" fill="#0a1526" stroke="#1e3a5f" strokeWidth="4" />
        {/* Rug Stitched Outer Border */}
        <ellipse cx="540" cy="1205" rx="430" ry="145" fill="none" stroke="#0284c7" strokeWidth="2" strokeDasharray="14 10" opacity="0.4" />
        {/* Rug Inner Accent Ring */}
        <ellipse cx="540" cy="1205" rx="350" ry="110" fill="none" stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="8 8" opacity="0.25" />

        {/* 8. Modern Mid-Century Cognac Leather Sofa (Grounded on the Rug) */}
        {showSofa && (
          <g transform="translate(540, 930)">
            {/* A. Deep Ambient Occlusion Shadow under Sofa Base onto Rug */}
            <ellipse cx="0" cy="272" rx="400" ry="24" fill="#020617" opacity="0.88" />
            <ellipse cx="0" cy="272" rx="340" ry="15" fill="#000000" opacity="0.95" />

            {/* B. 4 Sturdy Angled Walnut Legs with Polished Brass Ferrules */}
            {/* Back Left Leg */}
            <polygon points="-240,175 -225,175 -260,255 -275,255" fill="#1c0f06" opacity="0.95" />
            <polygon points="-253,242 -245,242 -260,255 -275,255" fill="#d97706" />
            <ellipse cx="-268" cy="256" rx="14" ry="5" fill="#020617" opacity="0.9" />

            {/* Back Right Leg */}
            <polygon points="225,175 240,175 275,255 260,255" fill="#1c0f06" opacity="0.95" />
            <polygon points="245,242 253,242 275,255 260,255" fill="#d97706" />
            <ellipse cx="268" cy="256" rx="14" ry="5" fill="#020617" opacity="0.9" />

            {/* Front Left Leg */}
            <polygon points="-300,180 -280,180 -325,270 -345,270" fill="#2d1709" stroke="#160b04" strokeWidth="1.5" />
            <polygon points="-316,252 -306,252 -325,270 -345,270" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
            <ellipse cx="-335" cy="272" rx="18" ry="6" fill="#020617" opacity="0.95" />

            {/* Front Right Leg */}
            <polygon points="280,180 300,180 345,270 325,270" fill="#2d1709" stroke="#160b04" strokeWidth="1.5" />
            <polygon points="306,252 316,252 345,270 325,270" fill="#f59e0b" stroke="#b45309" strokeWidth="1" />
            <ellipse cx="335" cy="272" rx="18" ry="6" fill="#020617" opacity="0.95" />

            {/* C. Solid Dark Walnut Base Frame Plinth */}
            <rect x="-350" y="170" width="700" height="22" rx="6" fill="#291407" stroke="#170b04" strokeWidth="2.5" />
            <line x1="-346" y1="172" x2="346" y2="172" stroke="#48240d" strokeWidth="2" />

            {/* D. Sofa Backrest (Rich Cognac Leather) */}
            <rect
              x="-350"
              y="-120"
              width="700"
              height="230"
              rx="36"
              fill="url(#sofaLeatherGrad)"
              stroke="#3b1907"
              strokeWidth="4"
              filter="drop-shadow(0px 8px 22px rgba(0,0,0,0.5))"
            />
            {/* Backrest Vertical Channel Creases */}
            {[-230, -115, 0, 115, 230].map((cx, idx) => (
              <g key={idx}>
                <line
                  x1={cx}
                  y1="-100"
                  x2={cx}
                  y2="70"
                  stroke="#260f04"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
                <line
                  x1={cx + 1.5}
                  y1="-100"
                  x2={cx + 1.5}
                  y2="70"
                  stroke="#ba622a"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  opacity="0.45"
                />
              </g>
            ))}

            {/* E. Plush Double Seat Cushions */}
            <rect
              x="-340"
              y="65"
              width="680"
              height="112"
              rx="24"
              fill="url(#sofaCushionGrad)"
              stroke="#3b1907"
              strokeWidth="3.5"
            />
            {/* Center cushion split seam */}
            <line x1="0" y1="70" x2="0" y2="175" stroke="#260f04" strokeWidth="3" />
            <line x1="2" y1="70" x2="2" y2="175" stroke="#c06c33" strokeWidth="2" opacity="0.6" />
            {/* Top cushion highlight sheen */}
            <path d="M -320 78 Q 0 84 320 78" stroke="#d97c3e" strokeWidth="3" fill="none" opacity="0.75" />

            {/* F. Side Armrests */}
            {/* Left Armrest */}
            <rect
              x="-395"
              y="-30"
              width="80"
              height="215"
              rx="26"
              fill="url(#sofaLeatherGrad)"
              stroke="#3b1907"
              strokeWidth="3.5"
            />
            <line x1="-355" y1="-15" x2="-355" y2="170" stroke="#ba622a" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />

            {/* Right Armrest */}
            <rect
              x="315"
              y="-30"
              width="80"
              height="215"
              rx="26"
              fill="url(#sofaLeatherGrad)"
              stroke="#3b1907"
              strokeWidth="3.5"
            />
            <line x1="355" y1="-15" x2="355" y2="170" stroke="#ba622a" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />

            {/* G. Luxury Accent Throw Cushions Resting Naturally on Sofa Seat */}
            {/* Left Emerald Cushion (Tucked in corner between armrest and seat) */}
            <g transform="translate(-275, 95) rotate(-10)">
              <ellipse cx="0" cy="44" rx="36" ry="8" fill="#1c0f06" opacity="0.6" />
              <rect
                x="-42"
                y="-42"
                width="84"
                height="84"
                rx="20"
                fill="url(#emeraldCushionGrad)"
                stroke="#34d399"
                strokeWidth="2.5"
              />
              <circle cx="0" cy="0" r="6" fill="#f59e0b" />
            </g>

            {/* Right Mustard Gold Cushion (Tucked in corner between armrest and seat) */}
            <g transform="translate(275, 95) rotate(10)">
              <ellipse cx="0" cy="44" rx="36" ry="8" fill="#1c0f06" opacity="0.6" />
              <rect
                x="-42"
                y="-42"
                width="84"
                height="84"
                rx="20"
                fill="url(#mustardCushionGrad)"
                stroke="#fbbf24"
                strokeWidth="2.5"
              />
              <circle cx="0" cy="0" r="6" fill="#ea580c" />
            </g>
          </g>
        )}

        {/* 9. Sleek Floor Lamp (Right Side: X = 930, Base grounded on floor at Y = 1200) */}
        <g transform="translate(930, 680)">
          {/* Floor Contact Shadow */}
          <ellipse cx="0" cy="522" rx="68" ry="16" fill="#000000" opacity="0.6" />
          {/* Lamp Base on Floor (cy = 520 => Y = 1200) */}
          <ellipse cx="0" cy="520" rx="60" ry="14" fill="#0f172a" stroke="#334155" strokeWidth="3" />
          {/* Arched Lamp Pole */}
          <path
            d="M 0 520 L 0 160 C 0 -130 -70 -260 -190 -260 L -210 -260"
            fill="none"
            stroke="#475569"
            strokeWidth="8"
            strokeLinecap="round"
          />
          {/* Lamp Shade Dome */}
          <path
            d="M -260 -230 C -260 -270 -160 -270 -160 -230 Z"
            fill="#f59e0b"
            stroke="#d97706"
            strokeWidth="3"
          />
          {/* Lamp Ambient Light Cone radiating downwards */}
          <polygon
            points="-260,-230 -160,-230 40,540 -460,540"
            fill="url(#archLampGlow)"
          />
          {/* Light pool on the floor */}
          <ellipse cx="-210" cy="520" rx="160" ry="45" fill="url(#archLampGlow)" opacity="0.7" />
        </g>

        {/* 10. Indoor Monstera Plant in Ceramic Pot (Left Side: X = 130, Base grounded on floor at Y = 1200) */}
        <g transform="translate(130, 1070)">
          {/* Pot Floor Contact Shadow (cy = 132 => Y = 1202) */}
          <ellipse cx="0" cy="132" rx="46" ry="12" fill="#000000" opacity="0.55" />
          {/* Ceramic Pot */}
          <polygon points="-38,130 -48,20 48,20 38,130" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="3" />
          {/* Pot Rim */}
          <ellipse cx="0" cy="20" rx="48" ry="12" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="2" />
          {/* Soil */}
          <ellipse cx="0" cy="20" rx="43" ry="10" fill="#2b180d" />
          {/* Monstera Leaves */}
          <path d="M 0 20 Q -40 -40 -90 -30 Q -110 -10 -80 30 Z" fill="#047857" stroke="#064e3b" strokeWidth="2" />
          <path d="M 0 20 Q 30 -60 80 -40 Q 100 -20 70 25 Z" fill="#059669" stroke="#064e3b" strokeWidth="2" />
          <path d="M 0 20 Q -10 -90 -40 -120 Q -70 -100 -30 -40 Z" fill="#10b981" stroke="#047857" strokeWidth="2" />
          <path d="M 0 20 Q 20 -80 50 -110 Q 70 -90 40 -30 Z" fill="#047857" stroke="#064e3b" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
};
