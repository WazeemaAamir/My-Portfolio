export default function Background() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#08090d]"
    >
      {/* Base: charcoal fading into navy at the top */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#0d1424_0%,#08090d_45%,#08090d_100%)] opacity-90" />

      {/* Grid lines */}
      <div className="bg-grid absolute inset-0" />

      {/* Hero glow: centered, champagne */}
      <div className="orb-gold animate-drift absolute left-1/2 top-[-14rem] h-[30rem] w-[30rem] -translate-x-1/2 rounded-full md:h-[46rem] md:w-[46rem]" />

      {/* Navy orbs */}
      <div className="orb-navy animate-drift absolute -left-40 top-[28%] h-[26rem] w-[26rem] rounded-full md:h-[34rem] md:w-[34rem]" />
      <div className="orb-navy animate-drift absolute -right-48 top-[62%] h-[24rem] w-[24rem] rounded-full md:h-[32rem] md:w-[32rem]" />

      {/* Small gold orb, lower left */}
      <div className="orb-gold absolute left-[8%] top-[88%] h-[16rem] w-[16rem] rounded-full opacity-70 md:h-[22rem] md:w-[22rem]" />

      {/* Glass shapes: desktop only to keep mobile light */}
      <div className="glass-shape absolute right-[7%] top-[20%] hidden h-64 w-64 rotate-12 md:block" />
      <div className="glass-shape absolute left-[5%] top-[66%] hidden h-44 w-44 -rotate-6 md:block" />

      {/* Golden reflection across the lower page */}
      <div className="light-sweep absolute inset-x-0 top-[45%] h-[40%] opacity-60" />

      {/* Grain, last so it covers everything */}
      <div className="bg-grain absolute inset-0" />
    </div>
  );
}