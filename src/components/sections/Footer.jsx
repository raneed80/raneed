import { motion } from 'framer-motion'

export default function Footer() {
  const skills = ['PYTHON', 'DJANGO', 'REACT', 'POSTGRES', 'REST APIS', 'TAILWIND', 'GIT / BASH']

  const container = {
    offscreen: { opacity: 0 },
    onscreen: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const pillAnim = {
    offscreen: { y: 20, opacity: 0 },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', damping: 20 }
    }
  }

  return (
    <footer className="py-24 px-6 md:px-12 border-t border-white/10 max-w-7xl mx-auto z-10 relative">
      <div className="flex flex-col gap-12">
        <motion.h2
          className="font-heading text-4xl text-left uppercase text-white"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          STACK_&_GEAR
        </motion.h2>

        <motion.div
          className="flex flex-wrap gap-4 mb-16"
          variants={container}
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true }}
        >
          {skills.map((skill) => (
            <motion.div
              key={skill}
              variants={pillAnim}
              className="magnetic px-5 py-3 border border-white/30 rounded-md font-body text-sm tracking-wider uppercase bg-black/50 backdrop-blur-md transition-colors hover:bg-accent hover:text-black hover:border-accent cursor-none select-none"
            >
              {skill}
            </motion.div>
          ))}
        </motion.div>
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center text-center md:text-left text-xs md:text-sm text-neutral-600 tracking-widest font-mono pt-8 border-t border-white/5 uppercase gap-4">
        <p>&copy; {(new Date()).getFullYear()} PYTHON FULL STACK DEVELOPER. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">GITHUB</a>
          <a href='https://www.linkedin.com/in/raneedp' className="hover:text-white transition-colors">LINKEDIN</a>
        </div>
      </div>
    </footer>
  )
}
