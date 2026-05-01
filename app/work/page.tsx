"use client"

import { motion, useInView } from "framer-motion"
import { useRef, useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const caseStudies = [
  {
    id: 1,
    slug: "bright-smile-dental",
    title: "Bright Smile Dental",
    subtitle: "From Empty Chairs to 3-Week Waitlist",
    category: "Social + Ads",
    location: "Austin, TX",
    highlight: "+280%",
    highlightLabel: "New Patients",
    description: "A single-location family practice struggling with inconsistent patient flow. We built a local presence strategy combining social media authority with targeted Google and Facebook ads.",
    services: ["Social Media", "Paid Ads", "Automation"],
    testimonial: "We went from worrying about filling chairs to having a waitlist. AFB understands dental marketing better than anyone we've worked with.",
    author: "Dr. Sarah Mitchell, Owner",
  },
  {
    id: 2,
    slug: "torres-family-dentistry",
    title: "Torres Family Dentistry",
    subtitle: "Multi-Location Brand Unification",
    category: "Branding + Social",
    location: "Denver, CO",
    highlight: "3.2x",
    highlightLabel: "ROI",
    description: "A growing practice with 3 locations needed a cohesive brand identity. We unified their look across all touchpoints and built social systems that scaled with their growth.",
    services: ["Brand Identity", "Social Media", "Collateral Design"],
    testimonial: "Finally, all our locations feel like one brand. Patients recognize us immediately, and referrals have tripled.",
    author: "Dr. Michael Torres, Founder",
  },
  {
    id: 3,
    slug: "lakeside-cosmetic",
    title: "Lakeside Cosmetic Dentistry",
    subtitle: "Premium Positioning for High-Value Procedures",
    category: "Branding + Ads",
    location: "Seattle, WA",
    highlight: "$52",
    highlightLabel: "Cost Per Lead",
    description: "A cosmetic-focused practice wanted to attract patients for high-value procedures like veneers and implants. We repositioned their brand and targeted the right demographics.",
    services: ["Brand Strategy", "Paid Ads", "Landing Pages"],
    testimonial: "Our cost per lead dropped by 60% and we're attracting the exact patients we want people ready for premium cosmetic work.",
    author: "Dr. Emily Watson, Lead Dentist",
  },
  {
    id: 4,
    slug: "riverside-dental-group",
    title: "Riverside Dental Group",
    subtitle: "Building a Community-Driven Practice",
    category: "Social + Branding",
    location: "Phoenix, AZ",
    highlight: "18K",
    highlightLabel: "Instagram Followers",
    description: "A new practice needed to establish itself in a competitive market. We made them the trusted voice in their community through consistent social presence and local engagement.",
    services: ["Social Media", "Content Creation", "Community Building"],
    testimonial: "Our patients tag us in everything. We've become the go-to practice in our area, and it all started with AFB's social strategy.",
    author: "Dr. Lisa Park, Owner",
  },
  {
    id: 5,
    slug: "smile-studio",
    title: "Smile Studio",
    subtitle: "Grand Opening Campaign for New Practice",
    category: "Full Service",
    location: "Miami, FL",
    highlight: "200+",
    highlightLabel: "Patients in 90 Days",
    description: "A brand new practice launching from scratch. We executed a full launch strategy from brand identity to grand opening campaign to ongoing patient acquisition.",
    services: ["Brand Identity", "Social Media", "Paid Ads"],
    testimonial: "Starting a practice is scary. Having AFB handle our marketing from day one meant we could focus on patient care while they filled our schedule.",
    author: "Dr. Andrew Mitchell, Owner",
  },
]

const categories = ["All", "Social", "Branding", "Ads"]

export default function WorkPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredStudies = activeCategory === "All"
    ? caseStudies
    : caseStudies.filter(c => c.category.toLowerCase().includes(activeCategory.toLowerCase()))

  return (
    <main className="relative">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-end pb-16 pt-40 bg-gradient-to-br from-secondary/50 via-background to-background">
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
            className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full text-sm font-medium text-accent mb-6"
          >
            Case Studies
          </motion.span>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="md:col-span-8 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Real
              <br />
              <span className="font-serif italic text-primary">results</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:col-span-4 text-lg text-muted-foreground leading-relaxed"
            >
              Dental practices we&apos;ve helped grow. No vanity metrics just filled chairs and happy patients.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Filter Bar */}
      <section className="sticky top-[73px] z-30 bg-background/90 backdrop-blur-md border-y border-border">
        <div className="px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-6 overflow-x-auto no-scrollbar">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`text-sm font-medium whitespace-nowrap transition-colors duration-200 ${
                  activeCategory === category
                    ? "text-primary"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Grid */}
      <section className="relative py-16 md:py-24 bg-background">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <div className="flex flex-col gap-16 md:gap-24">
            {filteredStudies.map((study, index) => (
              <CaseStudyCard key={study.id} study={study} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* Results Summary */}
      <ResultsSummary />

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </main>
  )
}

function CaseStudyCard({ study, index }: { study: typeof caseStudies[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6 }}
      className={`grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center`}
    >
      {/* Visual Block */}
      <div
        className={`${
          isEven ? "md:col-span-6 md:col-start-1" : "md:col-span-6 md:col-start-7 md:order-2"
        } relative`}
      >
        <Link href={`/work/${study.slug}`} className="block group">
          <div className="relative aspect-[4/3] overflow-hidden bg-gradient-to-br from-primary/10 to-secondary rounded-xl border border-border group-hover:border-primary/50 transition-colors">
            {/* Big Stat */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-8">
              <span className="text-5xl md:text-7xl font-bold gradient-text group-hover:scale-105 transition-transform duration-300">
                {study.highlight}
              </span>
              <span className="text-sm font-medium text-muted-foreground mt-2">
                {study.highlightLabel}
              </span>
            </div>

            {/* Project Number */}
            <span className="absolute top-4 left-4 text-xs font-mono text-accent">
              0{index + 1}
            </span>

            {/* Category Tag */}
            <span className="absolute bottom-4 right-4 px-3 py-1 bg-background/80 rounded-full text-xs font-medium text-muted-foreground">
              {study.category}
            </span>
          </div>
        </Link>
      </div>

      {/* Content */}
      <div
        className={`${
          isEven ? "md:col-span-5 md:col-start-8" : "md:col-span-5 md:col-start-1 md:order-1"
        }`}
      >
        <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
          <span>{study.location}</span>
        </div>

        <Link href={`/work/${study.slug}`}>
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground hover:text-primary transition-colors duration-200 mb-2">
            {study.title}
          </h2>
        </Link>
        <p className="text-lg text-primary mb-4">{study.subtitle}</p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          {study.description}
        </p>

        {/* Services Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {study.services.map((service) => (
            <span
              key={service}
              className="text-xs px-3 py-1.5 bg-secondary rounded-full text-secondary-foreground"
            >
              {service}
            </span>
          ))}
        </div>

        {/* Testimonial */}
        <div className="border-l-2 border-primary pl-4">
          <p className="text-sm text-foreground italic mb-2">&ldquo;{study.testimonial}&rdquo;</p>
          <span className="text-xs text-muted-foreground">{study.author}</span>
        </div>
      </div>
    </motion.div>
  )
}

function ResultsSummary() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  const stats = [
    { value: "100+", label: "Dental Clinics Served" },
    { value: "$30M+", label: "Patient Revenue Generated" },
    { value: "4.8x", label: "Average ROI" },
    { value: "97%", label: "Client Retention" },
  ]

  return (
    <section ref={ref} className="py-24 md:py-32 bg-secondary/30 border-y border-border">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4"
          >
            Aggregate Results
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-foreground"
          >
            The numbers <span className="font-serif italic text-primary">speak</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="text-center"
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
          Your practice could be next
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-xl mx-auto text-primary-foreground/70 mb-10"
        >
          Let&apos;s talk about what growth looks like for your dental practice.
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
