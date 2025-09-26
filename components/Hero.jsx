import Marquee from "react-fast-marquee";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <>
      <section className="w-full relative overflow-hidden">
        <motion.h1
          className="uppercase italic text-black/20 text-5xl md:text-7xl lg:text-8xl xl:text-[160px] text-center mt-[-5%] font-black"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Black pepe
        </motion.h1>
        <div className="w-full container mx-auto px-6 max-lg:mt-10">
          <div className="w-full grid lg:grid-cols-2 place-items-center lg:place-items-start gap-8 mx-auto">
            <motion.div
              className="w-full space-y-5 max-lg:text-center lg:space-y-8 lg:pt-16"
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <motion.h1
                className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl italic uppercase font-black"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                Dark drip. <br />
                Light speed. <br />
                Chain vibes.
              </motion.h1>
              <motion.p
                className="md:text-lg xl:text-xl uppercase"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                The slickest frog on X Layer—born for memes, built for culture.
              </motion.p>
              <motion.a
                className="inline-block uppercase py-2 px-6 lg:px-8 bg-black rounded-full text-white md:text-lg lg:text-xl italic font-black shadow-[inset_1px_1px_20px_10px_rgba(255,255,255,0.20)]"
                href="/"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.95 }}
                transition={{ duration: 0.5, delay: 0.8, ease: "easeOut" }}
                viewport={{ once: true }}
              >
                buy pepe
              </motion.a>
            </motion.div>
            <div className="w-full relative">
              <motion.img
                className="w-full object-cover max-w-[75px] md:max-w-[120px] absolute top-[5%]"
                src="coinOne.png"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                animate={{ y: [0, -15, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.5, ease: "easeOut" },
                  y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
                }}
                viewport={{ once: true }}
              />
              <motion.img
                className="w-full object-cover max-w-[55px] md:max-w-[90px] absolute top-[40%] right-[-5%]"
                src="coinTwo.png"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                animate={{ y: [0, 15, 0] }}
                transition={{
                  opacity: { duration: 0.8, delay: 0.7, ease: "easeOut" },
                  y: {
                    duration: 2.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5,
                  },
                }}
                viewport={{ once: true }}
              />
              <motion.img
                className="w-full object-cover max-w-[650px] max-lg:mx-auto relative z-40"
                src="hero.png"
                initial={{ opacity: 0, x: 100, rotate: 10 }}
                whileInView={{ opacity: 1, x: 0, rotate: 0 }}
                transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
                viewport={{ once: true }}
              />
            </div>
          </div>
        </div>

        <motion.div
          className="w-[200vw] bg-black py-3 max-md:rotate-[-12deg] rotate-[-6deg] absolute max-xl:bottom-20 bottom-20 xl:bottom-28 left-1/2 -translate-x-1/2 z-20 shadow-[inset_1px_1px_20px_10px_rgba(255,255,255,0.20)]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Marquee>
            <div className=" flex items-center whitespace-nowrap">
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
            </div>
          </Marquee>
        </motion.div>
        <motion.div
          className="w-[200vw] bg-black py-3 max-md:rotate-[12deg] rotate-[6deg] absolute max-xl:bottom-20 bottom-20 xl:bottom-28 left-1/2 ml-[-2%] -translate-x-1/2 z-10 shadow-[inset_1px_1px_20px_10px_rgba(255,255,255,0.20)]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          <Marquee direction="right">
            <div className=" flex items-center whitespace-nowrap">
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
              <Text />
            </div>
          </Marquee>
        </motion.div>
      </section>
    </>
  );
};

export default Hero;

const Text = () => {
  return (
    <h2 className="text-white uppercase font-bold tracking-widest text-lg md:text-xl lg:text-2xl xl:text-3xl mx-5">
      black pepe
    </h2>
  );
};
