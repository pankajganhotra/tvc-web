'use client';

export function ThemeToggle() {
  return (
    <button
      type="button"
      className="theme"
      aria-label="Switch between light and dark theme"
      onClick={() => {
        const el = document.documentElement;
        const t = el.dataset.theme === 'light' ? 'dark' : 'light';
        el.dataset.theme = t;
        try { localStorage.setItem('theme', t); } catch {}
      }}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true"><circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor" /></svg>
    </button>
  );
}
