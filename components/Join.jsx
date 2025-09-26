import React from "react";
import { motion } from "framer-motion";

const Join = () => {
  return (
    <>
      <section className="bg-[#131412] w-full">
        <div className="w-full container mx-auto px-6 pt-16">
          <motion.h1
            className="text-white text-4xl md:text-5xl lg:text-6xl font-black italic uppercase mb-10 lg:mb-16 text-center"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            JOIN US
          </motion.h1>
          <motion.div
            className="relative w-full"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            <motion.img
              className="w-full object-cover mx-auto max-w-[500px]"
              src="join.png"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
              viewport={{ once: true }}
            />
            <motion.a
              className="absolute bottom-[16%] left-[11%] md:left-[23%] lg:left-[28%] xl:left-[34%] 2xl:left-[37%]"
              href="/"
              initial={{ opacity: 0, x: -50, scale: 0.8 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              whileHover={{
                scale: 1.2,
                rotate: 10,
                transition: { duration: 0.2 },
              }}
              whileTap={{ scale: 0.9 }}
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 0.6,
                delay: 0.6,
                ease: "easeOut",
                y: {
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                },
              }}
              viewport={{ once: true }}
            >
              <img
                className="w-full max-w-[60px] md:max-w-[100px] object-cover"
                src="tele.png"
              />
            </motion.a>
            <motion.a
              className="absolute bottom-[16%] right-[11%] md:right-[23%] lg:right-[28%] xl:right-[34%] 2xl:right-[37%]"
              href="/"
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              whileHover={{
                scale: 1.2,
                rotate: -10,
                transition: { duration: 0.2 },
              }}
              whileTap={{ scale: 0.9 }}
              animate={{
                y: [0, -15, 0],
              }}
              transition={{
                duration: 0.6,
                delay: 0.8,
                ease: "easeOut",
                y: {
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1,
                },
              }}
              viewport={{ once: true }}
            >
              <img
                className="w-full max-w-[60px] md:max-w-[100px] object-cover"
                src="x.png"
              />
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default Join;
