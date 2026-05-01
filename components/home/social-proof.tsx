"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"

const testimonials = [
  {
    quote: "AFB completely transformed how we get new patients. We went from struggling to fill our schedule to having a 3-week waitlist for new patient appointments.",
    author: "Dr. Hajar Youssef",
    company: "General dentist",
    location: "Sharjah, UAE",
    result: "+280% New Patients",
  },
  {
    quote: "They actually understand dental. The strategies they implemented speak directly to patients in a way that builds trust. Our online presence has never been stronger.",
    author: "Dr. Raeyaan Siddiqui",
    company: "General dentist",
    location: "Dublin, Ireland",
    result: "3.2x ROI",
  },
  {
    quote: "The automation systems they set up are a game-changer. We never miss a follow-up, and our recall rates have doubled. It's like having an extra team member.",
    author: "Dr. Emily Watson",
    company: "General dentist",
    location: "Seattle, WA",
    result: "2x Recall Rate",
  },
]

const stats = [
  { value: "10-30+", label: "Monthly Patients" },
  { value: "2x-5x", label: "Return on Ads" },
  { value: "50%", label: "Booking Growth" },
  { value: "94%", label: "Client Retention" },
]

export function SocialProof() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [activeTestimonial, setActiveTestimonial] = useState(0)

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 bg-background overflow-hidden">
      {/* Stats Row */}
      <div className="px-6 md:px-12 mb-20 md:mb-24 max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center md:text-left"
            >
              <span className="block text-4xl md:text-5xl lg:text-6xl font-bold gradient-text mb-2">
                {stat.value}
              </span>
              <span className="text-sm text-muted-foreground">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Section Header */}
      <div className="px-6 md:px-12 mb-12 md:mb-16 max-w-7xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full text-sm font-medium text-accent mb-4"
        >
          Client Results
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
        >
          Dentists who
          <span className="font-serif italic text-primary"> trust us</span>
        </motion.h2>
      </div>

      {/* Testimonials */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.author}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
              onMouseEnter={() => setActiveTestimonial(index)}
              className={`group relative p-8 md:p-10 bg-card rounded-xl border transition-all duration-200 ${
                activeTestimonial === index 
                  ? "border-primary shadow-xl shadow-primary/10" 
                  : "border-border hover:border-primary/30"
              }`}
            >
              {/* Result Badge */}
              <span className="absolute top-4 right-4 px-3 py-1 text-xs font-medium bg-accent/10 rounded-full text-accent">
                {testimonial.result}
              </span>

              {/* Quote */}
              <blockquote className="text-lg text-foreground leading-relaxed mb-8 mt-4">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>

              {/* Author */}
              <div className="border-t border-border pt-6">
                <p className="font-semibold text-foreground">{testimonial.author}</p>
                <p className="text-sm text-primary">{testimonial.company}</p>
                <p className="text-xs text-muted-foreground mt-1">{testimonial.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
