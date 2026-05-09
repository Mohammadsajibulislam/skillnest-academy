"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiStar, FiUsers, FiClock } from "react-icons/fi";
import { courses } from "@/data/courses";

export default function FeaturedCourses() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">Popular Picks</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Featured Courses</h2>
          <p className="text-gray-500 mt-3">আমাদের সবচেয়ে জনপ্রিয় courses গুলো দেখুন</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course, i) => (
            <motion.div key={course._id}
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }} viewport={{ once: true }}
              whileHover={{ y: -5 }}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100">
              <div className="relative">
                <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover" />
                <span className="absolute top-3 left-3 bg-emerald-500 text-white text-xs px-2 py-1 rounded-lg">{course.category}</span>
                <span className="absolute top-3 right-3 bg-white text-gray-700 text-xs px-2 py-1 rounded-lg font-medium">{course.level}</span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-800 text-lg leading-snug mb-2">{course.title}</h3>
                <div className="flex items-center gap-1 text-amber-400 text-sm mb-2">
                  <FiStar className="fill-amber-400" />
                  <span className="font-semibold text-gray-700">{course.rating}</span>
                  <span className="text-gray-400 ml-1">({course.students.toLocaleString()} students)</span>
                </div>
                <div className="flex items-center gap-3 text-gray-400 text-sm mb-4">
                  <span className="flex items-center gap-1"><FiClock /> {course.duration}</span>
                  <span className="flex items-center gap-1"><FiUsers /> {course.students.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-bold text-emerald-600">৳{course.price}</span>
                  <Link href={`/courses/${course._id}`}
                    className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-emerald-700 transition">
                    Details
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/courses" className="border-2 border-emerald-600 text-emerald-600 px-8 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition">
            View All Courses →
          </Link>
        </div>
      </div>
    </section>
  );
}