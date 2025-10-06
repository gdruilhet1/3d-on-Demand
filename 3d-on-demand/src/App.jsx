import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Check, Smartphone, Globe, Layers, BarChart3, Mail, Github, Linkedin, Menu } from "lucide-react";

// --- Helper components ---
const Container = ({ children }) => (
  <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
);

const Section = ({ id, eyebrow, title, subtitle, children }) => (
  <section id={id} className="py-16 sm:py-20 lg:py-28">
    <Container>
      <div className="mb-10 text-center">
        {eyebrow && (
          <p className="mb-2 text-xs font-semibold uppercase tracking-widest text-indigo-500">{eyebrow}</p>
        )}
        {title && (
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="mx-auto mt-3 max-w-2xl text-base text-gray-600 dark:text-gray-300">{subtitle}</p>
        )}
      </div>
      {children}
    </Container>
  </section>
);

const Badge = ({ children }) => (
  <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-medium text-indigo-700 ring-1 ring-inset ring-indigo-200 dark:bg-indigo-900/40 dark:text-indigo-200 dark:ring-indigo-700/50">
    {children}
  </span>
);

const CTAButton = ({ children, href = "#contact" }) => (
  <a
    href={href}
    className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold ring-1 ring-gray-300 shadow-sm hover:shadow transition hover:-translate-y-0.5 bg-gray-900 text-white dark:bg-white dark:text-gray-900"
  >
    {children}
  </a>
);

const OutlineButton = ({ children, href = "#" }) => (
  <a
    href={href}
    className="inline-flex items-center justify-center rounded-2xl px-5 py-3 text-sm font-semibold ring-1 ring-gray-300 hover:bg-gray-50 dark:hover:bg-white/5"
  >
    {children}
  </a>
);

// --- Pricing data ---
const PRICING = {
  monthly: [
    {
      name: "Starter",
      price: 25,
      build: "$199 one‑time",
      highlight: false,
      features: [
        "1‑page landing website",
        "Mobile‑first responsive layout",
        "Contact form + basic analytics",
        "1 content update / month",
        "Weekly backups",
      ],
    },
    {
      name: "Growth",
      price: 75,
      build: "$799 one‑time",
      highlight: true,
      features: [
        "5–7 page website",
        "SEO setup + performance pass",
        "Blog or CMS collection",
        "Up to 4 updates / month",
        "Priority support (48h)",
      ],
    },
    {
      name: "Pro",
      price: 200,
      build: "$1,800+ one‑time",
      highlight: false,
      features: [
        "Custom web app / e‑commerce",
        "Data dashboards & automation",
        "Unlimited updates within scope",
        "Security monitoring",
        "SLA support (24h)",
      ],
    },
  ],
  yearly: [
    { name: "Starter", price: 240, build: "$199 one‑time", highlight: false, features: null },
    { name: "Growth", price: 780, build: "$799 one‑time", highlight: true, features: null },
    { name: "Pro", price: 2160, build: "$1,800+ one‑time", highlight: false, features: null },
  ],
};

const Feature = ({ children }) => (
  <li className="flex items-start gap-3">
    <Check className="mt-0.5 h-5 w-5 flex-none" />
    <span>{children}</span>
  </li>
);

const NavLink = ({ href, children }) => (
  <a href={href} className="text-sm font-medium text-gray-700 hover:text-gray-900 dark:text-gray-200 dark:hover:text-white">
    {children}
  </a>
);

// --- Main Page ---
export default function Website() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [billing, setBilling] = useState("monthly");

  const pricing = useMemo(() => PRICING[billing], [billing]);

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased dark:bg-gray-950 dark:text-gray-100">
      {/* Header */}
      <header className="sticky top-0 z-40 w-full border-b border-gray-200/70 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-gray-950/70">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <a href="#home" className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white font-bold">3D</div>
              <div className="leading-tight">
                <div className="text-sm font-semibold">3D Solutions On‑Demand</div>
                <div className="text-[11px] text-gray-500 dark:text-gray-400">3D: Data‑Driven Digital Solutions On‑Demand</div>
              </div>
            </a>
            <nav className="hidden items-center gap-8 md:flex">
              <NavLink href="#services">Services</NavLink>
              <NavLink href="#pricing">Pricing</NavLink>
              <NavLink href="#portfolio">Portfolio</NavLink>
              <NavLink href="#contact">Contact</NavLink>
              <CTAButton href="#contact">Get a quote</CTAButton>
            </nav>
            <button className="md:hidden rounded-xl p-2 ring-1 ring-gray-300 dark:ring-white/10" onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </Container>
        {mobileOpen && (
          <div className="md:hidden border-t border-gray-200 dark:border-white/10">
            <Container>
              <div className="flex flex-col gap-4 py-4">
                <NavLink href="#services">Services</NavLink>
                <NavLink href="#pricing">Pricing</NavLink>
                <NavLink href="#portfolio">Portfolio</NavLink>
                <NavLink href="#contact">Contact</NavLink>
                <CTAButton href="#contact">Get a quote</CTAButton>
              </div>
            </Container>
          </div>
        )}
      </header>

      {/* Hero */}
      <section id="home" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_80%_at_50%_0%,rgba(99,102,241,.08),transparent)]" />
        <Container>
          <div className="grid gap-10 py-16 sm:py-24 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-28">
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Badge>Business On‑Demand</Badge>
              <h1 className="mt-4 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
                Build. Launch. Grow — on every device.
              </h1>
              <p className="mt-4 text-lg text-gray-600 dark:text-gray-300">
                Bespoke websites, apps, and templates with <span className="font-semibold">data‑driven</span> decisions baked in. Fast delivery, clean design, and optional monthly management.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <CTAButton href="#contact">Start your project</CTAButton>
                <OutlineButton href="#pricing">See pricing</OutlineButton>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-gray-500 dark:text-gray-400">
                <span>Responsive • SEO‑ready • Analytics • Automation</span>
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
              <div className="rounded-3xl border border-gray-200/80 bg-white p-4 shadow-xl ring-1 ring-gray-900/5 dark:border-white/10 dark:bg-gray-900">
                <div className="aspect-[16/10] w-full rounded-2xl bg-gradient-to-br from-indigo-50 via-white to-purple-50 p-4 dark:from-indigo-950/40 dark:via-gray-900 dark:to-purple-950/30">
                  <div className="grid h-full w-full place-items-center text-center">
                    <div>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Preview</p>
                      <p className="mt-1 text-xl font-semibold">Your portfolio & live demos will appear here</p>
                      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">Swap this card with screenshots or an embedded demo when ready.</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                  <span className="inline-flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10"><Globe className="h-4 w-4"/>Websites</span>
                  <span className="inline-flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10"><Smartphone className="h-4 w-4"/>Apps</span>
                  <span className="inline-flex items-center gap-2 rounded-xl bg-gray-50 px-3 py-2 ring-1 ring-gray-200 dark:bg-white/5 dark:ring-white/10"><Layers className="h-4 w-4"/>Templates</span>
                </div>
              </div>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Services */}
      <Section
        id="services"
        eyebrow="What we do"
        title="Data‑driven digital, delivered on‑demand"
        subtitle="From a fast landing page to a custom web app, each engagement is scoped, built, and maintained with clear outcomes and transparent pricing."
      >
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { Icon: Globe, title: "Websites", desc: "Responsive sites that look great on every device." },
            { Icon: Smartphone, title: "Apps", desc: "MVPs & internal tools with clean UX and speed." },
            { Icon: Layers, title: "Templates", desc: "Reusable docs, dashboards, and UI kits." },
            { Icon: BarChart3, title: "Analytics", desc: "SEO, tracking, and KPI dashboards." },
          ].map(({ Icon, title, desc }) => (
            <div key={title} className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:border-white/10 dark:bg-gray-900">
              <Icon className="h-6 w-6" />
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">{desc}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Pricing */}
      <Section id="pricing" eyebrow="Simple pricing" title="Build once. Manage monthly." subtitle="Transparent one‑time build fees with optional monthly management. Switch or cancel anytime.">
        <div className="mb-6 flex items-center justify-center gap-3">
          <span className={`text-sm ${billing === "monthly" ? "font-semibold" : "text-gray-500 dark:text-gray-400"}`}>Monthly</span>
          <button
            onClick={() => setBilling(billing === "monthly" ? "yearly" : "monthly")}
            className="relative inline-flex h-8 w-14 items-center rounded-full bg-gray-200 p-1 transition dark:bg-white/10"
            aria-label="Toggle billing"
          >
            <span className={`inline-block h-6 w-6 transform rounded-full bg-white shadow transition dark:bg-gray-200 ${billing === "yearly" ? "translate-x-6" : "translate-x-0"}`} />
          </button>
          <span className={`text-sm ${billing === "yearly" ? "font-semibold" : "text-gray-500 dark:text-gray-400"}`}>Yearly <span className="ml-1 rounded bg-green-100 px-2 py-0.5 text-[10px] font-semibold text-green-700 ring-1 ring-green-200 dark:bg-green-900/30 dark:text-green-200 dark:ring-green-700/50">Save 2 months</span></span>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {pricing.map((tier) => (
            <div
              key={tier.name}
              className={`relative rounded-3xl border p-6 shadow-sm ring-1 ${
                tier.highlight
                  ? "border-indigo-300/60 ring-indigo-200 dark:border-indigo-700/60 dark:ring-indigo-900/40"
                  : "border-gray-200 ring-gray-900/5 dark:border-white/10"
              } bg-white dark:bg-gray-900`}
            >
              {tier.highlight && (
                <div className="absolute -top-3 right-6">
                  <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white shadow">Most Popular</span>
                </div>
              )}
              <h3 className="text-xl font-semibold">{tier.name}</h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Management from</p>
              <div className="mt-2 flex items-end gap-1">
                <span className="text-4xl font-extrabold tracking-tight">${tier.price}</span>
                <span className="pb-1 text-sm text-gray-500 dark:text-gray-400">/{billing === "monthly" ? "mo" : "yr"}</span>
              </div>
              <p className="mt-2 text-sm">Build: <span className="font-medium">{tier.build}</span></p>
              <ul className="mt-5 space-y-3 text-sm text-gray-700 dark:text-gray-300">
                {(tier.features ?? PRICING.monthly.find((t) => t.name === tier.name)?.features)?.map((f) => (
                  <Feature key={f}>{f}</Feature>
                ))}
              </ul>
              <div className="mt-6">
                <CTAButton href="#contact">Choose {tier.name}</CTAButton>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Portfolio */}
      <Section id="portfolio" eyebrow="Work" title="Recent templates & builds" subtitle="Swap these placeholders with your live work as you go.">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div key={i} className="group overflow-hidden rounded-2xl border border-gray-200 bg-white ring-1 ring-gray-900/5 dark:border-white/10 dark:bg-gray-900">
              <div className="aspect-[16/10] w-full bg-gradient-to-br from-gray-50 to-gray-100 group-hover:opacity-90 dark:from-white/5 dark:to-white/10" />
              <div className="p-4">
                <div className="flex items-center justify-between">
                  <h4 className="font-semibold">Project {i}</h4>
                  <a href="#" className="text-sm text-indigo-600 hover:underline">View</a>
                </div>
                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Landing page • Responsive • SEO</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Contact */}
      <Section id="contact" eyebrow="Get started" title="Tell me about your project" subtitle="No pressure. Share a few details and I’ll reply with a short scope and a fixed quote.">
        <div className="mx-auto max-w-3xl">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("Thanks! This demo form doesn’t send yet. Hook it to your backend or a tool like Formspree/Netlify.");
            }}
            className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm ring-1 ring-gray-900/5 dark:border-white/10 dark:bg-gray-900"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-sm font-medium" htmlFor="name">Name</label>
                <input id="name" className="mt-1 w-full rounded-xl border border-gray-300 bg-white p-3 text-sm outline-none ring-0 focus:border-indigo-500 dark:border-white/10 dark:bg-gray-950" required />
              </div>
              <div>
                <label className="text-sm font-medium" htmlFor="email">Email</label>
                <input id="email" type="email" className="mt-1 w-full rounded-xl border border-gray-300 bg-white p-3 text-sm outline-none ring-0 focus:border-indigo-500 dark:border-white/10 dark:bg-gray-950" required />
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium" htmlFor="type">What do you need?</label>
                <select id="type" className="mt-1 w-full rounded-xl border border-gray-300 bg-white p-3 text-sm outline-none ring-0 focus:border-indigo-500 dark:border-white/10 dark:bg-gray-950">
                  <option>Website</option>
                  <option>Web App</option>
                  <option>Template</option>
                  <option>Monthly management only</option>
                </select>
              </div>
              <div className="sm:col-span-2">
                <label className="text-sm font-medium" htmlFor="message">Project details</label>
                <textarea id="message" rows={5} className="mt-1 w-full rounded-xl border border-gray-300 bg-white p-3 text-sm outline-none ring-0 focus:border-indigo-500 dark:border-white/10 dark:bg-gray-950" placeholder="Tell me about pages, goals, and any deadline…" />
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                <Mail className="h-4 w-4" />
                <span>Response in 1 business day</span>
              </div>
              <CTAButton>Request quote</CTAButton>
            </div>
          </form>
        </div>
      </Section>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-10 text-sm dark:border-white/10">
        <Container>
          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <div className="font-semibold">3D Solutions On‑Demand</div>
              <div className="text-gray-500 dark:text-gray-400">3D: Data‑Driven Digital Solutions On‑Demand</div>
            </div>
            <div className="flex items-center gap-4">
              <a href="#" aria-label="GitHub" className="rounded-xl p-2 ring-1 ring-gray-300 hover:bg-gray-50 dark:ring-white/10 dark:hover:bg-white/5"><Github className="h-4 w-4"/></a>
              <a href="#" aria-label="LinkedIn" className="rounded-xl p-2 ring-1 ring-gray-300 hover:bg-gray-50 dark:ring-white/10 dark:hover:bg-white/5"><Linkedin className="h-4 w-4"/></a>
            </div>
          </div>
          <div className="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">© {new Date().getFullYear()} 3D Solutions On‑Demand. All rights reserved.</div>
        </Container>
      </footer>
    </div>
  );
}
