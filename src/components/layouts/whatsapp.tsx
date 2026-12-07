import { profile } from '@/data/profile';

export default function WhatsAppButton() {
  const text = encodeURIComponent("Hi Wazeema, I'd like to discuss a project.");

  return (
    <a
      href={`https://wa.me/${profile.whatsapp}?text=${text}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-50 rounded-full bg-ink px-5 py-3 text-sm text-ivory shadow-xl transition hover:bg-gold hover:text-ink"
    >
      WhatsApp
    </a>
  );
}