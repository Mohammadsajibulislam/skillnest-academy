"use client";
import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";
import { instructors } from "@/data/courses";

export default function TopInstructors() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">Meet the Experts</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Top Instructors</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {instructors.map((ins, i) => (
            <motion.div key={ins.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }} viewport={{ once: true }} whileHover={{ y: -5 }}
              className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition border border-gray-100">
              <img src={ins.photo} alt={ins.name} className="w-20 h-20 rounded-full mx-auto mb-4 border-4 border-emerald-100" />
              <h3 className="font-bold text-gray-800">{ins.name}</h3>
              <p className="text-emerald-600 text-sm mt-1">{ins.specialty}</p>
              <div className="flex items-center justify-center gap-1 text-amber-400 mt-2 text-sm">
                <FiStar className="fill-amber-400" />
                <span className="text-gray-700 font-semibold">{ins.rating}</span>
              </div>
              <div className="flex justify-around mt-4 text-xs text-gray-500">
                <div><p className="font-bold text-gray-700">{ins.courses}</p><p>Courses</p></div>
                <div><p className="font-bold text-gray-700">{ins.students.toLocaleString()}</p><p>Students</p></div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}