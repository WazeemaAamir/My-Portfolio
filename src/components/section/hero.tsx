import Image from "next/image";
import { profile } from "@/data/profile";
import Reveal from "./reveal";

export default function Hero({ onViewResume }: { onViewResume: () => void }) {
  return (
    <section id="top" className="zone zone-hero relative overflow-hidden px-6 pt-36 pb-24 md:pt-44">
      <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
        <Reveal>
          <div className="relative mb-10 h-36 w-36 overflow-hidden rounded-full ring-1 ring-gold/50 ring-offset-4 ring-offset-ivory md:h-44 md:w-44">
            <Image
              src="/profile.jpg"
              alt={profile.name}
              fill
              sizes="(max-width: 768px) 144px, 176px"
              priority
              data-pin-nopin="true"
              className="object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-gold">{profile.location}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <h1 className="font-serif text-5xl leading-[1.05] text-ink md:text-7xl">{profile.name}</h1>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-6 font-serif text-2xl italic text-gold md:text-3xl">
            Brand design &amp; digital craft, built as one.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-mist">
            Graphic Designer <span className="text-gold">&amp;</span> Full-Stack Web Developer
          </p>
        </Reveal>

        <Reveal delay={0.35}>
          <p className="mt-8 max-w-2xl leading-relaxed text-mist">{profile.description}</p>
        </Reveal>

        <Reveal delay={0.45}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onViewResume}
              className="rounded-full border border-white/20 px-7 py-3.5 text-sm text-ink transition hover:border-gold hover:text-gold"
            >
              View Resume
            </button>

            <a
              href="/resume.jpeg"
              download="Resume.jpeg"
              className="rounded-full bg-gold px-7 py-3.5 text-sm font-medium text-ivory transition hover:bg-gold-soft"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="px-4 py-3.5 text-sm text-mist underline underline-offset-4 transition hover:text-gold"
            >
              Start a Project
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}