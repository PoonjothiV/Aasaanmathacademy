import mathImage from "../assets/math hand.jpg"

function Inspiration() {
  return (
    <section className="w-full py-24 px-6 sm:px-10 lg:px-16 bg-white">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">

        {/* Image */}
        <div className="flex justify-center">
          <img
            src={mathImage}
            alt="Mathematics Powers Everything"
            className="rounded-2xl shadow-2xl w-full max-w-md hover:scale-105 transition duration-500"
          />
        </div>

        {/* Content */}
        <div className="space-y-6 text-center lg:text-left">

          <h2 className="font-heading text-3xl sm:text-4xl font-bold text-[#1E3A8A]">
            Mathematics Powers the Future
          </h2>

          <p className="text-gray-600 leading-relaxed">
            From Artificial Intelligence to Robotics, from Cryptography to Data Science —
            mathematics is the foundation of every modern technology.
          </p>

          <p className="text-gray-600 leading-relaxed">
            At AASAAN Math Academy, we don’t just teach formulas —
            we build the analytical thinking required to succeed in tomorrow’s world.
          </p>

          <div className="bg-[#F59E0B]/10 border-l-4 border-[#F59E0B] p-4 rounded-lg">
            <p className="font-semibold text-[#1E3A8A]">
              “Strong Math Skills = Strong Career Opportunities”
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Inspiration;