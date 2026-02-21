import {
  BrainCircuit,
  BookMarked,
  LineChart,
  Sparkles,
} from "lucide-react";
import { useEffect, useRef } from "react";

const features = [
  {
    id: "foundation",
    title: "Strong Concept Foundation",
    desc: "We ensure every student understands core mathematical concepts clearly before moving to advanced problem-solving.",
    icon: BrainCircuit,
  },
  {
    id: "problem-solving",
    title: "Step-by-Step Problem Solving",
    desc: "Complex problems are broken into simple, logical steps to eliminate confusion and build confidence.",
    icon: BookMarked,
  },
  {
    id: "exam-prep",
    title: "Board & Exam Preparation",
    desc: "Focused preparation for school exams with structured practice and result-oriented strategies.",
    icon: LineChart,
  },
  {
    id: "confidence",
    title: "Confidence in Mathematics",
    desc: "We remove fear of mathematics and help students approach every question with clarity and confidence.",
    icon: Sparkles,
  },
];

function WhyChooseUs() {
  const headingRef = useRef(null);

  useEffect(() => {
    const heading = headingRef.current;
    if (!heading) return;

    const revealAnimation = () => {
      const words = heading.querySelectorAll(".reveal-word");
      words.forEach((word, index) => {
        setTimeout(() => {
          word.classList.add("active");
        }, index * 150);
      });

      const sweep = heading.querySelector(".gold-sweep");
      if (sweep) {
        setTimeout(() => {
          sweep.classList.add("active");
        }, 700);
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          revealAnimation();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(heading);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="why"
      className="w-full py-24 px-6 sm:px-10 lg:px-16 bg-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-20">
          <h2
            ref={headingRef}
            className="animated-heading font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A8A] leading-tight"
          >
            <span className="reveal-word mr-2 inline-block">Why</span>
            <span className="reveal-word mr-4 inline-block">Choose</span>

            <span className="gold-sweep inline-block">
              <span className="reveal-word text-[#F59E0B] mr-2 inline-block">
                AASAAN
              </span>
              <span className="reveal-word text-[#F59E0B] mr-2 inline-block">
                MATH
              </span>
              <span className="reveal-word text-[#F59E0B] inline-block">
                ACADEMY?
              </span>
            </span>
          </h2>

          <p className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto">
            A structured approach to mastering mathematics with clarity,
            precision, and confidence.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.id}
                className="group relative bg-[#F8FAFC] rounded-2xl p-8 shadow-md hover:shadow-2xl transition-all duration-500 hover:-translate-y-4"
              >
                {/* Icon */}
                <div className="mb-8 flex justify-center">
                  <div className="relative w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#0F172A] shadow-lg group-hover:scale-110 transition duration-500">
                    <Icon size={30} className="text-white" />
                    <div className="absolute inset-0 rounded-xl bg-[#F59E0B] opacity-0 group-hover:opacity-20 blur-xl transition duration-500"></div>
                  </div>
                </div>

                <h3 className="font-heading text-xl font-semibold text-[#1E3A8A] mb-4 text-center">
                  {item.title}
                </h3>

                <p className="text-gray-600 font-body leading-relaxed text-center">
                  {item.desc}
                </p>

                <div className="absolute bottom-0 left-0 h-1 w-0 bg-[#F59E0B] transition-all duration-500 group-hover:w-full"></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default WhyChooseUs;