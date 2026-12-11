import type { CSSProperties } from 'react';
import PlansCard from '@/components/ui/PlansCard';

/** plans: one price per person: a checklist beside a card with a headcount slider and a live monthly total */
export default function Plans() {
  return (
    <section id="plans" data-8b-section="plans" aria-labelledby="plans-title">
      <div className="plans-grid">
        <div className="plans-copy">
          <h2 className="m-text-3" id="plans-title" data-8b-motion="settle" style={{ '--settle-delay': "0s" } as CSSProperties}>One price per person. Everything in it.</h2>
          <ul className="plans-list" data-8b-items=":scope > li">
            <li>
              <span className="rule" data-8b-motion="rule" />
              <span className="plus" aria-hidden="true" />
              <span className="m-text">Calls, visits and fixes, as many as it takes</span>
            </li>
            <li>
              <span className="rule" data-8b-motion="rule" />
              <span className="plus" aria-hidden="true" />
              <span className="m-text">Every device each person uses, phones included</span>
            </li>
            <li>
              <span className="rule" data-8b-motion="rule" />
              <span className="plus" aria-hidden="true" />
              <span className="m-text">Microsoft 365 or Google Workspace looked after</span>
            </li>
            <li>
              <span className="rule" data-8b-motion="rule" />
              <span className="plus" aria-hidden="true" />
              <span className="m-text">Nightly backups, the security layers and the drills</span>
            </li>
            <li>
              <span className="rule" data-8b-motion="rule" />
              <span className="plus" aria-hidden="true" />
              <span className="m-text">The monthly page for the owner, in plain English</span>
            </li>
          </ul>
        </div>
        <PlansCard />
      </div>
    </section>
  );
}
