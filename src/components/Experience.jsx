import { experience } from "../data";
import Icon from "./Icon";
import { motion } from "framer-motion";
export default function Experience() {
  return (
    <>
      {" "}
      <section
        aria-labelledby="experience-title"
        className="section warm-band"
        id="experience"
      >
        <div className="shell">
          <div className="center-heading">
            <p className="eyebrow">Experience</p>
            <h2 id="experience-title">Where I’ve Worked</h2>
          </div>
          <div className="experience-grid grid wide:grid-cols-3 gap-5">
            {experience.map(({ icon, title, description, meta }) => (
              <motion.article
                key={title}
                className="experience-card card"
                whileHover={{ y: -5 }}
              >
                <Icon name={icon} />
                {meta && <p className="meta">{meta}</p>}
                <h3>{title}</h3>
                <p>{description}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>{" "}
    </>
  );
}
