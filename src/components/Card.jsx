import React from 'react'
import { motion } from 'framer-motion'

function Card({ style, text, image, containerRef }) {
  // If image exists AND text is empty → show image card
  if (image && !text) {
    return (
      <motion.div className="absolute w-15 cursor-grab" style={style}>
        <motion.img
          src={image}
          alt="Card Image"
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.05 }}
          drag
          dragConstraints={containerRef}
          dragElastic={1}
        />
      </motion.div>
    );
  }

  // Otherwise → show text card
  return (
    <motion.div
      className="absolute px-1 py-4 text-xl text-center rounded-full ring ring-gray-700 font-extraLight bg-storm w-[12rem] cursor-grab"
      style={style}
      whileHover={{scale : 1.05}}
      drag
      dragConstraints={containerRef}
      dragElastic={2}
    >
      {text}
    </motion.div>
  );
}

export default Card;
