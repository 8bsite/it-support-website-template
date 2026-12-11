'use client';

import { useRef, useState } from 'react';

const DONE = 'Thank you. One of us will call you within one working day to arrange the morning.';

/** the audit request form: validates, then shows a thank-you line and clears the fields */
export default function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState('');
  return (
    <form ref={form} data-8b-placeholder="form" className="ct-form m-card" action="#" method="post" data-done={DONE} onSubmit={event => {
      event.preventDefault();
      if (!form.current?.reportValidity()) return;
      setStatus(DONE);
      form.current.reset();
    }}>
      <div className="ct-pair">
        <label className="m-field">
          <span className="m-field__label">Your name</span>
          <input className="m-field__input" name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">Office or company</span>
          <input className="m-field__input" name="company" type="text" autoComplete="organization" />
        </label>
      </div>
      <div className="ct-pair">
        <label className="m-field">
          <span className="m-field__label">Email or phone</span>
          <input className="m-field__input" name="contact" type="text" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-field__label">People in the office</span>
          <select className="m-field__input" name="size">
            <option>3 to 10</option>
            <option>11 to 25</option>
            <option>26 to 60</option>
          </select>
        </label>
      </div>
      {" "}
      <label className="m-field">
        <span className="m-field__label">What gets in the way most?</span>
        <textarea className="m-field__input" name="message" rows={4} />
      </label>
      {" "}
      <button className="m-btn" type="submit">
        <span className="m-btn__label">Ask for the audit</span>
        <span className="m-btn__dot" aria-hidden="true" />
      </button>
      {" "}
      <p className="ct-status m-text-4" role="status" aria-live="polite">{status}</p>
    </form>
  );
}
