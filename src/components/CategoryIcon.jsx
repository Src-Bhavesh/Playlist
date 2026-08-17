/* Vintage-style minimal category icons — all inline SVG, no emoji */

const stroke = "#6A4A20";
const fill = "#7A3D1F";

export default function CategoryIcon({ id, size = 18 }) {
  const style = { width: size, height: size };

  switch (id) {
    case "all":
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <circle cx="12" cy="12" r="9" fill={fill} />
          <path d="M6 12 Q12 4 18 12 Q12 20 6 12 Z" fill="#FBF3E2" />
          <circle cx="12" cy="12" r="2" fill={fill} />
        </svg>
      );
    case "journeys":
      // Vintage bus
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <rect x="3" y="5" width="18" height="11" rx="2" fill={fill} />
          <rect x="5" y="7" width="5" height="4" fill="#FBF3E2" />
          <rect x="14" y="7" width="5" height="4" fill="#FBF3E2" />
          <circle cx="6.5" cy="18" r="2" fill={stroke} />
          <circle cx="17.5" cy="18" r="2" fill={stroke} />
          <rect x="2" y="11" width="2" height="4" fill={stroke} />
        </svg>
      );
    case "shops":
      // Vintage storefront
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <path d="M4 8 L4 14 L6 14 L6 19 L18 19 L18 14 L20 14 L20 8 Z" fill={fill} />
          <path d="M4 8 L6 4 L18 4 L20 8 Z" fill={stroke} />
          <rect x="10" y="13" width="4" height="6" fill="#FBF3E2" />
          <rect x="7" y="11" width="3" height="3" fill="#FBF3E2" opacity=".7" />
          <rect x="14" y="11" width="3" height="3" fill="#FBF3E2" opacity=".7" />
        </svg>
      );
    case "school":
      // Vintage schoolhouse — graduation cap
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <path d="M12 4 L22 9 L12 14 L2 9 Z" fill={fill} />
          <path d="M6 11 L6 16 Q12 19 18 16 L18 11" fill="none" stroke={fill} strokeWidth="2" />
          <path d="M22 9 L22 14" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case "regional":
      // Compass / mandala
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <circle cx="12" cy="12" r="9" fill="none" stroke={stroke} strokeWidth="1.5" />
          <circle cx="12" cy="12" r="2.5" fill={fill} />
          <path d="M12 3 L13.5 11 L12 12 L10.5 11 Z" fill={fill} />
          <path d="M12 21 L13.5 13 L12 12 L10.5 13 Z" fill={fill} opacity=".5" />
          <path d="M3 12 L11 10.5 L12 12 L11 13.5 Z" fill={fill} opacity=".7" />
          <path d="M21 12 L13 10.5 L12 12 L13 13.5 Z" fill={fill} opacity=".3" />
        </svg>
      );
    case "bhakti":
      // Diya / lamp
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <ellipse cx="12" cy="14" rx="8" ry="4" fill={fill} />
          <path d="M12 4 Q9 8 11 11 Q15 8 12 4 Z" fill={stroke} />
          <path d="M12 7 Q10.5 9 12 11 Q13.5 9 12 7 Z" fill="#C49A3C" />
          <circle cx="12" cy="14" r="1.5" fill="#C49A3C" />
        </svg>
      );
    case "festivals":
      // Sparkle / star burst
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <path d="M12 2 L13.5 10.5 L22 12 L13.5 13.5 L12 22 L10.5 13.5 L2 12 L10.5 10.5 Z" fill={fill} />
          <circle cx="12" cy="12" r="2.5" fill="#FBF3E2" />
        </svg>
      );
    case "weddings":
      // Heart with rings
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <circle cx="8" cy="9" r="4" fill="none" stroke={fill} strokeWidth="2" />
          <circle cx="16" cy="9" r="4" fill="none" stroke={fill} strokeWidth="2" />
          <circle cx="8" cy="9" r="2" fill={fill} />
          <path d="M12 13 Q9 11 7 13 Q5 16 12 21 Q19 16 17 13 Q15 11 12 13 Z" fill={fill} />
        </svg>
      );
    case "night":
      // Crescent moon + stars
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <path d="M16 4 A9 9 0 1 0 20 14 A7 7 0 0 1 16 4 Z" fill={fill} />
          <circle cx="6" cy="6" r="1" fill={fill} opacity=".7" />
          <circle cx="4" cy="10" r=".6" fill={fill} opacity=".5" />
          <circle cx="8" cy="3" r=".5" fill={fill} opacity=".6" />
        </svg>
      );
    case "everyday":
      // Vintage tea cup
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <path d="M4 8 L18 8 L17 18 Q17 20 15 20 L7 20 Q5 20 5 18 Z" fill={fill} />
          <path d="M18 10 Q22 10 22 13 Q22 16 18 16" fill="none" stroke={fill} strokeWidth="2" />
          <path d="M9 4 Q8 6 9 8" fill="none" stroke={stroke} strokeWidth="1.5" />
          <path d="M12 4 Q11 6 12 8" fill="none" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" style={style} aria-hidden>
          <circle cx="12" cy="12" r="8" fill={fill} />
        </svg>
      );
  }
}