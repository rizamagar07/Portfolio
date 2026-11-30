import { useState } from "react";

const links = [
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["education", "Education"],
  ["contact", "Contact"],
];

export default function Header({ onToggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <a className="logo" href="#top">Rija</a>
      <button className="btn-outline menu-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        Menu
      </button>
      <nav className={open ? "nav open" : "nav"}>
        {links.map(([id, label]) => (
          <a key={id} href={"#" + id} onClick={() => setOpen(false)}>{label}</a>
        ))}
        <button className="btn-outline" onClick={onToggleTheme} aria-label="Switch color theme">
          Theme
        </button>
      </nav>
    </header>
  );
}
