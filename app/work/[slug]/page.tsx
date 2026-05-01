"use client"

import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { use } from "react"

const caseStudies: Record<string, {
  title: string
  subtitle: string
  category: string
  location: string
  highlight: string
  highlightLabel: string
  description: string
  challenge: string
  solution: string
  services: string[]
  results: { value: string; label: string }[]
  testimonial: { quote: string; author: string; role: string }
  timeline: string
}> = {
  "bright-smile-dental": {
    title: "Bright Smile Dental",
    subtitle: "From Empty Chairs to 3-Week Waitlist",
    category: "Social + Ads",
    location: "Austin, TX",
    highlight: "+280%",
    highlightLabel: "New Patients",
    description: "A single-location family practice struggling with inconsistent patient flow. We built a local presence strategy combining social media authority with targeted Google and Facebook ads.",
    challenge: "Dr. Mitchell's practice was relying entirely on word-of-mouth referrals. Some months were great, others left chairs empty. She had tried a generic agency before, but they didn't understand dental the content felt corporate and the ads attracted price shoppers, not quality patients.",
    solution: "We developed a comprehensive local domination strategy. Educational social content established Dr. Mitchell as the trusted expert in her area. Hyper-targeted Facebook and Google ads reached people actively searching for dental services within a 10-mile radius. Automated follow-up sequences ensured no lead fell through the cracks.",
    services: ["Social Media Management", "Paid Advertising", "Automation"],
    results: [
      { value: "+280%", label: "Increase in new patients" },
      { value: "$38", label: "Average cost per new patient lead" },
      { value: "3-week", label: "Waitlist for new patients" },
      { value: "4.8x", label: "Return on ad spend" },
    ],
    testimonial: {
      quote: "We went from worrying about filling chairs to having a waitlist. AFB understands dental marketing better than anyone we've worked with.",
      author: "Dr. Sarah Mitchell",
      role: "Owner, Bright Smile Dental",
    },
    timeline: "6 months",
  },
  "torres-family-dentistry": {
    title: "Torres Family Dentistry",
    subtitle: "Multi-Location Brand Unification",
    category: "Branding + Social",
    location: "Denver, CO",
    highlight: "3.2x",
    highlightLabel: "ROI",
    description: "A growing practice with 3 locations needed a cohesive brand identity. We unified their look across all touchpoints and built social systems that scaled with their growth.",
    challenge: "Dr. Torres had grown to 3 locations, but each felt like a different practice. Different logos, different social accounts, different patient experiences. This fragmentation confused patients and made referrals awkward. Staff didn't feel like they were part of one team.",
    solution: "We conducted a complete brand unification developing a master brand identity, unified messaging framework, and comprehensive visual standards. We consolidated their social presence while maintaining local relevance for each location. The new brand emphasized their core differentiator: family-focused care across generations.",
    services: ["Brand Identity", "Social Media Management", "Marketing Collateral"],
    results: [
      { value: "3.2x", label: "Revenue growth in 12 months" },
      { value: "67%", label: "Social engagement increase" },
      { value: "100%", label: "Brand consistency achieved" },
      { value: "+35%", label: "Patient retention improvement" },
    ],
    testimonial: {
      quote: "Finally, all our locations feel like one brand. Patients recognize us immediately, and referrals have tripled.",
      author: "Dr. Michael Torres",
      role: "Founder, Torres Family Dentistry",
    },
    timeline: "4 months",
  },
  "lakeside-cosmetic": {
    title: "Lakeside Cosmetic Dentistry",
    subtitle: "Premium Positioning for High-Value Procedures",
    category: "Branding + Ads",
    location: "Seattle, WA",
    highlight: "$52",
    highlightLabel: "Cost Per Lead",
    description: "A cosmetic-focused practice wanted to attract patients for high-value procedures like veneers and implants. We repositioned their brand and targeted the right demographics.",
    challenge: "Dr. Watson was competing with budget cosmetic dentists on price. Despite offering superior expertise and outcomes, she struggled to communicate her value and attract patients willing to pay premium fees for quality cosmetic work.",
    solution: "We repositioned Lakeside as a premium cosmetic destination, not just another dentist. New brand identity, sophisticated content showcasing real patient transformations, and highly targeted ads reaching high-income professionals interested in smile makeovers. Landing pages emphasized her credentials, before/afters, and patient testimonials.",
    services: ["Brand Strategy", "Paid Advertising", "Landing Page Design"],
    results: [
      { value: "$52", label: "Cost per qualified lead" },
      { value: "75%", label: "Lead quality improvement" },
      { value: "+120%", label: "High-value procedure bookings" },
      { value: "$1.2M", label: "Additional revenue (Year 1)" },
    ],
    testimonial: {
      quote: "Our cost per lead dropped by 60% and we're attracting the exact patients we want people ready for premium cosmetic work.",
      author: "Dr. Emily Watson",
      role: "Lead Dentist, Lakeside Cosmetic Dentistry",
    },
    timeline: "8 months",
  },
  "riverside-dental-group": {
    title: "Riverside Dental Group",
    subtitle: "Building a Community-Driven Practice",
    category: "Social + Branding",
    location: "Phoenix, AZ",
    highlight: "18K",
    highlightLabel: "Instagram Followers",
    description: "A new practice needed to establish itself in a competitive market. We made them the trusted voice in their community through consistent social presence and local engagement.",
    challenge: "Dr. Park opened her new practice in an area with 12 other dental offices within a 5-mile radius. She needed to build trust and awareness fast, but had zero existing patient base and limited marketing experience. Generic advertising wasn't going to cut through the noise.",
    solution: "We injected personality into everything. Fresh, approachable brand identity. Social content that showed the real team, real patients, and real community involvement. Educational tips that established expertise without being preachy. Local partnerships with schools and community events. The result: a practice people actually want to talk about.",
    services: ["Social Media Management", "Content Creation", "Community Building"],
    results: [
      { value: "18K", label: "Instagram followers gained" },
      { value: "420%", label: "Engagement rate increase" },
      { value: "+200", label: "New patients in first year" },
      { value: "#1", label: "Dentist on Google (local)" },
    ],
    testimonial: {
      quote: "Our patients tag us in everything. We've become the go-to practice in our area, and it all started with AFB's social strategy.",
      author: "Dr. Lisa Park",
      role: "Owner, Riverside Dental Group",
    },
    timeline: "5 months",
  },
  "smile-studio": {
    title: "Smile Studio",
    subtitle: "Grand Opening Campaign for New Practice",
    category: "Full Service",
    location: "Miami, FL",
    highlight: "200+",
    highlightLabel: "Patients in 90 Days",
    description: "A brand new practice launching from scratch. We executed a full launch strategy from brand identity to grand opening campaign to ongoing patient acquisition.",
    challenge: "Dr. Mitchell was leaving an associate position to start his own practice. Zero existing patients, no brand recognition, and a finite runway to become sustainable. He needed to go from zero to profitable fast without discounting his way to full chairs.",
    solution: "We built everything from scratch: brand identity that conveyed quality and modern care, optimized Google presence, social content pipeline, and a carefully sequenced launch campaign. Pre-launch community building, grand opening event marketing, and aggressive local paid acquisition. We tracked every touchpoint and optimized daily.",
    services: ["Brand Identity", "Social Media Management", "Paid Advertising"],
    results: [
      { value: "200+", label: "Patients in 90 days" },
      { value: "2.8x", label: "Return on ad spend" },
      { value: "4.9", label: "Average Google review rating" },
      { value: "Break-even", label: "Achieved in 75 days" },
    ],
    testimonial: {
      quote: "Starting a practice is scary. Having AFB handle our marketing from day one meant we could focus on patient care while they filled our schedule.",
      author: "Dr. Andrew Mitchell",
      role: "Owner, Smile Studio",
    },
    timeline: "3 months (launch phase)",
  },
}

export default function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = use(params)
  const study = caseStudies[resolvedParams.slug]

  if (!study) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-background">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-foreground mb-4">Case Study Not Found</h1>
          <Link href="/work" className="text-primary hover:text-accent transition-colors">
            Back to Work
          </Link>
        </div>
      </main>
    )
  }

  return (
    <main className="relative">
      <Navigation />
      <CaseStudyHero study={study} />
      <CaseStudyContent study={study} />
      <CaseStudyResults study={study} />
      <CaseStudyTestimonial testimonial={study.testimonial} />
      <NextCaseStudy currentSlug={resolvedParams.slug} />
      <Footer />
    </main>
  )
}

function CaseStudyHero({ study }: { study: typeof caseStudies[keyof typeof caseStudies] }) {
  const { scrollY } = useScroll()

  const y = useTransform(scrollY, [0, 500], ["0%", "20%"])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  return (
    <section className="relative min-h-[85vh] flex items-end pb-20 pt-40 overflow-hidden bg-gradient-to-br from-secondary/50 via-background to-background">
      {/* Background */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent"
      />

      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-0 grid grid-cols-12 pointer-events-none">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="border-r border-primary/10 last:border-r-0" />
          ))}
        </div>
      </div>

      <motion.div style={{ opacity }} className="relative z-10 px-6 md:px-12 w-full max-w-7xl mx-auto">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <span>←</span>
          <span>Back to Results</span>
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
          <div className="md:col-span-8">
            <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
              <span className="px-3 py-1 bg-primary/10 rounded-full text-primary">{study.category}</span>
              <span className="font-mono">{study.location}</span>
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-none mb-4"
            >
              {study.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl md:text-2xl text-primary"
            >
              {study.subtitle}
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-4"
          >
            <div className="bg-gradient-to-br from-primary to-primary/90 p-6 rounded-xl text-center shadow-xl shadow-primary/20">
              <span className="block text-5xl md:text-6xl font-bold text-primary-foreground">
                {study.highlight}
              </span>
              <span className="text-sm text-primary-foreground/70">
                {study.highlightLabel}
              </span>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

function CaseStudyContent({ study }: { study: typeof caseStudies[keyof typeof caseStudies] }) {
  return (
    <section className="py-20 md:py-32 bg-card border-y border-border">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
          {/* Overview */}
          <div className="md:col-span-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4">
              Overview
            </span>
            <p className="text-lg md:text-xl text-foreground leading-relaxed mb-8">
              {study.description}
            </p>
            
            <div className="space-y-6">
              <div>
                <span className="text-xs font-medium text-muted-foreground block mb-2">
                  Timeline
                </span>
                <span className="text-foreground font-medium">{study.timeline}</span>
              </div>
              <div>
                <span className="text-xs font-medium text-muted-foreground block mb-2">
                  Services
                </span>
                <div className="flex flex-wrap gap-2">
                  {study.services.map((service) => (
                    <span
                      key={service}
                      className="text-xs px-3 py-1.5 bg-secondary rounded-full text-secondary-foreground"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Challenge */}
          <div className="md:col-span-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full text-sm font-medium text-accent mb-4">
              The Challenge
            </span>
            <p className="text-muted-foreground leading-relaxed">
              {study.challenge}
            </p>
          </div>

          {/* Solution */}
          <div className="md:col-span-4">
            <span className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 rounded-full text-sm font-medium text-primary mb-4">
              Our Solution
            </span>
            <p className="text-muted-foreground leading-relaxed">
              {study.solution}
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

function CaseStudyResults({ study }: { study: typeof caseStudies[keyof typeof caseStudies] }) {
  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <span className="inline-flex items-center gap-2 px-3 py-1 bg-accent/10 rounded-full text-sm font-medium text-accent mb-4">
          Results
        </span>
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-16 md:mb-20">
          The <span className="font-serif italic text-primary">impact</span>
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {study.results.map((result, index) => (
            <motion.div
              key={result.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="border-t-2 border-primary pt-6"
            >
              <span className="block text-4xl md:text-5xl font-bold gradient-text mb-2">
                {result.value}
              </span>
              <span className="text-sm text-muted-foreground">
                {result.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CaseStudyTestimonial({ testimonial }: { testimonial: { quote: string; author: string; role: string } }) {
  return (
    <section className="py-20 md:py-32 bg-gradient-to-br from-primary to-primary/90 text-primary-foreground">
      <div className="absolute top-1/4 -left-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
      
      <div className="relative z-10 px-6 md:px-12 max-w-4xl mx-auto text-center">
        <motion.blockquote
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-2xl md:text-3xl font-serif italic leading-relaxed mb-8"
        >
          &ldquo;{testimonial.quote}&rdquo;
        </motion.blockquote>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <p className="font-semibold">{testimonial.author}</p>
          <p className="text-sm text-primary-foreground/70">{testimonial.role}</p>
        </motion.div>
      </div>
    </section>
  )
}

function NextCaseStudy({ currentSlug }: { currentSlug: string }) {
  const slugs = Object.keys(caseStudies)
  const currentIndex = slugs.indexOf(currentSlug)
  const nextSlug = slugs[(currentIndex + 1) % slugs.length]
  const nextStudy = caseStudies[nextSlug]

  return (
    <section className="py-20 md:py-32 bg-secondary/30 border-t border-border">
      <div className="px-6 md:px-12 max-w-7xl mx-auto text-center">
        <span className="text-sm font-medium text-muted-foreground block mb-8">
          Next Case Study
        </span>
        <Link
          href={`/work/${nextSlug}`}
          className="group inline-block"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground group-hover:text-primary transition-colors duration-200">
            {nextStudy.title}
          </h2>
          <p className="text-lg text-primary mt-4">
            {nextStudy.subtitle}
          </p>
        </Link>
      </div>
    </section>
  )
}
