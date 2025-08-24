// src/components/Header.jsx
export default function Header() {
  return (
    <header className="flex items-center justify-between px-4 py-3 border-b border-slate-200 bg-white">
      <a href="/" className="flex items-center gap-2">
        <img src="/skystash-mark.svg" alt="SkyStash" style={{height: 28, width: 28}} />
        <span style={{fontWeight: 800, color: '#0f172a'}}>SkyStash</span>
      </a>
      {/* ...whatever you already have on the right (profile, menus, etc.) */}
    </header>
  );
}
