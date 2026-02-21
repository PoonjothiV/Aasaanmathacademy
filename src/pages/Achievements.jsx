function Achievements() {
  return (
    <section
      id="achievements"
      className="w-full py-24 px-6 sm:px-10 lg:px-16 bg-white"
    >
      <div className="max-w-6xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#1E3A8A]">
            Academic Achievements
          </h2>
          <div className="w-20 h-1 bg-[#F59E0B] mx-auto mt-4 rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Consistent academic excellence and outstanding student performance.
          </p>
        </div>

        {/* Highlight Stats */}
        <div className="grid sm:grid-cols-3 gap-10 text-center mb-20">

          <div>
            <h3 className="text-4xl font-bold text-[#1E3A8A]">100%</h3>
            <p className="text-gray-600 mt-2">Pass Percentage</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#1E3A8A]">10+</h3>
            <p className="text-gray-600 mt-2">Centum Scores</p>
          </div>

          <div>
            <h3 className="text-4xl font-bold text-[#1E3A8A]">95%+</h3>
            <p className="text-gray-600 mt-2">Students Scored Above 80%</p>
          </div>

        </div>

        {/* Board Exam Results */}
        <div className="mb-16">
          <h3 className="font-heading text-2xl text-[#1E3A8A] mb-6">
            Board Examination Results
          </h3>

          <div className="space-y-4 border-l-2 border-[#1E3A8A]/20 pl-6">

            <div>
              <p className="font-semibold text-[#1E3A8A]">
                12th Standard Mathematics
              </p>
              <p className="text-gray-600 text-sm">
                Highest Score: 100 / 100
              </p>
            </div>

            <div>
              <p className="font-semibold text-[#1E3A8A]">
                10th Standard Mathematics
              </p>
              <p className="text-gray-600 text-sm">
                Highest Score: 99 / 100
              </p>
            </div>

          </div>
        </div>

        {/* Competitive Success */}
        <div>
          <h3 className="font-heading text-2xl text-[#1E3A8A] mb-6">
            Competitive Exam Performance
          </h3>

          <div className="space-y-4 border-l-2 border-[#F59E0B]/40 pl-6">

            <div>
              <p className="font-semibold text-[#1E3A8A]">
                Aptitude & Entrance Exams
              </p>
              <p className="text-gray-600 text-sm">
                Students qualified in various state and national-level competitive exams.
              </p>
            </div>

            <div>
              <p className="font-semibold text-[#1E3A8A]">
                Olympiad Participation
              </p>
              <p className="text-gray-600 text-sm">
                Active participation and merit rankings in mathematics competitions.
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Achievements;