import { motion } from "framer-motion";
import { rotateInRight, fadeLeft } from "../animations/variants";

export default function SectionFive() {
  return (
    <section className="relative bg-white py-32 overflow-hidden">
      {/* Vertical background slab */}
      <motion.div
        variants={rotateInRight}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="absolute left-1/2 top-0 h-full w-[35%] bg-accent"
      />

      <div className="relative max-w-7xl mx-auto px-6 flex flex-col lg:flex-row gap-16">
        {/* Text block */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="bg-white p-12 w-full lg:w-[45%] shadow-sm"
        >
          <h3 className="text-3xl font-semibold mb-6">
            Our Story
          </h3>

          <p className="mb-6 leading-relaxed">
            Our club was founded with a simple idea: training should empower
            people, not intimidate them. We focus on consistency, discipline,
            and long-term results.
          </p>

          <p className="text-sm opacity-80 mb-8">
            Over the years, we’ve built a community that values movement,
            progress, and support. Every member’s journey matters.
          </p>

          <button className="border border-black px-6 py-2 uppercase tracking-wide text-sm">
            Learn More
          </button>
        </motion.div>

        {/* Image */}
        <motion.img
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          src="https://images.unsplash.com/photo-1558611848-73f7eb4001a1"
          alt=""
          className="w-full lg:w-[55%] object-cover"
        />
      </div>
    </section>
  );
}
