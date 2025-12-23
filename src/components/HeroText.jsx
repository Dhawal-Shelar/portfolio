import { FlipWords } from "./flipwords"
import {motion} from "motion/react";
const HeroText = () => {
  const variants = {
    hidden: { opacity: 0, x: -50 },
    visible: { opacity: 1, x: 0 },
  }
  return (
    <motion.div className="z-10 mt-20 text-center md:mt-49 md:text-left rounded-3xl bg-clip-text">
      {/*Desktop View*/}
      <motion.div className="flex-col hidden md:flex c-space">
      
        <motion.h1 className="text-4xl font-medium"
      initial={variants.hidden}
      animate={variants.visible}
      transition={{delay:1}}>
          Hi I am Dhawal 
        </motion.h1>
        <motion.div className="flex flex-col items-start">
          <motion.p className="text-5xl font-medium text-neutral-300"
      initial={variants.hidden}
      animate={variants.visible}
      transition={{delay:1.2}}>A Python Developer <br/>
          Dedicated For Crafting Websites With Excellence</motion.p>
          
        </motion.div>
        <motion.p className="text-4xl font-medium text-neutral-300"
        initial={variants.hidden}
        animate={variants.visible}
        transition={{delay:1.8}}>Fine Developer Solutions</motion.p>
        <FlipWords words={["CREATE", "RETRIEVE", "UPDATE", "DELETE"]} className="text-8xl font-medium text-neutral-300"
      initial={variants.hidden}
      animate={variants.visible}
      transition={{delay:1.5}} /> 
      </motion.div>
      {/*Mobile View*/}
      <motion.div className="flex flex-col space-y-6 md:hidden">
        <motion.p className="text-4xl font-medium"
      initial={variants.hidden}
      animate={variants.visible}
      transition={{delay:1}}>Hi I am Dhawal</motion.p>
        <motion.div>
          <motion.p className="text-5xl font-black text-neutral-300"
      initial={variants.hidden}
      animate={variants.visible}
      transition={{delay:1.2}}>Building</motion.p>

          <motion.p className='text-4xl font-black text-neutral-300'
      initial={variants.hidden}
      animate={variants.visible}
      transition={{delay:1.8}}>Dev Solutions</motion.p>
      <FlipWords words={["CREATE", "RETRIEVE", "UPDATE","DELETE"]} className="text-7xl font-bold text-white text-neutral-300"
      initial={variants.hidden}
      animate={variants.visible}
      transition={{delay:1.5}} />
        </motion.div>
      </motion.div>
    </motion.div>
  )
}

export default HeroText
