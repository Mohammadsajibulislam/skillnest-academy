"use client";
import { motion } from "framer-motion";
import { FiStar } from "react-icons/fi";

const reviews = [
  { name: "Karim Hossain", photo: "https://randomuser.me/api/portraits/men/11.jpg", text: "SkillNest Academy আমার career সম্পূর্ণ পরিবর্তন করে দিয়েছে। এখন আমি একটি tech company তে কাজ করছি।", rating: 5, course: "Web Development" },
  { name: "Fatema Khatun", photo: "https://randomuser.me/api/portraits/women/22.jpg", text: "খুবই সুন্দরভাবে সব কিছু explain করা হয়েছে। Instructor রা অনেক helpful।", rating: 5, course: "Data Science" },
  { name: "Sabbir Rahman", photo: "https://randomuser.me/api/portraits/men/33.jpg", text: "Best investment of my life! UI/UX course করে এখন freelancing করছি।", rating: 4, course: "UI/UX Design" },
];

export default function StudentReviews() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Student Reviews</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((r, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.15 }} viewport={{ once: true }}
              className="bg-gray-50 rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition">
              <div className="flex gap-1 text-amber-400 mb-3">
                {Array(r.rating).fill(0).map((_, j) => <FiStar key={j} className="fill-amber-400" />)}
              </div>
              <p className="text-gray-600 italic mb-4">"{r.text}"</p>
              <div className="flex items-center gap-3">
                <img src={r.photo} alt={r.name} className="w-10 h-10 rounded-full" />
                <div>
                  <p className="font-semibold text-gray-800 text-sm">{r.name}</p>
                  <p className="text-xs text-emerald-600">{r.course} Student</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}