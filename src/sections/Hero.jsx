import { useEffect, useState } from "react";
import ramanujan from "../assets/ramanujan.png";

/* ---------- Count Up Hook ---------- */
function useCountUp(target, duration = 1500) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);

    const counter = setInterval(() => {
      start += increment;

      if (start >= target) {
        setCount(target);
        clearInterval(counter);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(counter);
  }, [target, duration]);

  return count;
}

function Hero() {
  const students = useCountUp(500);
  const success = useCountUp(95);
  const experience = useCountUp(10);

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen bg-white flex items-center overflow-hidden"
    >
      {/* Subtle Floating Symbols */}
      <div className="absolute inset-0 pointer-events-none">
        <span className="absolute top-20 left-10 text-5xl text-gray-200 animate-float">
          π
        </span>

        <span className="absolute bottom-24 right-12 text-6xl text-gray-200 animate-float-slow">
          ∑
        </span>

        <span className="absolute top-1/3 right-16 text-4xl text-gray-200 animate-float">
          √
        </span>

        <span className="absolute bottom-20 left-1/4 text-5xl text-gray-200 animate-float-slow">
          ∫
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto w-full px-6 sm:px-10 lg:px-16 py-20 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT CONTENT */}
        <div className="space-y-8 text-center lg:text-left">

          <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-[#1E3A8A]">
            Strong Foundations.
            <span className="block mt-3 text-[#F59E0B]">
              Brilliant Futures.
            </span>
          </h1>

          <p className="font-body text-gray-600 text-lg sm:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Building clarity in mathematics through structured teaching,
            conceptual understanding, and personal guidance.
          </p>

          <div className="flex flex-col sm:flex-row gap-5 justify-center lg:justify-start">
            <a
              href="#courses"
              className="bg-[#F59E0B] hover:bg-[#d97706] transition duration-300 px-8 py-3 rounded-full font-semibold text-white shadow-md hover:scale-105"
            >
              Explore Courses
            </a>

            <a
              href="#contact"
              className="border border-[#1E3A8A] text-[#1E3A8A] px-8 py-3 rounded-full hover:bg-[#1E3A8A] hover:text-white transition duration-300 font-semibold"
            >
              Contact Us
            </a>
          </div>

          {/* ---------- Animated Premium Stats ---------- */}
          <div className="grid grid-cols-3 gap-6 mt-12 text-center lg:text-left">

            <div className="relative">
              <h3 className="text-3xl font-bold text-[#1E3A8A]">
                {students}+
              </h3>
              <p className="text-gray-500 text-sm">Students Guided</p>
              <div className="absolute left-1/2 -bottom-2 w-10 h-[2px] bg-[#F59E0B] transform -translate-x-1/2 lg:left-0 lg:translate-x-0"></div>
            </div>

            <div className="relative">
              <h3 className="text-3xl font-bold text-[#1E3A8A]">
                {success}%
              </h3>
              <p className="text-gray-500 text-sm">Success Rate</p>
              <div className="absolute left-1/2 -bottom-2 w-10 h-[2px] bg-[#F59E0B] transform -translate-x-1/2 lg:left-0 lg:translate-x-0"></div>
            </div>

            <div className="relative">
              <h3 className="text-3xl font-bold text-[#1E3A8A]">
                {experience}+
              </h3>
              <p className="text-gray-500 text-sm">Years Experience</p>
              <div className="absolute left-1/2 -bottom-2 w-10 h-[2px] bg-[#F59E0B] transform -translate-x-1/2 lg:left-0 lg:translate-x-0"></div>
            </div>

          </div>

        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center mt-12 lg:mt-0">
          <div className="relative w-64 h-64 sm:w-72 sm:h-72 lg:w-96 lg:h-96 rounded-3xl overflow-hidden shadow-xl">
            <img
              src={ramanujan}
              alt="Srinivasa Ramanujan"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
}

export default Hero;