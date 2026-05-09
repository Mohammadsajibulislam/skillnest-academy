"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiPlus, FiMinus } from "react-icons/fi";

const faqs = [
  { q: "SkillNest Academy-তে কিভাবে enroll করব?", a: "Register করুন, course select করুন এবং Enroll Now button এ click করুন। Payment করার পর সাথে সাথে access পাবেন।" },
  { q: "Course কি lifetime access দেওয়া হয়?", a: "হ্যাঁ, একবার enroll করলে আপনি সারাজীবন সেই course access করতে পারবেন।" },
  { q: "Certificate পাব কি?", a: "হ্যাঁ, course সম্পন্ন করলে verified certificate পাবেন যা আপনার portfolio তে add করতে পারবেন।" },
  { q: "Refund policy কি?", a: "Course purchase করার ৭ দিনের মধ্যে যদি সন্তুষ্ট না হন তাহলে full refund পাবেন।" },
  { q: "Mobile এ course দেখা যাবে?", a: "হ্যাঁ, আমাদের platform সম্পূর্ণ mobile responsive। যেকোনো device থেকে access করতে পারবেন।" },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-emerald-600 font-semibold text-sm uppercase tracking-widest">Got Questions?</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mt-2">Frequently Asked Questions</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <button onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold text-gray-800 hover:text-emerald-600 transition">
                {faq.q}
                {open === i ? <FiMinus className="text-emerald-600 flex-shrink-0" /> : <FiPlus className="text-gray-400 flex-shrink-0" />}
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }}
                    className="overflow-hidden">
                    <p className="px-6 pb-4 text-gray-500 text-sm leading-relaxed">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}