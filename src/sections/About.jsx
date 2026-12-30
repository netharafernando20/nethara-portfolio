
import { motion } from "framer-motion";
import {
  Heart,
  GraduationCap,
  Code2,
  Palette,
  Sparkles,
  ArrowUpRight,
  Download
} from "lucide-react";
import "./About.css";

const details = [
  {
    icon: GraduationCap,
    title: "Currently studying",
    text: "BSc (Hons) Computer Science",
  },
  {
    icon: Code2,
    title: "Interested in",
    text: "Software & Web Development",
  },
  {
    icon: Palette,
    title: "Creative side",
    text: "UI/UX & Visual Design",
  },
];

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-scrapbook">

        <motion.div
          className="about-photo-side"
          initial={{ opacity: 0, y: 35, rotate: -3 }}
          whileInView={{ opacity: 1, y: 0, rotate: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <span className="about-sticker about-sticker-heart">
            ♡
          </span>

          <span className="about-sticker about-sticker-flower">
            ✿
          </span>

          <div className="about-washi-tape"></div>

          <div className="about-polaroid">
            <div className="about-photo-wrap">
              <img
                src="/images/profile.jpeg"
                alt="Portrait of Nethara Fernando"
                className="about-photo"
              />
            </div>

            <div className="about-polaroid-caption">
              <span>hello, it's me!</span>
              <Heart size={15} fill="currentColor" />
            </div>
          </div>

          <div className="about-side-note">
            <Sparkles size={15} />
            <span>dream big, create beautifully</span>
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, delay: 0.15 }}
        >
          <div className="about-eyebrow">
            <span>✿</span>
            GET TO KNOW ME
            <span>♡</span>
          </div>

          <p className="about-script-heading">
            a little about me...
          </p>

          <h2 className="about-title">
            Hello, I'm <span>Nethara!</span>
          </h2>

          <p className="about-lead">
            A Computer Science undergraduate with a love for
            technology, creativity and turning ideas into
            meaningful digital experiences.
          </p>

          <p className="about-description">
            I'm currently pursuing my BSc (Hons) degree in
            Computer Science at SLIIT City University. I enjoy
            exploring different areas of IT, building practical
            projects and continuously improving my technical
            and creative skills.
          </p>

          <p className="about-description">
            From developing interactive web applications to
            exploring UI/UX design, software testing and data
            visualization, I'm always excited to learn something
            new and bring ideas to life through code.
          </p>

          <div className="about-details-grid">
            {details.map((item) => {
              const Icon = item.icon;

              return (
                <div className="about-detail-card" key={item.title}>
                  <div className="about-detail-icon">
                    <Icon size={19} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="about-buttons">
            <a
              href="#contact"
              className="about-primary-button"
            >
              Let's connect
              <ArrowUpRight size={16} />
            </a>

            <a
              href="/Nethara-Fernando-CV.pdf"
              className="about-cv-button"
              target="_blank"
              rel="noreferrer"
            >
              My CV
              <Download size={15} />
            </a>
          </div>

          <p className="about-bottom-note">
            <Heart size={13} fill="currentColor" />
            Always learning, always creating.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default About;
