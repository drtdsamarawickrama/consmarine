import Reveal from "@/components/ui/Reveal";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PageBanner from "@/components/ui/PageBanner";
import Container from "@/components/ui/Container";
import WhyPreview from "@/components/home/WhyPreview";
import ContactCTA from "@/components/home/ContactCTA";
import {
  aboutParagraphs,
  vision,
  mission,
  chairmanMessage,
} from "@/data/about";
import {
  Compass,
  Target,
  Gem,
  Ship,
  CheckCircle2,
  Award,
  ArrowRight,
  ArrowUpRight,
  Clock3,
  ClipboardCheck,
  Globe,
  Headphones,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Constellation Marine Consultant Services (Pvt) Ltd (CMCS). Independent marine surveying, marine consultancy, vision, mission, and leadership.",
};

const values = [
  {
    title: "Independence & Impartiality",
    desc: "Uncompromising objectivity protecting our clients' true interests in every survey and report.",
  },
  {
    title: "Professional Precision",
    desc: "Meticulous documentation and adherence to international maritime classification standards.",
  },
  {
    title: "Global Responsiveness",
    desc: "24/7 round-the-clock availability for emergency surveys and rapid worldwide deployment.",
  },
  {
    title: "Professional Integrity",
    desc: "Transparent communication, ethical conduct, and long-term client trust.",
  },
];

export default function AboutPage() {
  return (
    <main className="bg-soft-white text-midnight">
      {/* Cinematic Page Banner */}
      <PageBanner
        title="About Us "
        eyebrow="Our Company"
        subtitle="Trusted Expertise. Global Perspective. Professional Integrity."
        image="/images/hero/cmcs-cinematic-ship-1.webp"
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* 1. Company Story & Integrity — Architectural Soft White */}
      <section className="relative isolate py-20 lg:py-28 overflow-hidden bg-[#FAFBFC] text-midnight">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            {/* Left: Offset Photography Frame */}
            <Reveal
              variant="image"
              className="relative mx-auto w-full max-w-lg lg:max-w-none"
            >
              <div className="absolute -inset-3 rounded-3xl border border-stone-200 bg-stone-100/60 blur-[1px] transform -rotate-1 hidden sm:block" />

              <div className="relative aspect-4/3 overflow-hidden rounded-2xl border border-stone-200 shadow-[0_15px_40px_rgba(6,29,50,0.12)]">
                <Image
                  src="/images/gallery/imgupscaler-enhanced (1).jpg"
                  alt="Constellation Marine vessel operations"
                  fill
                  sizes="(max-width:1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                  priority
                />
                <div className="absolute inset-0 bg-linear-to-t from-midnight/40 via-transparent to-transparent" />
              </div>

              {/* Floating Stat Badge — Deep Ocean Navy */}
              <div className="absolute -bottom-6 -right-4 sm:-bottom-8 sm:right-6 rounded-2xl border border-aqua/30 bg-midnight/95 p-4 sm:p-5 text-white backdrop-blur-xl shadow-[0_15px_35px_rgba(6,29,50,0.3)] flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-br from-aqua to-teal-dark text-midnight shadow-md">
                  <Ship size={24} strokeWidth={2} />
                </div>
                <div>
                  <strong className="block text-2xl font-extrabold text-white sm:text-3xl">
                    20+
                  </strong>
                  <span className="text-xs font-semibold text-silver">
                    Years of Marine Surveying
                  </span>
                </div>
              </div>
            </Reveal>

            {/* Right: Authentic Company Story */}
            <Reveal variant="heading" delay={0.12}>
              <div className="mb-4 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-[#0284c7]">
                <span className="h-0.5 w-6 rounded-full bg-[#0284c7]" />
                Our Story
              </div>

              <h2 className="text-3xl font-extrabold tracking-tight text-[#071d33] sm:text-4xl lg:text-5xl leading-tight">
                Committed to Excellence in Marine Consultancy
              </h2>

              <div className="mt-6 space-y-4 text-base leading-relaxed text-[#52677c]">
                {aboutParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="text-justify [text-align-last:left]"
                    style={{ textAlign: "justify", textJustify: "inter-word" }}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#071d33] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-xs transition-all duration-300 hover:bg-[#0284c7]"
                >
                  Request a Survey <ArrowRight size={15} />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-full border border-[#e2e8f0] bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#071d33] shadow-xs transition-all duration-300 hover:border-[#0284c7] hover:bg-[#f8fafc]"
                >
                  Explore Services
                </Link>
              </div>
            </Reveal>
          </div>

          {/* Key Metrics / Stats Bar matching UI Mockup */}
          <div className="mt-16 border-t border-[#e2e8f0] pt-10">
            <div className="grid grid-cols-2 gap-6 sm:gap-8 lg:grid-cols-4">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f0f9ff] text-[#0284c7]">
                  <Clock3 size={24} strokeWidth={1.8} />
                </div>
                <div>
                  <strong className="block text-2xl font-extrabold text-[#071d33] sm:text-3xl">
                    20+
                  </strong>
                  <span className="text-xs font-semibold text-[#52677c]">
                    Years of Experience
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f0f9ff] text-[#0284c7]">
                  <ClipboardCheck size={24} strokeWidth={1.8} />
                </div>
                <div>
                  <strong className="block text-2xl font-extrabold text-[#071d33] sm:text-3xl">
                    100+
                  </strong>
                  <span className="text-xs font-semibold text-[#52677c]">
                    Projects Completed
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f0f9ff] text-[#0284c7]">
                  <Globe size={24} strokeWidth={1.8} />
                </div>
                <div>
                  <strong className="block text-2xl font-extrabold text-[#071d33] sm:text-3xl">
                    Global
                  </strong>
                  <span className="text-xs font-semibold text-[#52677c]">
                    Client Base
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#f0f9ff] text-[#0284c7]">
                  <Headphones size={24} strokeWidth={1.8} />
                </div>
                <div>
                  <strong className="block text-2xl font-extrabold text-[#071d33] sm:text-3xl">
                    24/7
                  </strong>
                  <span className="text-xs font-semibold text-[#52677c]">
                    Support
                  </span>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 2. Vision, Mission & Values Grid — Deep Ocean Navy */}
      <section className="cmcs-dark-section relative isolate py-20 lg:py-24 bg-[#071d33] text-white border-y border-[#35536c]">
        <Container>
          <Reveal
            variant="heading"
            className="text-center max-w-3xl mx-auto mb-16"
          >
            <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-aqua-light">
              <span className="h-0.5 w-6 rounded-full bg-aqua" />
              Core Foundations
              <span className="h-0.5 w-6 rounded-full bg-aqua" />
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Vision, Mission &amp; Guiding Principles
            </h2>
            <p className="mt-4 text-base text-silver">
              The core principles and commitments that define CMCS as an
              international benchmark in marine surveying.
            </p>
          </Reveal>

          <div className="grid gap-8 md:grid-cols-3 items-stretch">
            {/* Vision */}
            <Reveal variant="card" className="h-full flex flex-col">
              <div className="cmcs-card-dark cmcs-dark-card group relative flex h-full flex-col justify-between p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[5px] border border-[#70bfff]/45 bg-[#12476b] text-[#70bfff]">
                    <Compass size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-aqua-light transition-colors">
                    Our Vision
                  </h3>
                  <p
                    className="mt-4 text-sm leading-relaxed text-silver text-justify [text-align-last:left]"
                    style={{ textAlign: "justify", textJustify: "inter-word" }}
                  >
                    {vision}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-aqua/10 flex items-center gap-2 text-xs font-semibold text-aqua-light">
                  <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
                  <span>Global Benchmark in Marine Consultancy</span>
                </div>
              </div>
            </Reveal>

            {/* Mission */}
            <Reveal variant="card" delay={0.09} className="h-full flex flex-col">
              <div className="cmcs-card-dark cmcs-dark-card group relative flex h-full flex-col justify-between p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[5px] border border-[#70bfff]/45 bg-[#12476b] text-[#70bfff]">
                    <Target size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-aqua-light transition-colors">
                    Our Mission
                  </h3>
                  <p
                    className="mt-4 text-sm leading-relaxed text-silver text-justify [text-align-last:left]"
                    style={{ textAlign: "justify", textJustify: "inter-word" }}
                  >
                    {mission}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-aqua/10 flex items-center gap-2 text-xs font-semibold text-aqua-light">
                  <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
                  <span>24/7 Independent Maritime Solutions</span>
                </div>
              </div>
            </Reveal>

            {/* Values */}
            <Reveal variant="card" delay={0.18} className="h-full flex flex-col">
              <div className="cmcs-card-dark cmcs-dark-card group relative flex h-full flex-col justify-between p-7 transition-transform duration-300 hover:-translate-y-1 sm:p-8">
                <div>
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-[5px] border border-[#70bfff]/45 bg-[#12476b] text-[#70bfff]">
                    <Gem size={28} />
                  </div>
                  <h3 className="text-2xl font-bold text-white group-hover:text-aqua-light transition-colors">
                    Our Values
                  </h3>
                  <div className="mt-4 space-y-3">
                    {values.map((v) => (
                      <div
                        key={v.title}
                        className="border-b border-aqua/10 pb-2.5 last:border-0 last:pb-0"
                      >
                        <strong className="block text-xs font-bold text-white">
                          {v.title}
                        </strong>
                        <span className="text-[11px] text-silver leading-tight block mt-0.5">
                          {v.desc}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 pt-4 border-t border-aqua/10 flex items-center gap-2 text-xs font-semibold text-aqua-light">
                  <span className="h-1.5 w-1.5 rounded-full bg-aqua" />
                  <span>Upholding Highest Ethical Standards</span>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* 3. Leadership & Professional Accountability — Architectural Light Stone */}
      <section className="relative isolate py-20 lg:py-28 bg-[#E8EFF1] text-midnight">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_360px] items-start">
            <Reveal variant="heading">
              <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-bold uppercase tracking-[0.22em] text-maritime">
                <span className="h-0.5 w-6 rounded-full bg-maritime" />
                Executive Leadership
              </div>
              <h2 className="text-3xl font-extrabold tracking-tight text-midnight sm:text-4xl">
                Guiding with Experience and Vision
              </h2>
              <div className="mt-8 space-y-5 text-base leading-relaxed text-graphite/85 text-justify [text-align-last:left]">
                {chairmanMessage.filter(Boolean).map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            {/* Credibility and Affiliations Panel */}
            <Reveal
              variant="card"
              delay={0.12}
              className="rounded-2xl border border-stone-300 bg-white p-7 shadow-[0_10px_30px_rgba(6,29,50,0.08)]"
            >
              <h3 className="text-lg font-bold text-midnight flex items-center gap-2">
                <Award size={20} className="text-maritime" /> Verified
                Credentials
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-graphite/75">
                CMCS personnel maintain training credentials and professional
                associations with recognized maritime institutions.
              </p>

              <div className="mt-6 space-y-3">
                {[
                  {
                    file: "mclarens-maritime-academy.jpg",
                    name: "McLarens Maritime Academy",
                    href: "https://mma.lk/",
                  },
                  {
                    file: "lanka-academy.jpg",
                    name: "Lanka Academy",
                    href: "https://seamatelanka.co.uk/",
                  },
                  {
                    file: "nautical-institute.jpg",
                    name: "The Nautical Institute",
                    href: "https://www.nautinst.org/",
                  },
                ].map(({ file, name, href }) => (
                  <a
                    key={file}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-xl border border-stone-200 bg-[#FAFBFC] p-2.5 transition-all duration-300 hover:border-maritime/50 hover:bg-white hover:shadow-xs"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="relative h-12 w-16 shrink-0 rounded bg-white p-1 border border-stone-200 transition-transform duration-300 group-hover:scale-105">
                        <Image
                          src={"/images/credentials/" + file}
                          alt={name}
                          fill
                          sizes="80px"
                          className="object-contain"
                        />
                      </div>
                      <span className="text-xs font-semibold text-midnight group-hover:text-maritime transition-colors truncate">
                        {name}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="text-stone-400 shrink-0 transition-transform duration-300 group-hover:text-maritime group-hover:translate-x-0.5 group-hover:-translate-y-0.5 mr-1"
                    />
                  </a>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-maritime/20 bg-maritime/5 p-4">
                <div className="flex items-center gap-2 text-xs font-bold text-maritime">
                  <CheckCircle2 size={16} className="text-maritime" />
                  <span>Licensed Marine Consultancy</span>
                </div>
                <p className="mt-1 text-[11px] text-graphite/75">
                  All inspections adhere to international maritime safety, ISM,
                  and ISPS frameworks.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Why Choose Us Strengths */}
      <WhyPreview full />

      {/* Concluding CTA */}
      <ContactCTA />
    </main>
  );
}
