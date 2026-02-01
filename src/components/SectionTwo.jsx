import { motion } from "framer-motion";
import { fadeUp } from "../animations/variants";

export default function SectionTwo() {
  const items = [
    "Build a strong base for a healthy lifestyle",
    "Lose weight, build body confidence, and improve your posture",
    "Create a custom fitness plan to crush your goals faster",
  ];

  return (
    <section
      id="inside"
      className="bg-white py-24"
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="space-y-12">
          {items.map((text, i) => (
            <motion.div
              key={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.2 }}
              className="border-b-4 border-purple-400 pb-6"
            >
              <h4 className="text-2xl font-medium max-w-3xl">
                {text}
              </h4>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
