import Icon from "./Icon";
export default function Skills() {
  return (
    <>
      {" "}
      <section aria-labelledby="skills-title" className="section" id="skills">
        <div className="shell">
          <div className="center-heading">
            <p className="eyebrow">Skills &amp; Tools</p>
            <h2 id="skills-title">Technologies I Work With</h2>
          </div>
          <div className="skills-grid grid wide:grid-cols-[.95fr_1.55fr]">
            <dl className="skill-list">
              <div>
                <dt>Frontend</dt>
                <dd>React, Next.js, JavaScript</dd>
              </div>
              <div>
                <dt>Styling</dt>
                <dd>HTML, CSS, Tailwind CSS</dd>
              </div>
              <div>
                <dt>Design</dt>
                <dd>Figma, Photoshop</dd>
              </div>
              <div>
                <dt>Motion</dt>
                <dd>GSAP, ScrollTrigger, Swiper</dd>
              </div>
              <div>
                <dt>Quality</dt>
                <dd>Accessibility, Core Web Vitals</dd>
              </div>
            </dl>
            <ul aria-label="Tools and technologies" className="tools-grid card">
              <li>
                <Icon name="tool-js" className="tool-mark js" />
                JavaScript
              </li>
              <li>
                <Icon name="tool-react" className="tool-mark react" />
                React
              </li>
              <li>
                <Icon name="tool-next" className="tool-mark next" />
                Next.js
              </li>
              <li>
                <Icon name="tool-html" className="tool-mark html" />
                HTML5
              </li>
              <li>
                <Icon name="tool-css" className="tool-mark css" />
                CSS3
              </li>
              <li>
                <Icon name="tool-tailwind" className="tool-mark tailwind" />
                Tailwind CSS
              </li>
              <li>
                <Icon name="tool-gsap" className="tool-mark gsap" />
                GSAP
              </li>
              <li>
                <Icon name="tool-git" className="tool-mark git" />
                Git
              </li>
              <li>
                <Icon name="tool-wordpress" className="tool-mark wordpress" />
                WordPress
              </li>
              <li>
                <Icon name="tool-figma" className="tool-mark figma" />
                Figma
              </li>
            </ul>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
