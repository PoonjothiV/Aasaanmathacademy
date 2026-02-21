import React from "react";
import logo from "../assets/logo.png";

import {
  FaInstagram,
  FaWhatsapp,
  FaBookOpen,
  FaGraduationCap,
  FaChalkboardTeacher
} from "react-icons/fa";

import {
  FiPhone,
  FiMail,
  FiMapPin,
  FiArrowRight
} from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-[#0B1E3D] text-gray-300 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">

        {/* 1️⃣ Logo + About */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              src={logo}
              alt="AASAAN Math Academy Logo"
              className="h-10 w-auto object-contain"
            />
            <h2 className="text-xl font-bold text-white">
              AASAAN Math Academy
            </h2>
          </div>

          <p className="text-sm leading-6">
            Empowering students with strong mathematical foundations,
            smart learning techniques, and consistent academic success.
          </p>

          {/* Social Icons */}
          <div className="flex gap-4 mt-6">

            {/* Instagram */}
            <a
              href="https://www.instagram.com/aasaanmathacademy?igsh=aGlhd245dWU4NWl5"
              target="_blank"
              rel="noopener noreferrer"
              className="p-[2px] rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 hover:scale-110 transition duration-300"
            >
              <div className="bg-[#0B1E3D] rounded-full p-2 flex items-center justify-center">
                <FaInstagram className="text-white text-sm" />
              </div>
            </a>

            {/* WhatsApp */}
            <a
              href="https://wa.me/91XXXXXXXXXX"
              target="_blank"
              rel="noopener noreferrer"
              className="p-[2px] rounded-full bg-green-500 hover:bg-green-600 hover:scale-110 transition duration-300"
            >
              <div className="bg-[#0B1E3D] rounded-full p-2 flex items-center justify-center">
                <FaWhatsapp className="text-white text-sm" />
              </div>
            </a>

          </div>
        </div>

        {/* 2️⃣ Quick Links */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Quick Links
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2 hover:text-white transition">
              <FiArrowRight size={14} />
              <a href="#about">About Us</a>
            </li>
            <li className="flex items-center gap-2 hover:text-white transition">
              <FiArrowRight size={14} />
              <a href="#courses">Courses</a>
            </li>
            <li className="flex items-center gap-2 hover:text-white transition">
              <FiArrowRight size={14} />
              <a href="#batches">Batch Timings</a>
            </li>
            <li className="flex items-center gap-2 hover:text-white transition">
              <FiArrowRight size={14} />
              <a href="#achievements">Achievements</a>
            </li>
          </ul>
        </div>

        {/* 3️⃣ Courses */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Courses
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2">
              <FaBookOpen size={14} /> 6th - 10th State Board
            </li>
            <li className="flex items-center gap-2">
              <FaGraduationCap size={14} /> 11th & 12th Maths
            </li>
            <li className="flex items-center gap-2">
              <FaChalkboardTeacher size={14} /> Foundation Classes
            </li>
            <li className="flex items-center gap-2">
              <FaBookOpen size={14} /> Competitive Exams Prep
            </li>
          </ul>
        </div>

        {/* 4️⃣ Contact */}
        <div>
          <h3 className="text-lg font-semibold text-white mb-4">
            Contact Us
          </h3>

          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-2">
              <FiPhone size={14} />
              <span>+91 98765 43210</span>
            </div>

            <div className="flex items-center gap-2">
              <FiMail size={14} />
              <span>info@aasaanmathacademy.com</span>
            </div>

            <div className="flex items-center gap-2">
              <FiMapPin size={14} />
              <span>Tamil Nadu, India</span>
            </div>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="border-t border-blue-900 mt-10 pt-4 text-center text-sm text-gray-400">
        © {new Date().getFullYear()} AASAAN Math Academy. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;