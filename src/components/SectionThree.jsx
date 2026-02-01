import { motion } from "framer-motion";
import { scaleIn, fadeUp } from "../animations/variants";

const images = [
  {
    title: "Fitness",
    url: "https://images.unsplash.com/photo-1554284126-aa88f22d8b74",
  },
  {
    title: "Group Classes",
    url: "https://tse3.mm.bing.net/th/id/OIP.ddp5DBbrW0FhUeSiqm-uggHaE8?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Pilates",
    url: "https://images.unsplash.com/photo-1594381898411-846e7d193883",
  },
  {
    title: "Yoga",
    url: "https://cdn.shopify.com/s/files/1/0521/1337/5425/files/Hot_Yoga_480x480.png?v=1687292768",
  },
  {
    title: "Cardio Barre",
    url: "https://tse2.mm.bing.net/th/id/OIP.WIzsuJLVEJzc26XP5FQj5wHaFj?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
  {
    title: "Zumba",
    url: "https://tse2.mm.bing.net/th/id/OIP.D7pvEKceD3q4x5G_k2b2XQHaEK?rs=1&pid=ImgDetMain&o=7&rm=3",
  },
];

export default function SectionThree() {
  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.h2
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-4xl font-semibold text-center mb-6"
        >
          Take a Look Inside
        </motion.h2>

        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-center max-w-2xl mx-auto mb-16 text-gray-600"
        >
          Discover our training spaces, group programs, and wellness classes
          designed to elevate your fitness journey.
        </motion.p>

        {/* Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {images.map((item, i) => (
            <motion.div
              key={i}
              variants={scaleIn}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1 }}
              className="relative rounded-xl overflow-hidden"
            >
              <img
                src={item.url}
                alt={item.title}
                className="w-full h-[420px] object-cover"
              />

              {/* Overlay Label */}
              <div className="absolute bottom-0 left-0 right-0 bg-white/90 py-4">
                <h6 className="text-center text-sm tracking-wide uppercase">
                  {item.title}
                </h6>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
