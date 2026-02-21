import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const academyPhone = "917845637314"; // 🔥 replace with real number

  const handleSubmit = (e) => {
    e.preventDefault();

    const message = `
Hello AASAAN Math Academy,

New Contact Enquiry:

Name: ${formData.name}
Phone: ${formData.phone}
Message: ${formData.message}
    `;

    const whatsappURL = `https://wa.me/${academyPhone}?text=${encodeURIComponent(
      message
    )}`;

    window.open(whatsappURL, "_blank");
  };

  return (
    <section
      id="contact"
      className="w-full py-24 px-6 sm:px-10 lg:px-16 bg-white"
    >
      <div className="max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">
          <h2 className="font-heading text-3xl sm:text-4xl font-semibold text-[#1E3A8A]">
            Contact Us
          </h2>
          <div className="w-20 h-1 bg-[#F59E0B] mx-auto mt-4 rounded-full"></div>
          <p className="mt-6 text-gray-600 max-w-2xl mx-auto">
            Reach out to us for admissions, batch details, or academic guidance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* Left Contact Info */}
          <div className="space-y-8">

            <div className="flex items-start gap-4">
              <MapPin className="text-[#F59E0B]" />
              <div>
                <h4 className="font-semibold text-[#1E3A8A]">Address</h4>
                <p className="text-gray-600 text-sm">
                  AASAAN Math Academy,<br />
                  Your Street Name,<br />
                  Your City - 000000
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Phone className="text-[#F59E0B]" />
              <div>
                <h4 className="font-semibold text-[#1E3A8A]">Phone</h4>
                <p className="text-gray-600 text-sm">
                  +91 7845637314
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Mail className="text-[#F59E0B]" />
              <div>
                <h4 className="font-semibold text-[#1E3A8A]">Email</h4>
                <p className="text-gray-600 text-sm">
                  aasaanmathacademy@gmail.com
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="text-[#F59E0B]" />
              <div>
                <h4 className="font-semibold text-[#1E3A8A]">Working Hours</h4>
                <p className="text-gray-600 text-sm">
                  Monday – Saturday<br />
                  6:00 AM – 7:00 PM
                </p>
              </div>
            </div>

          </div>

          {/* Right Contact Form */}
          <div className="bg-[#F8FAFC] p-8 rounded-2xl shadow-sm">

            <h3 className="font-heading text-xl font-semibold text-[#1E3A8A] mb-6">
              Send an Enquiry
            </h3>

            <form onSubmit={handleSubmit} className="space-y-4">

              <input
                type="text"
                placeholder="Your Name"
                required
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:border-[#1E3A8A]"
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                type="tel"
                placeholder="Phone Number"
                required
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:border-[#1E3A8A]"
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />

              <textarea
                rows="4"
                placeholder="Your Message"
                required
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:border-[#1E3A8A]"
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
              ></textarea>

              <button
                type="submit"
                className="w-full bg-[#F59E0B] hover:bg-[#d97706] text-white py-3 rounded-lg font-semibold transition"
              >
                Send via WhatsApp
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Contact;