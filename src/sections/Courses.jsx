import {
  GraduationCap,
  BookOpen,
  Calculator,
  Trophy,
  Phone,
} from "lucide-react";
import { useState } from "react";

const courses = [
  { id: "foundation", title: "6th - 10th", icon: GraduationCap },
  { id: "cbse", title: "CBSE Mathematics", icon: BookOpen },
  { id: "higher-secondary", title: "11th & 12th Mathematics", icon: Calculator },
  { id: "aptitude", title: "Quantitative Aptitude Training", icon: Trophy },
];

function Courses() {
  const [openForm, setOpenForm] = useState(false);
  const [selectedCourse, setSelectedCourse] = useState("");
  const [formData, setFormData] = useState({
    studentName: "",
    phone: "",
    classLevel: "",
    board: "",
    mode: "",
    message: "",
  });

  const academyPhone = "917845637314"; // 🔥 Replace with your number

  const handleOpenForm = (courseTitle) => {
    setSelectedCourse(courseTitle);
    setOpenForm(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const {
      studentName,
      phone,
      classLevel,
      board,
      mode,
      message,
    } = formData;

    const whatsappMessage = `
Hello AASAAN Math Academy,

New Enquiry Details:
Student Name: ${studentName}
Phone Number: ${phone}
Class: ${classLevel}
School Board: ${board}
Course: ${selectedCourse}
Mode: ${mode}
Message: ${message}
    `;

    const whatsappURL = `https://wa.me/${academyPhone}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappURL, "_blank");
    setOpenForm(false);
  };

  return (
    <section
      id="courses"
      className="w-full py-24 px-6 sm:px-10 lg:px-16 bg-[#F8FAFC]"
    >
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#1E3A8A]">
            Our Courses
          </h2>
          <div className="w-20 h-1 bg-[#F59E0B] mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Course Grid */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {courses.map((course) => {
            const Icon = course.icon;

            return (
              <div
                key={course.id}
                className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-500 hover:-translate-y-3 text-center"
              >
                <div className="mb-6 flex justify-center">
                  <div className="w-16 h-16 flex items-center justify-center rounded-xl bg-gradient-to-br from-[#1E3A8A] to-[#0F172A] shadow-lg">
                    <Icon size={28} className="text-white" />
                  </div>
                </div>

                <h3 className="font-heading text-lg font-bold text-[#1E3A8A] mb-6">
                  {course.title}
                </h3>

                <button
                  onClick={() => handleOpenForm(course.title)}
                  className="bg-[#F59E0B] hover:bg-[#d97706] px-6 py-2 rounded-full text-white font-semibold transition"
                >
                  Enquire Now
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Enquiry Modal */}
      {openForm && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 px-4">
          <div className="bg-white rounded-2xl p-8 w-full max-w-lg shadow-2xl">

            <h3 className="font-heading text-xl font-bold text-[#1E3A8A] mb-6 text-center">
              Course Enquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                placeholder="Student Name"
                required
                className="w-full border rounded-lg px-4 py-2"
                onChange={(e) =>
                  setFormData({ ...formData, studentName: e.target.value })
                }
              />

              

              <input
                type="tel"
                placeholder="Phone Number"
                required
                className="w-full border rounded-lg px-4 py-2"
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />

              <input
                type="text"
                placeholder="Class"
                required
                className="w-full border rounded-lg px-4 py-2"
                onChange={(e) =>
                  setFormData({ ...formData, classLevel: e.target.value })
                }
              />

              {/* School Board Radio */}
              <div>
                <p className="text-sm font-semibold mb-2 text-gray-600">
                  School Board
                </p>

                <div className="flex gap-4">
                  {["State Board", "CBSE", "Other"].map((board) => (
                    <label key={board} className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="board"
                        value={board}
                        required
                        onChange={(e) =>
                          setFormData({ ...formData, board: e.target.value })
                        }
                      />
                      {board}
                    </label>
                  ))}
                </div>
              </div>

              <select
                required
                className="w-full border rounded-lg px-4 py-2"
                onChange={(e) =>
                  setFormData({ ...formData, mode: e.target.value })
                }
              >
                <option value="">Mode of Learning</option>
                <option>Offline</option>
                <option>Online</option>
              </select>

              <textarea
                placeholder="Additional Message (Optional)"
                className="w-full border rounded-lg px-4 py-2"
                rows="3"
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              ></textarea>

              {/* Buttons */}
              <div className="flex gap-4 mt-4">
                <button
                  type="submit"
                  className="flex-1 bg-[#F59E0B] hover:bg-[#d97706] text-white py-2 rounded-lg font-semibold transition"
                >
                  Send via WhatsApp
                </button>

                <a
                  href={`tel:${academyPhone}`}
                  className="flex-1 flex items-center justify-center gap-2 bg-[#1E3A8A] hover:bg-[#0F172A] text-white py-2 rounded-lg font-semibold transition"
                >
                  <Phone size={18} />
                  Call
                </a>
              </div>

            </form>

            <button
              onClick={() => setOpenForm(false)}
              className="mt-6 text-sm text-gray-500 hover:text-red-500 block mx-auto"
            >
              Cancel
            </button>

          </div>
        </div>
      )}
    </section>
  );
}

export default Courses;