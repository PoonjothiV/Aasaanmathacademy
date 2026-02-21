import rajImage from "../assets/raj.jpeg";

function About() {
  return (
    <section
      id="about"
      className="w-full bg-[#F8FAFC] py-20 px-6 sm:px-8 lg:px-12"
    >
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* Image / Visual */}
        <div className="flex justify-center">
          <div className="w-72 sm:w-80 lg:w-96 rounded-3xl overflow-hidden shadow-2xl">
            <img
              src={rajImage}
              alt="AASAAN Math Academy"
              className="w-full h-auto object-cover transition duration-500 hover:scale-105"
            />
          </div>
        </div>

        {/* Content */}
        <div className="space-y-6 text-center lg:text-left">

          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1E3A8A]">
            About AASAAN Math Academy
          </h2>

          <p className="font-body text-gray-700 text-lg leading-relaxed">


            "Welcome to Aasaan Math Academy– Where Every Student Becomes a Topper!
            At our Math Tuition Centre, we believe every student has the potential to shine, regardless of their current level. Our vision is simple yet powerful:
            “Educate every learner from where they stand today to help them reach the pinnacle of excellence—centum.”

            We are dedicated to nurturing mathematical talent with passion, patience, and precision. With a deep commitment to the math community, we strive to create an environment where learning becomes joyful, concepts become clear, and success becomes inevitable.

            Course: State Board (Tamil Nadu), CBSE, ICSE & ISC, IGCSE / Cambridge, JEE (Main & Advanced), Competitive Exams, etc.

            Our mission: Empower all to excel in maths."
          </p>

          <p className="font-body text-gray-700 text-lg leading-relaxed">
            With structured guidance, regular assessments, and personal
            mentoring, we ensure every student achieves academic excellence.
          </p>

          {/* Stats */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center lg:justify-start">

            <div className="bg-white shadow-lg rounded-xl px-6 py-5 hover:shadow-xl transition duration-300">
              <h3 className="font-heading text-2xl font-bold text-[#1E3A8A]">
                50+
              </h3>
              <p className="text-gray-600">Students Guided</p>
            </div>

            <div className="bg-white shadow-lg rounded-xl px-6 py-5 hover:shadow-xl transition duration-300">
              <h3 className="font-heading text-2xl font-bold text-[#1E3A8A]">
                95%
              </h3>
              <p className="text-gray-600">Success Rate</p>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;