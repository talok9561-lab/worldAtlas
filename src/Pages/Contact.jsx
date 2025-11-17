import React, { useState } from "react";

export default function Contact(){
  const [sent, setSent] = useState(false);

  return (
    <section>
      <h1 className="h1">Contact</h1>
      <p className="lead">Reach out for collaborations or content suggestions.</p>

      <div className="card mt-8" style={{ maxWidth: 720 }}>
        {!sent ? (
          <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
            <input className="input" placeholder="Your name" required />
            <input className="input" placeholder="Email" type="email" required />
            <textarea className="input textarea" placeholder="Message" required />
            <div style={{ display: "flex", gap: 8 }}>
              <button className="btn btn-primary" type="submit">Send</button>
              <button className="btn btn-ghost" type="button" onClick={() => {}}>Reset</button>
            </div>
          </form>
        ) : (
          <div className="center">
            <h3>Thanks — we received your message!</h3>
          </div>
        )}
      </div>
    </section>
  );
}
