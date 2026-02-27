const Navbar = () => {
  return (
    <nav className="flex items-center justify-between px-6 md:px-12 py-6">

      <h1 className="text-white text-4xl font-bold tracking-tight">
        slice
      </h1>

      <div className="flex items-center gap-4">

        <button className="px-6 py-2 rounded-full text-white text-sm font-medium
          bg-linear-to-r from-purple-900 via-pink-700 to-pink-500
          shadow-lg transition-all duration-300
hover:px-8
">
          Credit card
        </button>

        <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black text-lg">
          ☰
        </button>

      </div>
    </nav>
  );
};

export default Navbar;
