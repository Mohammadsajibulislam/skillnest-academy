"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiSearch, FiStar, FiClock, FiUsers } from "react-icons/fi";
import { courses } from "@/data/courses";

const categories = ["All", "Web Development", "Data Science", "Design", "Marketing"];
const levels = ["All", "Beginner", "Intermediate", "Advanced"];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [level, setLevel] = useState("All");
  const [sort, setSort] = useState("default");

  const filtered = courses
    .filter((c) => c.title.toLowerCase().includes(search.toLowerCase()))
    .filter((c) => category === "All" || c.category === category)
    .filter((c) => level === "All" || c.level === level)
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 py-14 text-center text-white">
        <h1 className="text-4xl font-bold mb-2">All Courses</h1>
        <p className="text-emerald-100">আপনার পছন্দের course খুঁজে নিন</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Search & Filter Bar */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-8 flex flex-col md:flex-row gap-4">
          {/* Search */}
          <div className="flex items-center gap-2 flex-1 border border-gray-200 rounded-xl px-4 py-2">
            <FiSearch className="text-gray-400" />
            <input
              type="text"
              placeholder="Course search করুন..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="outline-none text-sm flex-1 text-gray-700"
            />
          </div>

          {/* Category */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-700 outline-none"
          >
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>

          {/* Level */}
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-700 outline-none"
          >
            {levels.map((l) => <option key={l}>{l}</option>)}
          </select>

          {/* Sort */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-200 rounded-xl px-4 py-2 text-sm text-gray-700 outline-none"
          >
            <option value="default">Default Sort</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
            <option value="rating">Top Rated</option>
          </select>
        </div>

        {/* Results Count */}
        <p className="text-gray-500 text-sm mb-6">{filtered.length}টি course পাওয়া গেছে</p>

        {/* Course Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">😕</p>
            <p className="text-lg font-medium">কোনো course পাওয়া যায়নি</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((course, i) => (
              <motion.div
                key={course._id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100"
              >
                <div className="relative">
                  <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover" />
                  <span className="absolute top-3 left-3 bg-emerald-500 text-white text-xs px-2 py-1 rounded-lg">
                    {course.category}
                  </span>
                  <span className="absolute top-3 right-3 bg-white text-gray-700 text-xs px-2 py-1 rounded-lg font-medium">
                    {course.level}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-800 text-lg leading-snug mb-2">{course.title}</h3>
                  <p className="text-gray-500 text-sm mb-3 line-clamp-2">{course.description}</p>
                  <div className="flex items-center gap-1 text-amber-400 text-sm mb-2">
                    <FiStar className="fill-amber-400" />
                    <span className="font-semibold text-gray-700">{course.rating}</span>
                    <span className="text-gray-400 ml-1">({course.students.toLocaleString()})</span>
                  </div>
                  <div className="flex items-center gap-3 text-gray-400 text-sm mb-4">
                    <span className="flex items-center gap-1"><FiClock /> {course.duration}</span>
                    <span className="flex items-center gap-1"><FiUsers /> {course.students.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-emerald-600">৳{course.price}</span>
                    <Link
                      href={`/courses/${course._id}`}
                      className="bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-emerald-700 transition"
                    >
                      Details
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}