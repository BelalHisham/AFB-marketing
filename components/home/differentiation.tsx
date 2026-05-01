"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"

const reasons = [
  {
    title: "Dental-Only Focus",
    description: "We don't work with restaurants, gyms, or retail. 100% of our energy goes into understanding dental patients and what makes them book.",
  },
  {
    title: "Patient Psychology Experts",
    description: "We understand dental anxiety, trust-building, and what makes someone choose one dentist over another. Our messaging speaks their language.",
  },
  {
    title: "Local Domination Strategy",
    description: "We help you become the obvious choice in your area through hyper-local targeting, Google optimization, and community presence building.",
  },
  {
    title: "Measurable Results",
    description: "Every campaign tracks back to patients booked and revenue generated. No vanity metrics just numbers that matter to your practice.",
  },
]

export function Differentiation() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 bg-secondary/30 border-y border-border">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Header */}
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4"
            >
              Why AFB Marketing
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-8"
            >
              Built exclusively for
              <span className="font-serif italic text-primary block"> dental practices</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-lg text-muted-foreground leading-relaxed"
            >
              Generic marketing agencies treat you like just another client. 
              We specialize in dental because we know that&apos;s where we can deliver the biggest impact.
            </motion.p>

            {/* Visual Element */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="hidden lg:block mt-12 p-8 bg-gradient-to-br from-primary to-primary/80 rounded-xl text-primary-foreground shadow-xl shadow-primary/20"
            >
              <p className="text-sm font-medium opacity-70 mb-2">Our Promise</p>
              <p className="text-2xl font-semibold">
                More patients. Stronger brand. Predictable growth.
              </p>
            </motion.div>
          </div>

          {/* Right Column - Reasons */}
          <div className="space-y-6">
            {reasons.map((reason, index) => (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, x: 30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                className="group relative pl-6 border-l-2 border-border hover:border-primary transition-colors duration-200"
              >
                <h3 className="text-xl md:text-2xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                  {reason.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {reason.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
