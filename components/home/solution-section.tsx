"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const steps = [
  {
    number: "01",
    title: "Attract",
    subtitle: "Get Found by Local Patients",
    description: "We create scroll-stopping social content and hyper-targeted ads that reach people in your area actively looking for dental services.",
    highlight: "Social Media & Local Ads",
    color: "bg-primary",
  },
  {
    number: "02",
    title: "Convert",
    subtitle: "Turn Clicks into Appointments",
    description: "Our campaigns are designed to book chairs. We use proven dental messaging, automated follow-ups, and booking systems that work 24/7.",
    highlight: "Automation & Lead Nurture",
    color: "bg-accent",
  },
  {
    number: "03",
    title: "Retain",
    subtitle: "Build a Practice Patients Love",
    description: "We help you become the go-to dentist in your area through reputation management, recall systems, and brand authority building.",
    highlight: "Brand & Retention",
    color: "bg-primary",
  },
]

export function SolutionSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 bg-background overflow-hidden">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start gap-8 mb-16 md:mb-20">
          <div className="max-w-2xl">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4"
            >
              Our Approach
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
            >
              A proven system to 
              <span className="font-serif italic text-primary"> fill your chairs</span>
            </motion.h2>
          </div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-md text-muted-foreground leading-relaxed md:pt-8"
          >
            No complicated strategies or marketing jargon. Just a simple 3-step approach that dental practices use to predictably grow their patient base.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden lg:block absolute left-[4rem] top-0 bottom-0 w-px bg-gradient-to-b from-primary via-accent to-primary" />

          <div className="space-y-8 lg:space-y-0">
            {steps.map((step, index) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
                className="relative lg:grid lg:grid-cols-12 lg:gap-12 lg:items-start lg:py-12 group"
              >
                {/* Number */}
                <div className="lg:col-span-2 flex items-center gap-4 mb-6 lg:mb-0">
                  <span className={`relative z-10 w-12 h-12 flex items-center justify-center ${step.color} rounded-full text-sm font-bold text-white shadow-lg`}>
                    {step.number}
                  </span>
                  <span className="lg:hidden text-2xl font-semibold text-foreground">{step.title}</span>
                </div>

                {/* Content */}
                <div className="lg:col-span-10 lg:grid lg:grid-cols-10 lg:gap-8 lg:items-start">
                  <div className="lg:col-span-3 mb-4 lg:mb-0">
                    <h3 className="hidden lg:block text-2xl font-semibold text-foreground group-hover:text-primary transition-colors duration-200 mb-2">
                      {step.title}
                    </h3>
                    <p className="text-sm font-medium text-accent">
                      {step.subtitle}
                    </p>
                  </div>
                  <div className="lg:col-span-5">
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      {step.description}
                    </p>
                    <span className="inline-block px-4 py-2 text-xs font-medium bg-secondary text-secondary-foreground rounded-full">
                      {step.highlight}
                    </span>
                  </div>
                </div>

                {/* Divider for mobile */}
                <div className="lg:hidden mt-8 h-px bg-border" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
