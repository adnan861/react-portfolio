import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import HolidayArt, { Gift } from "./HolidayArt";
import Icon from "./Icon";
import "./christmas.css";

const campaign = { enabled: true, month: 12, delay: 3500 };

export default function Christmas({ pastHero }) {
  const now = new Date();
  if (!campaign.enabled || now.getMonth() + 1 !== campaign.month) return null;
  return (
    <ChristmasGreeting
      pastHero={pastHero}
      storageKey={"christmas-" + now.getFullYear()}
    />
  );
}

function ChristmasGreeting({ pastHero, storageKey }) {
  const dialog = useRef(null);
  const [open, setOpen] = useState(false);
  const [contactVisible, setContactVisible] = useState(false);
  const reduce = useReducedMotion();

  function show() {
    if (dialog.current.open || document.querySelector("dialog[open]")) return;
    dialog.current.showModal();
    setOpen(true);
    try {
      sessionStorage.setItem(storageKey, "seen");
    } catch {
      /* Optional storage */
    }
  }

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setContactVisible(entry.isIntersecting),
    );
    observer.observe(document.getElementById("contact"));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try {
      if (sessionStorage.getItem(storageKey)) return;
    } catch {
      /* Optional storage */
    }
    if (location.hash && !["#home", "#top"].includes(location.hash)) return;
    const timer = setTimeout(() => {
      if (
        !document.hidden &&
        window.scrollY < 80 &&
        document.activeElement === document.body
      )
        show();
    }, campaign.delay);
    function cancel() {
      clearTimeout(timer);
    }
    const events = ["pointerdown", "keydown", "scroll"];
    events.forEach((event) =>
      window.addEventListener(event, cancel, { once: true }),
    );
    return () => {
      cancel();
      events.forEach((event) => window.removeEventListener(event, cancel));
    };
  }, [storageKey]);

  function close() {
    dialog.current.close();
  }
  function discuss(event) {
    event.preventDefault();
    if (location.hash !== "#contact") history.pushState(null, "", "#contact");
    document.getElementById("contact")?.scrollIntoView({behavior: reduce ? "instant" : "smooth"});
    close();
    document.getElementById("contact-title")?.focus({ preventScroll: true });
  }
  return (
    <>
      <motion.button
        type="button"
        hidden={contactVisible && !open}
        className={"holiday-card " + (pastHero ? "holiday-raised" : "")}
        aria-label="Christmas wishes"
        aria-haspopup="dialog"
        onClick={show}
        initial={reduce ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
      >
        <motion.span
          className="flex"
          animate={reduce || open || contactVisible ? {} : { y: [0, -3, 0] }}
          transition={{ duration: 3.4, repeat: Infinity }}
        >
          <Gift />
        </motion.span>
        <span>Christmas wishes</span>
        <span aria-hidden="true">›</span>
      </motion.button>
      <dialog
        ref={dialog}
        className="holiday-dialog"
        aria-labelledby="holiday-title"
        aria-describedby="holiday-copy"
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === dialog.current) close();
        }}
      >
        {open && (
          <motion.div
            className="holiday-body"
            initial={reduce ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.32 }}
          >
            <button
              type="button"
              autoFocus
              aria-label="Close Christmas wishes"
              className="holiday-close"
              onClick={close}
            >
              <Icon name="x" />
            </button>
            <HolidayArt />
            <h2 id="holiday-title">Merry Christmas!</h2>
            <p id="holiday-copy">
              Have a website in mind for the new year?
              <br />
              Let’s plan it together.
            </p>
            <a href="#contact" onClick={discuss} className="holiday-cta">
              Discuss a project <Icon name="arrow-up-right" />
            </a>
            <button type="button" className="holiday-later" onClick={close}>
              Maybe later
            </button>
          </motion.div>
        )}
      </dialog>
    </>
  );
}
