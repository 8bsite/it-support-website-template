'use client';

import { useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#inventory', label: 'What we look after' },
  { href: '#offices', label: 'Offices' },
  { href: '#plans', label: 'Price' },
  { href: '#contact', label: 'Contact' }
];

/** navigation: four links, a wordmark, a Book a free audit button and a Menu button that opens a full-screen overlay */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [away, setAway] = useState(false);
  const [compact, setCompact] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const focusTarget = useRef<'close' | 'menu' | null>(null);
  const awayRef = useRef(false);

  // Hide on scroll down, come back compact on scroll up.
  useEffect(() => {
    let last = window.scrollY, down = 0, up = 0, timer: ReturnType<typeof setTimeout> | undefined;
    const setAwayBoth = (v: boolean) => { awayRef.current = v; setAway(v); };
    const onScroll = () => {
      const y = window.scrollY;
      const dy = y - last;
      last = y;
      if (y < 80) { clearTimeout(timer); setAwayBoth(false); setCompact(false); down = 0; up = 0; return; }
      if (dy > 0) {
        up = 0;
        down += dy;
        if (down > 24 && !awayRef.current) {
          setAwayBoth(true);
          clearTimeout(timer);
          timer = setTimeout(() => { if (awayRef.current) setCompact(true); }, 480);
        }
      } else if (dy < 0) {
        down = 0;
        up -= dy;
        if (up > 40) { setCompact(true); setAwayBoth(false); }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => { window.removeEventListener('scroll', onScroll); clearTimeout(timer); };
  }, []);

  // Focus moves once the overlay is shown or hidden.
  useEffect(() => {
    if (focusTarget.current === 'close') closeButton.current?.focus();
    else if (focusTarget.current === 'menu') menuButton.current?.focus();
    focusTarget.current = null;
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { focusTarget.current = 'menu'; window.motionKit?.wheel?.start(); setOpen(false); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const show = () => { window.motionKit?.wheel?.stop(); focusTarget.current = 'close'; setOpen(true); };
  const hide = () => { window.motionKit?.wheel?.start(); focusTarget.current = 'menu'; setOpen(false); };
  // Like classList: once a class was added, an empty class attribute stays.
  const touched = useRef(false);
  const classes = [away ? 'is-away' : '', compact ? 'is-compact' : ''].filter(Boolean).join(' ');
  if (classes) touched.current = true;

  return (
    <header id="nav" className={classes || (touched.current ? '' : undefined)} data-8b-section="navigation">
      <div className="nav__bar">
        <nav className="nav__links" aria-label="Main">
          <a className="m-link" href="#inventory">What we look after</a>
          {" "}
          <a className="m-link" href="#offices">Offices</a>
          {" "}
          <a className="m-link" href="#plans">Price</a>
          {" "}
          <a className="m-link" href="#contact">Contact</a>
        </nav>
        {" "}
        <a className="nav__logo" href="#inventory" aria-label="Quiet Systems, to the top"><b>Quiet</b> <span>systems.</span></a>
        {" "}
        <div className="nav__end">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a free audit</span>
            <span className="m-btn__dot" aria-hidden="true" />
          </a>
          {" "}
          <button className="m-icon-btn nav__menu" type="button" aria-expanded={open} aria-controls="nav-overlay" ref={menuButton} onClick={show}>Menu</button>
        </div>
      </div>
      <div className="nav__overlay" id="nav-overlay" hidden={!open} onClick={event => {
        if ((event.target as HTMLElement).closest('a')) { window.motionKit?.wheel?.start(); setOpen(false); }
      }}>
        <div className="nav__overlay-top">
          <span className="nav__logo-copy"><b>Quiet</b> systems.</span>
          {" "}
          <button className="m-icon-btn nav__close" type="button" ref={closeButton} onClick={hide}>Close</button>
        </div>
        <ul>
          {LINKS.map(link => (
            <li key={link.href}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        {" "}
        <a className="m-btn-3" href="#contact">
          <span className="m-btn__label">Book a free audit</span>
          <span className="m-btn__dot" aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}
