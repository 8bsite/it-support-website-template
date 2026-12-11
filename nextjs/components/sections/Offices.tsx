import type { CSSProperties } from 'react';

/** offices: a grid of five client offices that starts zoomed in on one photo and zooms out to all five with captions (animation: scene:offices) */
export default function Offices() {
  return (
    <section id="offices" data-8b-section="offices" aria-labelledby="offices-title">
      <div className="off-head">
        <h2 className="m-text-3" id="offices-title" data-8b-motion="settle" style={{ '--settle-delay': "0s" } as CSSProperties}>Sixty offices call us. Here are five of them.</h2>
        <p className="m-text" data-8b-motion="settle" style={{ '--settle-delay': "0.06s" } as CSSProperties}>Practices, studios, shops with an office upstairs, a charity with more volunteers than desks. Each one is different; the job is the same.</p>
      </div>
      <div className="off-track">
        <div className="off-stage">
          <ul className="off-grid" data-8b-items=":scope > li">
            <li className="off-cell">
              <figure className="off-frame">
                <img src="https://images.unsplash.com/photo-1632813822486-d72529dddbdd?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8ZGVzaWduJTIwc3R1ZGlvJTIwcGVvcGxlJTIwd29ya2luZyUyMGRlc2tzfGVufDF8MHx8fDE3OTE1Njc4OTl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" width="1600" height="1067" loading="lazy" decoding="async" alt="Two architects working at screens in a bright studio" />
              </figure>
              <p className="off-caption m-text-4">
                <b>Fairlight Architects</b>
                <span>9 people, Hockley</span>
                <span className="off-change">Drawings open in seconds now, not minutes.</span>
              </p>
            </li>
            <li className="off-cell">
              <figure className="off-frame">
                <img src="https://images.unsplash.com/photo-1672985019906-a176dbb5e6a1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8ZGVudGlzdCUyMHJlY2VwdGlvbiUyMGRlc2t8ZW58MXwwfHx8MTc5MTU2Nzg5M3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&q=60" width="1600" height="1067" loading="lazy" decoding="async" alt="A dental practice reception with a green desk" />
              </figure>
              <p className="off-caption m-text-4">
                <b>Hollis Dental</b>
                <span>14 people, Beeston</span>
                <span className="off-change">The X-ray computer has a network of its own.</span>
              </p>
            </li>
            <li className="off-cell">
              <figure className="off-frame">
                <img src="https://images.unsplash.com/photo-1713947505013-16bcf315e29f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YWNjb3VudGFudCUyMG9mZmljZSUyMGRlc2slMjBwZW9wbGV8ZW58MXwwfHx8MTc5MTU2Nzg5Nnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=870&q=60" width="1600" height="900" loading="lazy" decoding="async" alt="Two accountants looking at a laptop together at a desk" />
              </figure>
              <p className="off-caption m-text-4">
                <b>Marsh &amp; Cole</b>
                <span>6 people, West Bridgford</span>
                <span className="off-change">Client files backed up nightly, tested monthly.</span>
              </p>
            </li>
            <li className="off-cell">
              <figure className="off-frame">
                <img src="https://images.unsplash.com/photo-1778790891354-5daafd82a619?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8YmFrZXJ5JTIwb3duZXIlMjBsYXB0b3B8ZW58MXwwfHx8MTc5MTU2NzkwMnww&ixlib=rb-4.1.0&auto=format&fit=crop&w=650&q=60" width="1600" height="1200" loading="lazy" decoding="async" alt="A customer paying at the counter of a café and bakery" />
              </figure>
              <p className="off-caption m-text-4">
                <b>Loaf &amp; Larder</b>
                <span>22 people, two shops</span>
                <span className="off-change">Tills, rota tablets and the office on one network.</span>
              </p>
            </li>
            <li className="off-cell">
              <figure className="off-frame">
                <img src="https://images.unsplash.com/photo-1582198374956-67bbb618540a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTF8fGRlc2lnbiUyMHN0dWRpbyUyMHBlb3BsZSUyMHdvcmtpbmclMjBkZXNrc3xlbnwxfDB8fHwxNzkxNTY3ODk5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=730&q=60" width="1600" height="1067" loading="lazy" decoding="async" alt="People working at desks in an open-plan charity office" />
              </figure>
              <p className="off-caption m-text-4">
                <b>Meadows Tenants’ Trust</b>
                <span>31 people, the Meadows</span>
                <span className="off-change">Volunteers get logins that close when they leave.</span>
              </p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
