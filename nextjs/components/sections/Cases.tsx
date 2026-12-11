/** cases: three before and after notes where the old complaint shrinks and what changed rises in (animation: scene:cases) */
export default function Cases() {
  return (
    <section id="cases" data-8b-section="cases" aria-labelledby="cases-title">
      <div className="cases-head">
        <h2 className="m-text-3" id="cases-title">What changed after the first month.</h2>
        <p className="m-text">Three offices, asked what they used to put up with. The second line is what they would tell you now.</p>
      </div>
      <ol className="cases-list" data-8b-items=":scope > li">
        <li className="case">
          <span className="rule" />
          {" "}
          <div className="case-meta">
            <h3 className="m-text-8">Hollis Dental</h3>
            <p className="m-text-4">14 people in Beeston, with us since March</p>
          </div>
          <div className="case-body">
            <p className="case-before m-text-4"><b>Before</b>The Wi-Fi dropped three times a day, and the X-ray computer still ran a system nobody updated.</p>
            <p className="case-since m-text-8"><span className="plus" aria-hidden="true" />No drop-outs since the X-ray computer moved onto a network of its own.</p>
          </div>
        </li>
        <li className="case">
          <span className="rule" />
          {" "}
          <div className="case-meta">
            <h3 className="m-text-8">Fairlight Architects</h3>
            <p className="m-text-4">9 people in Hockley, with us for two years</p>
          </div>
          <div className="case-body">
            <p className="case-before m-text-4"><b>Before</b>Opening a large drawing took four minutes over a shared drive, and the junior architect fixed everything else.</p>
            <p className="case-since m-text-8"><span className="plus" aria-hidden="true" />Drawings open in seconds, and the junior architect draws again.</p>
          </div>
        </li>
        <li className="case">
          <span className="rule" />
          {" "}
          <div className="case-meta">
            <h3 className="m-text-8">Loaf &amp; Larder</h3>
            <p className="m-text-4">22 people across two shops, with us since spring</p>
          </div>
          <div className="case-body">
            <p className="case-before m-text-4"><b>Before</b>Each shop had its own broadband, its own passwords and a till that stopped when the rota tablet updated.</p>
            <p className="case-since m-text-8"><span className="plus" aria-hidden="true" />One network, one set of logins, and tills that keep taking money.</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
