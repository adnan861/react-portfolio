import { useState, useEffect, useRef } from "react";
import { projects } from "../data";
import Icon from "./Icon";
const categories = {
  all: "All work",
  product: "Products",
  website: "Websites",
  design: "UI/UX",
};
import { motion, useReducedMotion } from "framer-motion";
export default function Projects() {
  const reduce = useReducedMotion();
  const [category, setCategory] = useState("all");
  const [expanded, setExpanded] = useState(false);
  const [open, setOpen] = useState(false);
  const additional = useRef(null);
  useEffect(() => {
    if (expanded) additional.current?.focus();
  }, [expanded]);
  function filter(id) {
    setCategory(id);
    setExpanded(false);
  }
  const matches = projects.filter(
    (item) => category === "all" || item.category === category,
  );
  const visible = expanded ? matches : matches.slice(0, 3);

  return (
    <>
      <section
        className="section projects"
        id="projects"
        aria-labelledby="projects-title"
      >
        <div className="shell">
          <div className="split-heading">
            <div>
              <p className="eyebrow">Featured Projects</p>
              <h2 id="projects-title">A Selection of My Recent Work</h2>
            </div>
            <button
              className="button button-outline compact"
              aria-controls="project-filters"
              aria-expanded={open}
              onClick={() => {
                setOpen(!open);
                if (open) filter("all");
              }}
            >
              {open ? "Hide Filters" : "Filter Projects"}
            </button>
          </div>
          <div
            className="actions filters"
            id="project-filters"
            role="group"
            aria-label="Filter selected work"
            hidden={!open}
          >
            {Object.entries(categories).map(([id, label]) => (
              <button
                key={id}
                className="button compact"
                data-filter={id}
                aria-pressed={category === id}
                onClick={() => filter(id)}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="visually-hidden" role="status">
            Showing {visible.length} of {matches.length} projects.
          </p>
          <div
            id="project-grid"
            className="project-grid grid grid-cols-2 wide:grid-cols-3 gap-[clamp(12px,1.65vw,23px)] max-[391px]:gap-2"
          >
            {visible.map((item, i) => (
              <motion.article
                layout="position"
                key={item.art}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: Math.min(i, 4) * 0.04 }}
                className="project card"
                data-category={item.category}
                data-art={item.art}
              >
                <a
                  ref={i === 3 ? additional : null}
                  className="project-link"
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="project-preview">
                    <h3>{item.title}</h3>
                    <Icon className="project-art" name={item.icon} />
                  </div>
                  <p className="project-type">
                    {item.type}
                    <Icon name="arrow-up-right" />
                  </p>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </motion.article>
            ))}
          </div>
          <div className="project-controls">
            <button
              className="button button-outline"
              id="project-disclosure"
              aria-controls="project-grid"
              hidden={matches.length <= 3}
              aria-expanded={expanded}
              onClick={() => setExpanded(!expanded)}
            >
              {expanded ? "Show Less" : "Show More"}
            </button>
          </div>
          <div className="project-jump">
            <a className="text-link" href="#case-study">
              Read the Case Study{" "}
              <Icon
                name="arrow-up-right"
                className="icon icon-arrow-up-right"
              />
            </a>
            <a className="text-link" href="#ui-ux">
              Explore UI/UX Work{" "}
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
