import React from 'react'
import { motion, AnimatePresence } from "motion/react"

const CopyEmail = () => {
  const [copied, setCopied] = React.useState(false);
  const email = "dhavalshelar20dec@gmail.com";

  const copyToClipboard = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={copyToClipboard}
      className='relative px-1 py-5 text-sm text-center rounded-full font-extralight bg-primary w-[12rem] cursor-pointer overflow-hidden'
    >
      <AnimatePresence mode="wait">
        {copied ? (
          <motion.p
            key="copied"
            className='flex items-center justify-center gap-2'
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.1, ease: "easeInOut" }}
          >
            <img src="public/assets/copy-done.svg" className='w-5' alt="email done" />
            Email Has Been Coppied
          </motion.p>
        ) : (
          <motion.p
            key="normal"
            className='flex items-center justify-center gap-2'
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
          >
            <img src="public/assets/copy.svg" className='w-5' alt="copy icon" />
            Copy My Email
          </motion.p>
        )}
      </AnimatePresence>
    </button>
  );
};

export default CopyEmail;
