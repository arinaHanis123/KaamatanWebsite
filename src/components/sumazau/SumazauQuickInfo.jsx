import { FaMapMarkerAlt, FaMusic, FaPeopleArrows, FaLeaf } from 'react-icons/fa'
import { motion } from 'framer-motion'

const infos = [
  {
    title: 'Origin',
    description: 'Sabah, Malaysia',
    icon: <FaMapMarkerAlt size={40} />,
  },
  {
    title: 'Music',
    description: 'Traditional Gong',
    icon: <FaMusic size={40} />,
  },
  {
    title: 'Purpose',
    description: 'Welcoming & Celebration',
    icon: <FaPeopleArrows size={40} />,
  },
  {
    title: 'Festival',
    description: 'Kaamatan',
    icon: <FaLeaf size={40} />,
  },
]

export default function SumazauQuickInfo() {
  return (
    <section className="bg-base-200 py-20">
      <div className="mx-auto max-w-7xl px-6">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="mb-16 text-center text-5xl font-bold"
        >
          Quick Information
        </motion.h2>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {infos.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              viewport={{ once: true }}
            >
              <div className="card bg-base-100 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl">
                <div className="card-body items-center text-center">
                  <div className="mb-4 text-warning">{item.icon}</div>
                  <h2 className="card-title text-2xl">{item.title}</h2>
                  <p className="text-gray-500">{item.description}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
