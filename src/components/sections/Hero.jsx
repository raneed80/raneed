import { motion } from 'framer-motion'
import { Asterisk, ArrowDownRight } from 'lucide-react'

export default function Hero() {
  const container = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.1
      }
    }
  }

  const charAnim = {
    hidden: { y: "100%", opacity: 0 },
    visible: {
      y: "0%",
      opacity: 1,
      transition: {
        duration: 1.0,
        ease: [0.76, 0.0, 0.24, 1.0]
      }
    }
  }

  const fadeUp = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 1.2, ease: [0.25, 1, 0.5, 1] }
    }
  }

  const line1 = "PYTHON"
  const line2 = "FULL STACK"
  const line3 = "DEVELOPER"

  return (
    <section className="relative h-screen flex flex-col justify-center px-6 md:px-12 max-w-[1400px] mx-auto w-full z-10" id="home">

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="flex flex-col items-start w-full relative pt-20"
      >
        {/* Massive Staggered Headline */}
        <div className="flex flex-col uppercase font-heading text-[clamp(3.5rem,10vw,10rem)] leading-[0.8] tracking-tighter select-none w-full">

          {/* First Line */}
          <div className="overflow-hidden pb-2 md:pb-4 flex ml-[2%] md:ml-[5%] brutalist-shadow text-white">
            {line1.split('').map((char, index) => (
              <motion.span key={index} variants={charAnim} className="inline-block origin-bottom-left">
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </div>

          {/* Second Line */}
          <div className="overflow-hidden pb-2 md:pb-4 flex ml-[5%] md:ml-[10%] text-transparent text-stroke drop-shadow-[0_0_20px_rgba(255,255,255,0.05)]">
            {line2.split('').map((char, index) => (
              <motion.span key={index} variants={charAnim} className="inline-block origin-bottom-left">
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </div>

          {/* Third Line */}
          <div className="overflow-hidden pb-4 md:pb-8 flex ml-[10%] md:ml-[15%] text-accent drop-shadow-[0_0_10px_rgba(255,215,0,0.2)]">
            {line3.split('').map((char, index) => (
              <motion.span key={index} variants={charAnim} className="inline-block origin-bottom-left">
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
          </div>
        </div>

        {/* Floating Subheader block placed asymmetrically */}
        <motion.div
          variants={fadeUp}
          className="absolute bottom-[10%] left-6 md:left-[10%] flex flex-col gap-4 max-w-sm"
        >
          <div className="flex items-center gap-3">
            <ArrowDownRight size={24} className="text-accent" />
            <p className="font-body text-sm md:text-base text-neutral-400 leading-relaxed font-light">
              Engineering scalable backend architectures, designing robust REST APIs, and building modern dynamic web interfaces.
            </p>
          </div>
          <div className="flex items-center gap-3 font-mono text-xs tracking-[0.2em] uppercase text-neutral-500 mt-2">
            <span>DJANGO</span>
            <Asterisk size={14} className="text-accent" />
            <span>REACT</span>
            <Asterisk size={14} className="text-accent" />
            <span>REST APIs</span>
          </div>
        </motion.div>

      </motion.div>

      {/* Minimal Scroll Indicator */}
      <motion.div
        className="absolute bottom-8 right-6 md:right-12 flex flex-col items-center gap-3 opacity-50"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 1.5, duration: 1 }}
      >
        <span className="font-mono text-[10px] tracking-widest" style={{ writingMode: 'vertical-rl' }}>SCROLL</span>
        <motion.div
          className="w-[1px] h-12 bg-white origin-top"
          animate={{ scaleY: [0, 1, 0], y: [0, 20, 20] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

    </section>
  )
}
