
import Image from "next/image";
import { profile } from "@/data/profile";
import Reveal from "./reveal";

export default function Hero({ onViewResume }: { onViewResume: () => void }) {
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
            Graphic Designer <span className="text-gold">&amp;</span> Full-Stack Web Developer
          </p>
        </Reveal>

        {/* Professional Introduction */}
        <Reveal delay={0.35}>
          <div className="mx-auto mt-10 max-w-3xl space-y-6 text-left leading-8 text-mist">

            <p>
              Hello, I&apos;m Wazeema Amir, a Graphic Designer and Full-Stack
              Web Developer based in Karachi, Pakistan. I combine creative
              design with modern web technologies to help businesses build
              a strong, professional and consistent digital presence.
            </p>

            <p>
              My work brings together visual creativity, brand identity and
              website development. I create logos, brand identities, social
              media graphics, marketing materials and responsive websites
              designed around each business&apos;s goals, audience and identity.
            </p>

            <p>
              I work with startups, small businesses, clothing brands,
              boutiques, restaurants, beauty and skincare brands, real estate
              businesses, entrepreneurs and personal brands. Whether a
              business needs a new identity, promotional designs, a
              professional website or a complete digital presence, I aim to
              provide practical and cohesive solutions.
            </p>

            <p>
              Through Graphic Design, I help businesses communicate their
              identity, present their products and services professionally,
              and create consistent visual content for digital and print
              platforms.
            </p>

            <p>
              Through Web Development, I build responsive, user-friendly
              websites and web applications using technologies such as
              React.js, Next.js, TypeScript, Tailwind CSS and modern backend
              tools. My focus is on usability, performance, clean design
              and maintainable code.
            </p>

            <p>
              My approach begins with understanding the client&apos;s
              requirements, business goals and target audience. I then plan
              the creative or technical direction, develop the solution,
              review the details and deliver organized final work.
            </p>

            <p>
              I continuously develop my skills through practical projects,
              independent learning and hands-on experience. I enjoy
              combining design and technology to turn ideas into meaningful
              digital experiences.
            </p>

            <p>
              Based in Pakistan, I am available for remote freelance
              projects, international collaborations, short-term assignments
              and long-term opportunities.
            </p>

          </div>
        </Reveal>

        {/* Business Solutions */}
        <Reveal delay={0.4}>
          <div className="mt-16 text-left">
            <h2 className="font-serif text-3xl text-ink md:text-4xl text-center">
              How I Help Businesses
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-mist">
              Creative and technical solutions that help businesses
              establish their identity, connect with customers and
              strengthen their online presence.
            </p>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

              {[
                {
                  title: "Brand Identity",
                  description:
                    "Logo design, brand colours, typography and visual identity systems that help businesses build a recognizable image."
                },
                {
                  title: "Digital Marketing Design",
                  description:
                    "Social media posts, Instagram stories, carousels, promotional graphics and advertising creatives."
                },
                {
                  title: "Website Development",
                  description:
                    "Responsive, modern and user-friendly websites that present products, services and business information professionally."
                },
                {
                  title: "Product & Packaging Design",
                  description:
                    "Product labels, packaging concepts, stickers, catalogues and branded materials for product-based businesses."
                },
                {
                  title: "Business & Print Design",
                  description:
                    "Business cards, brochures, menus, flyers, posters, banners, stationery and professional company materials."
                },
                {
                  title: "Website Improvement",
                  description:
                    "Website redesign, responsive improvements, bug fixing, performance-focused development and ongoing maintenance."
                }
              ].map((item) => (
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

        {/* CTA Buttons */}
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
              Start a Project
            </a>

          </div>
        </Reveal>

      </div>
    </section>
  );
}
