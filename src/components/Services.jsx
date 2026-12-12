import { services } from "../data";
import Icon from "./Icon";
import { motion } from "framer-motion";
export default function Services() {
  return (
    <>
      {" "}
      <section
        aria-labelledby="services-title"
        className="section warm-band"
        id="services"
      >
        <div className="shell">
          <div className="center-heading">
            <p className="eyebrow">Services</p>
            <h2 id="services-title">What I Can Help You With</h2>
          </div>
          <div className="services-grid grid grid-cols-2 wide:grid-cols-4 gap-[clamp(12px,1.65vw,23px)]">
            {services.map(({ icon, title, description, meta }) => (
              <motion.article
                key={title}
                className="service card"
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
