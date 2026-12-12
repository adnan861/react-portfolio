import Icon from "./Icon";
export default function Footer() {
  return (
    <>
      {" "}
      <footer className="site-footer">
        <div className="shell">
          <div className="footer-grid">
            <div>
              <a
                aria-label="Adnan Al-Abbas, home"
                className="brand"
                href="#home"
              >
                <span aria-hidden="true" className="monogram">
                  A<span>A</span>
                </span>
                <span aria-hidden="true" className="brand-name">
                  ADNAN
                </span>
              </a>
              <p>
                Frontend developer and creative web designer in Jaipur, India.
              </p>
              <div className="socials">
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
            </div>
            <div>
              <h2>Quick Links</h2>
              <a href="#about">About</a>
              <a href="#services">Services</a>
              <a href="#projects">Projects</a>
              <a href="#experience">Experience</a>
            </div>
            <div>
              <h2>Selected Work</h2>
              <a href="#case-study">Case Study</a>
              <a href="#ui-ux">UI/UX Work</a>
              <a
                className="button button-outline"
                download="Adnan-Al-Abbas-CV.pdf"
                href="./assets/adnan-al-abbas-cv.pdf"
              >
                Download CV{" "}
                <Icon name="download" className="icon icon-download" />
              </a>
            </div>
            <div>
              <h2>Let’s Talk</h2>
              <p>Have a project or a frontend role in mind?</p>
              <a className="button button-gold compact" href="#contact">
                Get in Touch{" "}
                <Icon
                  name="arrow-up-right"
                  className="icon icon-arrow-up-right"
                />
              </a>
            </div>
          </div>
          <div className="footer-bottom">
            <p>© 2026 Adnan Al-Abbas</p>
          </div>
        </div>
      </footer>{" "}
    </>
  );
}
