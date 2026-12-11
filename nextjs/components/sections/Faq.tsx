import type { CSSProperties } from 'react';

/** faq: five questions and answers (native details) */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="faq-grid">
        <div className="faq-head">
          <h2 className="m-text-3" id="faq-title" data-8b-motion="settle" style={{ '--settle-delay': "0s" } as CSSProperties}>Questions offices ask before they call.</h2>
          <p className="m-text-4" data-8b-motion="settle" style={{ '--settle-delay': "0.06s" } as CSSProperties}>Something else on your mind? Ask it in the audit; there are no wrong questions about printers.</p>
        </div>
        <div className="faq-list" data-8b-items=":scope > details">
          <details className="faq-item">
            <summary>
              <span className="rule" data-8b-motion="rule" />
              <span>Do we have to sign a long contract?</span>
              <span className="plus" aria-hidden="true" />
            </summary>
            <p className="faq-answer m-text">No. You pay monthly and can leave with thirty days’ notice. When you go, we hand over every password and a written map of your setup.</p>
          </details>
          <details className="faq-item">
            <summary>
              <span className="rule" data-8b-motion="rule" />
              <span>What if something breaks at night?</span>
              <span className="plus" aria-hidden="true" />
            </summary>
            <p className="faq-answer m-text">Broadband, server and security alerts reach whoever is on call. A laptop that will not start on a Saturday can wait for Monday, and we will be with you by nine.</p>
          </details>
          <details className="faq-item">
            <summary>
              <span className="rule" data-8b-motion="rule" />
              <span>We already have someone who does our IT.</span>
              <span className="plus" aria-hidden="true" />
            </summary>
            <p className="faq-answer m-text">Keep them if they enjoy it. Most people we meet would rather stop; we can take the dull part and leave them the projects they like.</p>
          </details>
          <details className="faq-item">
            <summary>
              <span className="rule" data-8b-motion="rule" />
              <span>Do you come to the office?</span>
              <span className="plus" aria-hidden="true" />
            </summary>
            <p className="faq-answer m-text">Yes, anywhere within an hour of Nottingham, as often as it is needed. Most fixes still happen remotely within the same morning.</p>
          </details>
          <details className="faq-item">
            <summary>
              <span className="rule" data-8b-motion="rule" />
              <span>We use Macs. Is that a problem?</span>
              <span className="plus" aria-hidden="true" />
            </summary>
            <p className="faq-answer m-text">Not at all. About a third of our offices are mostly Mac, and most of the rest have a mix of both.</p>
          </details>
        </div>
      </div>
    </section>
  );
}
