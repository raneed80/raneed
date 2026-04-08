import { motion } from 'framer-motion'

export default function Resume() {
  const container = {
    offscreen: { opacity: 0 },
    onscreen: {
      opacity: 1,
      transition: {
        staggerChildren: 0.25
      }
    }
  }

  const cardAnim = {
    offscreen: { y: 150, opacity: 0, rotateZ: 0 },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 1.2,
        ease: [0.76, 0.0, 0.24, 1.0]
      }
    }
  }

  return (
    <section className="min-h-[100vh] py-32 px-6 relative max-w-6xl mx-auto flex flex-col justify-center" id="resume">
      <div className="overflow-hidden mb-24 md:mb-32">
        <motion.h2
          className="font-heading text-[clamp(3rem,8vw,7rem)] text-transparent text-stroke text-center uppercase leading-[0.8] drop-shadow-[0_0_15px_rgba(255,255,255,0.05)]"
          initial={{ y: "100%", rotateZ: -2 }}
          whileInView={{ y: "0%", rotateZ: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.2, ease: [0.76, 0.0, 0.24, 1.0] }}
        >
          BACKGROUND
        </motion.h2>
      </div>

      <motion.div
        className="flex flex-col md:flex-row justify-center items-center md:items-start gap-12 relative"
        variants={container}
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: true, amount: 0.2 }}
      >
        {/* Education Receipt (Yellow) */}
        <motion.div
          className="magnetic w-[340px] p-8 font-mono uppercase bg-accent text-black border-2 border-black z-20 brutalist-shadow"
          variants={cardAnim}
          whileHover={{ scale: 1.03, rotate: 0, y: -10 }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{ rotate: -3 }}
        >
          <div className="text-center mb-10 border-b-2 border-dashed border-black pb-6">
            <h3 className="text-2xl font-bold mb-2 tracking-widest font-heading">EDUCATION</h3>
            <p className="text-sm font-semibold">STATUS: VERIFIED</p>
          </div>

          <div className="flex flex-col gap-6 mb-8 font-bold text-lg">
            <div className="flex justify-between items-center group">
              <span className="text-black/50 group-hover:text-black transition-colors">LVL</span>
              <span className="text-right">+2 Higher Sec.</span>
            </div>
            {/* <div className="flex justify-between items-center group">
              <span className="text-black/50 group-hover:text-black transition-colors">SYS</span>
              <span className="text-right">Self Taught Eng.</span>
            </div> */}
          </div>

          <div className="mt-12 text-center font-bold border-t-2 border-dashed border-black pt-6">
            <p className="tracking-widest capitalize font-sans text-sm font-bold">DRIVEN BY PROJECTS.</p>
            <svg className="w-full h-12 mt-6 opacity-80" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path stroke="black" strokeWidth="2.5" d="M10,0 v20 M14,0 v20 M20,0 v20 M24,0 v20 M26,0 v20 M32,0 v20 M34,0 v20 M40,0 v20 M48,0 v20 M52,0 v20 M56,0 v20 M64,0 v20 M68,0 v20 M70,0 v20 M76,0 v20 M82,0 v20 M84,0 v20 M90,0 v20 M92,0 v20" />
            </svg>
          </div>
        </motion.div>

        {/* Skills Stack Receipt (White/Gray) */}
        <motion.div
          className="magnetic w-[340px] p-8 font-mono uppercase bg-[#141414] text-neutral-200 border border-neutral-800 z-10 md:mt-32 drop-shadow-[20px_20px_30px_rgba(0,0,0,0.8)] crumpled-bg"
          variants={cardAnim}
          whileHover={{ scale: 1.03, rotate: 0, y: -10, backgroundColor: "#111" }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
          style={{ rotate: 5 }}
        >
          <div className="text-center mb-10 border-b border-dashed border-neutral-600 pb-6 relative">
            <h3 className="text-2xl font-bold mb-2 text-white font-heading tracking-widest">CORE_SKILLS</h3>
            <p className="text-sm font-medium text-neutral-400">DATABASE: LOADED</p>
          </div>

          <div className="text-center my-6 tracking-[0.3em] text-neutral-700">----------------</div>

          <div className="flex flex-col gap-6 mb-6 font-bold text-base">
            <div className="flex justify-between items-center border-b border-neutral-800 pb-4 hover:pl-2 transition-all cursor-crosshair">
              <span className="text-white">Python / Django</span>
              <span className="text-neutral-500 font-medium tracking-wider">BACKEND</span>
            </div>
            <div className="flex justify-between items-center border-b border-neutral-800 pb-4 hover:pl-2 transition-all cursor-crosshair">
              <span className="text-white">REST APIs</span>
              <span className="text-neutral-500 font-medium tracking-wider">ARCH</span>
            </div>
            <div className="flex justify-between items-center hover:pl-2 transition-all cursor-crosshair">
              <span className="text-white">React / JS</span>
              <span className="text-neutral-500 font-medium tracking-wider">FRONTEND</span>
            </div>
          </div>

          <div className="text-center my-6 tracking-[0.3em] text-neutral-700">----------------</div>

          <div className="mt-8 text-center font-bold border-t border-dashed border-neutral-600 pt-6 text-white">
            <p className="mb-3 tracking-widest text-accent drop-shadow-[0_0_5px_rgba(255,215,0,0.4)]">CREATIVE EXTRAS:</p>
            <p className="text-neutral-400 font-sans text-xs capitalize tracking-widest font-bold">Video & Photo Editing</p>
            <p className="text-neutral-400 font-sans text-xs capitalize tracking-widest font-bold"> Video & Photo shooting </p>
            <svg className="w-full h-12 mt-6 opacity-30 mix-blend-screen" viewBox="0 0 100 20" preserveAspectRatio="none">
              <path stroke="white" strokeWidth="2" d="M10,0 v20 M14,0 v20 M18,0 v20 M24,0 v20 M26,0 v20 M32,0 v20 M38,0 v20 M40,0 v20 M48,0 v20 M50,0 v20 M56,0 v20 M60,0 v20 M68,0 v20 M70,0 v20 M78,0 v20 M82,0 v20 M84,0 v20 M90,0 v20 M96,0 v20" />
            </svg>
          </div>
        </motion.div>

      </motion.div>
    </section>
  )
}
