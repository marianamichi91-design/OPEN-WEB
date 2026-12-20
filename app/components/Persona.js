// Ilustración de una persona sonriente para la portada (SVG propio, sin fotos externas).
export default function Persona({ className }) {
  return (
    <svg className={className} viewBox="0 0 420 460" role="img" aria-label="Ilustración de una asesora de OPEN WEB sonriendo">
      <defs>
      <linearGradient id="persona-fondo" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#c4a3ff"/><stop offset="1" stopColor="#792be8"/>
      </linearGradient>
      <clipPath id="persona-circulo"><circle cx="210" cy="240" r="200"/></clipPath>
      </defs>
      <circle cx="210" cy="240" r="200" fill="url(#persona-fondo)"/>
      <g clipPath="url(#persona-circulo)">
      <path d="M118 210 C112 120 160 92 212 92 C270 92 312 128 304 214 C300 270 312 320 296 352 L126 352 C108 318 122 268 118 210 Z" fill="#2a1a14"/>
      <path d="M40 470 C46 392 110 352 210 352 C310 352 374 392 380 470 Z" fill="#ffffff"/>
      <path d="M150 360 L210 420 L270 360 C254 354 232 351 210 351 C188 351 166 354 150 360 Z" fill="#f1effa"/>
      <path d="M40 470 C46 400 96 362 160 356 L176 470 Z" fill="#5b21b6"/>
      <path d="M380 470 C374 400 324 362 260 356 L244 470 Z" fill="#5b21b6"/>
      <path d="M182 290 L238 290 L240 352 C224 372 196 372 180 352 Z" fill="#b97a52"/>
      <path d="M182 300 C200 318 222 318 238 300 L238 318 C222 332 198 332 182 318 Z" fill="#a66a44" opacity="0.6"/>
      <ellipse cx="136" cy="222" rx="13" ry="20" fill="#c98b62"/>
      <ellipse cx="284" cy="222" rx="13" ry="20" fill="#c98b62"/>
      <circle cx="136" cy="246" r="4" fill="#f5c542"/>
      <circle cx="284" cy="246" r="4" fill="#f5c542"/>
      <path d="M140 200 C140 140 172 118 210 118 C248 118 280 140 280 200 C280 262 250 304 210 304 C170 304 140 262 140 200 Z" fill="#d49a6e"/>
      <path d="M134 206 C128 132 168 100 214 100 C262 100 296 134 288 200 C276 168 250 146 212 150 C190 152 170 140 160 124 C150 150 146 178 134 206 Z" fill="#2a1a14"/>
      <path d="M162 186 Q178 176 194 184" stroke="#2a1a14" strokeWidth="6" fill="none" strokeLinecap="round"/>
      <path d="M226 184 Q242 176 258 186" stroke="#2a1a14" strokeWidth="6" fill="none" strokeLinecap="round"/>
      <path d="M166 212 Q179 200 192 212" stroke="#2a1a14" strokeWidth="6" fill="none" strokeLinecap="round"/>
      <path d="M228 212 Q241 200 254 212" stroke="#2a1a14" strokeWidth="6" fill="none" strokeLinecap="round"/>
      <ellipse cx="166" cy="240" rx="15" ry="9" fill="#e8737a" opacity="0.35"/>
      <ellipse cx="254" cy="240" rx="15" ry="9" fill="#e8737a" opacity="0.35"/>
      <path d="M210 216 Q204 236 212 240" stroke="#a96b45" strokeWidth="4" fill="none" strokeLinecap="round"/>
      <path d="M178 254 Q210 296 242 254 Q210 266 178 254 Z" fill="#ffffff" stroke="#8a3d2b" strokeWidth="5" strokeLinejoin="round"/>
      <path d="M192 272 Q210 284 228 272" fill="#e2766a" opacity="0.8"/>
      </g>
    </svg>
  );
}
