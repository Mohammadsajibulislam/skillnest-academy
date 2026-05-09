"use client";
import { motion } from "framer-motion";
import { FiStar, FiUsers, FiBookOpen, FiMail } from "react-icons/fi";
import { instructors } from "@/data/courses";

const allInstructors = [
  ...instructors,
  { id: 5, name: "Imran Hossain", photo: "https://randomuser.me/api/portraits/men/41.jpg", specialty: "Graphic Design", courses: 4, students: 11000, rating: 4.7 },
  { id: 6, name: "Nasrin Akter", photo: "https://randomuser.me/api/portraits/women/51.jpg", specialty: "Web Development", courses: 3, students: 9500, rating: 4.8 },
  { id: 7, name: "Rakibul Islam", photo: "https://randomuser.me/api/portraits/men/62.jpg", specialty: "Data Science", courses: 5, students: 14000, rating: 4.9 },
  { id: 8, name: "Sharmin Jahan", photo: "https://randomuser.me/api/portraits/women/33.jpg", specialty: "Digital Marketing", courses: 4, students: 13000, rating: 4.6 },
];

export default function InstructorsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 py-14 text-center text-white">
        <h1 className="text-4xl font-bold mb-2">Our Instructors</h1>
        <p className="text-emerald-100">আমাদের expert instructor-দের সাথে পরিচিত হন</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {allInstructors.map((ins, i) => (
            <motion.div
              key={ins.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              viewport={{ once: true }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition border border-gray-100"
            >
              <div className="relative inline-block mb-4">
                <img
                  src={ins.photo}
                  alt={ins.name}
                  className="w-24 h-24 rounded-full border-4 border-emerald-100 mx-auto"
                />
                <span className="absolute bottom-1 right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-white" />
              </div>
              <h3 className="font-bold text-gray-800 text-lg">{ins.name}</h3>
              <p className="text-emerald-600 text-sm mt-1 mb-3">{ins.specialty}</p>

              <div className="flex items-center justify-center gap-1 text-amber-400 mb-4">
                <FiStar className="fill-amber-400 text-sm" />
                <span className="text-gray-700 font-semibold text-sm">{ins.rating}</span>
              </div>

              <div className="flex justify-around text-sm text-gray-500 mb-5 border-t border-gray-100 pt-4">
                <div className="flex flex-col items-center gap-1">
                  <FiBookOpen className="text-emerald-500" />
                  <p className="font-bold text-gray-700">{ins.courses}</p>
                  <p className="text-xs">Courses</p>
                </div>
                <div className="flex flex-col items-center gap-1">
                  <FiUsers className="text-emerald-500" />
                  <p className="font-bold text-gray-700">{ins.students.toLocaleString()}</p>
                  <p className="text-xs">Students</p>
                </div>
              </div>

              <button className="w-full flex items-center justify-center gap-2 border-2 border-emerald-600 text-emerald-600 py-2 rounded-xl text-sm font-medium hover:bg-emerald-50 transition">
                <FiMail /> Contact
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}