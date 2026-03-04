"use client";

import Image from "next/image";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { motion } from "framer-motion";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const services = [
  {
    title: "Business Strategy",
    text: "Clear positioning, focused offers, and growth plans designed for measurable outcomes.",
  },
  {
    title: "Brand Identity",
    text: "A cohesive visual system that helps your brand stay recognizable and trusted.",
  },
  {
    title: "Web Development",
    text: "Fast, conversion-first websites that feel polished across every device.",
  },
];

const featuredProjects = [
  {
    name: "Emirates Paints",
    category: "Manufacturing",
    image:
      "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Money GCC",
    category: "Finance",
    image:
      "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Dzen",
    category: "Lifestyle",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Chroma Paints",
    category: "Color & Coatings",
    image:
      "https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "Al Ghurair FM",
    category: "Facility Management",
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80",
  },
  {
    name: "The Pet Spa",
    category: "Pet Care",
    image:
      "https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=80",
  },
];

const industries = [
  "Interior Design & Architecture",
  "Crypto & Blockchain",
  "Paint & Chemical Manufacturing",
  "Healthcare & Medical",
  "Facility Management",
  "Business Consultancy",
  "Food & Beverages",
  "Fashion & Apparel",
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  transition: { duration: 0.45 },
  viewport: { once: true, amount: 0.2 },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f7f8fa] text-[#0f1720]">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-5 py-6 md:px-8">
        <Image
          src="https://uppearance.com/wp-content/uploads/2026/01/Uppearance-Logo-Light.png"
          alt="Uppearance logo"
          width={154}
          height={34}
          className="h-8 w-auto"
        />
        <Button className="rounded-full bg-[#111827] px-5 text-white hover:bg-[#1f2937]">
          Book a Call
        </Button>
      </header>

      <main className="mx-auto w-full max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <section className="relative overflow-hidden rounded-3xl border border-black/10">
          <Image
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2200&q=80"
            alt="Creative team working in a modern studio"
            fill
            priority
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/55 to-black/35" />

          <motion.div
            className="relative z-10 max-w-2xl px-6 py-20 md:px-10 md:py-28"
            {...fadeUp}
          >
            <Badge className="rounded-full border-white/25 bg-white/10 text-white hover:bg-white/20">
              Digital Partner in Dubai
            </Badge>
            <h1 className="mt-4 text-balance text-4xl font-semibold leading-tight text-white md:text-6xl">
              Minimal design.
              <br />
              Measurable growth.
            </h1>
            <p className="mt-5 max-w-xl text-base text-white/85 md:text-lg">
              Uppearance helps brands grow with strategy, design, and web experiences that stay clean,
              clear, and conversion-focused.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button className="rounded-full bg-white px-6 text-[#111827] hover:bg-white/90">
                Get Growth Plan <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                className="rounded-full border-white/40 bg-transparent px-6 text-white hover:bg-white/10"
              >
                Explore Portfolio
              </Button>
            </div>
          </motion.div>
        </section>

        <motion.section className="pb-14 pt-16 md:pb-20" {...fadeUp}>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Core Services</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {services.map((item) => (
              <Card key={item.title} className="border-black/10 bg-white shadow-sm">
                <CardContent className="p-6">
                  <h3 className="text-lg font-medium">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b5563]">{item.text}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.section>

        <motion.section className="pb-14 md:pb-20" {...fadeUp}>
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Featured Projects</h2>
              <p className="mt-2 text-sm text-[#4b5563]">Selected work across growth-focused industries.</p>
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project) => (
              <Card key={project.name} className="overflow-hidden border-black/10 bg-white shadow-sm">
                <div className="relative h-44 w-full">
                  <Image src={project.image} alt={project.name} fill className="object-cover" />
                </div>
                <CardContent className="flex items-center justify-between p-4">
                  <div>
                    <p className="text-sm font-medium">{project.name}</p>
                    <p className="text-xs text-[#6b7280]">{project.category}</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#6b7280]" />
                </CardContent>
              </Card>
            ))}
          </div>
        </motion.section>

        <motion.section className="pb-14 md:pb-20" {...fadeUp}>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">Industries We Support</h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {industries.map((industry) => (
              <Badge
                key={industry}
                className="rounded-full border border-black/15 bg-white px-3 py-1.5 text-xs text-[#1f2937] hover:bg-[#f3f4f6]"
              >
                {industry}
              </Badge>
            ))}
          </div>
        </motion.section>

        <motion.section className="rounded-3xl border border-black/10 bg-white p-6 md:p-8" {...fadeUp}>
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">What Sets Us Apart</h2>
          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {[
              "Execution tied to measurable growth",
              "Category-aware strategy and creative",
              "Dedicated team that moves fast",
            ].map((point) => (
              <div key={point} className="flex items-start gap-2 rounded-xl border border-black/10 p-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#111827]" />
                <p className="text-sm text-[#374151]">{point}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button className="rounded-full bg-[#111827] text-white hover:bg-[#1f2937]">
              Book a Discovery Call
            </Button>
            <Button variant="outline" className="rounded-full border-black/15 bg-transparent hover:bg-[#f9fafb]">
              View Full Portfolio
            </Button>
          </div>
        </motion.section>
      </main>

      <footer className="mx-auto mt-12 w-full max-w-6xl border-t border-black/10 px-5 py-8 md:px-8">
        <div className="grid gap-8 md:grid-cols-6">
          <div className="md:col-span-2">
            <Image
              src="https://uppearance.com/wp-content/uploads/2026/01/Uppearance-Logo-Light.png"
              alt="Uppearance logo"
              width={154}
              height={34}
              className="h-8 w-auto"
            />
            <p className="mt-3 max-w-md text-sm text-[#4b5563]">
              Creative digital partner helping brands grow with strategy, design, web, and
              performance marketing.
            </p>
          </div>
          <div>
            <p className="text-sm font-medium">Company</p>
            <ul className="mt-3 space-y-2 text-sm text-[#4b5563]">
              <li>About</li>
              <li>Portfolio</li>
              <li>Blog</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">Career</p>
            <ul className="mt-3 space-y-2 text-sm text-[#4b5563]">
              <li>Open Positions</li>
              <li>Join the Team</li>
              <li>Culture</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">Services</p>
            <ul className="mt-3 space-y-2 text-sm text-[#4b5563]">
              <li>Business Strategy</li>
              <li>Brand Identity</li>
              <li>Web Development</li>
              <li>Digital Marketing</li>
            </ul>
          </div>
          <div>
            <p className="text-sm font-medium">Contact</p>
            <ul className="mt-3 space-y-2 text-sm text-[#4b5563]">
              <li>Dubai, UAE</li>
              <li>hello@uppearance.com</li>
              <li>Book a Discovery Call</li>
            </ul>
          </div>
        </div>
        <Separator className="my-5 bg-black/10" />
        <div className="flex flex-col gap-2 text-xs text-[#6b7280] md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} Uppearance. All rights reserved.</p>
          <p>Minimal UI refresh with Next.js + shadcn/ui</p>
        </div>
      </footer>
    </div>
  );
}
