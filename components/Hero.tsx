export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#F7EFE9]"
    >
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover pointer-events-none"
      >
        <source src="/hero-video.mp4" type="video/mp4" />
      </video>

      {/* Soft Overlay */}
      <div className="absolute inset-0 bg-[#F7EFE9]/55 pointer-events-none z-0" />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#F7EFE9]/20 via-[#F7EFE9]/40 to-[#F7EFE9]/70 pointer-events-none z-0" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-6 pt-[120px] md:pt-[130px] lg:pt-[150px] pb-16">
        <p className="tracking-[8px] uppercase text-[#6B3E26] text-sm md:text-base mb-6 font-medium">
          Welcome To CuddliNest
        </p>

        <h1 className="max-w-5xl text-[42px] leading-[1.1] sm:text-[56px] md:text-[72px] lg:text-[92px] font-medium text-[#6B3E26]">
          Wrapped in
          <span className="text-[#F08A72]"> Love</span>
          <br />
          Stitched in
          <span className="text-[#F08A72]"> Softness</span>
        </h1>

        <div className="flex items-center gap-4 mt-8">
          <div className="w-16 h-[2px] bg-[#E5B8A7]" />

          <div className="text-[#F08A72] text-xl">♥</div>

          <div className="w-16 h-[2px] bg-[#E5B8A7]" />
        </div>

        <p className="mt-10 max-w-2xl text-[18px] md:text-[22px] leading-relaxed text-[#6B3E26]">
          Thoughtfully curated baby clothing for your little one’s gentle
          beginnings.
        </p>

        <button className="mt-14 px-8 md:px-12 py-4 md:py-5 rounded-full bg-[#F08A72] text-white text-xl font-semibold hover:scale-105 hover:bg-[#EA7B62] transition duration-300 shadow-lg">
          Shop Now
        </button>
      </div>
    </section>
  );
}
