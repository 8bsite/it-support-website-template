/** footer: wordmark with a sentence, four columns of links and details, and a base line */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-top">
        <a className="ft-logo" href="#inventory" aria-label="Quiet Systems, back to the top"><b>Quiet</b> <span>systems.</span></a>
        {" "}
        <p className="m-text-7">Looking after small offices in and around Nottingham since 2014, one quiet month at a time.</p>
      </div>
      {" "}
      <span className="rule" data-8b-motion="rule" />
      {" "}
      <div className="ft-cols">
        <div>
          <p className="m-text-7">Pages</p>
          <ul>
            <li>
              <a className="m-link" href="#inventory">What we look after</a>
            </li>
            <li>
              <a className="m-link" href="#offices">Offices</a>
            </li>
            <li>
              <a className="m-link" href="#security">Security</a>
            </li>
            <li>
              <a className="m-link" href="#plans">Price</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="m-text-7">People</p>
          <ul>
            <li>
              <a className="m-link" href="#team">The team</a>
            </li>
            <li>
              <a className="m-link" href="#cases">What changed</a>
            </li>
            <li>
              <a className="m-link" href="#faq">Questions</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="m-text-7">Reach us</p>
          <ul>
            <li>
              <a data-8b-placeholder="phone" className="m-link" href="tel:+441150000000">0115 000 0000</a>
            </li>
            <li>
              <a data-8b-placeholder="email" className="m-link" href="mailto:hello@quiet-systems.example">hello@quiet-systems.example</a>
            </li>
          </ul>
        </div>
        <div>
          <p className="m-text-7">Office</p>
          <p className="m-text">1 Example Street<br />Nottingham NG1 0ZZ</p>
        </div>
      </div>
      <div className="ft-small m-text-7">
        <span>Quiet Systems Ltd, registered in England and Wales · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        <a className="m-link" href="#inventory">Back to the top</a>
      </div>
    </footer>
  );
}
