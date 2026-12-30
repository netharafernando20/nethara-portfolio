
import { motion } from "framer-motion";
import {
  Code2,
  Server,
  Palette,
  TestTube2,
  Braces,
  Database,
  Smartphone,
  GitBranch,
  BarChart3,
  ShieldCheck,
  Sparkles,
  Heart,
} from "lucide-react";

import "./Skills.css";

const skillGroups = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building responsive, interactive and user-friendly web interfaces.",
    icon: Code2,
    tags: [
  "HTML5",
  "CSS3",
  "JavaScript",
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Responsive Design",
  "Vite",
],
    style: "skill-pink",
  },
  {
    number: "02",
    title: "Backend Development & APIs",
    description:
      "Developing server-side functionality, application logic and database-connected systems.",
    icon: Server,
    tags: [
  "PHP",
  "Node.js",
  "Express.js",
  "REST APIs",
  "Supabase",
  "CRUD Operations",
],
    style: "skill-cream",
  },
  {
    number: "03",
    title: "UI / UX Design",
    description:
      "Creating intuitive digital experiences through interface design and user-focused thinking.",
    icon: Palette,
    tags: [
      "Figma",
      "Wireframing",
      "Prototyping",
      "UI Design",
      "UX Principles",
      "Responsive Design",
    ],
    style: "skill-lilac",
  },
  {
    number: "04",
    title: "Software Testing & QA",
    description:
      "Evaluating application functionality and improving software quality through testing.",
    icon: TestTube2,
    tags: [
      "Selenium IDE",
      "Manual Testing",
      "Automation Testing",
      "Test Cases",
      "QA",
    ],
    style: "skill-rose",
  },
  {
    number: "05",
    title: "Programming Languages",
    description:
      "Applying programming concepts and problem-solving techniques to software development.",
    icon: Braces,
    tags: [
      "Java",
      "Python",
      "JavaScript",
      "PHP",
      "Dart",
      "SQL",
    ],
    style: "skill-peach",
  },
  {
    number: "06",
    title: "Databases & Data Management",
    description:
      "Working with relational and NoSQL databases for application data storage and management.",
    icon: Database,
    tags: [
  "MySQL",
  "MongoDB",
  "PostgreSQL",
  "Supabase",
  "Firebase",
  "Cloud Firestore",
  "Mongoose",
],
    style: "skill-mauve",
  },
  {
    number: "07",
    title: "Mobile App Development",
    description:
      "Building cross-platform mobile application experiences and integrating cloud services.",
    icon: Smartphone,
    tags: [
      "Flutter",
      "Dart",
      "Firebase",
      "Mobile UI",
      "SharedPreferences",
    ],
    style: "skill-pink",
  },
  {
    number: "08",
    title: "Development Tools & Version Control",
    description:
      "Using development environments and collaboration tools to build and manage software projects.",
    icon: GitBranch,
    tags: [
  "Git",
  "GitHub",
  "VS Code",
  "NetBeans",
  "XAMPP",
  "Netlify",
  "Vercel",
  "shadcn/ui",
],
    style: "skill-cream",
  },
  {
    number: "09",
    title: "Data, Networking & Cybersecurity",
    description:
      "Exploring data visualisation, network analysis and fundamental security concepts.",
    icon: ShieldCheck,
    tags: [
      "Power BI",
      "Excel",
      "Data Analysis",
      "Wireshark",
      "Cisco Packet Tracer",
      "Networking",
      "Firewalls",
    ],
    style: "skill-lilac",
  },
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="skills-eyebrow">
            <Sparkles size={15} />
            MY TECHNICAL TOOLBOX
            <Heart size={14} />
          </span>

          <p className="skills-script">
            skills I build with...
          </p>

          <h2>
            Skills & <span>Technologies</span>
          </h2>

          <p className="skills-intro">
            Exploring software development, creative design and
            emerging technologies through academic learning
            and hands-on projects.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillGroups.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <motion.article
                className={`skill-card ${skill.style}`}
                key={skill.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.07,
                }}
                whileHover={{
                  y: -8,
                  rotate: index % 2 === 0 ? -1 : 1,
                }}
              >
                <div className="skill-card-top">
                  <span className="skill-number">
                    {skill.number}
                  </span>

                  <div className="skill-icon">
                    <Icon size={24} strokeWidth={1.7} />
                  </div>

                  <span className="skill-decoration">✳</span>
                </div>

                <h3>{skill.title}</h3>

                <p className="skill-description">
                  {skill.description}
                </p>

                <div className="skill-tags">
                  {skill.tags.map((tag) => (
                    <span className="skill-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="skill-card-footer">
                  <span>LEARNING · BUILDING · GROWING</span>
                  <Heart size={15} />
                </div>
              </motion.article>
            );
          })}
        </div>

        <motion.p
          className="skills-bottom-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Sparkles size={15} />
          Always curious. Always learning something new.
        </motion.p>

      </div>
    </section>
  );
}

export default Skills;
