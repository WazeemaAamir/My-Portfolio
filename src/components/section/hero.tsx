
import Image from "next/image";
import { profile } from "@/data/profile";
import Reveal from "./reveal";

const businessSolutions = [
  {
    title: "Brand Identity",
    description:
      "I design logos and visual identities that give businesses a consistent and recognizable look.",
  },
  {
    title: "Social Media Designs",
    description:
      "From posts and stories to carousels and promotional graphics, I create visuals that help brands present themselves professionally.",
  },
  {
    title: "Website Development",
    description:
      "I build responsive, easy-to-use websites that help businesses showcase their products, services and work online.",
  },
  {
    title: "Product & Packaging Design",
    description:
      "I create labels, stickers, packaging concepts and other branded materials for businesses and product-based brands.",
  },
  {
    title: "Business & Print Design",
    description:
      "Business cards, brochures, menus, flyers and other designs that keep a business looking professional.",
  },
  {
    title: "Website Redesign & Support",
    description:
      "I help improve existing websites through redesigns, responsive layouts, bug fixes and ongoing updates.",
  },
];

export default function Hero({
  onViewResume,
}: {
  onViewResume: () => void;
}) {
  return (
    <section
      id="top"
      className="zone zone-hero relative overflow-hidden px-6 pt-36 pb-24 md:pt-44"
    >
      <div className="mx-auto max-w-5xl text-center">
        <Reveal>
          <div className="relative mx-auto mb-10 h-36 w-36 overflow-hidden rounded-full ring-1 ring-gold/50 ring-offset-4 ring-offset-ivory md:h-44 md:w-44">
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
          <p className="mb-6 text-xs uppercase tracking-[0.35em] text-gold">
            {profile.location}
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <h1 className="font-serif text-5xl leading-[1.05] text-ink md:text-7xl">
            {profile.name}
          </h1>
        </Reveal>

        <Reveal delay={0.25}>
          <p className="mt-6 font-serif text-2xl italic text-gold md:text-3xl">
            Brand design &amp; digital craft, built as one.
          </p>
        </Reveal>

        <Reveal delay={0.3}>
          <p className="mt-6 text-xs uppercase tracking-[0.25em] text-mist">
            Graphic Designer{" "}
            <span className="text-gold">&amp;</span> Full-Stack Web Developer
          </p>
        </Reveal>

        {/* About Me */}
        <Reveal delay={0.35}>
          <div className="mx-auto mt-10 max-w-3xl space-y-5 text-left leading-8 text-mist">
            <p>
              Hi, I&apos;m Wazeema. I&apos;m a graphic designer and web
              developer from Karachi, Pakistan. I enjoy working at the
              intersection of design and technology, turning ideas into
              visuals and websites that feel thoughtful, useful and
              professional.
            </p>

            <p>
              On the design side, I work on logos, brand identities,
              social media graphics, packaging and print materials.
              On the development side, I build responsive websites
              using React, Next.js, TypeScript and Tailwind CSS.
            </p>

            <p>
              I&apos;m especially interested in working with small
              businesses, startups, boutiques, fashion brands and
              entrepreneurs. I understand that every business has
              different needs, so I like to learn about the idea
              first and then work out a design or website that
              makes sense for it.
            </p>

            <p>
              My process is simple: understand what you need, plan
              the direction, create the work, make improvements
              based on feedback and deliver the finished result.
              I pay attention to the small details because they
              make a difference in the final experience.
            </p>

            <p>
              I&apos;m continuously learning and improving through
              independent work and practical projects. I&apos;m
              open to remote freelance projects and collaborations
              with businesses in Pakistan and internationally.
            </p>
          </div>
        </Reveal>

        {/* How I Can Help */}
        <Reveal delay={0.4}>
          <div className="mt-16 text-left">
            <h2 className="text-center font-serif text-3xl text-ink md:text-4xl">
              How I Can Help
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-mist">
              Whether you&apos;re starting a business or improving
              an existing one, I can help bring your ideas together
              through design and web development.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {businessSolutions.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-white/10 p-6 transition hover:border-gold/50"
                >
                  <h3 className="font-serif text-xl text-gold">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-mist">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Buttons */}
        <Reveal delay={0.45}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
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
              Let&apos;s Work Together
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
