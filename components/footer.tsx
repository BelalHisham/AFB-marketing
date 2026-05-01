"use client"

import Link from "next/link"
import Image from "next/image"

const footerLinks = [
  { label: "Instagram", href: "https://www.instagram.com/afbmarketing26/" },
  { label: "Facebook", href: "#" },
  { label: "LinkedIn", href: "#" },
]

const serviceLinks = [
  { label: "Social Media Management", href: "/services" },
  { label: "Paid Advertising", href: "/services" },
  { label: "Branding & Automation", href: "/services" },
]

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Client Results", href: "/work" },
  { label: "Contact", href: "/contact" },
]

export function Footer() {
  return (
    <footer className="relative bg-foreground text-background dark:bg-card dark:text-card-foreground">
      {/* Marquee */}
      <div className="overflow-hidden border-b border-background/10 dark:border-border py-6">
        <div className="flex whitespace-nowrap marquee">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="text-4xl md:text-6xl font-bold mx-8 opacity-10 uppercase tracking-tight">
              More Patients. Stronger Brands. Growth Delivered.
            </span>
          ))}
        </div>
      </div>

      <div className="px-6 md:px-12 py-16 md:py-20 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand & CTA */}
          <div className="md:col-span-5">
            <div className="mb-6">
              <Image
                src="/logo.png"
                alt="AFB Marketing"
                width={160}
                height={70}
                className="h-12 w-auto brightness-0 invert dark:brightness-100 dark:invert-0"
              />
            </div>
            <p className="text-background/70 dark:text-card-foreground/70 mb-6 max-w-sm leading-relaxed">
              The marketing agency built exclusively for dental clinics. We help dentists fill chairs, build their brand, and grow their practice through proven marketing strategies.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-3 px-6 py-3 bg-accent text-accent-foreground text-sm font-medium rounded-lg hover:bg-accent/90 transition-colors duration-200"
            >
              <span>Book Free Strategy Call</span>
              <span>→</span>
            </Link>
          </div>

          {/* Services */}
          <div className="md:col-span-2 md:col-start-7">
            <h4 className="text-sm font-semibold text-background/50 dark:text-card-foreground/50 uppercase tracking-wider mb-6">Services</h4>
            <ul className="flex flex-col gap-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 dark:text-card-foreground/70 hover:text-background dark:hover:text-card-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div className="md:col-span-2">
            <h4 className="text-sm font-semibold text-background/50 dark:text-card-foreground/50 uppercase tracking-wider mb-6">Company</h4>
            <ul className="flex flex-col gap-3">
              {companyLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-background/70 dark:text-card-foreground/70 hover:text-background dark:hover:text-card-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-3">
            <h4 className="text-sm font-semibold text-background/50 dark:text-card-foreground/50 uppercase tracking-wider mb-6">Get in Touch</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a
                  href="mailto:info@afbmarketing.com"
                  className="text-sm text-background/70 dark:text-card-foreground/70 hover:text-background dark:hover:text-card-foreground transition-colors duration-200"
                >
                  info@afbmarketing.com
                </a>
              </li>
              <li className="flex items-center gap-4 pt-2">
                {footerLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-background/70 dark:text-card-foreground/70 hover:text-background dark:hover:text-card-foreground transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                ))}
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="px-6 md:px-12 py-6 border-t border-background/10 dark:border-border max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-background/50 dark:text-card-foreground/50">
          {new Date().getFullYear()} AFB Marketing. All rights reserved.
        </p>
        <p className="text-xs text-background/50 dark:text-card-foreground/50">
          Dental Marketing Specialists
        </p>
      </div>
    </footer>
  )
}
