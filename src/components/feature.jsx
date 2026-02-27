const FeatureIntro = () => {
  return (
    <section className="relative min-h-screen overflow-hidden">

      <div className="absolute inset-0 bg-linear-to-b from-blue-500 via-sky-300 to-white"></div>

      <div className="relative z-10 flex flex-col items-center text-center px-6 pt-32">

        <p className="max-w-4xl text-white text-xl leading-relaxed">
          At slice, we believe banking should work for you — not the other
          way around. We've removed the fine print, the confusing fees, and
          the outdated systems.
        </p>

        <div className="mt-16 bg-pink-500 text-white px-8 py-3 rounded-full text-3xl font-bold rotate-[-5deg]">
          SAY NO TO 👎
        </div>

        <h2 className="mt-8 text-5xl md:text-7xl font-extrabold text-black leading-tight uppercase">
          Interest earned <br />
          with asterisks
        </h2>

      </div>
    </section>
  );
};

export default FeatureIntro;
