import type { CSSProperties } from 'react';

/** team: five engineers as portraits; on wide screens an index of names drives one held portrait that opens from a cut corner (animation: scene:team) */
export default function Team() {
  return (
    <section id="team" data-8b-section="team" aria-labelledby="team-title">
      <div className="team-head">
        <h2 className="m-text-3" id="team-title" data-8b-motion="settle" style={{ '--settle-delay': "0s" } as CSSProperties}>Five people. You will know them by name.</h2>
        <p className="m-text" data-8b-motion="settle" style={{ '--settle-delay': "0.06s" } as CSSProperties}>Nobody here works from a script. Each engineer looks after the same dozen offices, so the person who answers has usually stood in yours.</p>
      </div>
      <ol className="team-list" data-8b-items=":scope > li" data-8b-fixed="5">
        <li className="person">
          <figure className="person-frame">
            <img src="https://images.unsplash.com/photo-1611178206041-54d5e075be45?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8cG9ydHJhaXQlMjBtYW4lMjBncmV5JTIwYmFja2dyb3VuZHxlbnwxfDF8fHwxNzkxNTY3ODcyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=450&q=60" width="1600" height="2000" loading="lazy" decoding="async" alt="Portrait of Rob Stanton, a grey-bearded man in a dark T-shirt" />
          </figure>
          <div className="person-text">
            <h3 className="person-name m-text-8">Rob Stanton</h3>
            <p className="m-text-4">Founder. Still answers the phone on Monday mornings.</p>
          </div>
        </li>
        <li className="person">
          <figure className="person-frame">
            <img src="https://images.unsplash.com/photo-1770058443069-e384cd001e9b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y2FzdWFsJTIwaGVhZHNob3QlMjB3b21hbiUyMG5ldXRyYWwlMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTE1Njc5Mzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="1600" height="2400" loading="lazy" decoding="async" alt="Portrait of Hannah Price, a young woman with long brown hair" />
          </figure>
          <div className="person-text">
            <h3 className="person-name m-text-8">Hannah Price</h3>
            <p className="m-text-4">Engineer for the studios and the practices. Speaks fluent printer.</p>
          </div>
        </li>
        <li className="person">
          <figure className="person-frame">
            <img src="https://images.unsplash.com/photo-1771584969936-571ef1c3f130?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FzdWFsJTIwaGVhZHNob3QlMjBtYW4lMjBuZXV0cmFsJTIwYmFja2dyb3VuZHxlbnwxfDF8fHwxNzkxNTY3OTM5fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="1600" height="2400" loading="lazy" decoding="async" alt="Portrait of Joel Mensah, a smiling young man in a striped T-shirt" />
          </figure>
          <div className="person-text">
            <h3 className="person-name m-text-8">Joel Mensah</h3>
            <p className="m-text-4">Networks, cabling and office moves, usually at weekends.</p>
          </div>
        </li>
        <li className="person">
          <figure className="person-frame">
            <img src="https://images.unsplash.com/photo-1790575187732-8f706425ee75?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8Y2FzdWFsJTIwaGVhZHNob3QlMjB3b21hbiUyMG5ldXRyYWwlMjBiYWNrZ3JvdW5kfGVufDF8MXx8fDE3OTE1Njc5Mzd8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="1600" height="2844" loading="lazy" decoding="async" alt="Portrait of Leila Haddad, a smiling woman with dark curly hair" />
          </figure>
          <div className="person-text">
            <h3 className="person-name m-text-8">Leila Haddad</h3>
            <p className="m-text-4">Security lead. Runs the backups, the drills and the gentle chats.</p>
          </div>
        </li>
        <li className="person">
          <figure className="person-frame">
            <img src="https://images.unsplash.com/photo-1596075700978-ecba72d16eb0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8cG9ydHJhaXQlMjBtYW4lMjBncmV5JTIwYmFja2dyb3VuZHxlbnwxfDF8fHwxNzkxNTY3ODcyfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=430&q=60" width="1600" height="2400" loading="lazy" decoding="async" alt="Portrait of Tomasz Wilk, a bearded man in a dark hoodie" />
          </figure>
          <div className="person-text">
            <h3 className="person-name m-text-8">Tomasz Wilk</h3>
            <p className="m-text-4">Engineer for the shops and the charities, and our Mac person.</p>
          </div>
        </li>
      </ol>
    </section>
  );
}
