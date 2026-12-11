import type { CSSProperties } from 'react';

/** security: a dark cut-corner panel with five security layers that slide out from under each other (animation: scene:security) */
export default function Security() {
  return (
    <section id="security" data-8b-section="security" aria-labelledby="security-title">
      <div className="sec-panel">
        <div className="sec-head">
          <h2 className="m-text-3" id="security-title" data-8b-motion="settle" style={{ '--settle-delay': "0s" } as CSSProperties}>Locked, without the lecture.</h2>
          <p className="m-text" data-8b-motion="settle" style={{ '--settle-delay': "0.06s" } as CSSProperties}>Most break-ins at small offices start with one reused password or one convincing email. We put five layers in the way and set each one up at the person’s own desk.</p>
          {" "}
          <a className="m-btn-3" href="#contact">
            <span className="m-btn__label">Check our office</span>
            <span className="m-btn__dot" aria-hidden="true" />
          </a>
        </div>
        <ul className="sec-list" data-8b-items=":scope > li" data-8b-fixed="5">
          <li className="sec-item">
            <span className="sec-name m-text-8"><span className="plus" aria-hidden="true" />Two-step sign-in</span>
            <p className="m-text-7">On email, files and banking, switched on with each person rather than by a link they ignore.</p>
          </li>
          <li className="sec-item">
            <span className="sec-name m-text-8"><span className="plus" aria-hidden="true" />A password manager</span>
            <p className="m-text-7">One for each person, shared vaults for the team, and no passwords on sticky notes.</p>
          </li>
          <li className="sec-item">
            <span className="sec-name m-text-8"><span className="plus" aria-hidden="true" />Encrypted laptops</span>
            <p className="m-text-7">A laptop left on a train is a nuisance, not a letter to every client.</p>
          </li>
          <li className="sec-item">
            <span className="sec-name m-text-8"><span className="plus" aria-hidden="true" />Tested backups</span>
            <p className="m-text-7">Restored once a month into a spare machine, so we know they work before you need them.</p>
          </li>
          <li className="sec-item">
            <span className="sec-name m-text-8"><span className="plus" aria-hidden="true" />Phishing drills</span>
            <p className="m-text-7">Twice a year, a harmless fake email and a ten-minute chat with whoever clicked.</p>
          </li>
        </ul>
      </div>
    </section>
  );
}
