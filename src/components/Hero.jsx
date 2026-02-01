import { motion } from "framer-motion";
import {
  fadeLeft,
  fadeRight,
  rotateInLeft,
} from "../animations/variants";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen pt-24 bg-white overflow-hidden"
    >
      {/* Background slab */}
      <motion.div
        variants={rotateInLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="absolute top-0 left-0 w-full h-[60%] bg-accent"
      />

      {/* Image */}
      <motion.img
        variants={fadeLeft}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        src="https://tse2.mm.bing.net/th/id/OIP.Wbi7Lh-KoFVpFZbfrO9i6QHaEo?rs=1&pid=ImgDetMain&o=7&rm=3"
        className="relative z-10 w-[55%] ml-6 mt-20 object-cover"
        alt=""
      />

      {/* Content block */}
      <motion.div
        variants={fadeRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        className="absolute right-10 top-40 bg-black text-white p-10 w-[35%]"
      >
        <h6 className="uppercase tracking-wide text-sm mb-2">
          sport club
        </h6>

        <h2 className="text-4xl font-bold mb-4">
          Train for Life
        </h2>

        <p className="text-sm opacity-70 mb-6">
          High-performance training built for real people.
        </p>

        <button className="border border-white px-6 py-2 uppercase tracking-wide">
          Join Now
        </button>
      </motion.div>
    </section>
  );
}
