"use client";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FiStar, FiClock, FiUsers, FiCheck } from "react-icons/fi";
import { courses } from "@/data/courses";
import { useAuth } from "@/providers/AuthProvider";
import toast from "react-hot-toast";

export default function CourseDetails() {
  const { id } = useParams();
  const { user } = useAuth();

  const course = courses.find((c) => c._id === id);

  // Middleware already handles redirect, so no need for useEffect

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">Course পাওয়া যায়নি!</p>
      </div>
    );
  }

  const handleEnroll = () => {
    toast.success(`"${course.title}" এ সফলভাবে enrolled হয়েছেন! 🎉`);
  };

  const course = courses.find((c) => c._id === id);

  useEffect(() => {
    if (!user) {
      toast.error("এই page দেখতে login করুন!");
      router.push(`/login?redirect=/courses/${id}`);
    }
  }, [user, id, router]);

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <FiLock className="text-6xl text-emerald-600 mx-auto mb-4" />
          <p className="text-xl font-semibold text-gray-700">Login করুন...</p>
        </div>
      </div>
    );
  }

  if (!course) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl text-gray-500">Course পাওয়া যায়নি!</p>
      </div>
    );
  }

  const handleEnroll = () => {
    toast.success(`"${course.title}" এ সফলভাবে enrolled হয়েছেন! 🎉`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-gray-900 to-gray-800 text-white py-14">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row gap-10 items-start">
          <div className="flex-1">
            <span className="bg-emerald-500 text-white text-xs px-3 py-1 rounded-full">{course.category}</span>
            <h1 className="text-3xl md:text-4xl font-bold mt-4 mb-4">{course.title}</h1>
            <p className="text-gray-300 text-lg mb-6">{course.description}</p>
            <div className="flex flex-wrap gap-6 text-sm text-gray-300">
              <span className="flex items-center gap-2"><FiStar className="text-amber-400 fill-amber-400" /> {course.rating} Rating</span>
              <span className="flex items-center gap-2"><FiUsers /> {course.students.toLocaleString()} Students</span>
              <span className="flex items-center gap-2"><FiClock /> {course.duration}</span>
              <span className="bg-gray-700 px-2 py-0.5 rounded">{course.level}</span>
            </div>
            <div className="flex items-center gap-3 mt-6">
              <img src={course.instructorPhoto} alt={course.instructorName} className="w-10 h-10 rounded-full border-2 border-emerald-400" />
              <span className="text-gray-300">by <span className="text-white font-semibold">{course.instructorName}</span></span>
            </div>
          </div>

          {/* Enroll Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="bg-white text-gray-800 rounded-2xl p-6 shadow-2xl w-full md:w-80 flex-shrink-0">
            <img src={course.thumbnail} alt={course.title} className="w-full h-44 object-cover rounded-xl mb-4" />
            <p className="text-3xl font-bold text-emerald-600 mb-4">৳{course.price}</p>
            <button onClick={handleEnroll}
              className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition mb-3">
              Enroll Now
            </button>
            <button onClick={() => toast.success("Wishlist এ add হয়েছে! ❤️")}
              className="w-full border-2 border-emerald-600 text-emerald-600 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition">
              Add to Wishlist
            </button>
            <p className="text-center text-xs text-gray-400 mt-3">৩০ দিনের money-back guarantee</p>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Left */}
        <div className="md:col-span-2 space-y-8">
          {/* Features */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">এই course এ যা শিখবেন</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {course.features.map((f, i) => (
                <div key={i} className="flex items-center gap-2 text-gray-600 text-sm">
                  <FiCheck className="text-emerald-500 flex-shrink-0" /> {f}
                </div>
              ))}
            </div>
          </div>

          {/* Curriculum */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Course Curriculum</h2>
            <div className="space-y-3">
              {["Introduction & Setup", "Core Concepts", "Advanced Topics", "Real Projects", "Deployment & Best Practices"].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-gray-700 text-sm font-medium">Section {i + 1}: {item}</span>
                  <span className="text-xs text-gray-400">4-6 lectures</span>
                </div>
              ))}
            </div>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Student Reviews</h2>
            {[
              { name: "Rahim", text: "অসাধারণ course! অনেক কিছু শিখেছি।", rating: 5 },
              { name: "Karim", text: "Instructor অনেক ভালোভাবে explain করেছেন।", rating: 4 },
            ].map((r, i) => (
              <div key={i} className="border-b border-gray-100 pb-4 mb-4 last:border-0">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600 font-bold text-sm">{r.name[0]}</div>
                  <span className="font-semibold text-gray-700 text-sm">{r.name}</span>
                  <div className="flex text-amber-400 text-xs ml-auto">
                    {Array(r.rating).fill(0).map((_, j) => <FiStar key={j} className="fill-amber-400" />)}
                  </div>
                </div>
                <p className="text-gray-500 text-sm">{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Instructor */}
        <div>
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Instructor</h2>
            <div className="text-center">
              <img src={course.instructorPhoto} alt={course.instructorName} className="w-20 h-20 rounded-full mx-auto mb-3 border-4 border-emerald-100" />
              <h3 className="font-bold text-gray-800">{course.instructorName}</h3>
              <p className="text-emerald-600 text-sm mt-1">{course.category} Expert</p>
              <div className="flex justify-around mt-4 text-sm text-gray-500">
                <div><p className="font-bold text-gray-700">4.8</p><p>Rating</p></div>
                <div><p className="font-bold text-gray-700">5</p><p>Courses</p></div>
                <div><p className="font-bold text-gray-700">12K+</p><p>Students</p></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}