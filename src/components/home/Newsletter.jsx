"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { FiMail } from "react-icons/fi";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) return;
    toast.success("🎉 Successfully subscribed!");
    setEmail("");
  };
  return (
    <section className="py-16 bg-emerald-700">
      <div className="max-w-2xl mx-auto px-4 text-center">
        <FiMail className="text-5xl text-emerald-200 mx-auto mb-4" />
        <h2 className="text-3xl font-bold text-white mb-3">Newsletter Subscribe করুন</h2>
        <p className="text-emerald-100 mb-8">নতুন course ও offer সম্পর্কে সবার আগে জানুন।</p>
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
            placeholder="আপনার email address" required
            className="flex-1 px-4 py-3 rounded-xl outline-none text-gray-800" />
          <button type="submit" className="bg-white text-emerald-700 font-semibold px-6 py-3 rounded-xl hover:bg-emerald-50 transition">
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}