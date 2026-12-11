'use client';

import { useState } from 'react';

const RATE = 42;
const format = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 });

/** the plans card: headcount slider with a live monthly total */
export default function PlansCard() {
  const [people, setPeople] = useState(12);
  return (
    <div className="plans-card m-card" data-8b-motion="cut">
      <div>
        <label className="m-text-4" htmlFor="plans-people">People in your office</label>
        {" "}
        <div className="plans-control">
          <input id="plans-people" type="range" min="3" max="60" step="1" value={people} onChange={event => setPeople(Number(event.target.value))} />
          {" "}
          <output className="plans-count m-text-8" htmlFor="plans-people">{String(people)}</output>
        </div>
      </div>
      <p className="m-text"><span className="plans-rate" data-rate={RATE}>£42</span> per person, per month</p>
      <p className="plans-total m-text-3"><span className="plans-sum">{format.format(people * RATE)}</span> a month<small className="m-text-4">No contract, 30 days’ notice. Hardware at cost, never marked up.</small></p>
      {" "}
      <a className="m-btn" href="#contact">
        <span className="m-btn__label">Book a free audit</span>
        <span className="m-btn__dot" aria-hidden="true" />
      </a>
    </div>
  );
}
