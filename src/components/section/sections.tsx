import Reveal from "./reveal";
import { profile } from "@/data/profile";

export function SectionHeader({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <Reveal className="mb-16 max-w-2xl">
      <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">{eyebrow}</p>
      <h2 className="font-serif text-4xl leading-tight md:text-5xl">{title}</h2>
      <div className="gold-line mt-8" />
    </Reveal>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto max-w-7xl px-6 py-28">
      <div className="grid gap-16 md:grid-cols-2">
        <Reveal>
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">About</p>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Design that thinks like a brand. Code that performs like one.
          </h2>
        </Reveal>
        <Reveal delay={0.15} className="space-y-6 leading-relaxed text-ink/70">
          <p>
            I work at the intersection of visual identity and web engineering. Most projects begin with a brand
            concept and end with a fast, responsive website or a complete set of marketing assets.
          </p>
          <p>
            Based in {profile.location}, I collaborate remotely with clients internationally, on freelance projects
            and long-term work.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

const designServices = [
  "Logo Design",
  "Brand Identity Design",
  "Social Media Post Design",
  "Instagram Carousels & Stories",
  "Flyers & Posters",
  "Banners & Brochures",
  "Business Cards & Stationery",
  "Product Labels & Packaging",
  "Digital Invitations",
  "Reels & Video Editing",
  "Sticker Design",
];

const devServices = [
  "Responsive Web Design",
  "Full-Stack Development",
  "Website Redesign",
  "React.js & Next.js Applications",
  "TypeScript Development",
  "Bug Fixing",
  "Website Maintenance",
];

function ServiceColumn({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="h-full rounded-2xl border border-ink/10 bg-white/50 p-10">
      <p className="mb-8 font-serif text-2xl">{label}</p>
      <ul className="grid gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <li key={item} className="flex items-start gap-3 text-sm text-ink/75">
            <span className="mt-2 h-px w-4 shrink-0 bg-gold" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-7xl px-6 py-28">
      <SectionHeader eyebrow="Services" title="Two disciplines. One standard of quality." />
      <div className="grid gap-8 lg:grid-cols-2">
        <Reveal>
          <ServiceColumn label="Graphic Design" items={designServices} />
        </Reveal>
        <Reveal delay={0.15}>
          <ServiceColumn label="Web Development" items={devServices} />
        </Reveal>
      </div>
    </section>
  );
}

const steps = [
  { n: "01", t: "Discover", d: "Goals, audience, and competitive landscape mapped before any visuals." },
  { n: "02", t: "Concept", d: "Direction explored through moodboards, typography, and rough structure." },
  { n: "03", t: "Craft", d: "Refined design and clean, maintainable code built in tight review loops." },
  { n: "04", t: "Deliver", d: "Final files, handover documentation, and deployment support." },
];

export function Process() {
  return (
    <section id="process" className="mx-auto max-w-7xl px-6 py-28">
      <SectionHeader eyebrow="Creative Process" title="A structured path from idea to launch." />
      <div className="grid gap-10 md:grid-cols-4">
        {steps.map((s, i) => (
          <Reveal key={s.n} delay={i * 0.1}>
            <p className="font-serif text-5xl text-gold/60">{s.n}</p>
            <h3 className="mt-4 font-serif text-2xl">{s.t}</h3>
            <p className="mt-3 text-sm leading-relaxed text-ink/65">{s.d}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const tools = {
  Design: ["Adobe Photoshop", "Adobe Illustrator", "Canva", "Photopea", "Video editing tools"],
  Development: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Git & GitHub", "Vercel"],
};

export function Tools() {
  return (
    <section className="mx-auto max-w-7xl px-6 pb-28">
      <SectionHeader eyebrow="Tools & Technologies" title="The tools behind the work." />
      <div className="grid gap-8 md:grid-cols-2">
        {Object.entries(tools).map(([group, list]) => (
          <Reveal key={group} className="rounded-2xl border border-ink/10 p-10">
            <p className="mb-6 font-serif text-2xl">{group}</p>
            <p className="leading-loose text-ink/70">{list.join("  ·  ")}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

const reasons = [
  { t: "Dual expertise", d: "One collaborator for the brand, the visuals, and the website that carries them." },
  { t: "Remote-ready", d: "Clear communication and structured updates across time zones." },
  { t: "Clean handover", d: "Organized source files and well-documented, maintainable code." },
  { t: "Detail-driven", d: "Typography, spacing, and performance treated as part of the brand." },
];

export function WhyMe() {
  return (
    <section className="bg-ivory-deep py-28">
      <div className="mx-auto max-w-7xl px-6">
        <SectionHeader eyebrow="Why Work With Me" title="What you can expect when we work together." />
        <div className="grid gap-x-12 gap-y-14 md:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.t} delay={i * 0.08}>
              <h3 className="font-serif text-2xl">{r.t}</h3>
              <p className="mt-3 leading-relaxed text-ink/65">{r.d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}