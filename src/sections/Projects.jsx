
import { motion } from "framer-motion";
import { useState } from "react";
import {
  ArrowUpRight,
  Wrench,
  Sofa,
  Smartphone,
  Bus,
  Hand,
  Sparkles,
  Heart,
} from "lucide-react";
import "./Projects.css";

const projects = [

  
{
  number: "01",
  name: "FixFlow – Maintenance Management System",
  category: "FULL-STACK WEB APPLICATION",
  description:
    "A modern maintenance management platform designed to streamline maintenance requests, coordinate teams and simplify service operations.",
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Tailwind CSS",
    "shadcn/ui",
    "Supabase",
    "PostgreSQL",
  ],
  icon: Wrench,
  image: "/project/fixflow.png",
  type: "Individual Project",
  link: "https://fixflow-gules.vercel.app",
  action: "View Live Project",
  details: {
    overview:
      "FixFlow is a web-based maintenance management system designed to help teams organise, manage and track maintenance requests through a centralised workspace.",

    problem:
      "Managing maintenance requests through disconnected processes can make it difficult to monitor progress, coordinate technicians and maintain organised records.",

    features: [
      "Admin and team authentication",
      "User profile management",
      "Maintenance request management",
      "Request comments and communication",
      "PostgreSQL database integration",
      "Supabase authentication and database security",
    ],

    contribution:
      "Developing a full-stack maintenance management application using Next.js, TypeScript, Supabase and PostgreSQL.",

    learning:
      "Next.js, React, TypeScript, Tailwind CSS, shadcn/ui, Supabase, PostgreSQL, authentication and database integration.",
  },
},


  {
    number: "02",
    name: "D Fernando Furniture Management System",
    category: "Business Management System",
    description:
      "A furniture business management system featuring customer registration, customer record management, CRUD operations and report generation. My contribution focused on the Customer Management module.",
    technologies: [
      "PHP",
      "MySQL",
      "JavaScript",
      "HTML5",
      "CSS3",
      "PHPMailer",
    ],
    icon: Sofa,
    image: "/project/dfernando.png",
    type: "Group Project",
    link: "#contact",
    action: "Watch Project Demo",
    details: {
  overview:
    "A furniture business management system developed to improve business operations and customer record handling.",
  problem:
    "Managing customer information manually can make record keeping and reporting difficult.",
  features: [
    "Customer registration",
    "View and manage customer records",
    "Update and delete customer information",
    "CRUD operations",
    "Customer report generation",
  ],
  contribution:
    "Developed the Customer Management module, including customer registration, record management, CRUD operations and report generation.",
  learning:
    "Database integration, PHP development, SQL queries and software testing concepts.",
  gallery: [
  {
    image: "/project/dfernando-customer.png",
    caption: "Customer Management Panel",
  },
  {
    image: "/project/dfernando-report.png",
    caption: "Generated Customer Report",
  },
],
demoUrl: "https://lnkd.in/p/ggnqVx9V",
testing: {
  title: "Automation Testing using Selenium IDE",
  description:
    "Performed browser-based automation testing using Selenium IDE to verify application functionality and user workflows.",
  tool: "Selenium IDE",
  videoUrl: "https://youtu.be/3QfcJkSFWXg?si=vLUM8LAhPPG56WwG",
  thumbnail: "/project/dfernando-selenium.png",
},
},
  },
  {
    number: "03",
    name: "UniMate",
    category: "Student Productivity Mobile Application",
    description:
      "A student-focused mobile application designed to support academic organisation and productivity through useful student tools and features.",
    technologies: [
      "Flutter",
      "Dart",
      "Firebase",
      "Cloud Firestore",
      "SharedPreferences",
    ],
    icon: Smartphone,
    image: "/project/unimate.png",
    type: "Mobile Application",
    link: "https://unimate-85124.web.app",
    action: "View Live Project",
    details: {
  overview:
    "A student companion mobile application designed to organise university life and support student productivity.",
  problem:
    "Students need a convenient way to organise their academic activities and everyday university tasks.",
  features: [
    "Student account authentication",
    "Academic organisation tools",
    "Student productivity features",
    "Cloud-based data storage",
    "Local data persistence",
  ],
  contribution:
    "Contributed to developing a cross-platform mobile application using Flutter and Firebase.",
  learning:
    "Flutter, Dart, Firebase integration, authentication and cloud database development.",
  gallery: [
  {
    image: "/project/unimate/unimate-home.png",
    caption: "Home Screen",
  },
  {
    image: "/project/unimate/unimate-tasks.png",
    caption: "Task Management",
  },
  {
    image: "/project/unimate/unimate-planner.png",
    caption: "Academic Planner",
  },
  {
    image: "/project/unimate/unimate-progress.png",
    caption: "Progress Tracking",
  },
  {
    image: "/project/unimate/unimate-profile.png",
    caption: "User Profile",
  },
  {
    image: "/project/unimate/unimate-focus.png",
    caption: "Study Focus",
  },
],

demoUrl: "https://lnkd.in/p/gPz_MG5C",
},
  },
  {
    number: "04",
    name: "Metro Bus System (MetroGo)",
    category: "Transport Management System",
    description:
      "A web-based transport platform developed to support bus-related services and digital transport management, demonstrating frontend and backend development with database integration.",
    technologies: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "Bootstrap 5",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT",
    ],
    icon: Bus,
    image: "/project/metrogo.png",
    type: "Individual Project",
    link: "#contact",
    action: "Ask About This Project",
    details: {
  overview:
    "A transport management web application developed to support digital bus-related services.",
  problem:
    "The project explores how web technologies can support more organised transport services.",
  features: [
    "Transport-related user workflows",
    "Frontend interface development",
    "Backend API integration",
    "Database management",
    "Authentication",
  ],
  contribution:
    "Project development using frontend and backend technologies.",
  learning:
    "Node.js, Express.js, MongoDB, REST API development and authentication.",
  demoUrl: "https://lnkd.in/p/g74m8D7a",
},
  },
  {
    number: "05",
    name: "AirDraw",
    category: "Interactive Web Application",
    description:
      "An interactive browser-based drawing experience that uses hand tracking and gesture recognition to let users draw in the air using hand movements.",
    technologies: [
      "JavaScript",
      "MediaPipe",
      "HTML5",
      "CSS3",
      "Canvas API",
    ],
    icon: Hand,
    image: "/project/airdraw.png",
    type: "Individual Project",
    link: "https://nethara-fernando-airdraw.netlify.app",
    action: "Ask About This Project",
    details: {
  overview:
    "An interactive drawing application that allows users to draw in the air using hand gestures captured through a webcam.",
  problem:
    "The project explores a touch-free and interactive way of creating digital drawings.",
  features: [
    "Real-time hand tracking",
    "Hand landmark detection",
    "Gesture-based drawing",
    "Interactive drawing canvas",
    "Webcam integration",
  ],
  contribution:
    "Developed an interactive browser-based drawing experience using JavaScript and MediaPipe.",
  learning:
    "Computer vision integration, gesture recognition, Canvas API and real-time interaction.",
  demoUrl: "https://lnkd.in/p/giW7c2WA",
},
  },
];

function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="projects-eyebrow">
            <Sparkles size={15} />
            A LITTLE COLLECTION OF MY WORK
            <Heart size={14} />
          </span>

          <p className="projects-script">
            made with curiosity & coffee...
          </p>

          <h2>
            My Creative <span>Projects</span>
          </h2>

          <p className="projects-intro">
            A collection of ideas I've explored, problems I've
            worked on and digital experiences I've helped create.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project, index) => {
            return (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.1,
                }}
              >
                <div
  className={`project-visual ${
    project.number === "01"
      ? "fixflow-visual"
      : project.number === "02"
      ? "furniture-visual"
      : project.number === "03"
      ? "ndi-visual"
      : project.number === "04"
      ? "metro-visual"
      : "airdraw-visual"
  }`}
>
                  <div className="project-visual-top">
                    <span className="project-number">
                      {project.number}
                    </span>

                    <span className="project-type">
                      {project.type}
                    </span>
                  </div>

                  {/* Actual project screenshot inside the existing white box */}
                  <div className="project-preview">
                    <img
                      src={project.image}
                      alt={`${project.name} screenshot`}
                      className="project-preview-image"
                      loading="lazy"
                    />
                  </div>

                  <span className="project-visual-caption">
                    PROJECT PREVIEW
                  </span>
                </div>

                <div className="project-information">
                  <span className="project-category">
                    {project.category}
                  </span>

                  <h3>{project.name}</h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  <div className="project-technologies">
                    {project.technologies.map((technology) => (
                      <span key={technology}>
                        {technology}
                      </span>
                    ))}
                  </div>

                  <button
  className="project-link"
  onClick={() => setSelectedProject(project)}
  type="button"
>
  View Project Details
  <ArrowUpRight size={17} />
</button>
                </div>
              </motion.article>
            );
          })}
        </div>

{selectedProject && (
  <div
    className="project-modal-overlay"
    onClick={() => setSelectedProject(null)}
  >
    <motion.div
      className="project-modal"
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      onClick={(event) => event.stopPropagation()}
    >
      <button
        className="project-modal-close"
        onClick={() => setSelectedProject(null)}
        aria-label="Close project details"
      >
        ×
      </button>

      <span className="project-category">
        {selectedProject.category}
      </span>

      <h2>{selectedProject.name}</h2>

      <img
        src={selectedProject.image}
        alt={`${selectedProject.name} project`}
        className="project-modal-image"
      />

      <div className="project-modal-content">
        <h3>Project Overview</h3>
        <p>{selectedProject.details.overview}</p>

        <h3>Problem Statement</h3>
        <p>{selectedProject.details.problem}</p>

        <h3>Key Features</h3>
        {selectedProject.details.gallery && (
  <>
    <h3>Project Screenshots</h3>

    <div className="project-modal-gallery">
      {selectedProject.details.gallery.map((item) => (
        <div key={item.image} className="project-gallery-item">
          <img
            src={item.image}
            alt={item.caption}
          />
          <p>{item.caption}</p>
        </div>
      ))}
    </div>
    {selectedProject.details.testing && (
  <>
    <h3>Automation Testing & Quality Assurance</h3>

    <p>
      {selectedProject.details.testing.description}
    </p>

    <div className="project-gallery-item">
      <img
        src={selectedProject.details.testing.thumbnail}
        alt="Selenium IDE automation testing demonstration"
      />

      <p>
        {selectedProject.details.testing.title}
      </p>
    </div>

    <a
      href={selectedProject.details.testing.videoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="project-modal-live-link"
    >
      Watch Selenium IDE Testing Demonstration
      <ArrowUpRight size={17} />
    </a>
  </>
)}
  </>
)}
        <ul>
          {selectedProject.details.features.map((feature) => (
            <li key={feature}>{feature}</li>
          ))}
        </ul>

        <h3>Technologies Used</h3>
        <div className="project-technologies">
          {selectedProject.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <h3>My Contribution</h3>
        <p>{selectedProject.details.contribution}</p>

        <h3>Skills & Learning Outcomes</h3>
        <p>{selectedProject.details.learning}</p>

        
{selectedProject.link && selectedProject.link !== "#contact" && (
  <a
    href={selectedProject.link}
    target="_blank"
    rel="noopener noreferrer"
    className="project-modal-live-link"
  >
    Visit Live {selectedProject.name} Project
    <ArrowUpRight size={17} />
  </a>
)}

{selectedProject.details.demoUrl && (
  <a
    href={selectedProject.details.demoUrl}
    target="_blank"
    rel="noopener noreferrer"
    className="project-modal-live-link"
  >
    Watch {selectedProject.name} Demonstration
    <ArrowUpRight size={17} />
  </a>
)}

      </div>
    </motion.div>
  </div>
)}


        <motion.div
          className="projects-bottom-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Sparkles size={16} />
          Every project is another little step in my journey.
          <Heart size={15} />
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;
