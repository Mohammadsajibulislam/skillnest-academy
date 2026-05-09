"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const slides = [
  { title: "দক্ষতা অর্জন করুন, স্বপ্ন পূরণ করুন", sub: "বাংলাদেশের সেরা online learning platform", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800" },
  { title: "Expert Instructor-দের কাছ থেকে শিখুন", sub: "১০০+ premium course আপনার জন্য অপেক্ষা করছে", img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=800" },
  { title: "Career গড়ুন নিজের গতিতে", sub: "যেকোনো সময়, যেকোনো জায়গা থেকে শিখুন", img: "https://images.unsplash.com/photo-1513258496099-48168024aec0?w=800" },
];

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-emerald-50 to-teal-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 py-16 flex flex-col-reverse md:flex-row items-center gap-10">
        {/* Text */}
        <motion.div className="flex-1 text-center md:text-left"
          initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <span className="bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1 rounded-full">🎓 #1 Online Learning Platform</span>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-4 leading-tight">
            নতুন <span className="text-emerald-600">দক্ষতা</span> শিখুন, <br /> ক্যারিয়ার পরিবর্তন করুন
          </h1>
          <p className="text-gray-500 mt-4 text-lg">
            বাংলাদেশের সেরা instructor-দের কাছ থেকে premium course করুন এবং আপনার স্বপ্নের ক্যারিয়ার গড়ুন।
          </p>
          <div className="flex gap-4 mt-8 justify-center md:justify-start">
            <Link href="/courses" className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700 transition shadow-lg">
              Explore Courses
            </Link>
            <Link href="/register" className="border-2 border-emerald-600 text-emerald-600 px-6 py-3 rounded-xl font-semibold hover:bg-emerald-50 transition">
              Get Started Free
            </Link>
          </div>
          <div className="flex gap-8 mt-10 justify-center md:justify-start text-center">
            {[["50K+", "Students"], ["100+", "Courses"], ["30+", "Instructors"]].map(([num, label]) => (
              <div key={label}>
                <p className="text-2xl font-bold text-emerald-600">{num}</p>
                <p className="text-sm text-gray-500">{label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Slider */}
        <motion.div className="flex-1 w-full"
          initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
          <Swiper modules={[Autoplay, Pagination]} autoplay={{ delay: 3000 }} pagination={{ clickable: true }} loop className="rounded-2xl shadow-2xl">
            {slides.map((slide, i) => (
              <SwiperSlide key={i}>
                <div className="relative">
                  <img src={slide.img} alt={slide.title} className="w-full h-72 object-cover rounded-2xl" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-2xl flex flex-col justify-end p-6">
                    <h3 className="text-white font-bold text-lg">{slide.title}</h3>
                    <p className="text-gray-200 text-sm">{slide.sub}</p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}