"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import Link from "next/link"

const services = [
  {
    id: "01",
    title: "Social Media Management",
    description: "We handle your entire dental social presence educational content, before/afters, team spotlights, and patient testimonials that build trust and attract new patients.",
    features: ["Content Strategy", "Daily Posting", "Community Management", "Reputation Building"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
      </svg>
    ),
  },
  {
    id: "02",
    title: "Paid Advertising",
    description: "Hyper-targeted Facebook, Instagram, and Google ads that reach people in your area actively searching for dental services. Every dollar tracked, every lead measured.",
    features: ["Meta & Google Ads", "Local Targeting", "Lead Tracking", "ROI Reporting"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
      </svg>
    ),
  },
  {
    id: "03",
    title: "Branding & Automation",
    description: "From visual identity to automated patient follow-ups. We build systems that make your practice memorable and keep your schedule full without you lifting a finger.",
    features: ["Brand Strategy", "Visual Identity", "Automated Follow-ups", "Booking Systems"],
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
  },
]

export function ServicesPreview() {
  const containerRef = useRef<HTMLDivElement>(null)
  const isInView = useInView(containerRef, { once: true, margin: "-100px" })
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  return (
    <section ref={containerRef} className="relative py-24 md:py-32 bg-secondary/30 border-y border-border">
      {/* Section Header */}
      <div className="px-6 md:px-12 mb-16 md:mb-20 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4"
            >
              What We Do
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight"
            >
              Marketing solutions for
              <span className="font-serif italic text-primary"> dental practices</span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-md text-muted-foreground leading-relaxed"
          >
            We focus on three things that move the needle for dental clinics: 
            social media, paid advertising, and automation. That&apos;s it. No fluff, just patients.
          </motion.p>
        </div>
      </div>

      {/* Services List */}
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
            onMouseEnter={() => setHoveredIndex(index)}
            onMouseLeave={() => setHoveredIndex(null)}
            className="group border-t border-border last:border-b py-10 md:py-12"
          >
            <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 lg:gap-12">
              {/* Number & Icon */}
              <div className="flex items-center gap-4">
                <span className="text-xs font-mono text-accent">{service.id}</span>
                <span className="text-primary">{service.icon}</span>
              </div>

              {/* Title & Description */}
              <div className="flex-1 lg:max-w-xl">
                <h3 className="text-2xl md:text-3xl font-semibold text-foreground group-hover:text-primary transition-colors duration-200 mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </div>

              {/* Features */}
              <div className="flex flex-wrap gap-2 lg:max-w-xs lg:justify-end">
                {service.features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs px-3 py-1.5 bg-background rounded-full border border-border text-muted-foreground group-hover:border-primary/30 group-hover:bg-primary/5 transition-colors duration-200"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="px-6 md:px-12 mt-12 max-w-7xl mx-auto"
      >
        <Link
          href="/services"
          className="inline-flex items-center gap-3 text-sm font-medium text-primary hover:text-accent transition-colors duration-200 group"
        >
          <span>Explore all services</span>
          <span className="w-6 h-px bg-primary group-hover:bg-accent group-hover:w-10 transition-all duration-200" />
        </Link>
      </motion.div>
    </section>
  )
}
