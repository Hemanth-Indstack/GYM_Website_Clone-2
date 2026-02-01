import { motion } from "framer-motion";
import { fadeLeft, fadeRight } from "../animations/variants";

export default function SectionFour() {
  return (
    <section
      className="relative bg-fixed bg-center bg-cover py-32 text-white"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1546484959-fb28a8c1f38c)",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* LEFT COLUMN */}
          <motion.div
            variants={fadeLeft}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <h3 className="text-3xl font-semibold mb-6">
              About Us
            </h3>

            <p className="font-semibold mb-6 max-w-md">
              We believe fitness should be accessible, challenging, and
              sustainable for real people.
            </p>

            <p className="text-sm leading-relaxed opacity-90 max-w-lg">
              Our training philosophy focuses on building strength,
              flexibility, and endurance through structured programs.
              Every session is designed to help you move better, feel
              stronger, and live healthier — without shortcuts or trends.
            </p>
          </motion.div>

          {/* RIGHT COLUMN */}
          <motion.div
            variants={fadeRight}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <p className="text-sm leading-relaxed opacity-90 mb-8 max-w-lg">
              Our coaches work closely with members to understand individual
              goals and limitations. From beginners to athletes, we tailor
              training methods that encourage consistency and progress.
            </p>

            <button className="border border-white px-6 py-2 uppercase tracking-wide text-sm">
              Learn More
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
