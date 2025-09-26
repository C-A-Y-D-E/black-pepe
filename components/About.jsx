import React from "react";
import { motion } from "framer-motion";

const About = () => {
  return (
    <>
      <section className="w-full bg-black">
        <div className="w-full container mx-auto px-6 py-16 pb-28 md:pb-32">
          <div className="w-full grid lg:grid-cols-2 place-items-center gap-8 lg:gap-12 mx-auto">
            <motion.div
              className="w-full flex flex-col items-start max-lg:items-center gap-6 lg:gap-8 max-lg:text-center"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <motion.h2
                className="py-2 px-7 italic uppercase box"
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                what is black pepe?
              </motion.h2>
              <motion.h1
                className="text-white uppercase text-4xl md:text-5xl lg:text-6xl italic font-black"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                A minimal frog with maximal meme energy.
              </motion.h1>
              <motion.p
                className="text-white uppercase text-lg md:text-xl lg:text-2xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                Black Pepe is a community-driven meme token on X Layer. No
                promises, no roadmaps to nowhere—just art, vibes, and velocity.
                If it makes you smirk, it works.
              </motion.p>
              <motion.div
                className="flex items-center gap-5"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <motion.a
                  href="/"
                  whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    className="w-full object-cover max-w-[50px]"
                    src="x.png"
                  />
                </motion.a>
                <motion.a
                  href="/"
                  whileHover={{ scale: 1.1, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.95 }}
                >
                  <img
                    className="w-full object-cover max-w-[50px]"
                    src="tele.png"
                  />
                </motion.a>
              </motion.div>
            </motion.div>
            <motion.img
              className="w-full object-cover max-w-[550px] lg:ml-auto"
              src="about.png"
              initial={{ opacity: 0, x: 100, rotate: -10 }}
              whileInView={{ opacity: 1, x: 0, rotate: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
