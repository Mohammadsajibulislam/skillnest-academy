"use client";
import { motion } from "framer-motion";
import { FiUsers, FiBookOpen, FiAward, FiStar } from "react-icons/fi";

const stats = [
  { icon: FiUsers, value: "50,000+", label: "Active Students", color: "bg-emerald-100 text-emerald-600" },
  { icon: FiBookOpen, value: "100+", label: "Premium Courses", color: "bg-blue-100 text-blue-600" },
  { icon: FiAward, value: "30+", label: "Expert Instructors", color: "bg-purple-100 text-purple-600" },
  { icon: FiStar, value: "4.8/5", label: "Average Rating", color: "bg-amber-100 text-amber-600" },
];

export default function StatsCounter() {
  return (
    <section className="py-16 bg-emerald-600">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map((s, i) => (
          <motion.div key={i} initial={{ opacity: 0, scale: 0.8 }} whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.1 }} viewport={{ once: true }} className="text-center text-white">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${s.color}`}>
              <s.icon className="text-2xl" />
            </div>
            <p className="text-3xl font-bold">{s.value}</p>
            <p className="text-emerald-100 mt-1 text-sm">{s.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}