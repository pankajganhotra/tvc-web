/** Flat walker used without WebGL, under reduced motion and on slow devices. Legs swing only while scrolling. */
export function Walker2D() {
  return (
    <svg className="walker" viewBox="0 0 120 170" role="presentation">
      <g className="leg leg-l"><rect x="44" y="104" width="12" height="40" rx="6" /><rect x="38" y="138" width="22" height="12" rx="6" /></g>
      <g className="leg leg-r"><rect x="64" y="104" width="12" height="40" rx="6" /><rect x="60" y="138" width="22" height="12" rx="6" /></g>
      <rect className="arm arm-l" x="22" y="62" width="11" height="40" rx="5.5" />
      <rect className="arm arm-r" x="87" y="62" width="11" height="40" rx="5.5" />
      <rect className="torso" x="34" y="56" width="52" height="54" rx="14" />
      <rect className="head" x="30" y="12" width="60" height="44" rx="16" />
      <rect className="visor" x="38" y="24" width="44" height="18" rx="9" />
      <circle className="eye" cx="50" cy="33" r="4" />
      <circle className="eye" cx="70" cy="33" r="4" />
      <rect className="antenna" x="58" y="2" width="4" height="12" rx="2" />
    </svg>
  );
}
