 // src/components/sections/Hero.jsx

export default function Hero() {
  return (
    <section className="relative flex flex-col md:flex-row items-center justify-between max-w-7xl mx-auto px-6 pt-32 pb-20">
      {/* Left Content */}
      <div className="text-center md:text-left max-w-xl">
        <h2 className="text-4xl md:text-6xl font-heading font-bold text-light mb-6 leading-tight">
          Power Up Your <span className="text-primary">Gaming Setup</span>
        </h2>
        <p className="text-gray-400 mb-8">
          Discover the ultimate gaming gear — from high-performance rigs to
          RGB-infused peripherals. Unleash your potential with NeoCore.
        </p>
        <div className="flex justify-center md:justify-start gap-4">
          <button className="bg-primary text-dark px-6 py-3 rounded-xl font-semibold hover:bg-secondary transition">
            Explore Gear
          </button>
          <button className="border border-primary text-primary px-6 py-3 rounded-xl font-semibold hover:bg-primary hover:text-dark transition">
            Learn More
          </button>
        </div>
      </div>

      {/* Right Image */}
      <div className="mt-10 md:mt-0 md:w-1/2">
        <img
          src="https://images.unsplash.com/photo-1614676472202-6a44ac6a7b6d?auto=format&fit=crop&w=1920&q=80"
          alt="RGB gaming setup with dual monitors"
          className="w-full drop-shadow-[0_0_30px_#8B5CF6] rounded-2xl"
          loading="lazy"
        />
      </div>

      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-dark via-dark/90 to-black"></div>
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/20 blur-[120px] rounded-full -z-10"></div>
    </section>
  );
}
