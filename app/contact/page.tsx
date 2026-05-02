"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

const practiceTypes = [
  "General / Family Dentistry",
  "Cosmetic Dentistry",
  "Pediatric Dentistry",
  "Orthodontics",
  "Oral Surgery / Specialty",
  "Multi-Location Group",
]

const goals = [
  "Get more new patients",
  "Attract high-value procedures",
  "Build a stronger brand",
  "Launch a new practice",
  "All of the above",
]

const budgetRanges = [
  "$2,000 - $4,000/mo",
  "$4,000 - $6,000/mo",
  "$6,000 - $10,000/mo",
  "$10,000+/mo",
  "One-time branding project",
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    practiceName: "",
    practiceType: "",
    website: "",
    locations: "1",
    goal: "",
    budget: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setIsSubmitted(true)
        setFormData({
          name: "",
          email: "",
          phone: "",
          practiceName: "",
          practiceType: "",
          website: "",
          locations: "1",
          goal: "",
          budget: "",
          message: "",
        })
      } else {
        console.error('Form submission failed')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  return (
    <main className="relative">
      <Navigation />
      
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-end pb-12 pt-40 bg-gradient-to-br from-secondary/50 via-background to-background">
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
            Get Started
          </motion.span>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="md:col-span-8 text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Let&apos;s fill
              <br />
              <span className="font-serif italic text-primary">your chairs</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="md:col-span-4 text-lg text-muted-foreground leading-relaxed"
            >
              30 minutes to discuss your practice, goals, and see if we&apos;re the right fit. No pressure, no obligation.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20 md:py-32 bg-card border-y border-border">
        <div className="px-6 md:px-12 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="md:col-span-4"
            >
              <div className="sticky top-32">
                <h2 className="text-2xl font-semibold text-foreground mb-8">
                  What to <span className="font-serif italic text-primary">expect</span>
                </h2>

                <div className="space-y-6 mb-12">
                  <div className="flex items-start gap-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-xs font-mono text-primary">01</span>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">Discovery</h3>
                      <p className="text-sm text-muted-foreground">We&apos;ll learn about your practice, patients, and growth goals.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-xs font-mono text-primary">02</span>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">Insights</h3>
                      <p className="text-sm text-muted-foreground">We&apos;ll share initial observations about your opportunities.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/10 text-xs font-mono text-primary">03</span>
                    <div>
                      <h3 className="font-medium text-foreground mb-1">Next Steps</h3>
                      <p className="text-sm text-muted-foreground">If we&apos;re a fit, we&apos;ll outline a custom growth plan.</p>
                    </div>
                  </div>
                </div>

                <div className="space-y-6 border-t border-border pt-8">
                  <div>
                    <span className="text-xs font-medium text-muted-foreground block mb-2">
                      Email
                    </span>
                    <a
                      href="mailto:hello@afbmarketing.com"
                      className="text-foreground hover:text-primary transition-colors"
                    >
                      hello@afbmarketing.com
                    </a>
                  </div>

                  <div>
                    <span className="text-xs font-medium text-muted-foreground block mb-2">
                      Social
                    </span>
                    <div className="flex items-center gap-4">
                      <a
                        href="#"
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        Instagram
                      </a>
                      <span className="text-muted-foreground">/</span>
                      <a
                        href="#"
                        className="text-foreground hover:text-primary transition-colors"
                      >
                        LinkedIn
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="md:col-span-7 md:col-start-6"
            >
              {isSubmitted ? (
                <div className="text-center py-16 bg-background rounded-2xl border border-border">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full mx-auto mb-8 flex items-center justify-center"
                  >
                    <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </motion.div>
                  <h3 className="text-3xl font-semibold text-foreground mb-4">
                    Got it!
                  </h3>
                  <p className="text-muted-foreground max-w-md mx-auto">
                    We&apos;ll be in touch within 24 hours to schedule your free strategy call.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8 bg-background rounded-2xl border border-border p-8 md:p-10">
                  {/* Personal Info */}
                  <div>
                    <h3 className="text-sm font-medium text-primary mb-6">About You</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="name"
                          className="text-xs font-medium text-muted-foreground block mb-3"
                        >
                          Your Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                          placeholder="Dr. Jane Smith"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="text-xs font-medium text-muted-foreground block mb-3"
                        >
                          Email *
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                          placeholder="jane@practice.com"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="text-xs font-medium text-muted-foreground block mb-3"
                        >
                          Phone
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                          placeholder="(555) 123-4567"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="practiceName"
                          className="text-xs font-medium text-muted-foreground block mb-3"
                        >
                          Practice Name *
                        </label>
                        <input
                          type="text"
                          id="practiceName"
                          name="practiceName"
                          value={formData.practiceName}
                          onChange={handleChange}
                          required
                          className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                          placeholder="Bright Smile Dental"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Practice Info */}
                  <div>
                    <h3 className="text-sm font-medium text-primary mb-6">About Your Practice</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div>
                        <label
                          htmlFor="practiceType"
                          className="text-xs font-medium text-muted-foreground block mb-3"
                        >
                          Practice Type
                        </label>
                        <select
                          id="practiceType"
                          name="practiceType"
                          value={formData.practiceType}
                          onChange={handleChange}
                          className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors appearance-none cursor-pointer"
                        >
                          <option value="">Select one</option>
                          {practiceTypes.map((type) => (
                            <option key={type} value={type}>
                              {type}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="locations"
                          className="text-xs font-medium text-muted-foreground block mb-3"
                        >
                          Number of Locations
                        </label>
                        <select
                          id="locations"
                          name="locations"
                          value={formData.locations}
                          onChange={handleChange}
                          className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors appearance-none cursor-pointer"
                        >
                          <option value="1">1 location</option>
                          <option value="2-3">2-3 locations</option>
                          <option value="4+">4+ locations</option>
                        </select>
                      </div>

                      <div className="md:col-span-2">
                        <label
                          htmlFor="website"
                          className="text-xs font-medium text-muted-foreground block mb-3"
                        >
                          Website
                        </label>
                        <input
                          type="url"
                          id="website"
                          name="website"
                          value={formData.website}
                          onChange={handleChange}
                          className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors"
                          placeholder="https://yourpractice.com"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Goals */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-4">
                      What&apos;s your primary goal?
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {goals.map((goal) => (
                        <button
                          key={goal}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, goal }))}
                          className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
                            formData.goal === goal
                              ? "border-primary bg-primary text-primary-foreground"
                              : "border-border text-muted-foreground hover:border-primary hover:text-foreground"
                          }`}
                        >
                          {goal}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="text-xs font-medium text-muted-foreground block mb-4">
                      Monthly Marketing Budget
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {budgetRanges.map((range) => (
                        <button
                          key={range}
                          type="button"
                          onClick={() => setFormData(prev => ({ ...prev, budget: range }))}
                          className={`px-4 py-2 rounded-lg border text-sm font-medium transition-all duration-200 ${
                            formData.budget === range
                              ? "border-accent bg-accent text-accent-foreground"
                              : "border-border text-muted-foreground hover:border-accent hover:text-foreground"
                          }`}
                        >
                          {range}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="message"
                      className="text-xs font-medium text-muted-foreground block mb-3"
                    >
                      Anything else we should know?
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      rows={4}
                      className="w-full bg-card border border-border rounded-lg px-4 py-3 text-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-colors resize-none"
                      placeholder="Current challenges, specific goals, timeline, etc."
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center gap-3 px-8 py-4 bg-accent text-accent-foreground font-medium rounded-lg hover:bg-accent/90 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-accent/20"
                  >
                    <span>{isSubmitting ? "Sending..." : "Book Free Strategy Call"}</span>
                    {!isSubmitting && <span>→</span>}
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <FAQSection />

      <Footer />
    </main>
  )
}

function FAQSection() {
  const faqs = [
    {
      question: "How long until we see results?",
      answer: "Most practices see increased inquiries within the first 30 days. Significant growth typically happens in months 2-3 as we optimize campaigns based on real patient data. Brand building is a longer game expect 6+ months for full brand transformation.",
    },
    {
      question: "Do you work with all types of dental practices?",
      answer: "Yes! We work with general dentistry, cosmetic, pediatric, orthodontics, oral surgery, and multi-location groups. Our strategies are customized to your specific patient demographics and goals.",
    },
    {
      question: "What makes you different from other marketing agencies?",
      answer: "We only work with dental practices. 100% of our focus goes into understanding dental patients, HIPAA compliance, and what makes someone choose one dentist over another. No generic strategies everything is dental-specific.",
    },
    {
      question: "Do you require long-term contracts?",
      answer: "No long-term contracts. We work on a month-to-month basis after an initial 3-month commitment. We believe in earning your business every month through results, not legal agreements.",
    },
  ]

  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <section className="py-20 md:py-32 bg-background">
      <div className="px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-4">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Common <span className="font-serif italic text-primary">questions</span>
            </h2>
            <p className="text-muted-foreground">
              Everything you need to know about working with us.
            </p>
          </div>

          <div className="md:col-span-7 md:col-start-6">
            {faqs.map((faq, index) => (
              <div key={index} className="border-t border-border first:border-t-0">
                <button
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full py-6 flex items-start justify-between gap-4 text-left group"
                >
                  <h3 className="text-lg font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                    {faq.question}
                  </h3>
                  <motion.span
                    animate={{ rotate: openIndex === index ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-xl text-primary flex-shrink-0"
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
                  <p className="pb-6 text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
