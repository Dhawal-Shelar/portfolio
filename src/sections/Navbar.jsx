import React, { useState } from 'react';
import { motion } from 'motion/react';

function Navigation() {
  return (
    <ul className="nav-ul flex flex-col sm:flex-row gap-4 sm:gap-8">
      <li><a className="nav-link" href="#home">Home</a></li>
      <li><a className="nav-link" href="#about">About</a></li>
      <li><a className="nav-link" href="#work">Work</a></li>
      <li><a className="nav-link" href="#contact">Contact</a></li>
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed inset-x-0 z-20 w-full backdrop-blur-lg bg-primary/40">
      <div className="mx-auto c-space max-w-7xl">
        <div className="flex items-center justify-between py-2 sm:py-0">


          <a 
            className="text-xl font-bold transition-colours text-neutral-400 hover:text-white"
            href="/"
          >
            Dhawal Shelar
          </a>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="flex cursor-pointer text-neutral-400 hover:text-white sm:hidden"
          >
            <img 
              src={isOpen ? "public/assets/close.svg" : "public/assets/menu.svg"} 
              className="w-6 h-6" 
              alt="menu"
            />
          </button>


          <nav className="hidden sm:flex">
            <Navigation />
          </nav>
        </div>

        {/* Mobile Navigation (Animated) */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, x:0, y: 0 }}
            style={{maxHeight:'100vh'}}
            transition={{ duration: 1}}
            className="block overflow-hidden text-center sm:hidden py-4"
          >
            <Navigation />
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default Navbar;
