"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { ArrowBigRightDash } from "lucide-react"

const team = [
  {
    name: "Ahmed Metwally",
    role: "Strategic Director",
    bio: "Serial entrepreneur and marketing strategist focused on scaling dental practices through high-impact content and business development.",
    img: "/Ahmed.png"
  },
  {
    name: "Mohamed Fathy",
    role: "Head of Paid Media",
    bio: "Expert media buyer specializing in high-conversion ad campaigns that consistently scale clinic revenue and patient acquisition.",
    img: "/fathy.png"
  },
  {
    name: "Belal Hisham",
    role: "Systems & Automation Lead",
    bio: "Software specialist who streamlines dental workflows with automated patient-nurturing funnels to eliminate lead leakage.",
    img: "/belal.png"
  }
]

const values = [
  {
    title: "Dental-Only Focus",
    description: "We don't work with restaurants, gyms, or retail. 100% of our energy goes into understanding dental patients and what makes them book.",
  },
  {
    title: "Partnership Mindset",
    description: "We become an extension of your practice, not just another vendor sending monthly reports you never read.",
  },
  {
    title: "Results Over Vanity",
    description: "We track patients booked and revenue generated not likes, followers, or impressions that don't pay the bills.",
  },
  {
    title: "Continuous Improvement",
    description: "We test, refine, and improve every week. Your patient acquisition compounds over time.",
  },
]

const stats = [
  { value: "10-30+", label: "Monthly Patients" },
  { value: "2x-5x", label: "Return on Ads" },
  { value: "50%", label: "Booking Growth" },
  { value: "94%", label: "Client Retention" },
]

export default function AboutPage() {
  return (
    <main className="relative">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[70vh] flex items-end pb-20 pt-40 bg-gradient-to-br from-secondary/50 via-background to-background">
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
            About Us
          </motion.span>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="md:col-span-8 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Built for
              <br />
              <span className="font-serif italic text-primary">dentists</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:col-span-4 text-lg text-muted-foreground leading-relaxed"
            >
              The only marketing agency 100% focused on helping dental practices attract more patients and grow.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-gradient-to-r from-primary to-primary/90">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="text-center"
              >
                <span className="block text-3xl md:text-4xl font-bold text-primary-foreground">
                  {stat.value}
                </span>
                <span className="text-sm text-primary-foreground/70">
                  {stat.label}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <StorySection />

      {/* Values Section */}
      <ValuesSection />

      {/* Team Section */}
      <TeamSection />

      {/* CTA Section */}
      <CTASection />

      <Footer />
    </main>
  )
}

function StorySection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-card border-y border-border">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          {/* Left Column */}
          <div className="md:col-span-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full text-sm font-medium text-accent mb-4"
            >
              Our Story
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-foreground"
            >
              Born from <span className="font-serif italic text-primary">frustration</span>
            </motion.h2>
          </div>

          {/* Right Column - Story */}
          <div className="md:col-span-7 md:col-start-6">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="space-y-6 text-muted-foreground leading-relaxed"
            >
              <p className="text-lg md:text-xl text-foreground">
                We started AFB Marketing after watching too many dentists get burned by agencies who didn&apos;t understand their industry.
              </p>
              <p>
                Generic marketing agencies treat dental practices like any other business. They run the same playbook, use stock photos of smiling people, and measure success in vanity metrics that don&apos;t fill chairs.
              </p>
              <p>
                We knew there had to be a better way. So we built an agency from the ground up focused exclusively on dental. We understand patient psychology, HIPAA compliance, the competitive landscape, and what actually makes someone choose one dentist over another.
              </p>
              <p>
                Today, we&apos;ve helped over 100 dental practices across the country fill their schedules and build practices patients love. And we&apos;re just getting started.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}

function ValuesSection() {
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
          How We Think
        </motion.span>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-3xl md:text-4xl font-bold text-foreground mb-16 md:mb-20"
        >
          Our <span className="font-serif italic text-primary">principles</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="border-t border-border pt-8"
            >
              <span className="text-xs font-mono text-accent mb-4 block">
                0{index + 1}
              </span>
              <h3 className="text-2xl md:text-3xl font-semibold text-foreground mb-4">
                {value.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function TeamSection() {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section ref={ref} className="relative py-24 md:py-32 bg-secondary/30 border-t border-border">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-16 md:mb-20 gap-8">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4"
            >
              The Team
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-foreground"
            >
              Meet your <span className="font-serif italic text-primary hover:text-accent hover:pl-2 transition-all duration-200  ">
                growth partners
                </span>
            </motion.h2>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="max-w-md text-muted-foreground leading-relaxed"
          >
            A focused team of dental marketing specialists. No junior account managers. No outsourced work. Just experts who understand your practice.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              className="group"
            >
              {/* Photo Placeholder */}
              <div className="aspect-3/4 bg-card rounded-xl mb-6 relative overflow-hidden border border-border group-hover:border-primary/30 transition-colors">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary" />
                
                  <span className="absolute  text-6xl font-serif italic text-primary/10">
                   <img
                  src={member.img}
                  alt={member.name}
                  className="w-95  h-105 object-cover object-center rounded-2xl hover:scale-105 transition-transform duration-300"
                />
               
                </span>
                <span className="absolute bottom-4 left-4 text-6xl font-serif italic text-accent/50">
                   {member.name.charAt(0)}
                  {member.name.charAt(1)}
                </span>
                
              </div>

              <h3 className="text-xl font-semibold text-foreground mb-1 group-hover:text-primary transition-colors duration-200">
                {member.name}
              </h3>
              <p className="text-sm text-accent mb-3">{member.role}</p>
              <p className="text-sm text-muted-foreground">{member.bio}</p>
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
          Ready to grow your practice?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="max-w-xl mx-auto text-primary-foreground/70 mb-10"
        >
          Let&apos;s talk about your goals and see if we&apos;re the right fit.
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
