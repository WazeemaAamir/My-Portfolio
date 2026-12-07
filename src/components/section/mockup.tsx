import Image from "next/image";

/** Browser-style frame. Shows the image when provided, otherwise a branded placeholder. */
export default function Mockup({
  image,
  alt,
  label,
  fit = "cover",
}: {
  image?: string;
  alt: string;
  label: string;
  fit?: "cover" | "contain";
}) {
  return (
    <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-ivory shadow-2xl shadow-black/40">
      <div className="flex h-6 items-center gap-1.5 border-b border-white/10 bg-black/30 px-3">
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
        <span className="h-2 w-2 rounded-full bg-white/20" />
      </div>

      {image ? (
        <div className="absolute inset-x-0 bottom-0 top-6 bg-[#15171d]">
          <Image
            src={image}
            alt={alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className={fit === "contain" ? "object-contain p-4" : "object-cover"}
          />
        </div>
      ) : (
        <div className="absolute inset-x-0 bottom-0 top-6 flex items-center justify-center bg-gradient-to-br from-[#1b2030] to-[#08090d] px-6 text-center">
          <span className="font-serif text-xl tracking-[0.2em] text-gold/80 md:text-2xl">{label}</span>
        </div>
      )}
    </div>
  );
}