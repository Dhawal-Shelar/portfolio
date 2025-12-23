import React from "react";
import { motion, AnimatePresence } from "framer-motion";

const ResumeDownload = () => {
  const [downloading, setDownloading] = React.useState(false);

  const handleClick = () => {
    setDownloading(true);
    setTimeout(() => setDownloading(false), 1500);
  };

  return (
    <a
      href="/myResume.pdf"
      download="Dhawal_Shelar_Resume.pdf"
      onClick={handleClick}
      className="relative px-1 py-5 text-sm text-center rounded-full font-extralight bg-primary w-[12rem] cursor-pointer overflow-hidden inline-block"
    >
      <AnimatePresence mode="wait">
        {downloading ? (
          <motion.div
            key="downloading"
            className="flex items-center justify-center gap-2"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/5290/5290058.png"
              className="w-5 invert"
              alt="done"
            />
            Downloading...
          </motion.div>
        ) : (
          <motion.div
            key="download"
            className="flex items-center justify-center gap-2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/724/724933.png"
              className="w-5 invert"
              alt="download"
            />
            Download Resume
          </motion.div>
        )}
      </AnimatePresence>
    </a>
  );
};

export default ResumeDownload;
