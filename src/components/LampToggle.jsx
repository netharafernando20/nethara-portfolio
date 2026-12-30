
import { useRef, useState } from "react";
import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { Lightbulb } from "lucide-react";
import "./LampToggle.css";

function LampToggle({ isDark, onToggle }) {
  const [isDragging, setIsDragging] = useState(false);
  const startY = useRef(0);
  const pullY = useMotionValue(0);
  const cordHeight = useTransform(pullY, (value) => 65 + value);

  const handlePointerDown = (event) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    startY.current = event.clientY;
    setIsDragging(true);
  };

  const handlePointerMove = (event) => {
    if (!isDragging) return;

    const distance = Math.max(
      0,
      Math.min(100, event.clientY - startY.current)
    );

    pullY.set(distance);
  };

  const handlePointerUp = () => {
    if (!isDragging) return;

    setIsDragging(false);

    const pulledEnough = pullY.get() > 55;

    animate(pullY, 0, {
      type: "spring",
      stiffness: 260,
      damping: 18
    });

    if (pulledEnough) {
      onToggle();
    }
  };

  return (
    <div className="lamp-control">
      <div className={`lamp-glow ${isDark ? "glow-off" : "glow-on"}`} />

      <motion.div
        className="lamp-shade"
        animate={{
          rotate: isDragging ? 3 : 0,
          y: isDragging ? -2 : 0
        }}
        transition={{ type: "spring", stiffness: 200 }}
      >
        <div className="lamp-shade-top" />
        <div className="lamp-shade-body" />
        <div className="lamp-bulb">
          <Lightbulb
            size={24}
            strokeWidth={1.6}
            fill={isDark ? "transparent" : "#ffe9a6"}
          />
        </div>
      </motion.div>

      <div className="lamp-cord">
        <motion.div
  className="lamp-pull-line"
  style={{ height: cordHeight }}
/>
        <motion.div
          className="lamp-pull-handle"
          style={{ y: pullY }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          whileHover={{ scale: 1.12 }}
          whileTap={{ scale: 0.95 }}
        >
          <span />
        </motion.div>
      </div>

      <div className="lamp-hint">
        {isDark ? "Pull to turn on" : "Pull to turn off"}
      </div>
    </div>
  );
}

export default LampToggle;
