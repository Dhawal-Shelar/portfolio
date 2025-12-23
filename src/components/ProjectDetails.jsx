import React from 'react';
import { motion } from 'motion/react';

const ProjectDetails = ({
  title,
  description,
  subDescription,
  href,
  image,
  tags,
  closeModal
}) => {
  return (
    <div className='fixed inset-0 z-50 flex items-center justify-center w-full h-full overflow-hidden backdrop-blur-sm'>
      <motion.div className='relative max-w-2xl w-full border shadow-sm rounded-2xl bg-gradient-to-l from-midnight to-navy border-white/10' initial={{opacity:0,scale:0.5}}
      animate={{opacity:1,scale:1}}
      transition={{duration:0.2}}>
        
        {/* Close Button */}
        <button
          onClick={closeModal}
          className='absolute top-5 right-5 p-2 rounded-sm bg-midnight hover:bg-gray-500'
        >
          <img src="/public/assets/close.svg" alt="close" className='w-6 h-6' />
        </button>

        {/* Image */}
        <img src={image} alt={title} className='w-full rounded-t-2xl' />

        {/* Content */}
        <div className='p-5'>
          <h5 className='mb-2 text-2xl font-bold text-white'>{title}</h5>

          <p className='mb-3 font-normal text-neutral-400'>{description}</p>

          {subDescription.map((subDesc, index) => (
            <p
              key={index}
              className='mb-3 font-normal text-neutral-400'
            >
              {subDesc}
            </p>
          ))}

          <div className='flex items-center justify-between mt-4'>
            <div className='flex gap-3'>
              {tags.map((tag) => (
                <img
                  key={tag.id}
                  src={tag.path}
                  alt={tag.name}
                  className='w-6 h-6 hover-animation'
                />
              ))}
            </div>

            <a
              href="https://www.vkkfoods.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium hover-animation cursor-pointer"
            >
              View Project
              <img src="/public/assets/arrow-up.svg" className='size-4' alt="arrow" href="https://www.vkkfoods.com" />
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default ProjectDetails;
