import { useState, useEffect, useRef } from "react";
import { links } from "../data";
import Icon from "./Icon";
export default function Header({ active }) {
  const menu = useRef(null);
  const [open, setOpen] = useState(false);
  const key = "adnan-portfolio-theme";
  const [dark, setDark] = useState(() => {
    try {
      return localStorage.getItem(key) === "dark";
    } catch {
      return false;
    }
  });
  useEffect(() => {
    const theme = dark ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = dark
      ? "#282017"
      : "#faf7f1";
    try {
      localStorage.setItem(key, theme);
    } catch {
      /* Storage may be blocked */
    }
  }, [dark]);
  useEffect(() => {
    const desktop = matchMedia("(min-width:861px)");
    function close() {
      if (desktop.matches) menu.current.close();
    }
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, []);
  const navigation = links.map((label) => {
    const id = label.toLowerCase();
    return (
      <a
        key={id}
        href={"#" + id}
        aria-current={active === id ? "location" : undefined}
        onClick={() => menu.current.close()}
      >
        {label}
      </a>
    );
  });

  return (
    <>
      {" "}
      <header className="site-header is-enhanced">
        <div className="shell header-inner">
          <a aria-label="Adnan Al-Abbas, home" className="brand" href="#home">
            <span aria-hidden="true" className="monogram">
              A<span>A</span>
            </span>
            <span aria-hidden="true" className="brand-name">
              ADNAN
            </span>
          </a>
          <nav aria-label="Main navigation" className="site-nav" id="site-nav">
            {navigation}
          </nav>
          <div className="header-actions">
            <button
              aria-label="Dark mode"
              aria-pressed={dark}
              onClick={() => setDark(!dark)}
              className="icon-button theme-toggle"
              id="theme-toggle"
              type="button"
            >
              <Icon name="moon" className="icon icon-moon" />
              <Icon name="sun" className="icon icon-sun" />
            </button>
            <a className="button button-dark header-contact" href="#contact">
              Let’s Talk{" "}
              <Icon
                name="arrow-up-right"
                className="icon icon-arrow-up-right"
              />
            </a>
            <button
              aria-controls="mobile-menu"
              aria-expanded={open}
              onClick={() => {
                menu.current.showModal();
                setOpen(true);
              }}
              aria-haspopup="dialog"
              aria-label="Open menu"
              className="icon-button menu-toggle"
              id="menu-toggle"
              type="button"
            >
              <Icon name="menu" className="icon icon-menu" />
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={menu}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === menu.current) menu.current.close();
        }}
        aria-labelledby="mobile-menu-title"
        className="mobile-menu"
        id="mobile-menu"
      >
        <div className="shell">
          <div className="mobile-menu-heading">
            <h2 id="mobile-menu-title">Menu</h2>
            <form method="dialog">
              <button
                aria-label="Close menu"
                autoFocus
                className="icon-button"
                type="submit"
              >
                <Icon name="x" className="icon" />
              </button>
            </form>
          </div>
          <nav aria-label="Mobile navigation" className="mobile-menu-links">
            {navigation}
          </nav>
        </div>
      </dialog>{" "}
    </>
  );
}
