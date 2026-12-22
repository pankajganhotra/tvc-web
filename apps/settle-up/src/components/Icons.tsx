import type { ReactNode } from 'react';
const base = { width: 20, height: 20, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true as const, focusable: false as const };
const mk = (d: ReactNode) => function Icon({ size = 20 }: { size?: number }) { return <svg {...base} width={size} height={size}>{d}</svg>; };
export const Check = mk(<path d="M5 12.5l4.5 4.5L19 7.5" />);
export const Arrow = mk(<path d="M5 12h14M13 6l6 6-6 6" />);
export const Chart = mk(<><path d="M4 20V10M10 20V4M16 20v-7M22 20H2" /></>);
export const Split = mk(<><circle cx="6" cy="6" r="2.5" /><circle cx="6" cy="18" r="2.5" /><path d="M8 7.5l11 9M8 16.5l11-9" /></>);
export const Send = mk(<path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />);
export const Users = mk(<><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.6-3.6 3.200-5.500 6.500-5.500s5.900 1.900 6.500 5.500M16 4.800a3.500 3.500 0 010 6.400M18 14.800c1.800.7 3 2.500 3.500 5.200" /></>);
export const Plus = mk(<path d="M12 5v14M5 12h14" />);
export const Calc = mk(<><rect x="5" y="3" width="14" height="18" rx="3" /><path d="M8.500 7.500h7M8.500 12h.01M12 12h.01M15.500 12h.01M8.500 16h.01M12 16h.01M15.500 16h.01" /></>);
export const CheckCircle = mk(<><circle cx="12" cy="12" r="9" /><path d="M8 12.500l2.800 2.800L16 9.500" /></>);
export const Bank = mk(<path d="M3 10l9-6 9 6M5 10v8M9.500 10v8M14.500 10v8M19 10v8M3 20h18" />);
export const Card = mk(<><rect x="3" y="5.500" width="18" height="13" rx="3" /><path d="M3 10h18M7 15h3" /></>);
export const Cash = mk(<><rect x="3" y="6.500" width="18" height="11" rx="2.500" /><circle cx="12" cy="12" r="2.500" /></>);
export const Home = mk(<path d="M4 11l8-7 8 7M6 9.500V20h12V9.500M10 20v-5h4v5" />);
export const Plane = mk(<path d="M10.500 13.500L3 11l1.500-1.500 9 .5 4-4a2 2 0 012.800 2.800l-4 4 .5 9L15.300 20.300 13.500 13.500l-3 3z" />);
export const Utensils = mk(<path d="M6 3v7a2 2 0 002 2v9M10 3v7a2 2 0 01-2 2M17 21V3c-2.500 1.500-3.500 4.500-3.500 8H17" />);
export const Android = mk(<><path d="M5 10h14v7a2 2 0 01-2 2H7a2 2 0 01-2-2v-7zM7 10a5 5 0 0110 0M9 5L7.500 3M15 5l1.500-2" /><path d="M9.500 7.500h.01M14.500 7.500h.01" /></>);
export const Mark = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <rect width="32" height="32" rx="9" fill="#1D222B" />
    <path d="M14.800 6.100a8.750 8.750 0 000 17.500z" fill="#7C9EFF" />
    <path d="M17.200 8.400a8.750 8.750 0 010 17.500z" fill="#7FE3A8" />
  </svg>
);
