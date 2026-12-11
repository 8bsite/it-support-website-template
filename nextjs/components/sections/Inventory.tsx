import type { CSSProperties } from 'react';

/** inventory: first screen: the h1 If it plugs in, it is ours to look after. with a lead and two actions, then a ruled list of eight things looked after (animation: scene:inventory) */
export default function Inventory() {
  return (
    <section id="inventory" data-8b-section="inventory" aria-labelledby="inventory-title">
      <div className="inv-head">
        <h1 className="m-text-3" id="inventory-title">If it plugs in, it is ours to look after.</h1>
        <p className="m-text">No list of what is “out of scope”. If someone in your office uses it to do their job, it is covered by the same monthly price.</p>
        <div className="inv-cta">
          <a className="m-btn" href="#contact">
            <span className="m-btn__label">Book a free audit</span>
            <span className="m-btn__dot" aria-hidden="true" />
          </a>
          <a className="m-link" href="#offices">See the offices we look after</a>
        </div>
      </div>
      <ul className="inv-list" data-8b-items=":scope > li" data-8b-fixed="8">
        <li className="inv-item" style={{ '--inventory-shift': ".18" } as CSSProperties}>
          <span className="rule" />
          <div className="inv-row">
            <h3 className="m-text-8">Laptops and desktops</h3>
            <p className="m-text">Set up, updated, repaired or replaced, Windows or Mac, at the desk or from here.</p>
          </div>
        </li>
        <li className="inv-item" style={{ '--inventory-shift': "-.08" } as CSSProperties}>
          <span className="rule" />
          <div className="inv-row">
            <h3 className="m-text-8">Wi-Fi and the network</h3>
            <p className="m-text">From the router to the far meeting room, with a guest network kept apart from yours.</p>
          </div>
        </li>
        <li className="inv-item" style={{ '--inventory-shift': ".3" } as CSSProperties}>
          <span className="rule" />
          <div className="inv-row">
            <h3 className="m-text-8">Email and Microsoft 365</h3>
            <p className="m-text">Accounts, shared inboxes, calendars, and only the licences you actually use.</p>
          </div>
        </li>
        <li className="inv-item" style={{ '--inventory-shift': ".06" } as CSSProperties}>
          <span className="rule" />
          <div className="inv-row">
            <h3 className="m-text-8">Backups</h3>
            <p className="m-text">Every night, kept off site, and restored once a month to prove that they work.</p>
          </div>
        </li>
        <li className="inv-item" style={{ '--inventory-shift': "-.12" } as CSSProperties}>
          <span className="rule" />
          <div className="inv-row">
            <h3 className="m-text-8">Passwords and access</h3>
            <p className="m-text">A password manager for each person and two-step sign-in on everything that matters.</p>
          </div>
        </li>
        <li className="inv-item" style={{ '--inventory-shift': ".24" } as CSSProperties}>
          <span className="rule" />
          <div className="inv-row">
            <h3 className="m-text-8">Printers, phones, screens</h3>
            <p className="m-text">The meeting-room screen too. And yes, the label printer in the post room.</p>
          </div>
        </li>
        <li className="inv-item" style={{ '--inventory-shift': ".1" } as CSSProperties}>
          <span className="rule" />
          <div className="inv-row">
            <h3 className="m-text-8">Starters and leavers</h3>
            <p className="m-text">A laptop ready on someone’s first morning; access closed within the hour they leave.</p>
          </div>
        </li>
        <li className="inv-item" style={{ '--inventory-shift': "-.05" } as CSSProperties}>
          <span className="rule" />
          <div className="inv-row">
            <h3 className="m-text-8">Moves and new offices</h3>
            <p className="m-text">Cabling, broadband orders and a weekend move, so that Monday starts as usual.</p>
          </div>
        </li>
      </ul>
    </section>
  );
}
