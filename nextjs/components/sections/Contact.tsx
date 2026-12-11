import ContactForm from '@/components/ui/ContactForm';

/** contact: a drawn ring and rotating radius behind the heading, contact details and an audit request form (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct-plan" aria-hidden="true">
        <div className="ct-ring">
          <svg>
            <circle className="ct-ring__outline" cx="50%" cy="50%" r="50%" pathLength="100" />
            <circle className="ct-ring__arc" cx="50%" cy="50%" r="50%" pathLength="100" />
          </svg>
        </div>
        {" "}
        <span className="ct-hand" />
      </div>
      <div className="ct-grid">
        <div className="ct-copy">
          <h2 className="m-text-3" id="contact-title">Book a free audit.</h2>
          <p className="m-text">One of us spends a morning in your office, lists what you have and what it costs, and sends you one page of what we would change. You keep the page either way.</p>
          <dl className="ct-details">
            <div>
              <dt className="m-text-4">Call</dt>
              <dd>
                <a data-8b-placeholder="phone" className="ct-phone m-link" href="tel:+441150000000">0115 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Write</dt>
              <dd>
                <a data-8b-placeholder="email" className="m-link" href="mailto:hello@quiet-systems.example">hello@quiet-systems.example</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-4">Visit</dt>
              <dd className="m-text">1 Example Street, Hockley, Nottingham NG1 0ZZ</dd>
            </div>
            <div>
              <dt className="m-text-4">Hours</dt>
              <dd className="m-text">Monday to Friday, 8:00 to 18:00; alerts on call around the clock</dd>
            </div>
          </dl>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
