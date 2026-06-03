import React, { useEffect, useRef, useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);
  const navRef = useRef(null);
  const [active, setActive] = useState("home");

  useEffect(() => {
    function onKey(e) {
      if (e.key === "Escape") setOpen(false);
    }
    function onResize() {
      if (window.innerWidth > 900) setOpen(false);
    }
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  // close when clicking outside on mobile
  useEffect(() => {
    function onClick(e) {
      if (!open) return;
      if (navRef.current && !navRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [open]);

  // scroll spy for active section
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("section[id]"));
    let ticking = false;
    function onScroll() {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const scrollPos = window.scrollY + 140;
          let current = "home";
          for (const sec of sections) {
            if (sec.offsetTop <= scrollPos) current = sec.id;
          }
          setActive(current);
          ticking = false;
        });
        ticking = true;
      }
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          {/* show compact initials in header to avoid repeating full name */}
          <h1 className="brand-initials">Logo</h1>
        </div>

        <button
          className={`nav-toggle${open ? " open" : ""}`}
          aria-controls="primary-navigation"
          aria-expanded={open}
          aria-label={open ? "Đóng menu" : "Mở menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="hamburger" aria-hidden="true"></span>
        </button>

        <nav
          id="primary-navigation"
          className={`nav ${open ? "open" : ""}`}
          ref={navRef}
          aria-hidden={!open && window.innerWidth <= 900}
        >
          <a
            href="#home"
            onClick={() => setOpen(false)}
            className={active === "home" ? "active" : ""}
          >
            Home
          </a>
          <a
            href="#about"
            onClick={() => setOpen(false)}
            className={active === "about" ? "active" : ""}
          >
            About
          </a>
          <a
            href="#skills"
            onClick={() => setOpen(false)}
            className={active === "skills" ? "active" : ""}
          >
            Skills
          </a>
          <a
            href="#projects"
            onClick={() => setOpen(false)}
            className={active === "projects" ? "active" : ""}
          >
            Projects
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className={active === "contact" ? "active" : ""}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
