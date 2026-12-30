
import { motion } from "framer-motion";
import {
  GraduationCap,
  BookOpen,
  School,
  CalendarDays,
  Sparkles,
  Heart
} from "lucide-react";
import "./Education.css";

const educationItems = [
  {
    number: "01",
    title: "BSc (Hons) Computer Science & Software Engineering",
    institution: "SLIIT City University",
    date: "Feb 2025 – Present",
    description:
      "Currently pursuing an undergraduate degree, developing knowledge in computing, software development and technology.",
    icon: GraduationCap,
    style: "education-pink",
    status: "Currently studying",
  },
  {
    number: "02",
    title: "Advanced Diploma in Information Technology",
    institution: "AIMS Campus",
    date: "Completed alongside Advanced Level studies",
    description:
      "Completed an advanced diploma in Information Technology while studying for Advanced Level examinations.",
    icon: BookOpen,
    style: "education-cream",
    status: "Completed",
  },
  {
    number: "03",
    title: "G.C.E. Advanced Level Examination",
    institution: "Holy Family Convent, Bambalapitiya",
    date: "2024",
    description: "Commerce and ICT Stream.",
    icon: School,
    style: "education-lilac",
    status: "Completed",
  },
  {
    number: "04",
    title: "G.C.E. Ordinary Level Examination",
    institution: "Holy Family Convent, Bambalapitiya",
    date: "2021",
    description: "General Certificate of Education – Ordinary Level.",
    icon: BookOpen,
    style: "education-peach",
    status: "Completed",
  },
];

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <motion.div
          className="education-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="education-eyebrow">
            <Sparkles size={15} />
            MY LEARNING JOURNEY
            <Heart size={14} />
          </span>

          <p className="education-script">
            growing one step at a time...
          </p>

          <h2>
            My <span>Education</span>
          </h2>

          <p className="education-intro">
            Every chapter of my education has helped shape
            my curiosity, knowledge and passion for technology.
          </p>
        </motion.div>

        <div className="education-timeline">
          {educationItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.article
                className={`education-card ${item.style}`}
                key={item.number}
                initial={{ opacity: 0, x: index % 2 === 0 ? -25 : 25 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55 }}
              >
                <div className="education-card-number">
                  {item.number}
                </div>

                <div className="education-icon">
                  <Icon size={25} strokeWidth={1.6} />
                </div>

                <div className="education-content">
                  <div className="education-card-top">
                    <span className="education-status">
                      {item.status}
                    </span>

                    <span className="education-date">
                      <CalendarDays size={14} />
                      {item.date}
                    </span>
                  </div>

                  <h3>{item.title}</h3>

                  <p className="education-institution">
                    {item.institution}
                  </p>

                  <p className="education-description">
                    {item.description}
                  </p>
                </div>

                <span className="education-heart">♡</span>
              </motion.article>
            );
          })}
        </div>

        <div className="education-bottom-note">
          <Sparkles size={16} />
          Learning never stops, and neither does the journey.
          <Heart size={15} />
        </div>

      </div>
    </section>
  );
}

export default Education;
