'use client';

import { useState, type FormEvent } from 'react';
import { profile } from '@/data/profile';

type Status = 'idle' | 'sending' | 'success' | 'error';

const services = ['Logo Design', 'Graphic Design', 'Website Design', 'Web Development'];

export default function ContactSection() {
  const [status, setStatus] = useState<Status>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    setStatus('sending');
    setFeedback('');

    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      message: formData.get('message'),
    };

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (res.ok) {
        setStatus('success');
        setFeedback('Message sent. Thank you, I will be in touch soon.');
        form.reset();
      } else {
        console.error('API Error:', result);
        setStatus('error');
        setFeedback(result.errors?.[0]?.message || result.message || 'Failed to send message.');
      }
    } catch (error) {
      console.error('Contact form error:', error);
      setStatus('error');
      setFeedback('Unable to send message. Please try again later.');
    }
  };

  const input =
    'w-full rounded-lg border border-white/15 bg-white/[0.03] px-4 py-3 text-ink placeholder:text-mist/60 outline-none transition focus:border-gold';

  const phone = profile.whatsapp;
  const formattedPhone = `+${phone.slice(0, 2)} ${phone.slice(2, 5)} ${phone.slice(5)}`;

  return (
    <section id="contact" className="zone zone-contact py-28">
      <div className="mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.35em] text-gold">Contact</p>
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">
            Let&apos;s build something considered.
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-mist">
            I&apos;m available for logo design, brand identity, social media and print design, website
            development, and freelance collaborations.
          </p>

          <div className="mt-10 space-y-7">
            <div>
              <span className="block text-xs uppercase tracking-[0.25em] text-mist">Email</span>
              <a href={`mailto:${profile.email}`} className="mt-2 inline-block text-gold hover:underline">
                {profile.email}
              </a>
            </div>

            <div>
              <span className="block text-xs uppercase tracking-[0.25em] text-mist">WhatsApp</span>
              <a
                href={`https://wa.me/${profile.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-block text-gold hover:underline"
              >
                {formattedPhone} ↗
              </a>
            </div>

            <div>
              <span className="block text-xs uppercase tracking-[0.25em] text-mist">Profiles</span>
              <div className="mt-2 flex flex-wrap gap-5 text-sm text-ink/80">
                <a
                  href={profile.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-gold"
                >
                  LinkedIn ↗
                </a>
                <a
                  href={profile.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-gold"
                >
                  GitHub ↗
                </a>
                <a
                  href={profile.links.fiverr}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-gold"
                >
                  Fiverr ↗
                </a>
              </div>
            </div>

            <div>
              <span className="block text-xs uppercase tracking-[0.25em] text-mist">Services</span>
              <div className="mt-3 flex flex-wrap gap-2">
                {services.map((service) => (
                  <span
                    key={service}
                    className="rounded-full border border-white/15 px-3 py-1 text-xs text-ink/80"
                  >
                    {service}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-ink/85">
              Name
            </label>
            <input id="name" type="text" name="name" placeholder="Your name" required className={input} />
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-ink/85">
              Email
            </label>
            <input
              id="email"
              type="email"
              name="email"
              placeholder="you@example.com"
              required
              className={input}
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-ink/85">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="Tell me about your project"
              required
              className={`${input} resize-none`}
            />
          </div>

          <button
            type="submit"
            disabled={status === 'sending'}
            className="w-full rounded-full bg-gold px-8 py-4 text-sm font-medium text-ivory transition hover:bg-gold-soft disabled:cursor-not-allowed disabled:opacity-60"
          >
            {status === 'sending' ? 'Sending…' : 'Send Message'}
          </button>

          {feedback && (
            <p
              className={`text-center text-sm ${
                status === 'success' ? 'text-gold' : status === 'error' ? 'text-red-300' : 'text-mist'
              }`}
            >
              {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}