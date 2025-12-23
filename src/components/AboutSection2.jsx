import React from 'react'
import Card from './Card'
import { useRef } from 'react'
import { Globe } from './Globe';
import CopyEmail from './CopyEmail';
import ResumeDownload from './ResumeDownload';
import { Frameworks } from './Frameworks';

// import { rotate } from 'maath/dist/declarations/src/buffer'

const AboutSection2 = () => {
  const grid2Container = useRef();
  return (
    <div>
      <div className='grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12'>
        {/* Grid Items */}
      <div className='flex items-end grid-default-color grid-1'>
        <img src="public/assets/coding-pov.png" 
        className='absolute scale-[1.75] right-[5rem] -top-[1rem] md:left-50 md:inset-y-10 lg:scale-[2.5]' />
        <div className='z-10'>
        <p className='headtext'>Python Django and REST Framework</p>
        <p className='subtext'>Django is a powerful Python framework for building secure, fast, and scalable web applications using the MVT architecture.</p>
        <div className= 'absolute inset-x-0 pointer-events-none-bottom-4 h-1/2 bg-gradient-to-t from-indigo' />
        </div>
      </div>
      <div ref={grid2Container} className='grid-default-color grid-2'>
        <div className='flex items-center justify-center w-full h-full'>
          <p className='flex items-end text-5xl text-gray-500'>
            KODE IS KRAFT
          </p>
          <Card
          style={{rotate: '75deg', top: '30%', left: '20%'}}
          text={'Grasp'}
          containerRef={grid2Container}
          />
          <Card
          style={{rotate: '-30deg', top: '60%', left: '45%'}}  
          text={'Design Principle'}
          containerRef={grid2Container}
          />
          <Card
          style={{rotate: '90deg', top: '30%', left: '70%'}}  
          text={'Generation Z'}
          containerRef={grid2Container}
          />
          <Card  
          style={{rotate: '-45deg', top: '55%', left: '0%'}}
          text={'Think Like God'}
          containerRef={grid2Container}
          />
          <Card  
          style={{rotate: '75deg', top: '10%', left: '30%'}}
          text={'More to Make'}
          containerRef={grid2Container}
          />

          <Card  
          style={{rotate: '12deg', top: '10%', left: '10%'}}
          image={'public/assets/logos/Python-Symbol.png'}
          containerRef={grid2Container}
          />

          <Card
          style={{rotate: '15deg', top: '30%', left: '10%'}}
          image={'public/assets/logos/html5.svg'}
          containerRef={grid2Container}
          />
  
          <Card
          style={{rotate: '10deg', top: '30%', left: '60%'}}
          image={'public/assets/logos/css3.svg'}
          containerRef={grid2Container}
          />
        </div>
      </div>
      <div className='grid-black-color grid-3 h-[30rem] relative'>
        <p className='headtext'>
          Time Zone
        </p>
        <p className='subtext'>
          I am on mars right now!
          <br></br>
          But you can find me
          <br></br>
          <p className='tw-bold font-extraLight text-2xl'>Here!</p>
        </p>
        <div>
          <figure className='absolute left-[30%] top-[10%]'>
            <Globe />
          </figure>
        </div>
      </div>

      <div className='grid-special-color grid-4'>
        <div className='flex flex-col items-center justify-center gap-4 size-full'>
          <p className='text-center headtext'>Want to get connected?</p>
          <CopyEmail />
          <ResumeDownload />
        </div>

      </div>
<div className="grid-default-color grid-5 md:col-span-6 relative">
  
  <div className="flex flex-col md:flex-row items-center justify-between h-full gap-10 px-6">

    {/* Left text */}
    <div className="z-10 w-full md:w-1/2 text-center md:text-left">
      <p className="headtext">Tech Stack</p>
      <p className="subtext mt-3">
        I specialize in a variety of languages, frameworks, and tools which allow me to make robust and scalable applications.
      </p>
    </div>

    {/* Right frameworks */}
    <div className="w-full md:w-1/2 flex items-center justify-center">
      <Frameworks />
    </div>

  </div>

</div>

      </div>
    </div>
  )
}

export default AboutSection2
