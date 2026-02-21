import studentResults from "../data/studentResults";

function StudentResults() {
  return (
    <section className="w-full py-24 bg-gradient-to-b from-white to-[#F8FAFC] overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#1E3A8A]">
            Our Student Achievements
          </h2>
          <div className="w-20 h-1 bg-[#F59E0B] mx-auto mt-4 rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Celebrating excellence and outstanding academic performance.
          </p>
        </div>

        {/* Gradient Fade Edges */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-20 sm:w-24 bg-gradient-to-r from-white to-transparent z-10"></div>
        <div className="pointer-events-none absolute right-0 top-0 h-full w-20 sm:w-24 bg-gradient-to-l from-white to-transparent z-10"></div>

       {/* Scrolling Wrapper */}
<div className="overflow-x-auto sm:overflow-hidden scrollbar-hide">
  <div className="flex gap-6 sm:gap-8 sm:animate-scroll snap-x snap-mandatory">

    {[...studentResults, ...studentResults].map((student, index) => (
      <div
        key={index}
        className="relative min-w-[220px] sm:min-w-[260px] snap-start bg-white rounded-2xl shadow-md p-5 sm:p-6 text-center flex-shrink-0 transition-all duration-300 hover:shadow-xl hover:-translate-y-2"
      >
                {/* Topper Badge */}
                {student.percentage === "100%" && (
                  <span className="absolute top-3 right-3 bg-[#F59E0B] text-white text-xs px-2 py-1 rounded-full shadow">
                    Topper
                  </span>
                )}

                <img
                  src={student.image || "/students/default.jpg"}
                  alt={student.name}
                  className="w-20 h-20 sm:w-24 sm:h-24 mx-auto rounded-full object-cover mb-4 border-4 border-[#F59E0B]/20"
                />

                <h3 className="font-semibold text-[#1E3A8A] text-base sm:text-lg">
                  {student.name}
                </h3>

                <p className="text-xs sm:text-sm text-gray-500 mt-1">
                  {student.school}
                </p>

                <div className="mt-3 sm:mt-4">
                  <p className="text-xl sm:text-2xl font-bold bg-gradient-to-r from-[#F59E0B] to-[#d97706] bg-clip-text text-transparent">
                    {student.percentage}
                  </p>
                  <p classNameFscro="text-xs text-gray-500">
                    {student.year}
                  </p>
                </div>

              </div>
            ))}

          </div>
        </div>

      </div>
    </section>
  );
}

export default StudentResults;