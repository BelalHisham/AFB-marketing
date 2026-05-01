"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const painPoints = [
  {
    icon: "01",
    title: "Empty Chairs",
    description: "Your schedule has gaps. Some days are packed, others leave you wondering where all the patients went.",
  },
  {
    icon: "02",
    title: "Referral Dependency",
    description: "You rely on word-of-mouth, but it's unpredictable. You need a consistent flow of new patients you can count on.",
  },
  {
    icon: "03",
    title: "Invisible Online",
    description: "The corporate dental chains dominate Google and social media while your practice struggles to be found.",
  },
  {
    icon: "04",
    title: "Wasted Marketing Budget",
    description: "You've tried agencies before they don't understand dental. Generic campaigns burned budget without filling chairs.",
  },
]

export function ProblemSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 bg-card border-y border-border overflow-hidden">
      {/* Background Text */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none">
        <span className="text-[12vw] font-bold text-primary/5 leading-none tracking-tighter whitespace-nowrap">
          SOUND FAMILIAR?
        </span>
      </div>

      <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="max-w-3xl mb-16 md:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full text-sm font-medium text-accent mb-4"
          >
            The Challenge
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
          >
            Running a dental practice is hard enough
            <span className="font-serif italic text-primary"> without marketing headaches</span>
          </motion.h2>
        </div>

        {/* Pain Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {painPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="group relative p-8 bg-background rounded-xl border border-border hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-200"
            >
              <span className="text-xs font-mono text-accent mb-4 block">{point.icon}</span>
              <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors duration-200">
                {point.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Transition Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-16 md:mt-20 text-center"
        >
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
            You went to dental school to help patients, not to become a marketing expert. 
            <span className="text-primary font-medium"> That&apos;s exactly why we exist.</span>
          </p>
        </motion.div>
      </div>
    </section>
  )
}
