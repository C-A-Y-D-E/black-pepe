import React from "react";
import { motion } from "framer-motion";

const Partners = () => {
  return (
    <>
      <section>
        <div className="w-full container mx-auto px-6 py-16">
          <motion.h1
            className="text-4xl md:text-5xl lg:text-6xl font-black italic uppercase mb-10 lg:mb-16 text-center"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            partners
          </motion.h1>
          <div className="w-full grid md:grid-cols-5 place-items-center gap-5 mx-auto">
            <motion.a
              href="/"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <img
                className="w-full object-cover max-w-[150px] md:max-w-[200px] xl:max-w-[200px] rounded-xl"
                src="dexscr.png"
              />
            </motion.a>
            <motion.a
              href="/"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <img
                className="w-full object-cover max-w-[150px] md:max-w-[200px] xl:max-w-[250px]"
                src="dextools.svg"
              />
            </motion.a>
            <motion.a
              href="/"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <img
                className="w-full object-cover max-w-[150px] md:max-w-[200px] xl:max-w-[250px]"
                src="cg.svg"
              />
            </motion.a>
            <motion.a
              href="/"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <img
                className="w-full object-cover max-w-[150px] md:max-w-[200px] xl:max-w-[250px]"
                src="ps.avif"
              />
            </motion.a>
            <motion.a
              href="/"
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <img
                className="w-full object-cover max-w-[150px] md:max-w-[200px] xl:max-w-[250px]"
                src="cmc.png"
              />
            </motion.a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Partners;
