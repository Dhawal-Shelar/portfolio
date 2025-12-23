import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

export const Marquee = ({
  children,
  vertical = false,
  reverse = false,
  pauseOnHover = false,
  className = "",
}) => {
  const controls = useAnimation();
  const [paused, setPaused] = useState(false);

  const axis = vertical ? "y" : "x";
  const from = reverse ? "-50%" : "0%";
  const to = reverse ? "0%" : "-50%";

  const startAnimation = () => {
    controls.start({
      [axis]: [from, to],
      transition: {
        repeat: Infinity,
        ease: "linear",
        duration: 20,
      },
    });
  };

  const stopAnimation = () => {
    controls.stop();
  };

  useEffect(() => {
    startAnimation();
  }, []);

  return (
    <div
      onMouseEnter={() => {
        if (pauseOnHover) {
          stopAnimation();
          setPaused(true);
        }
      }}
      onMouseLeave={() => {
        if (pauseOnHover) {
          startAnimation();
          setPaused(false);
        }
      }}
      className={`relative overflow-hidden ${className}`}
    >
      <motion.div
        animate={controls}
        className={`flex ${
          vertical ? "flex-col" : "flex-row"
        } gap-4`}
      >
        {[children, children].map((group, i) => (
          <React.Fragment key={i}>
            {React.Children.map(group, (child) =>
              React.isValidElement(child)
                ? React.cloneElement(child, { paused })
                : child
            )}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
};
