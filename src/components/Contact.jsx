import { useState, useEffect, useRef } from "react";
import Icon from "./Icon";
export default function Contact() {
  const form = useRef(null),
    confirmation = useRef(null);
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const [verify, setVerify] = useState(false);
  const receiptKey = "portfolio-contact-receipt";
  useEffect(() => {
    const url = new URL(location.href);
    const receipt = url.searchParams.get("contact-receipt");
    if (!receipt) return;
    try {
      if (sessionStorage.getItem(receiptKey) === receipt) {
        sessionStorage.removeItem(receiptKey);
        confirmation.current.showModal();
      }
    } catch {
      /* Storage may be blocked */
    }
    url.searchParams.delete("contact-receipt");
    history.replaceState(null, "", url);
  }, []);
  function verifyForm() {
    const el = form.current;
    if (!el.reportValidity()) return;
    el.elements._subject.value =
      "Portfolio enquiry: " + el.elements.subject.value.trim();
    try {
      const url = new URL(location.href),
        id = crypto.randomUUID();
      sessionStorage.setItem(receiptKey, id);
      url.searchParams.set("contact-receipt", id);
      url.hash = "contact";
      el.elements._next.value = url.href;
      el.elements._next.disabled = false;
    } catch {
      /* Use provider confirmation */
    }
    el.submit();
  }
  async function send(event) {
    event.preventDefault();
    if (busy) return;
    const el = form.current;
    const values = Object.fromEntries(new FormData(el));
    for (const field of ["name", "email", "subject", "message"]) {
      values[field] = values[field].trim();
      if (!values[field]) return setStatus("Please complete all fields.");
    }
    const endpoint = new URL(el.action);
    endpoint.pathname = "/ajax" + endpoint.pathname;
    setBusy(true);
    setVerify(false);
    setStatus("Sending your message…");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...values,
          _subject: "Portfolio enquiry: " + values.subject,
        }),
        signal: controller.signal,
      });
      const result = await response.json();
      if (/activat|confirm (?:your|the) (?:email|form)/i.test(result.message))
        setStatus(
          "Email delivery is awaiting activation. Please use the email link.",
        );
      else if (response.ok && String(result.success) === "true") {
        el.reset();
        setStatus("");
        confirmation.current.showModal();
      } else if (/captcha|human verification/i.test(result.message)) {
        setVerify(true);
        setStatus("Complete verification to send your message.");
      } else throw new Error("Unconfirmed submission");
    } catch {
      setStatus(
        "Delivery could not be confirmed. Try again later or use the email link.",
      );
    } finally {
      clearTimeout(timer);
      setBusy(false);
    }
  }

  return (
    <>
      {" "}
      <section
        aria-labelledby="contact-title"
        className="section contact"
        id="contact"
      >
        <div className="shell contact-grid grid wide:grid-cols-[.95fr_1.05fr]">
          <div>
            <p className="eyebrow">Get in Touch</p>
            <h2 id="contact-title" tabIndex={-1}>
              Let’s Build Something Together
            </h2>
            <address className="contact-details">
              <div>
                <Icon name="mail" className="icon icon-mail" />
                <span>Email</span>
                <a href="mailto:adnanabbas9269@gmail.com">
                  adnanabbas9269@gmail.com
                </a>
              </div>
              <div>
                <Icon name="map-pin" className="icon icon-map-pin" />
                <span>Location</span>
                <span>Jaipur, Rajasthan, India</span>
              </div>
              <div>
                <Icon name="linkedin" className="icon icon-linkedin" />
                <span>LinkedIn</span>
                <a href="https://www.linkedin.com/in/adnan-al-abbas/">
                  Adnan Al-Abbas
                </a>
              </div>
            </address>
          </div>
          <form
            ref={form}
            onSubmit={send}
            onInput={() => {
              if (!busy) {
                setStatus("");
                setVerify(false);
              }
            }}
            action="https://formsubmit.co/adnanabbas9269@gmail.com"
            className="contact-form"
            id="contact-form"
            method="post"
          >
            <input name="_template" type="hidden" value="table" />
            <input name="_subject" type="hidden" value="Portfolio enquiry" />
            <input disabled name="_next" type="hidden" />
            <input
              autoComplete="off"
              hidden
              name="_honey"
              tabIndex="-1"
              type="text"
            />
            <div className="form-row">
              <label>
                <span>Your name</span>
                <input
                  autoComplete="name"
                  maxLength="100"
                  name="name"
                  required
                />
              </label>
              <label>
                <span>Your email</span>
                <input
                  autoComplete="email"
                  maxLength="254"
                  name="email"
                  required
                  type="email"
                />
              </label>
            </div>
            <label>
              <span>Subject</span>
              <input maxLength="120" name="subject" required />
            </label>
            <label>
              <span>Message</span>
              <textarea
                maxLength="1000"
                name="message"
                required
                rows="3"
              ></textarea>
            </label>
            <div className="form-actions">
              <button
                className="button button-gold"
                disabled={busy}
                type="submit"
              >
                <span>{busy ? "Sending…" : "Send Message"}</span>{" "}
                <Icon name="send" className="icon icon-send" />
              </button>
              <button
                className="button button-outline"
                hidden={!verify}
                onClick={verifyForm}
                id="form-verify"
                type="button"
              >
                Continue to verification
              </button>
              <p id="form-status" role="status">
                {status}
              </p>
            </div>
          </form>
        </div>
      </section>
      <dialog
        ref={confirmation}
        aria-describedby="contact-confirmation-description"
        aria-labelledby="contact-confirmation-title"
        className="contact-confirmation"
        id="contact-confirmation"
      >
        <div className="confirmation-content">
          <div aria-hidden="true" className="confirmation-icon">
            <Icon name="check" className="icon" />
          </div>
          <h2 id="contact-confirmation-title">Message sent</h2>
          <p id="contact-confirmation-description">
            Thanks for reaching out. I’ll get back to you soon.
          </p>
          <form method="dialog">
            <button autoFocus className="button button-gold" type="submit">
              Done
            </button>
          </form>
        </div>
      </dialog>{" "}
    </>
  );
}
