import { Clock, School, CalendarDays, Monitor } from "lucide-react";

function BatchTimings() {
  const batches = [
    {
      title: "Morning Batch",
      time: "6:00 AM – 8:00 AM",
      desc: "Ideal for focused early learning before school hours.",
      icon: Clock,
    },
    {
      title: "Evening Batch",
      time: "4:30 PM – 6:30 PM",
      desc: "After-school structured sessions with guided practice.",
      icon: School,
    },
    {
      title: "Weekend Special",
      time: "Saturday & Sunday",
      desc: "Extended sessions for revision and competitive preparation.",
      icon: CalendarDays,
    },
    {
      title: "Online Classes",
      time: "Flexible Timings",
      desc: "Live interactive online classes for remote learners.",
      icon: Monitor,
    },
  ];

  return (
    <section
      id="batches"
      className="w-full py-24 px-6 sm:px-10 lg:px-16 bg-[#F8FAFC]"
    >
      <div className="max-w-5xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-20">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#1E3A8A]">
            Batch Timings
          </h2>
          <div className="w-20 h-1 bg-[#F59E0B] mx-auto mt-4 rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Structured schedules designed to suit every student’s academic routine.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative border-l-2 border-[#1E3A8A]/20">

          {batches.map((batch, index) => {
            const Icon = batch.icon;

            return (
              <div
                key={index}
                className="relative pl-12 pb-14 group"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-[#F59E0B] flex items-center justify-center shadow-md group-hover:scale-110 transition">
                  <Icon size={14} className="text-white" />
                </div>

                {/* Content */}
                <h3 className="font-heading text-xl font-semibold text-[#1E3A8A]">
                  {batch.title}
                </h3>

                <p className="text-[#F59E0B] font-semibold mt-1">
                  {batch.time}
                </p>

                <p className="text-gray-600 mt-3 leading-relaxed">
                  {batch.desc}
                </p>
              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default BatchTimings;