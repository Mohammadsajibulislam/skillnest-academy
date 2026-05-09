"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { FiClock, FiUser, FiTag, FiSearch } from "react-icons/fi";

const blogs = [
  {
    id: 1,
    title: "Web Development এ ক্যারিয়ার গড়ার সম্পূর্ণ গাইড",
    excerpt: "Web development একটি exciting ক্যারিয়ার path। এই guide এ আমরা দেখব কিভাবে একজন beginner থেকে professional web developer হওয়া যায়।",
    thumbnail: "https://images.unsplash.com/photo-1593720213428-28a5b9e94613?w=600",
    author: "Rafiqul Islam",
    authorPhoto: "https://randomuser.me/api/portraits/men/32.jpg",
    date: "May 1, 2025",
    readTime: "8 min read",
    category: "Web Development",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    id: 2,
    title: "Data Science ও AI এর ভবিষ্যৎ কী?",
    excerpt: "Artificial Intelligence এবং Data Science বিশ্বকে দ্রুত পরিবর্তন করছে। বাংলাদেশে এই field এ সুযোগ কতটা?",
    thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?w=600",
    author: "Nusrat Jahan",
    authorPhoto: "https://randomuser.me/api/portraits/women/44.jpg",
    date: "April 20, 2025",
    readTime: "6 min read",
    category: "Data Science",
    tags: ["AI", "Python", "ML"],
  },
  {
    id: 3,
    title: "Freelancing শুরু করবেন কিভাবে?",
    excerpt: "Freelancing এ সফল হতে হলে কী কী দক্ষতা দরকার? Upwork ও Fiverr এ কিভাবে প্রথম client পাবেন?",
    thumbnail: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600",
    author: "Tanvir Ahmed",
    authorPhoto: "https://randomuser.me/api/portraits/men/56.jpg",
    date: "April 10, 2025",
    readTime: "10 min read",
    category: "Career",
    tags: ["Freelancing", "Upwork", "Career"],
  },
  {
    id: 4,
    title: "UI/UX Design এ Figma কেন সেরা?",
    excerpt: "Figma design industry তে revolution এনেছে। কেন প্রতিটি designer এর Figma শেখা উচিত তা নিয়ে বিস্তারিত।",
    thumbnail: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600",
    author: "Suma Akter",
    authorPhoto: "https://randomuser.me/api/portraits/women/28.jpg",
    date: "March 28, 2025",
    readTime: "7 min read",
    category: "Design",
    tags: ["Figma", "UI/UX", "Design"],
  },
  {
    id: 5,
    title: "React.js নাকি Vue.js — কোনটা শিখবেন?",
    excerpt: "Frontend development এ React ও Vue দুটোই popular। একজন beginner হিসেবে কোনটা দিয়ে শুরু করা উচিত?",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600",
    author: "Mehedi Hasan",
    authorPhoto: "https://randomuser.me/api/portraits/men/71.jpg",
    date: "March 15, 2025",
    readTime: "5 min read",
    category: "Web Development",
    tags: ["React", "Vue", "JavaScript"],
  },
  {
    id: 6,
    title: "Digital Marketing এ SEO কেন গুরুত্বপূর্ণ?",
    excerpt: "Search Engine Optimization ছাড়া digital marketing অসম্পূর্ণ। SEO দিয়ে কিভাবে organic traffic বাড়ানো যায়?",
    thumbnail: "https://images.unsplash.com/photo-1432888622747-4eb9a8f5a07d?w=600",
    author: "Rima Begum",
    authorPhoto: "https://randomuser.me/api/portraits/women/62.jpg",
    date: "March 5, 2025",
    readTime: "9 min read",
    category: "Marketing",
    tags: ["SEO", "Marketing", "Traffic"],
  },
];

const categories = ["All", "Web Development", "Data Science", "Design", "Career", "Marketing"];

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = blogs
    .filter((b) => b.title.toLowerCase().includes(search.toLowerCase()))
    .filter((b) => category === "All" || b.category === category);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-teal-600 py-14 text-center text-white">
        <h1 className="text-4xl font-bold mb-2">Blog</h1>
        <p className="text-emerald-100">Tech, Career ও Learning নিয়ে আমাদের latest articles</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-10">
        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <div className="flex items-center gap-2 flex-1 bg-white border border-gray-200 rounded-xl px-4 py-3 shadow-sm">
            <FiSearch className="text-gray-400" />
            <input
              type="text"
              placeholder="Blog search করুন..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="outline-none text-sm flex-1 text-gray-700"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition ${
                  category === cat
                    ? "bg-emerald-600 text-white"
                    : "bg-white border border-gray-200 text-gray-600 hover:border-emerald-400"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-20 text-gray-400">
            <p className="text-5xl mb-4">😕</p>
            <p className="text-lg">কোনো blog পাওয়া যায়নি</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((blog, i) => (
              <motion.div
                key={blog.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl shadow-md hover:shadow-xl transition overflow-hidden border border-gray-100"
              >
                <div className="relative">
                  <img src={blog.thumbnail} alt={blog.title} className="w-full h-48 object-cover" />
                  <span className="absolute top-3 left-3 bg-emerald-500 text-white text-xs px-2 py-1 rounded-lg">
                    {blog.category}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-gray-800 text-lg leading-snug mb-2 line-clamp-2">
                    {blog.title}
                  </h3>
                  <p className="text-gray-500 text-sm mb-4 line-clamp-2">{blog.excerpt}</p>

                  {/* Tags */}
                  <div className="flex gap-2 flex-wrap mb-4">
                    {blog.tags.map((tag) => (
                      <span key={tag} className="flex items-center gap-1 text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded-lg">
                        <FiTag className="text-xs" /> {tag}
                      </span>
                    ))}
                  </div>

                  {/* Meta */}
                  <div className="flex items-center justify-between border-t border-gray-100 pt-4">
                    <div className="flex items-center gap-2">
                      <img src={blog.authorPhoto} alt={blog.author} className="w-7 h-7 rounded-full" />
                      <span className="text-xs text-gray-600 font-medium">{blog.author}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><FiClock /> {blog.readTime}</span>
                    </div>
                  </div>

                  <Link
                    href={`/blog/${blog.id}`}
                    className="mt-4 w-full block text-center bg-emerald-600 text-white py-2 rounded-xl text-sm font-medium hover:bg-emerald-700 transition"
                  >
                    Read More →
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}