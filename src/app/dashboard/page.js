"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FiBookOpen, FiAward, FiClock, FiTrendingUp,
  FiUser, FiSettings, FiHeart, FiLogOut
} from "react-icons/fi";
import { courses } from "@/data/courses";

// Enrolled courses mock (first 3)
const enrolledCourses = courses.slice(0, 3).map((c) => ({
  ...c,
  progress: Math.floor(Math.random() * 80) + 10,
}));

const stats = [
  { icon: FiBookOpen, label: "Enrolled Courses", value: "3", color: "bg-emerald-100 text-emerald-600" },
  { icon: FiAward, label: "Certificates", value: "1", color: "bg-purple-100 text-purple-600" },
  { icon: FiClock, label: "Hours Learned", value: "24h", color: "bg-blue-100 text-blue-600" },
  { icon: FiTrendingUp, label: "Avg Progress", value: "65%", color: "bg-amber-100 text-amber-600" },
];

// Mock user — Auth হলে replace হবে
const mockUser = {
  name: "Demo User",
  email: "demo@skillnest.com",
  image: "https://randomuser.me/api/portraits/men/85.jpg",
  joinedDate: "January 2025",
};

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row gap-8">

          {/* Sidebar */}
          <aside className="w-full lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 sticky top-24">
              {/* Profile */}
              <div className="text-center mb-6">
                <img
                  src={mockUser.image}
                  alt={mockUser.name}
                  className="w-20 h-20 rounded-full mx-auto border-4 border-emerald-100 mb-3"
                />
                <h3 className="font-bold text-gray-800">{mockUser.name}</h3>
                <p className="text-gray-500 text-sm">{mockUser.email}</p>
                <p className="text-xs text-gray-400 mt-1">Joined {mockUser.joinedDate}</p>
              </div>

              {/* Nav */}
              <nav className="space-y-1">
                {[
                  { icon: FiTrendingUp, label: "Overview", active: true },
                  { icon: FiBookOpen, label: "My Courses", href: "#courses" },
                  { icon: FiAward, label: "Certificates", href: "#" },
                  { icon: FiHeart, label: "Wishlist", href: "#" },
                  { icon: FiUser, label: "Profile", href: "/profile" },
                  { icon: FiSettings, label: "Settings", href: "#" },
                ].map((item) => (
                  <Link
                    key={item.label}
                    href={item.href || "#"}
                    className={`flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition ${
                      item.active
                        ? "bg-emerald-600 text-white"
                        : "text-gray-600 hover:bg-emerald-50 hover:text-emerald-600"
                    }`}
                  >
                    <item.icon className="text-base" />
                    {item.label}
                  </Link>
                ))}
                <button className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 transition">
                  <FiLogOut /> Logout
                </button>
              </nav>
            </div>
          </aside>

          {/* Main Content */}
          <main className="flex-1 space-y-8">
            {/* Welcome */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white">
              <h1 className="text-2xl font-bold mb-1">Welcome back, {mockUser.name}! 👋</h1>
              <p className="text-emerald-100">আজকেও কিছু নতুন শিখুন এবং এগিয়ে যান।</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {stats.map((s, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100"
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                    <s.icon className="text-lg" />
                  </div>
                  <p className="text-2xl font-bold text-gray-800">{s.value}</p>
                  <p className="text-xs text-gray-500 mt-1">{s.label}</p>
                </motion.div>
              ))}
            </div>

            {/* Enrolled Courses */}
            <div id="courses">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-xl font-bold text-gray-800">My Courses</h2>
                <Link href="/courses" className="text-emerald-600 text-sm hover:underline">
                  Browse More →
                </Link>
              </div>
              <div className="space-y-4">
                {enrolledCourses.map((course, i) => (
                  <motion.div
                    key={course._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-4"
                  >
                    <img
                      src={course.thumbnail}
                      alt={course.title}
                      className="w-full sm:w-36 h-24 object-cover rounded-xl flex-shrink-0"
                    />
                    <div className="flex-1">
                      <span className="text-xs bg-emerald-100 text-emerald-600 px-2 py-0.5 rounded-lg">
                        {course.category}
                      </span>
                      <h3 className="font-bold text-gray-800 mt-1 mb-2">{course.title}</h3>
                      <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                        <span>Progress</span>
                        <span className="font-semibold text-emerald-600">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className="bg-emerald-500 h-2 rounded-full transition-all"
                          style={{ width: `${course.progress}%` }}
                        />
                      </div>
                      <div className="flex gap-3 mt-3">
                        <Link
                          href={`/courses/${course._id}`}
                          className="text-xs bg-emerald-600 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-700 transition"
                        >
                          Continue →
                        </Link>
                        {course.progress === 100 && (
                          <button className="text-xs border border-emerald-600 text-emerald-600 px-3 py-1.5 rounded-lg hover:bg-emerald-50 transition">
                            Get Certificate
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
              <h2 className="text-xl font-bold text-gray-800 mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {[
                  { text: "Web Development Bootcamp এ enroll করেছেন", time: "2 hours ago", color: "bg-emerald-500" },
                  { text: "Section 3: JavaScript ES6+ সম্পন্ন করেছেন", time: "Yesterday", color: "bg-blue-500" },
                  { text: "UI/UX Design course wishlist এ add করেছেন", time: "2 days ago", color: "bg-purple-500" },
                ].map((activity, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className={`w-2 h-2 rounded-full mt-2 flex-shrink-0 ${activity.color}`} />
                    <div>
                      <p className="text-sm text-gray-700">{activity.text}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}