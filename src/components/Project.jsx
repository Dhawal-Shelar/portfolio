import React, { useState } from 'react';
import ProjectDetails from './ProjectDetails';

const Project = ({
  title,
  description,
  subDescription,
  href,
  image,
  tags,
  setPreview
}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div
        className='flex flex-wrap items-center py-10 justify-between'
        onMouseEnter={() => setPreview(image)}
        onMouseLeave={() => setPreview(null)}
      >
        <div>
          <p className='text-2xl'>{title}</p>

          <div className='flex gap-5 mt-2 text-sand'>
            {tags.map((tag, index) => (
              <span key={tag.id || index}>{tag.name}</span>
            ))}
          </div>
        </div>

        <button
          onClick={() => setIsOpen(true)}
          className='flex items-center gap-1 cursor-pointer hover-animation'
        >
          Read More
          <img src="/public/assets/arrow-right.svg" alt="arrow" />
        </button>
      </div>

      <div className='bg-gradient-to-r from-transparent via-neutral-700 to-transparent h-[1px] w-full' />

      {isOpen && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          href={href}
          image={image}
          tags={tags}
          closeModal={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Project;
