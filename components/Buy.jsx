import React from "react";
import { motion } from "framer-motion";

const Buy = () => {
  return (
    <>
      <section className="w-full bg-black -mt-[7%] md:-mt-[5%]">
        <div className="w-full container mx-auto px-6 py-20 md:pt-28 xl:pt-36 xl:pb-24 2xl:pt-44 2xl:pb-28">
          <motion.h1
            className="text-white text-4xl md:text-5xl lg:text-6xl italic uppercase mb-10 lg:mb-16 max-lg:text-center font-black"
            initial={{ opacity: 0, y: -50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
          >
            how to buy
          </motion.h1>
          <div className="w-full flex max-lg:flex-col justify-between lg:items-start gap-8 lg:gap-12 mx-auto">
            <motion.div
              className="space-y-10 lg:space-y-12 flex flex-col max-lg:items-center text-center w-full max-w-[450px] max-lg:mx-auto"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <Box
                h1="DOWNLOAD OKX WALLET"
                p="Download OKX Wallet from App Store/Google Play, or add the browser extension. Create or import your wallet account."
                delay={0.4}
              />
              <Box
                h1="ACQUIRE $OKB"
                p="Buy $OKB from an exchange or directly inside your OKX Wallet, and transfer it into your wallet."
                delay={0.6}
              />
              <Box
                h1="SWAP FOR $DOGSHIT"
                p="Go to potatoswap, connect your OKX Wallet, paste our contract address , and swap your $OKB for $BPEPE."
                delay={0.8}
              />
            </motion.div>
            <motion.img
              className="w-full object-contain max-w-[650px] max-lg:mx-auto"
              src="buy.png"
              initial={{ opacity: 0, x: 100, rotate: 10 }}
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

export default Buy;

const Box = ({ h1, p, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
      viewport={{ once: true }}
      className="bg-white flex flex-col items-center gap-2"
    >
      <h1 className="text-lg p-5 font-black italic uppercase md:text-xl lg:text-2xl">
        {h1}
      </h1>
      <div className="w-full h-[25px] skew-y-2 bg-black" />
      <p className="p-5 mt-3 md:text-lg uppercase font-medium italic">{p}</p>
    </motion.div>
  );
};
