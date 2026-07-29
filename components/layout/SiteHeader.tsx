type ActivePage = "home" | "search" | "library" | "social";

const links: Array<{ href: string; label: string; key: ActivePage }> = [
  { href: "/", label: "Home", key: "home" },
  { href: "/search", label: "Search", key: "search" },
  { href: "/library", label: "My Library", key: "library" },
  { href: "/social", label: "Social", key: "social" },
];

export function SiteHeader({ active }: { active: ActivePage }) {
  return (
    <nav aria-label="Primary navigation">
      <a className="nav-logo" href="/">
        <span aria-hidden="true" className="nav-logo-icon"><i className="ti ti-book-2" /></span>
        <span className="nav-logo-text">Inkwell</span>
      </a>
      <ul className="nav-links">
        {links.map((link) => (
          <li key={link.key}>
            <a className={active === link.key ? "active" : undefined} aria-current={active === link.key ? "page" : undefined} href={link.href}>
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      <div className="nav-auth">
        <a className="btn-ghost" href="/auth?mode=login">Log in</a>
        <a className="btn-primary" href="/auth?mode=signup">Sign up</a>
      </div>
    </nav>
  );
}
