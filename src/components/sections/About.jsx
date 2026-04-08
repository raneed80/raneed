import { motion } from 'framer-motion'
import { Github, Linkedin, Instagram, Mail } from "lucide-react";

export default function About() {

  const scrollUpInit = {
    offscreen: { y: 150, opacity: 0, rotateZ: 2 },
    onscreen: {
      y: 0,
      opacity: 1,
      rotateZ: 0,
      transition: {
        duration: 1.2,
        ease: [0.76, 0.0, 0.24, 1.0]
      }
    }
  }

  const textReveal = {
    offscreen: { y: "100%" },
    onscreen: {
      y: "0%",
      transition: { duration: 1.2, ease: [0.76, 0.0, 0.24, 1.0] }
    }
  }

  return (
    <section className="min-h-screen py-32 px-6 md:px-12 max-w-7xl mx-auto flex items-center" id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 lg:gap-32 items-center w-full">

        {/* Left: Polaroid */}
        <motion.div
          className="relative w-fit mx-auto lg:ml-0"
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.3 }}
          variants={scrollUpInit}
        >
          <motion.div
            className="animate-float-medium bg-[#f5f5f5] p-5 pb-20 border-2 border-neutral-800 transform -rotate-3 transition-transform duration-700 hover:rotate-0 hover:scale-[1.03] drop-shadow-[15px_15px_0px_#FFD700]"
          >
            <div className="magnetic overflow-hidden border border-neutral-300 relative group cursor-none">
              <div className="absolute inset-0 bg-accent/20 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay pointer-events-none" />
              <img
                src="reni.jpg"
                alt="Developer Profile"
                className="w-full max-w-[450px] aspect-[4/5] object-cover grayscale contrast-125 group-hover:grayscale-[50%] group-hover:contrast-100 transition-all duration-700 pointer-events-none scale-105 group-hover:scale-100"
              />
            </div>
            <div className="absolute bottom-6 left-10 text-neutral-900 script-font text-3xl">
              Code is poetry.
            </div>
          </motion.div>

          {/* Floating Accents */}
          <div className="absolute -top-[30px] -right-[30px] z-10 text-accent magnetic drop-shadow-[0_0_15px_rgba(255,215,0,0.6)]">
            <svg width="64" height="64" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z" />
            </svg>
          </div>
        </motion.div>

        {/* Right: Bio */}
        <motion.div
          className="flex flex-col gap-10"
          initial="offscreen"
          whileInView="onscreen"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.2 }}
        >
          <div className="overflow-hidden pb-4">
            <motion.h2
              className="font-heading text-[clamp(4rem,10vw,8rem)] leading-[0.85] text-transparent text-stroke uppercase drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]"
              variants={textReveal}
            >
              ABOUT ME
            </motion.h2>
          </div>

          <div className="text-neutral-300 text-xl md:text-2xl leading-[1.7] max-w-xl font-body font-light tracking-wide">
            <div className="overflow-hidden mb-6">
              <motion.p variants={textReveal} className="inline-block">
                I am a <strong className="text-white font-semibold">Python Full Stack Developer</strong> focused on building robust backends and seamless user interfaces.
              </motion.p>
            </div>
            <div className="overflow-hidden mb-6">
              <motion.p variants={textReveal} className="inline-block text-neutral-400">
                My core expertise lies in crafting scalable APIs using <span className="text-accent italic">Django</span> and binding them to highly interactive <span className="text-accent italic">React</span> frontends.
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.p variants={textReveal} className="inline-block text-neutral-600 text-lg">
                Beyond pure software engineering, I bring a sharp creative edge through mobile typography, video editing, and photography—ensuring the applications I build aren't just functional, but visually commanding.
              </motion.p>
            </div>
          </div>

          {/* Links Row */}
          <motion.div
            className="flex flex-wrap gap-5 mt-4"
            variants={scrollUpInit}
          >
            {[
              { name: 'GITHUB', url: 'https://github.com/yourusername', icon: <Github size={18} /> },
              { name: 'LINKEDIN', url: 'https://www.linkedin.com/in/raneedp', icon: <Linkedin size={18} /> },
              { name: 'INSTAGRAM', url: 'https://www.instagram.com/raneedd._', icon: <Instagram size={18} /> },
              { name: 'EMAIL', url: 'mailto:yourmail@gmail.com', icon: <Mail size={18} /> }
            ].map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="magnetic flex items-center gap-2 border border-foreground/30 rounded-full px-6 py-3 text-sm font-bold uppercase tracking-[0.15em] hover:bg-foreground hover:text-background transition-all duration-300 hover:scale-105"
              >
                {link.icon}
                {link.name}
              </a>
            ))}
          </motion.div>
        </motion.div>

      </div>
    </section>
  )
}
