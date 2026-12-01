'use client';

import { useState } from 'react';
import Image from 'next/image';
import Background from '@/components/layouts/background';
import Header from '@/components/layouts/header';
import Hero from '@/components/section/hero';
import { About, Services, Process, Tools, WhyMe } from '@/components/section/sections';
import Skills from '@/components/section/skills';
import Projects from '@/components/section/projects';
import Contact from '@/components/section/contact';
import Footer from '@/components/layouts/footer';
import WhatsAppButton from '@/components/layouts/whatsapp';

export default function HomePage() {
  const [showResume, setShowResume] = useState(false);

  return (
    <>
     <Background />
      <Header />

      <main className="min-h-screen bg-ivory text-ink">
        <Hero onViewResume={() => setShowResume(true)} />
        <About />
        <Services />
        <Skills />
        <Projects />
        <Process />
        <Tools />
        <WhyMe />
        <Contact />
      </main>

      <Footer />
      <WhatsAppButton />

      {showResume && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-ink/85 p-4 backdrop-blur-sm"
          onClick={() => setShowResume(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview"
        >
          <div
            className="relative w-full max-w-4xl space-y-4 rounded-2xl border border-ink/10 bg-ivory p-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <p className="font-serif text-xl">Resume</p>
              <button
                onClick={() => setShowResume(false)}
                aria-label="Close resume preview"
                className="px-2 text-xl text-ink/60 transition hover:text-gold"
              >
                ✕
              </button>
            </div>

            <div className="h-[70vh] w-full overflow-auto rounded-lg">
              <Image
                src="/resume.jpeg"
                alt="Wazeema Amir resume"
                width={1200}
                height={1600}
                className="h-auto w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
}