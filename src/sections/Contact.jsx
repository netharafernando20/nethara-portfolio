
import { motion } from "framer-motion";
import {
  Mail,
  ArrowUpRight,
  Heart,
  Sparkles
} from "lucide-react";
import "./Contact.css";

function Contact() {
  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
        >
          <div className="contact-decoration contact-decoration-one">
            ✳
          </div>

          <div className="contact-decoration contact-decoration-two">
            ♡
          </div>

          <div className="contact-content">
            <span className="contact-eyebrow">
              <Sparkles size={15} />
              LET'S MAKE SOMETHING MEANINGFUL
            </span>

            <p className="contact-script">
              a little hello can start something wonderful...
            </p>

            <h2>
              Let's Create
              <br />
              Something <span>Beautiful.</span>
            </h2>

            <p className="contact-description">
              I'm always excited to connect with people,
              explore new opportunities, exchange ideas
              and collaborate on creative projects.
              Let's get in touch!
            </p>

            <a
              className="contact-email-button"
              href="mailto:netharashavi14@gmail.com"
            >
              <Mail size={17} />
              Say Hello
              <ArrowUpRight size={18} />
            </a>

            <div className="contact-socials">
              <span>FIND ME AROUND THE WEB</span>

              <div className="contact-social-links">

  {/* LinkedIn */}
  <a
    href="https://www.linkedin.com/in/nethara-fernando-7453aa37b/"
    target="_blank"
    rel="noreferrer"
    aria-label="LinkedIn"
    className="linkedin-icon"
  >
    in
  </a>

  {/* GitHub */}
  <a
  href="https://github.com/netharafernando20"
  target="_blank"
  rel="noreferrer"
  aria-label="GitHub"
  className="linkedin-icon"
>
  GH
</a>

  {/* Email */}
  <a
    href="mailto:netharashavi14@gmail.com"
    aria-label="Email"
  >
    <Mail size={19} />
  </a>

</div>
            </div>
          </div>

          <motion.div
            className="contact-art"
            animate={{ y: [0, -9, 0], rotate: [0, 1.5, 0] }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="contact-art-circle">
              <div className="contact-envelope">
                <div className="envelope-heart">♡</div>
                <div className="envelope-flap"></div>
              </div>
            </div>

            <div className="contact-sticker">
              <Heart size={15} fill="currentColor" />
              Open to opportunities
            </div>

            <div className="contact-sparkle">
              ✧
            </div>
          </motion.div>
        </motion.div>

        <footer className="portfolio-footer">
          <div className="footer-brand">
            <Heart size={16} fill="currentColor" />
            Nethara.
          </div>

          <p>
            Designed with love, creativity and a little bit of code.
          </p>

          <span>
            © {new Date().getFullYear()} Nethara Fernando
          </span>

          <div className="footer-made">
            Made with <Heart size={13} fill="currentColor" /> and curiosity
          </div>
        </footer>

      </div>
    </section>
  );
}

export default Contact;
