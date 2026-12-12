import Icon from "./Icon";
export default function DesignWork() {
  return (
    <>
      {" "}
      <section
        aria-labelledby="ux-title"
        className="section warm-band"
        id="ui-ux"
      >
        <div className="shell">
          <div className="center-heading">
            <p className="eyebrow">Design Portfolio</p>
            <h2 id="ux-title">Selected UI/UX Work</h2>
          </div>
          <div className="design-grid grid sm:grid-cols-2 gap-5">
            <a
              className="project card"
              href="./assets/case-sara.webp"
              rel="noopener noreferrer"
              target="_blank"
            >
              <figure>
                <img
                  alt="SARA mobile HR concept showing employee task screens"
                  height="941"
                  loading="lazy"
                  src="./assets/case-sara.webp"
                  width="1672"
                />
              </figure>
              <div className="project-copy">
                <h3>SARA — The Vision</h3>
                <span>Mobile app · Human resources</span>
                <Icon
                  name="arrow-up-right"
                  className="icon icon-arrow-up-right"
                />
              </div>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
            <a
              className="project card"
              href="./assets/case-click-trip.webp"
              rel="noopener noreferrer"
              target="_blank"
            >
              <figure>
                <img
                  alt="Click &amp; Trip concept showing responsive travel booking screens"
                  height="941"
                  loading="lazy"
                  src="./assets/case-click-trip.webp"
                  width="1672"
                />
              </figure>
              <div className="project-copy">
                <h3>Click &amp; Trip</h3>
                <span>Web platform · Travel</span>
                <Icon
                  name="arrow-up-right"
                  className="icon icon-arrow-up-right"
                />
              </div>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </div>
        </div>
      </section>{" "}
    </>
  );
}
