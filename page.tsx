"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Code2,
  Briefcase,
  GraduationCap,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  ExternalLink,
  ChevronDown,
  Download,
  Menu,
  X,
  Heart,
  Globe,
  Palette,
  Server,
  Database,
  Smartphone,
  GitBranch,
  Terminal,
  Layers,
  Zap,
  Star,
  Coffee,
  ArrowUpRight,
  Calendar,
  Award,
} from "lucide-react";

// ─── Data ──────────────────────────────────────────────────────────────────────

const personalInfo = {
  name: "Ahmed Hassan",
  title: "Full-Stack Web Developer",
  subtitle: "Building digital experiences that make a difference",
  email: "ahmed.hassan.dev@gmail.com",
  phone: "+20 100 123 4567",
  location: "Cairo, Egypt",
  github: "https://github.com/ahmedhassan",
  linkedin: "https://linkedin.com/in/ahmedhassan",
  website: "ahmedhassan.dev",
  about:
    "I'm a passionate Full-Stack Web Developer with 5+ years of experience building modern, scalable web applications. I specialize in React, Next.js, and Node.js ecosystems, with a keen eye for UI/UX design and performance optimization. I love turning complex problems into simple, beautiful, and intuitive solutions.",
};

const skills = [
  { name: "React / Next.js", level: 95, icon: Code2, category: "frontend" },
  { name: "TypeScript", level: 90, icon: Terminal, category: "frontend" },
  { name: "Tailwind CSS", level: 92, icon: Palette, category: "frontend" },
  { name: "HTML5 / CSS3", level: 95, icon: Globe, category: "frontend" },
  { name: "React Native", level: 75, icon: Smartphone, category: "frontend" },
  { name: "Node.js / Express", level: 88, icon: Server, category: "backend" },
  { name: "PostgreSQL / MongoDB", level: 85, icon: Database, category: "backend" },
  { name: "REST / GraphQL APIs", level: 87, icon: Zap, category: "backend" },
  { name: "Prisma ORM", level: 82, icon: Layers, category: "backend" },
  { name: "Docker / DevOps", level: 70, icon: GitBranch, category: "backend" },
];

const experience = [
  {
    title: "Senior Frontend Developer",
    company: "TechVision Solutions",
    period: "2023 - Present",
    description:
      "Leading the frontend team in building a next-generation SaaS platform. Architected a micro-frontend system serving 50K+ users. Reduced page load times by 40% through optimization strategies.",
    highlights: ["Led team of 5 developers", "50K+ active users", "40% performance improvement"],
  },
  {
    title: "Full-Stack Developer",
    company: "Digital Craft Agency",
    period: "2021 - 2023",
    description:
      "Developed and maintained 15+ client projects using React, Next.js, and Node.js. Implemented CI/CD pipelines and automated testing, increasing deployment frequency by 3x.",
    highlights: ["15+ projects delivered", "3x deployment speed", "Zero downtime deployments"],
  },
  {
    title: "Junior Web Developer",
    company: "StartUp Hub",
    period: "2019 - 2021",
    description:
      "Built responsive web applications from scratch. Collaborated with designers to translate Figma mockups into pixel-perfect interfaces. Contributed to open-source projects.",
    highlights: ["10+ web apps built", "Open-source contributor", "Figma-to-code specialist"],
  },
];

const education = [
  {
    degree: "B.Sc. in Computer Science",
    school: "Cairo University",
    period: "2015 - 2019",
    grade: "GPA: 3.7 / 4.0",
    details: "Graduated with Honors. Focused on Software Engineering and Web Technologies.",
  },
  {
    degree: "AWS Certified Solutions Architect",
    school: "Amazon Web Services",
    period: "2022",
    grade: "Associate Level",
    details: "Professional certification in cloud architecture and AWS services.",
  },
];

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with real-time inventory, payment processing, and admin dashboard. Built with Next.js 14, Stripe, and PostgreSQL.",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL", "Prisma"],
    link: "#",
    github: "#",
    featured: true,
  },
  {
    title: "Task Management App",
    description:
      "Collaborative task management with real-time updates, drag-and-drop boards, and team workspaces. WebSocket-powered for instant synchronization.",
    tags: ["React", "Node.js", "Socket.io", "MongoDB", "Tailwind"],
    link: "#",
    github: "#",
    featured: true,
  },
  {
    title: "AI Content Generator",
    description:
      "An AI-powered tool that generates marketing copy, blog posts, and social media content using OpenAI's GPT API with custom fine-tuning.",
    tags: ["Next.js", "OpenAI API", "Python", "FastAPI", "Redis"],
    link: "#",
    github: "#",
    featured: false,
  },
  {
    title: "Fitness Tracker",
    description:
      "Mobile-first fitness tracking app with workout logging, progress charts, and personalized recommendations. PWA with offline support.",
    tags: ["React Native", "TypeScript", "Firebase", "Charts"],
    link: "#",
    github: "#",
    featured: false,
  },
];

const stats = [
  { label: "Years Experience", value: "5+", icon: Briefcase },
  { label: "Projects Completed", value: "30+", icon: Star },
  { label: "Happy Clients", value: "20+", icon: Heart },
  { label: "Cups of Coffee", value: "∞", icon: Coffee },
];

const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

// ─── Animation Variants ────────────────────────────────────────────────────────

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1 },
  },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } },
};

// ─── Components ────────────────────────────────────────────────────────────────

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={staggerContainer}
      transition={{ delayChildren: delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function SectionTitle({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <motion.div variants={fadeInUp} className="mb-10 text-center">
      <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{children}</h2>
      {subtitle && (
        <p className="mt-2 text-muted-foreground text-lg">{subtitle}</p>
      )}
      <div className="mt-4 mx-auto h-1 w-20 rounded-full bg-gradient-to-r from-emerald-500 to-teal-500" />
    </motion.div>
  );
}

// ─── Skill Bar Component ────────────────────────────────────────────────────

function SkillBar({ skill }: { skill: (typeof skills)[number] }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div ref={ref} variants={fadeInUp} className="space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <skill.icon className="h-4 w-4 text-emerald-600" />
          <span className="text-sm font-medium">{skill.name}</span>
        </div>
        <span className="text-xs text-muted-foreground font-mono">{skill.level}%</span>
      </div>
      <div className="h-2 rounded-full bg-muted overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
          className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
        />
      </div>
    </motion.div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────

export default function CVPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navItems.map((item) => item.href.replace("#", ""));
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* ─── Navigation ──────────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-background/80 backdrop-blur-lg border-b shadow-sm"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <motion.button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="text-xl font-bold tracking-tight hover:text-emerald-600 transition-colors"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-emerald-600">&lt;</span>
              Ahmed
              <span className="text-emerald-600">/&gt;</span>
            </motion.button>

            {/* Desktop Nav */}
            <div className="hidden md:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className={`px-3 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                    activeSection === item.href.replace("#", "")
                      ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30"
                      : "text-muted-foreground hover:text-foreground hover:bg-accent"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background/95 backdrop-blur-lg border-b overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollToSection(item.href)}
                    className={`block w-full text-left px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                      activeSection === item.href.replace("#", "")
                        ? "text-emerald-600 bg-emerald-50 dark:bg-emerald-950/30"
                        : "text-muted-foreground hover:text-foreground hover:bg-accent"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* ─── Hero Section ────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/4 h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 h-72 w-72 rounded-full bg-teal-500/10 blur-3xl" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-emerald-500/5 blur-3xl" />
        </div>

        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            {/* Profile Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="relative shrink-0"
            >
              <div className="relative h-56 w-56 sm:h-64 sm:w-64 rounded-full overflow-hidden ring-4 ring-emerald-500/30 ring-offset-4 ring-offset-background shadow-2xl">
                <img
                  src="/profile.png"
                  alt="Ahmed Hassan"
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Status indicator */}
              <div className="absolute bottom-4 right-4 h-6 w-6 rounded-full bg-emerald-500 ring-4 ring-background animate-pulse" />
              {/* Floating badge */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1, duration: 0.5 }}
                className="absolute -top-2 -right-2 bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg"
              >
                Available for hire
              </motion.div>
            </motion.div>

            {/* Hero Text */}
            <div className="text-center lg:text-left space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <p className="text-emerald-600 font-mono text-sm sm:text-base mb-2">
                  Hello, I&apos;m
                </p>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
                  Ahmed Hassan
                </h1>
                <p className="mt-3 text-xl sm:text-2xl text-muted-foreground font-light">
                  {personalInfo.title}
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-muted-foreground max-w-lg text-base sm:text-lg"
              >
                {personalInfo.subtitle}
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="flex flex-wrap gap-3 justify-center lg:justify-start"
              >
                <Button
                  size="lg"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white shadow-lg shadow-emerald-600/25"
                  onClick={() => scrollToSection("#contact")}
                >
                  <Mail className="mr-2 h-4 w-4" />
                  Get in Touch
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-emerald-600 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/30"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Download CV
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 0.6 }}
                className="flex gap-4 justify-center lg:justify-start pt-2"
              >
                {[
                  { icon: Github, href: personalInfo.github, label: "GitHub" },
                  { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
                  { icon: Globe, href: `https://${personalInfo.website}`, label: "Website" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-full border border-border text-muted-foreground hover:text-emerald-600 hover:border-emerald-600 transition-colors"
                    aria-label={social.label}
                  >
                    <social.icon className="h-5 w-5" />
                  </a>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Scroll indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="flex flex-col items-center text-muted-foreground"
            >
              <span className="text-xs mb-1">Scroll</span>
              <ChevronDown className="h-4 w-4" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ─── Stats Bar ───────────────────────────────────────────────── */}
      <section className="py-8 bg-muted/50 border-y">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <stat.icon className="h-5 w-5 mx-auto mb-2 text-emerald-600" />
                <p className="text-2xl sm:text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── About Section ───────────────────────────────────────────── */}
      <section id="about" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle subtitle="Get to know me better">About Me</SectionTitle>
            <motion.div variants={fadeInUp} className="max-w-3xl mx-auto">
              <p className="text-muted-foreground leading-relaxed text-base sm:text-lg">
                {personalInfo.about}
              </p>
              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { icon: MapPin, label: "Location", value: personalInfo.location },
                  { icon: Mail, label: "Email", value: personalInfo.email },
                  { icon: Phone, label: "Phone", value: personalInfo.phone },
                  { icon: Globe, label: "Website", value: personalInfo.website },
                ].map((info) => (
                  <motion.div
                    key={info.label}
                    variants={scaleIn}
                    className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600">
                      <info.icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-muted-foreground">{info.label}</p>
                      <p className="text-sm font-medium truncate">{info.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Skills Section ──────────────────────────────────────────── */}
      <section id="skills" className="py-20 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle subtitle="Technologies I work with">Skills & Expertise</SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Frontend */}
              <motion.div variants={fadeInUp}>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Code2 className="h-5 w-5 text-emerald-600" />
                  Frontend Development
                </h3>
                <div className="space-y-4">
                  {skills
                    .filter((s) => s.category === "frontend")
                    .map((skill) => (
                      <SkillBar key={skill.name} skill={skill} />
                    ))}
                </div>
              </motion.div>

              {/* Backend */}
              <motion.div variants={fadeInUp}>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Server className="h-5 w-5 text-emerald-600" />
                  Backend Development
                </h3>
                <div className="space-y-4">
                  {skills
                    .filter((s) => s.category === "backend")
                    .map((skill) => (
                      <SkillBar key={skill.name} skill={skill} />
                    ))}
                </div>
              </motion.div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Experience Section ──────────────────────────────────────── */}
      <section id="experience" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle subtitle="My professional journey">Work Experience</SectionTitle>

            <div className="relative max-w-3xl mx-auto">
              {/* Timeline line */}
              <div className="absolute left-4 sm:left-8 top-0 bottom-0 w-px bg-emerald-200 dark:bg-emerald-900" />

              <div className="space-y-10">
                {experience.map((exp, i) => (
                  <motion.div
                    key={exp.company}
                    variants={fadeInUp}
                    className="relative pl-12 sm:pl-20"
                  >
                    {/* Timeline dot */}
                    <div className="absolute left-2 sm:left-6 top-1 h-5 w-5 rounded-full border-2 border-emerald-600 bg-background">
                      <div className="absolute inset-1 rounded-full bg-emerald-600" />
                    </div>

                    <Card className="overflow-hidden hover:shadow-lg transition-shadow duration-300 border-l-4 border-l-emerald-600">
                      <CardContent className="p-5 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-3">
                          <div>
                            <h3 className="text-lg font-semibold">{exp.title}</h3>
                            <p className="text-emerald-600 font-medium">{exp.company}</p>
                          </div>
                          <Badge
                            variant="secondary"
                            className="flex items-center gap-1 w-fit"
                          >
                            <Calendar className="h-3 w-3" />
                            {exp.period}
                          </Badge>
                        </div>
                        <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                          {exp.description}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {exp.highlights.map((h) => (
                            <Badge
                              key={h}
                              variant="outline"
                              className="text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-800"
                            >
                              {h}
                            </Badge>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Projects Section ────────────────────────────────────────── */}
      <section id="projects" className="py-20 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle subtitle="Some things I've built">Featured Projects</SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {projects.map((project) => (
                <motion.div key={project.title} variants={scaleIn}>
                  <Card className="h-full overflow-hidden hover:shadow-xl transition-all duration-300 group border-l-4 border-l-emerald-600">
                    <CardContent className="p-5 sm:p-6 flex flex-col h-full">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          {project.featured && (
                            <Badge className="bg-emerald-600 text-white text-xs">
                              <Star className="h-3 w-3 mr-1" />
                              Featured
                            </Badge>
                          )}
                        </div>
                        <div className="flex gap-2">
                          <a
                            href={project.github}
                            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                            aria-label="View source code"
                          >
                            <Github className="h-4 w-4" />
                          </a>
                          <a
                            href={project.link}
                            className="p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-accent transition-colors"
                            aria-label="View live project"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </div>
                      </div>

                      <h3 className="text-lg font-semibold mb-2 group-hover:text-emerald-600 transition-colors flex items-center gap-1">
                        {project.title}
                        <ArrowUpRight className="h-4 w-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </h3>

                      <p className="text-muted-foreground text-sm leading-relaxed mb-4 flex-1">
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-1.5 mt-auto">
                        {project.tags.map((tag) => (
                          <Badge
                            key={tag}
                            variant="secondary"
                            className="text-xs font-mono"
                          >
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Education Section ───────────────────────────────────────── */}
      <section id="education" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle subtitle="My academic background">Education & Certifications</SectionTitle>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
              {education.map((edu) => (
                <motion.div key={edu.degree} variants={scaleIn}>
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardContent className="p-5 sm:p-6">
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600">
                          {edu.school.includes("University") ? (
                            <GraduationCap className="h-6 w-6" />
                          ) : (
                            <Award className="h-6 w-6" />
                          )}
                        </div>
                        <div>
                          <h3 className="font-semibold text-lg">{edu.degree}</h3>
                          <p className="text-emerald-600 font-medium text-sm">
                            {edu.school}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">
                              <Calendar className="h-3 w-3 mr-1" />
                              {edu.period}
                            </Badge>
                            <Badge
                              variant="outline"
                              className="text-xs text-emerald-700 dark:text-emerald-400"
                            >
                              {edu.grade}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground text-sm mt-2">
                            {edu.details}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Contact Section ─────────────────────────────────────────── */}
      <section id="contact" className="py-20 sm:py-24 bg-muted/30">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <SectionTitle subtitle="Let's work together">Get in Touch</SectionTitle>

            <motion.div variants={fadeInUp} className="max-w-2xl mx-auto text-center">
              <p className="text-muted-foreground text-lg mb-8">
                I&apos;m always open to discussing new projects, creative ideas, or
                opportunities to be part of your vision. Feel free to reach out!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {[
                  { icon: Mail, label: "Email", value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                  { icon: Phone, label: "Phone", value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, "")}` },
                  { icon: MapPin, label: "Location", value: personalInfo.location, href: "#" },
                ].map((contact) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    className="group p-4 rounded-xl bg-background border hover:border-emerald-600 hover:shadow-lg transition-all duration-300 text-center"
                  >
                    <div className="flex h-12 w-12 mx-auto items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/50 text-emerald-600 mb-3 group-hover:scale-110 transition-transform">
                      <contact.icon className="h-5 w-5" />
                    </div>
                    <p className="text-xs text-muted-foreground">{contact.label}</p>
                    <p className="text-sm font-medium mt-1 truncate">{contact.value}</p>
                  </a>
                ))}
              </div>

              <div className="flex gap-4 justify-center">
                {[
                  { icon: Github, href: personalInfo.github, label: "GitHub" },
                  { icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-sm font-medium text-muted-foreground hover:text-emerald-600 hover:border-emerald-600 transition-colors"
                  >
                    <social.icon className="h-4 w-4" />
                    {social.label}
                  </a>
                ))}
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </section>

      {/* ─── Footer ──────────────────────────────────────────────────── */}
      <footer className="mt-auto border-t py-8 bg-background">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Ahmed Hassan. Built with{" "}
            <Heart className="inline h-3 w-3 text-red-500 fill-red-500 mx-0.5" />
            using Next.js & Tailwind CSS
          </p>
          <p className="text-xs text-muted-foreground mt-2">
            Designed & Developed by Ahmed Hassan
          </p>
        </div>
      </footer>
    </div>
  );
}
