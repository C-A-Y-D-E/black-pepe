import React from "react";
import { motion } from "framer-motion";
import Piechart from "./Piechart";

const Token = () => {
  return (
    <>
      <section className="w-full skew-y-2 bg-white mt-[-4%] md:mt-[-2%] relative z-50">
        <div className="w-full container mx-auto px-6 py-16 pb-28 md:pb-32 -skew-y-2">
          <motion.h1
            className="text-center mb-10 text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold italic font-black"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            TOKENOMICS
          </motion.h1>
          <div className="w-full grid lg:grid-cols-2 place-items-center gap-4 lg:gap-12 mx-auto">
            <motion.div
              className="space-y-6 w-full max-lg:text-center"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <motion.div
                className="-space-y-7"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <h1 className="uppercase text-5xl md:text-6xl font-black font-extrabold text-black/10 italic">
                  name
                </h1>
                <h3 className="text-black font-extrabold text-lg md:text-xl lg:text-2xl uppercase">
                  black pepe
                </h3>
              </motion.div>
              <motion.div
                className="-space-y-7"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <h1 className="uppercase text-5xl md:text-6xl font-black text-black/10 italic">
                  symbol
                </h1>
                <h3 className="text-black font-extrabold text-lg md:text-xl lg:text-2xl uppercase">
                  bpepe
                </h3>
              </motion.div>
              <motion.div
                className="-space-y-7"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <h1 className="uppercase text-5xl md:text-6xl font-black text-black/10 italic">
                  supply
                </h1>
                <h3 className="text-black font-extrabold text-lg md:text-xl lg:text-2xl uppercase">
                  420,690,000
                </h3>
              </motion.div>
              <motion.div
                className="-space-y-7"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.7, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <h1 className="uppercase text-5xl md:text-6xl font-black text-black/10 italic">
                  tax
                </h1>
                <h3 className="text-black font-extrabold text-lg md:text-xl lg:text-2xl uppercase">
                  4%
                </h3>
              </motion.div>
              <motion.div
                className="-space-y-7"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <h1 className="uppercase text-5xl md:text-6xl font-black text-black/10 italic">
                  liquidity
                </h1>
                <h3 className="text-black font-extrabold text-lg md:text-xl lg:text-2xl uppercase">
                  locked for 1 year
                </h3>
              </motion.div>
              <motion.div
                className="-space-y-7"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.9, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                <h1 className="uppercase text-5xl md:text-6xl font-black text-black/10 italic">
                  contract
                </h1>
                <h3 className="text-black font-extrabold text-lg md:text-xl lg:text-2xl uppercase">
                  0xc0FFee...0000000
                </h3>
              </motion.div>
            </motion.div>
            <Piechart />
          </div>
        </div>
      </section>
    </>
  );
};

export default Token;
