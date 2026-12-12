import Christmas from "./components/Christmas";
import { useState, useEffect } from "react";
import { motion, useReducedMotion, useScroll } from "framer-motion";
import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import CaseStudy from "./components/CaseStudy";
import DesignWork from "./components/DesignWork";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Icon from "./components/Icon";
import { links } from "./data";

const sections = [
  About,
  Services,
  Skills,
  Projects,
  Experience,
  CaseStudy,
  DesignWork,
];
export default function App() {
  const [active, setActive] = useState("home");
  const [pastHero, setPastHero] = useState(false);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  useEffect(() => {
    const header = document.querySelector("header");
    const targets = links.map((label) =>
      document.getElementById(label.toLowerCase()),
    );
    function update() {
      const bottom = header.getBoundingClientRect().bottom;
      setPastHero(targets[0].getBoundingClientRect().bottom <= bottom);
      const current = targets
        .filter(
          (el) => el.getBoundingClientRect().top <= bottom + innerHeight * 0.16,
        )
        .pop();
      setActive(current?.id || "home");
    }
    const hash = location.hash.slice(1);
    if (hash)
      document.getElementById(hash)?.scrollIntoView({ behavior: "instant" });
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {!reduce && (
        <motion.div
          aria-hidden
          className="fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-[var(--gold)]"
          style={{ scaleX: scrollYProgress }}
        />
      )}
      <Header active={active} />
      <main id="main" tabIndex={-1}>
        <Hero />
        {sections.map((Section, i) => (
          <motion.div
            key={i}
            initial={reduce ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px 40px 0px" }}
            transition={{ duration: 0.52, ease: "easeOut" }}
          >
            <Section />
          </motion.div>
        ))}
        <Contact />
      </main>
      <Footer />
      <Christmas pastHero={pastHero} />
      <a
        className="icon-button back-to-top"
        id="back-to-top"
        href="#top"
        aria-label="Back to top"
        hidden={!pastHero}
      >
        <Icon name="arrow-up" />
      </a>
    </>
  );
}
