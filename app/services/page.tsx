"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const services = [
  {
    id: "01",
    title: "Social Media Management",
    tagline: "Build trust before patients ever walk in the door.",
    description: "We create and manage content that showcases your expertise and personality. From educational posts to before/afters and team spotlights, we craft a social presence that attracts new patients and keeps existing ones engaged.",
    deliverables: ["Content Strategy & Calendar", "Custom Graphics & Videos", "Before/After Showcases", "Team & Culture Content", "Patient Testimonial Posts", "Monthly Performance Reports"],
    results: [
      { value: "2.8x", label: "Average engagement increase" },
      { value: "40%", label: "More new patient inquiries" },
    ],
    approach: "We start by understanding your practice personality and ideal patient. Then we create a content mix that educates, builds trust, and positions you as the go-to dentist in your area.",
  },
  {
    id: "02",
    title: "Paid Advertising",
    tagline: "Fill your schedule with high-value patients.",
    description: "Hyper-targeted Meta and Google campaigns designed to reach people actively searching for dental services in your area. We focus on high-value procedures and new patient acquisition with every dollar tracked.",
    deliverables: ["Campaign Strategy & Setup", "Custom Ad Creative", "Landing Page Design", "Lead Tracking & Follow-up", "A/B Testing & Optimization", "Weekly Performance Calls"],
    results: [
      { value: "$38", label: "Average cost per new patient lead" },
      { value: "4.8x", label: "Average return on ad spend" },
    ],
    approach: "We target high-intent local patients people searching for dentists, cosmetic procedures, or emergency care. Every campaign is optimized for chair fills, not just clicks.",
  },
  {
    id: "03",
    title: "Branding & Automation",
    tagline: "Stand out and never miss a follow-up.",
    description: "From visual identity to automated patient communication, we build systems that make your practice memorable and keep your schedule full without you lifting a finger. Set it and watch it work.",
    deliverables: ["Brand Strategy & Positioning", "Visual Identity System", "Automated Follow-up Sequences", "Recall & Reactivation Systems", "Review Request Automation", "Booking System Integration"],
    results: [
      { value: "2x", label: "Recall appointment rate" },
      { value: "60%", label: "More 5-star reviews" },
    ],
    approach: "We dig deep into what makes your practice special, then build a brand and systems that communicate it at every touchpoint from first impression to long-term retention.",
  },
]

const process = [
  { 
    number: "01", 
    title: "Discovery Call", 
    description: "30 minutes to understand your practice, patient demographics, and growth goals.",
    detail: "Free, no-pressure conversation"
  },
  { 
    number: "02", 
    title: "Practice Audit", 
    description: "We analyze your current marketing, online presence, and competitive landscape.",
    detail: "Detailed insights within 5 days"
  },
  { 
    number: "03", 
    title: "Custom Strategy", 
    description: "A tailored growth plan built specifically for your dental practice.",
    detail: "Clear roadmap with expected results"
  },
  { 
    number: "04", 
    title: "Launch & Optimize", 
    description: "We execute the strategy and continuously improve based on patient data.",
    detail: "Ongoing refinement and reporting"
  },
]

export default function ServicesPage() {
  return (
    <main className="relative">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-end pb-16 pt-40 bg-gradient-to-br from-secondary/50 via-background to-background">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 grid grid-cols-12 pointer-events-none">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="border-r border-primary/10 last:border-r-0" />
            ))}
          </div>
        </div>

        <div className="relative z-10 px-6 md:px-12 w-full max-w-7xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary mb-6"
          >
            Our Services
          </motion.span>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="md:col-span-8 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Growth
              <br />
              <span className="font-serif italic text-primary">services</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:col-span-4 text-lg text-muted-foreground leading-relaxed"
            >
              Three focused services designed to fill your chairs. Nothing more, nothing less.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Services Detail */}
      <ServicesDetail />

      {/* Process Section */}
      <ProcessSection />

      {/* Pricing Philosophy */}
      <PricingPhilosophy />

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </main>
  )
}

function ServicesDetail() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-20 md:py-32 bg-card border-y border-border">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        {services.map((service, index) => (
          <motion.div
            key={service.id}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            className="border-t border-border first:border-t-0"
          >
            <button
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
              className="w-full py-8 md:py-10 flex flex-col md:flex-row md:items-center justify-between gap-4 text-left group"
            >
              <div className="flex items-baseline gap-6 md:gap-10">
                <span className="text-xs font-mono text-accent">{service.id}</span>
                <div>
                  <h3 className="text-2xl md:text-4xl font-semibold tracking-tight text-foreground group-hover:text-primary transition-colors duration-200">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 hidden md:block">{service.tagline}</p>
                </div>
              </div>

              <motion.span
                animate={{ rotate: openIndex === index ? 45 : 0 }}
                transition={{ duration: 0.2 }}
                className="text-2xl text-primary group-hover:text-accent transition-colors duration-200"
              >
                +
              </motion.span>
            </button>

            <motion.div
              initial={false}
              animate={{
                height: openIndex === index ? "auto" : 0,
                opacity: openIndex === index ? 1 : 0,
              }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="overflow-hidden"
            >
              <div className="pb-10 grid grid-cols-1 md:grid-cols-12 gap-8">
                {/* Description */}
                <div className="md:col-span-5 md:col-start-2">
                  <p className="text-lg text-foreground leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.approach}
                  </p>
                </div>

                {/* Deliverables & Results */}
                <div className="md:col-span-4 md:col-start-8">
                  {/* Results */}
                  <div className="mb-8">
                    <h4 className="text-sm font-medium text-accent mb-4">
                      Typical Results
                    </h4>
                    <div className="grid grid-cols-2 gap-4">
                      {service.results.map((result) => (
                        <div key={result.label} className="border-l-2 border-primary pl-4">
                          <span className="block text-2xl font-bold text-foreground">{result.value}</span>
                          <span className="text-xs text-muted-foreground">{result.label}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Deliverables */}
                  <h4 className="text-sm font-medium text-muted-foreground mb-4">
                    What&apos;s Included
                  </h4>
                  <ul className="grid grid-cols-1 gap-2">
                    {service.deliverables.map((item) => (
                      <li key={item} className="text-sm text-foreground flex items-center gap-3">
                        <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

function ProcessSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-background">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <motion.span
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4"
        >
          How We Work
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-foreground mb-16 md:mb-20"
        >
          Simple <span className="font-serif italic text-primary">process,</span> real results
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {process.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="relative"
            >
              {/* Connector Line */}
              {index < process.length - 1 && (
                <div className="hidden md:block absolute top-6 left-full w-full h-px bg-gradient-to-r from-primary to-accent" />
              )}
              
              <span className="text-6xl md:text-7xl font-bold text-primary/20 mb-4 block">
                {step.number}
              </span>
              <h3 className="text-xl font-semibold text-foreground mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed mb-2">
                {step.description}
              </p>
              <span className="text-xs text-accent">{step.detail}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PricingPhilosophy() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-secondary/30 border-y border-border">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-5">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4"
            >
              Pricing
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-foreground mb-6"
            >
              Transparent <span className="font-serif italic text-primary">&</span> fair
            </motion.h2>
          </div>

          <div className="md:col-span-6 md:col-start-7">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 text-muted-foreground leading-relaxed"
            >
              <p className="text-lg text-foreground">
                We don&apos;t believe in long contracts or hidden fees.
              </p>
              <p>
                Our pricing is straightforward: a monthly retainer based on the services you need and the size of your practice. Most dental clients invest between $2,500-$7,500/month for comprehensive growth services.
              </p>
              <p>
                We also offer standalone branding projects for practices looking for a one-time brand refresh without ongoing management.
              </p>
              <div className="pt-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 text-primary hover:text-accent transition-colors duration-200"
                >
                  <span>Get a custom quote for your practice</span>
                  <span>→</span>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function CTASection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
      
      <div className="relative z-10 px-6 md:px-12 max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-balance"
        >
          Ready to fill your chairs?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-xl mx-auto text-primary-foreground/70 mb-10"
        >
          Book a free strategy call and get a custom growth plan for your practice.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Link
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-all duration-200 shadow-lg shadow-accent/30"
          >
            <span>Book Free Strategy Call</span>
            <span>→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
