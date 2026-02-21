import { useState } from "react";

function Navbar() {
  const [open, setOpen] = useState(false);

  const menuItems = ["About", "Courses", "Testimonials", "Contact"];

  return (
    <nav className="fixed w-full top-0 z-50 bg-transparent py-4">
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">

        {/* Logo */}
        <h1 className="font-heading text-2xl font-bold tracking-wide text-white">
          <span className="text-[#F59E0B]"></span>
        </h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10 font-body text-white items-center">
          {menuItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-[#F59E0B] transition duration-300"
            >
              {item}
            </a>
          ))}
        </div>

        {/* Hamburger */}
        <button
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 relative"
          onClick={() => setOpen(!open)}
        >
          <span
            className={`absolute h-[2px] w-6 bg-white transition-all duration-300 ${open ? "rotate-45" : "-translate-y-2"
              }`}
          ></span>

          <span
            className={`absolute h-[2px] w-6 bg-white transition-all duration-300 ${open ? "opacity-0" : "opacity-100"
              }`}
          ></span>

          <span
            className={`absolute h-[2px] w-6 bg-white transition-all duration-300 ${open ? "-rotate-45" : "translate-y-2"
              }`}
          ></span>
        </button>
      </div>


     {/* Overlay */}
{open && (
  <div
    className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
    onClick={() => setOpen(false)}
  ></div>
)}

{/* Side Drawer */}
<div
  className={`fixed top-0 right-0 h-85 w-64 bg-gradient-to-b from-[#1E3A8A] to-[#0F172A] shadow-2xl z-50 transform transition-transform duration-300 ${
    open ? "translate-x-0" : "translate-x-full"
  }`}
>
  <div className="p-6 space-y-8 font-body text-lg text-white">

    {/* Close Button */}
    <button
      className="text-right w-full text-2xl text-white hover:text-[#F59E0B] transition"
      onClick={() => setOpen(false)}
    >
      ✕
    </button>

    {/* Menu Items */}
    {menuItems.map((item) => (
      <a
        key={item}
        href={`#${item.toLowerCase()}`}
        className="block border-b border-white/10 pb-2 hover:text-[#F59E0B] transition duration-300"
        onClick={() => setOpen(false)}
      >
        {item}
      </a>
    ))}

  </div>
</div>
    </nav>
  );
}

export default Navbar;