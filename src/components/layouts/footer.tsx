
import { profile } from '@/data/profile';

const socials = [
  { label: 'LinkedIn', href: profile.links.linkedin },
  { label: 'GitHub', href: profile.links.github },
  { label: 'Fiverr', href: profile.links.fiverr },
  { label: 'Portfolio', href: profile.links.portfolio },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/923702440409',
  },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 py-14">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 md:flex-row md:items-center">

        <div>
          <p className="font-serif text-xl tracking-[0.2em]">
            {profile.name.toUpperCase()}
          </p>

          <p className="mt-2 text-sm text-ink/55">
            {profile.title} · {profile.location}
          </p>

          <p className="mt-3 text-sm text-ink/55">
            Graphic Design & Web Development
          </p>
        </div>

        <ul className="flex flex-wrap gap-6 text-sm">
          {socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-ink/70 transition hover:text-gold"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>

      </div>

      <p className="mx-auto mt-10 max-w-7xl px-6 text-xs text-ink/40">
        © {new Date().getFullYear()} {profile.name}. All rights reserved.
      </p>
    </footer>
  );
}