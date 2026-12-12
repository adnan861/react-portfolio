import Icon from "./Icon";
export default function CaseStudy() {
  return (
    <>
      {" "}
      <section aria-labelledby="case-title" className="section" id="case-study">
        <div className="shell case-grid grid wide:grid-cols-[.8fr_1.2fr]">
          <div className="case-copy">
            <p className="eyebrow">Featured Case Study</p>
            <h2 id="case-title">Smile24</h2>
            <p>
              A freelance marketplace concept for finding talent and posting
              projects.
            </p>
            <dl className="case-notes">
              <div>
                <dt>Challenge</dt>
                <dd>
                  Make it easy for clients to choose between browsing talent and
                  posting a project.
                </dd>
              </div>
              <div>
                <dt>Design decisions</dt>
                <dd>
                  Give project posting visual priority, add category filters,
                  and show skills and rates on freelancer cards.
                </dd>
              </div>
            </dl>
            <a
              className="button button-outline compact"
              href="./assets/case-smile24.webp"
              rel="noopener noreferrer"
              target="_blank"
            >
              Open Design Board
              <span className="visually-hidden"> (opens in a new tab)</span>{" "}
              <Icon
                name="arrow-up-right"
                className="icon icon-arrow-up-right"
              />
            </a>
          </div>
          <img
            alt="Smile24 desktop landing page, freelancer directory, and mobile landing page"
            className="case-image"
            height="941"
            loading="lazy"
            src="./assets/case-smile24.webp"
            width="1672"
          />
        </div>
      </section>{" "}
    </>
  );
}
