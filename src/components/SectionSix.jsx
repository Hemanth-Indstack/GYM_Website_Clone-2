import { motion } from "framer-motion";
import { fadeUp, fadeLeft } from "../animations/variants";

export default function SectionSix() {
  return (
    <section
      id="contact"
      className="relative bg-cover bg-center py-32 overflow-hidden"
      style={{
        backgroundImage:
          "url(https://images.unsplash.com/photo-1550345332-09e3ac987658)",
      }}
    >
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/70" />

      <div className="relative max-w-7xl mx-auto px-6">
        {/* PURPLE SLAB + IMAGE */}
        <motion.div
          variants={fadeLeft}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="absolute left-6 top-10 w-[40%] h-[80%] bg-purple-500 hidden lg:block overflow-hidden"
        >
          {/* Image inside slab */}
          <img
            src="https://wallpaperaccess.com/full/834258.jpg"
            alt="Gym training"
            className="w-full h-full object-cover opacity-90 mix-blend-multiply"
          />
        </motion.div>

        {/* FORM BLOCK */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="relative bg-white p-12 max-w-xl ml-auto"
        >
          <h2 className="text-3xl font-semibold mb-8 text-center">
            Contact Us
          </h2>

          <form className="space-y-6">
            <input
              type="text"
              placeholder="Name"
              className="w-full bg-gray-100 p-3"
            />

            <input
              type="email"
              placeholder="Email"
              className="w-full bg-gray-100 p-3"
            />

            <input
              type="tel"
              placeholder="Phone"
              className="w-full bg-gray-100 p-3"
            />

            <textarea
              placeholder="Message"
              rows="4"
              className="w-full bg-gray-100 p-3"
            />

            <button
              type="submit"
              className="bg-black text-white px-6 py-2 uppercase tracking-wide text-sm"
            >
              Submit
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
