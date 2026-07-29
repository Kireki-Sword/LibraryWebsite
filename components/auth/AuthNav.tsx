export function AuthNav() {
  return (
    <nav className={"auth-nav"} aria-label={"Authentication navigation"}>
      <a className={"auth-logo"} href={"index.html"} aria-label={"Inkwell home"}>
        <span className={"auth-logo-icon"} aria-hidden={"true"}>
          <i className={"ti ti-book-2"}></i>
        </span>
        <span className={"auth-logo-text"}>Inkwell</span>
      </a>
      <a className={"auth-back-link"} href={"index.html"}>
        <i className={"ti ti-arrow-left"} aria-hidden={"true"}></i>
        <span>Back home</span>
      </a>
    </nav>
  );
}
