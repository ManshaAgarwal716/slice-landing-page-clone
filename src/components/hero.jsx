const Hero = () => {
  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden items-center text-center px-4 ">
      <div className="absolute animate-bounce
 top-24 left-10 w-24 h-24 bg-pink-400 rounded-2xl rotate-12 opacity-80"></div>
      <div className="absolute animate-bounce
 top-40 right-16 w-20 h-20 bg-yellow-300 rounded-full opacity-70"></div>
      <div className="absolute animate-bounce
 bottom-32 left-20 w-28 h-16 bg-purple-400 rounded-full opacity-60"></div>
      <div className="absolute animate-bounce
 bottom-20 right-10 w-16 h-16 bg-orange-300 rounded-xl rotate-6 opacity-70"></div>

 <h1 className="mt-12 text-[14vw] md:text-[10rem] font-extrabold leading-none uppercase text-lime-300">
  Slice the <br />
  Way You <br />
  Bank
</h1>



      <p className="mt-6 font-semibold uppercase text-white text-[30px] tracking-widest">
        The fine-print ends today
      </p>

      <p className="font-semibold uppercase text-white text-[30px] tracking-widest">
        Take control of your money and time
      </p>

    <div className="mt-10">
  <div className="flex items-center gap-4 bg-white/20 backdrop-blur-md border border-white/30 px-4 py-2 rounded-full shadow-lg">

    <span className="text-white text-sm md:text-base">
      Trusted by <b>18mn+ Indians</b>
    </span>

    <button className="bg-linear-to-r from-purple-700 to-indigo-900 text-white px-6 py-2 rounded-full font-semibold hover:scale-105 transition">
      Get slice
    </button>

  </div>
</div>


    </section>
  );
};

export default Hero;

        