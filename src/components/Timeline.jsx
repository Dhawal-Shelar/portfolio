import { motion, useScroll, useTransform } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

export const Timeline = ({ data = [] }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      setHeight(ref.current.offsetHeight);
    }
  }, [data]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div ref={containerRef} className="c-space section-spacing">
      <h2 className="text-heading">Experiences and Certificates</h2>

      <div ref={ref} className="relative max-w-7xl">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-10 md:pt-40 md:gap-10"
          >
            {/* LEFT SIDE */}
            <div className="sticky top-40 z-40 flex flex-col self-start max-w-xs md:w-[40%]">
              <div className="flex flex-col gap-2 md:pl-20 text-xl md:text-3xl font-bold text-neutral-300">
                <h3>{item.date}</h3>
                <h3 className="text-neutral-400">{item.title}</h3>
                <h3 className="text-neutral-500">{item.job}</h3>
              </div>
            </div>

            {/* RIGHT SIDE (CONTENT ONLY) */}
            <div className="relative w-full pl-10 pr-4">
              {Array.isArray(item.contents) &&
                item.contents.map((text, idx) => (
                  <p
                    key={idx}
                    className="mb-3 font-normal text-neutral-400 leading-relaxed"
                  >
                    {text}
                  </p>
                ))}
            </div>
          </div>
        ))}

        {/* LINE */}
        <div
          style={{ height: `${height}px` }}
          className="absolute left-4 top-0 w-[2px] bg-gradient-to-b from-transparent via-neutral-700 to-transparent"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute top-0 w-[2px] rounded-full bg-gradient-to-t from-purple-500 via-blue-500 to-transparent"
          />
        </div>
      </div>
    </div>
  );
};

