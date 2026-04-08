import { motion } from 'framer-motion'
import { image } from 'framer-motion/client';
import { Github, ExternalLink, CheckCircle2 } from 'lucide-react'

export default function Projects() {
  const container = {
    offscreen: { opacity: 0 },
    onscreen: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15
      }
    }
  }

  const cardAnim = {
    offscreen: { y: 50, opacity: 0 },
    onscreen: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: [0.25, 1, 0.5, 1]
      }
    }
  }

  const projects = [
    {
      id: 1,
      title: "My Token – Digital Queue System",
      desc: "A backend system design for a digital queue management startup, focusing on scalable architecture and efficient API planning for handling real-time queue sessions.",
      stack: ["Python", "Django", "REST API", "System Design"],
      features: [
        "Designed complete backend architecture and system flow",
        "Planned API endpoints for queue booking and management",
        "Implemented logic for digital token generation and tracking",
        "Focused on scalability and real-time queue handling"
      ],
      github: "https://github.com/yourname/mytoken",
      demo: "",
      image: "/mytoken.png"

    },
    {
      id: 2,
      title: "Employee Management REST API",
      desc: "A secure and scalable RESTful API built using Django REST Framework to manage employee data with authentication and efficient data handling.",
      stack: ["Python", "Django REST Framework", "JWT Authentication"],
      features: [
        "Developed full CRUD API endpoints for employee management",
        "Implemented JWT-based authentication for secure access",
        "Designed serializers for optimized data processing",
        "Built scalable backend architecture with clean API structure"
      ],
      github: "https://github.com/yourname/employee-api",
      demo: "",
      image: "/employee.png"
    },
    {
      id: 3,
      title: "Library & Student Management System",
      desc: "A web-based management system to handle library and student records with role-based authentication and CRUD functionality.",
      stack: ["Python", "Django", "HTML", "CSS"],
      features: [
        "Implemented role-based login system (Admin & User)",
        "Admin can add, update, and delete records",
        "Users can view student and library data",
        "Built backend using Django ORM with simple UI interface"
      ],
      github: "https://github.com/yourname/library-system",
      demo: "",
      image: "/library.png"
    }
  ];

  return (
    <section className="min-h-screen py-24 px-6 md:px-12 max-w-[1200px] mx-auto z-10 relative" id="projects">
      <div className="mb-16">
        <motion.h2
          className="font-heading text-4xl md:text-6xl text-white uppercase tracking-tighter"
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          Featured <span className="text-accent">Projects</span>
        </motion.h2>
        <p className="font-body text-neutral-400 mt-4 max-w-xl">
          A selection of production-grade backends, REST APIs, and full-stack applications built throughout my career.
        </p>
      </div>

      <motion.div
        className="flex flex-col gap-12"
        variants={container}
        initial="offscreen"
        whileInView="onscreen"
        viewport={{ once: true, amount: 0.1 }}
      >
        {projects.map((project) => (
          <motion.div
            key={project.id}
            className="group flex flex-col md:flex-row gap-8 brutalist-shadow bg-[#0f0f0f] border border-neutral-800 p-6 md:p-8"
            variants={cardAnim}
          >
            {/* Image Container */}
            <div className="w-full md:w-[40%] h-64 border border-neutral-800 overflow-hidden relative rounded-sm">
              <div className="absolute inset-0 bg-accent/10 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 mix-blend-overlay pointer-events-none" />
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-[20%] transition-all duration-500 scale-105 group-hover:scale-100"
              />
            </div>

            {/* Content */}
            <div className="w-full md:w-[60%] flex flex-col">
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-heading text-2xl tracking-widest text-white uppercase group-hover:text-accent transition-colors">
                  {project.title}
                </h3>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.stack.map(tech => (
                  <span key={tech} className="text-xs font-mono border border-neutral-700 bg-neutral-900 px-3 py-1 text-accent">
                    {tech}
                  </span>
                ))}
              </div>

              <p className="text-neutral-300 font-body mb-6 leading-relaxed flex-grow">
                {project.desc}
              </p>

              {/* Key Features */}
              <div className="mb-8">
                <h4 className="text-white font-mono text-sm tracking-widest mb-3 border-b border-neutral-800 pb-2">KEY_FEATURES</h4>
                <ul className="flex flex-col gap-2">
                  {project.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm text-neutral-400 font-body">
                      <CheckCircle2 size={16} className="text-accent mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Links */}
              <div className="flex items-center gap-6 mt-auto border-t border-neutral-800 pt-6">
                {project.github && (
                  <a href={project.github} className="flex items-center gap-2 font-mono text-sm tracking-widest text-white hover:text-accent transition-colors cursor-none">
                    <Github size={18} /> GITHUB
                  </a>
                )}
                {project.demo && (
                  <a href={project.demo} className="flex items-center gap-2 font-mono text-sm tracking-widest text-white hover:text-accent transition-colors cursor-none">
                    <ExternalLink size={18} /> LIVE_DEMO
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
