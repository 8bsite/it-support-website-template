import type { CSSProperties } from 'react';

/** line: a large phone number with three facts: hours, who answers and out of hours */
export default function Line() {
  return (
    <section id="line" data-8b-section="line" aria-labelledby="line-title">
      <div className="line-head">
        <h2 className="m-text-3" id="line-title" data-8b-motion="settle" style={{ '--settle-delay': "0s" } as CSSProperties}>Call one number. Someone who knows your office answers.</h2>
        {" "}
        <a className="m-btn-3" href="#contact">
          <span className="m-btn__label">Book a free audit</span>
          <span className="m-btn__dot" aria-hidden="true" />
        </a>
      </div>
      {" "}
      <a data-8b-placeholder="phone" className="line-number m-text-8 m-link" href="tel:+441150000000" style={{ '--len': "13", '--settle-delay': "0.06s" } as CSSProperties} data-8b-motion="settle">0115 000 0000</a>
      {" "}
      <div className="line-facts" data-8b-items=":scope > div" data-8b-fixed="3">
        <div className="line-fact">
          <span className="rule" data-8b-motion="rule" />
          <p className="m-text-7">Weekdays, 8:00 to 18:00</p>
          <p className="m-text">A person picks up within two minutes. No menu to press through, no ticket number read back to you.</p>
        </div>
        <div className="line-fact">
          <span className="rule" data-8b-motion="rule" />
          <p className="m-text-7">Who answers</p>
          <p className="m-text">One of five engineers, all of whom have been in your office and know what the printer in the corner does.</p>
        </div>
        <div className="line-fact">
          <span className="rule" data-8b-motion="rule" />
          <p className="m-text-7">Out of hours</p>
          <p className="m-text">Broadband, server and security alerts reach whoever is on call, at night and at weekends. Or write to <a data-8b-placeholder="email" className="m-link line-mail" href="mailto:hello@quiet-systems.example">hello@quiet-systems.example</a>.</p>
        </div>
      </div>
    </section>
  );
}
