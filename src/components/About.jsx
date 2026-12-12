import Icon from "./Icon";
export default function About() {
  return (
    <>
      {" "}
      <section
        aria-labelledby="about-title"
        className="section about"
        id="about"
      >
        <div className="shell about-grid grid wide:grid-cols-[.85fr_1.35fr]">
          <figure className="about-portrait">
            <img
              alt=""
              height="1200"
              loading="lazy"
              src="./assets/portrait.webp"
              width="1200"
            />
            <figcaption>Adnan Al-Abbas</figcaption>
          </figure>
          <div className="about-copy">
            <p className="eyebrow">About Me</p>
            <h2 id="about-title">
              Building websites and digital products with care.
            </h2>
            <p>
              I’m based in Jaipur, India. I take interfaces from Figma through
              frontend development, cross-browser testing, and deployment.
            </p>
            <dl className="stats grid grid-cols-2">
              <div>
                <Icon name="layers-3" className="icon icon-layers-3" />
                <dt>50+</dt>
                <dd>Pages and interfaces at Helpful Insight</dd>
              </div>
              <div>
                <Icon
                  name="briefcase-business"
                  className="icon icon-briefcase-business"
                />
                <dt>6+</dt>
                <dd>Years of experience</dd>
              </div>
            </dl>
            <a className="button button-outline compact" href="#experience">
              See My Experience{" "}
              <Icon
                name="arrow-up-right"
                className="icon icon-arrow-up-right"
              />
            </a>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
