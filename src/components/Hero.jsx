import Icon from "./Icon";
import { motion, useReducedMotion } from "framer-motion";
export default function Hero() {
  const reduce = useReducedMotion();
  return (
    <>
      {" "}
      <section aria-labelledby="hero-title" className="hero" id="home">
        <div className="shell hero-inner grid wide:grid-cols-2">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
            className="hero-copy"
          >
            <p className="eyebrow greeting">Hello, I’m Adnan Al-Abbas</p>
            <h1 id="hero-title" tabIndex="-1">
              I Design. I Code.
              <br />
              <span>
                I Build Digital
                <br className="hero-break" /> Experiences.
              </span>
            </h1>
            <p className="hero-intro">
              I’m a frontend developer and creative web designer building
              responsive websites and web apps that are fast, accessible, and
              easy to use.
            </p>
            <div className="actions">
              <a className="button button-dark" href="#projects">
                View My Work{" "}
                <Icon
                  name="arrow-up-right"
                  className="icon icon-arrow-up-right"
                />
              </a>
              <a
                className="button button-outline"
                download="Adnan-Al-Abbas-CV.pdf"
                href="./assets/adnan-al-abbas-cv.pdf"
              >
                Download CV{" "}
                <Icon name="download" className="icon icon-download" />
              </a>
            </div>
            <div className="socials">
              <span>Let’s connect</span>
              <a
                aria-label="Adnan on LinkedIn"
                className="icon-button"
                href="https://www.linkedin.com/in/adnan-al-abbas/"
              >
                <Icon name="linkedin" className="icon icon-linkedin" />
              </a>
              <a
                aria-label="Email Adnan"
                className="icon-button"
                href="mailto:adnanabbas9269@gmail.com"
              >
                <Icon name="mail" className="icon icon-mail" />
              </a>
            </div>
          </motion.div>
          <motion.figure
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="hero-portrait"
          >
            <div aria-hidden="true" className="portrait-disc">
              <div className="absolute -inset-[10%] rounded-full border border-solid border-[var(--gold)] opacity-40" />
              <motion.div
                animate={reduce ? {} : { rotate: 360 }}
                transition={{ duration: 32, ease: "linear", repeat: Infinity }}
                className="absolute -inset-[10%]"
              >
                <span className="absolute left-1/2 top-0 size-3 rounded-full bg-[var(--gold)] -translate-y-1/2" />
                <span className="absolute left-1/2 bottom-0 size-2 rounded-full bg-[var(--gold)] translate-y-1/2" />
              </motion.div>
            </div>
            <img
              alt="Adnan Al-Abbas"
              fetchPriority="high"
              height="1200"
              src="./assets/hero-portrait.png"
              width="1200"
            />
            <figcaption className="portrait-badge">
              <span>
                <strong>6+</strong>{" "}
                <Icon name="sparkles" className="icon icon-sparkles" />
              </span>
              Years of
              <br />
              experience
            </figcaption>
          </motion.figure>
        </div>
      </section>{" "}
    </>
  );
}
