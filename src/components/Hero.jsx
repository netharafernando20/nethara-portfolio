
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  Heart
} from "lucide-react";
import "./Hero.css";

function Hero() {
  const [frame, setFrame] = useState(35);

  const stageRef = useRef(null);
  const currentFrame = useRef(35);
  const targetFrame = useRef(35);
  const animationRunning = useRef(false);

  // Preload all 61 character frames
  useEffect(() => {
    for (let i = 1; i <= 61; i++) {
      const img = new Image();
      img.src = `/images/animation/frame_${String(i).padStart(3, "0")}.webp`;
    }
  }, []);

  // Smoothly move between character frames
  const animateCharacter = () => {
    const difference = targetFrame.current - currentFrame.current;

    if (Math.abs(difference) > 0.12) {
      currentFrame.current += difference * 0.18;
      setFrame(Math.round(currentFrame.current));
      requestAnimationFrame(animateCharacter);
    } else {
      currentFrame.current = targetFrame.current;
      setFrame(Math.round(currentFrame.current));
      animationRunning.current = false;
    }
  };

  // Calculate which direction the character should look
  const moveCharacterToPointer = (clientX) => {
    if (!stageRef.current) return;

    const bounds = stageRef.current.getBoundingClientRect();

    const relativeX = Math.max(
      0,
      Math.min(1, (clientX - bounds.left) / bounds.width)
    );

    if (relativeX > 0.58) {
      const amount = (relativeX - 0.58) / 0.42;
      targetFrame.current = Math.round(31 - amount * 28);
    } else if (relativeX < 0.42) {
      const amount = (0.42 - relativeX) / 0.42;
      targetFrame.current = Math.round(40 + amount * 19);
    } else {
      const amount = (relativeX - 0.42) / 0.16;
      targetFrame.current = Math.round(32 + amount * 8);
    }

    if (!animationRunning.current) {
      animationRunning.current = true;
      requestAnimationFrame(animateCharacter);
    }
  };

  // Return to the forward-facing position
  const resetCharacter = () => {
    targetFrame.current = 35;

    if (!animationRunning.current) {
      animationRunning.current = true;
      requestAnimationFrame(animateCharacter);
    }
  };

  const frameNumber = String(frame).padStart(3, "0");

  return (
    <section className="hero-section" id="home">
      <div className="hero-background-shape shape-one"></div>
      <div className="hero-background-shape shape-two"></div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-text">
          <div className="hero-label">
            <Sparkles size={15} />
            <span>WELCOME TO MY CREATIVE SPACE</span>
          </div>

          <h1>
            Hi, I'm <span>Nethara</span>
            <br />
            <span className="hero-second-line">
              A Developer with a Creative Heart
              <Heart className="heading-heart" size={30} />
            </span>
          </h1>

          <p className="hero-description">
            I'm a Computer Science undergraduate who loves
            turning creative ideas into meaningful digital
            experiences. I enjoy building beautiful websites,
            exploring technology, and bringing ideas to life
            through code.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="hero-primary-btn">
              Explore My Work
              <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="hero-secondary-btn">
              Let's Connect ♡
            </a>
          </div>

          <div className="hero-note">
            <span className="note-line"></span>
            <span>Creating, learning & growing every day</span>
          </div>
        </div>

        {/* Interactive cursor-following character */}
        <div
          className="hero-character-area"
          ref={stageRef}
          onPointerMove={(event) => {
            if (event.pointerType !== "touch") {
              moveCharacterToPointer(event.clientX);
            }
          }}
          onPointerLeave={resetCharacter}
          onPointerDown={(event) => {
            if (event.pointerType === "touch") {
              moveCharacterToPointer(event.clientX);
            }
          }}
        >
          <div className="character-circle"></div>

          <div className="character-card">
            <img
              src={`/images/animation/frame_${frameNumber}.webp`}
              alt="Interactive animated character"
              className="hero-character"
              draggable="false"
            />
          </div>

          <div className="floating-decoration decoration-heart">♡</div>
          <div className="floating-decoration decoration-star">✦</div>
          <div className="floating-decoration decoration-sparkle">✧</div>

          <div className="character-caption">
            <span className="caption-dot"></span>
            <span>Move your cursor and say hello!</span>
          </div>
        </div>
      </motion.div>

      <div className="hero-bottom-text">
        <span>SCROLL TO EXPLORE</span>
        <span className="scroll-arrow">↓</span>
      </div>
    </section>
  );
}

export default Hero;
