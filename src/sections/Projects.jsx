import React, { useState } from 'react';
import { myProjects } from '../constants';
import Project from '../components/Project';
import { motion, useMotionValue, useSpring } from 'framer-motion';

const Projects = () => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, { stiffness: 50, damping: 10 });
  const springY = useSpring(y, { stiffness: 50, damping: 10 });

  const [preview, setPreview] = useState(null);

  const handleMouseMove = (e) => {
    x.set(e.clientX + 20);
    y.set(e.clientY + 20);
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      className='relative c-space section-spacing'
    >
      <h2 className='text-heading'>My Selected Projects</h2>

      <div className='bg-gradient-to-r from-transparent via-neutral-700 to-transparent mt-12 h-[1px] w-full' />

      {myProjects.map((project) => (
        <Project
          key={project.id}
          title={project.title}
          description={project.description}
          subDescription={project.subDescription}
          href={project.href}
          image={project.image}
          tags={project.tags}
          setPreview={setPreview}
        />
      ))}

      {preview && (
        <motion.img
          src={preview}
          alt="preview"
          className='fixed top-0 left-0 z-50 object-cover h-56 w-80 rounded-lg shadow-lg pointer-events-none'
          style={{ x: springX, y: springY }}
        />
      )}
    </section>
  );
};

export default Projects;
