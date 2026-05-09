"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FiMail, FiLock, FiEye, FiEyeOff, FiUser, FiImage, FiBookOpen } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { signUp, signIn } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const [form, setForm] = useState({ name: "", email: "", photoURL: "", password: "", confirmPassword: "" });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    if (!form.name || !form.email || !form.password || !form.confirmPassword)
      return toast.error("সব field পূরণ করুন!") && false;
    if (form.password.length < 6)
      return toast.error("Password কমপক্ষে ৬ character হতে হবে!") && false;
    if (!/[A-Z]/.test(form.password))
      return toast.error("Password এ একটি uppercase letter থাকতে হবে!") && false;
    if (!/[!@#$%^&*]/.test(form.password))
      return toast.error("Password এ একটি special character থাকতে হবে!") && false;
    if (form.password !== form.confirmPassword)
      return toast.error("Password match করেনি!") && false;
    return true;
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const { error } = await signUp.email({
      name: form.name,
      email: form.email,
      password: form.password,
      image: form.photoURL || undefined,
    });
    setLoading(false);

    if (error) return toast.error(error.message || "Registration failed!");
    toast.success("Registration সফল হয়েছে! 🎉");
    router.push("/");
  };

  const handleGoogleRegister = async () => {
    await signIn.social({ provider: "google", callbackURL: "/" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md"
      >
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <FiBookOpen className="text-3xl text-emerald-600" />
            <span className="text-xl font-bold text-emerald-700">SkillNest Academy</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Create Account</h1>
          <p className="text-gray-500 text-sm mt-1">আজই শেখা শুরু করুন</p>
        </div>

        <button
          onClick={handleGoogleRegister}
          className="w-full flex items-center justify-center gap-3 border-2 border-gray-200 rounded-xl py-3 hover:bg-gray-50 transition mb-6 font-medium text-gray-700"
        >
          <FcGoogle className="text-2xl" />
          Google দিয়ে Sign Up করুন
        </button>

        <div className="flex items-center gap-3 mb-6">
          <hr className="flex-1 border-gray-200" />
          <span className="text-gray-400 text-sm">অথবা</span>
          <hr className="flex-1 border-gray-200" />
        </div>

        <form onSubmit={handleRegister} className="space-y-4">
          {[
            { name: "name", label: "Full Name", icon: FiUser, type: "text", placeholder: "আপনার নাম" },
            { name: "email", label: "Email", icon: FiMail, type: "email", placeholder: "your@email.com" },
            { name: "photoURL", label: "Photo URL (optional)", icon: FiImage, type: "url", placeholder: "https://..." },
          ].map((field) => (
            <div key={field.name}>
              <label className="text-sm font-medium text-gray-700 mb-1 block">{field.label}</label>
              <div className="flex items-center gap-2 border-2 border-gray-200 rounded-xl px-4 py-3 focus-within:border-emerald-500 transition">
                <field.icon className="text-gray-400" />
                <input
                  type={field.type}
                  name={field.name}
                  value={form[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="outline-none flex-1 text-sm text-gray-700"
                />
              </div>
            </div>
          ))}

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Password</label>
            <div className="flex items-center gap-2 border-2 border-gray-200 rounded-xl px-4 py-3 focus-within:border-emerald-500 transition">
              <FiLock className="text-gray-400" />
              <input
                type={showPass ? "text" : "password"}
                name="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                className="outline-none flex-1 text-sm text-gray-700"
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="text-gray-400">
                {showPass ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-1">কমপক্ষে ৬ character, একটি uppercase ও special character</p>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Confirm Password</label>
            <div className="flex items-center gap-2 border-2 border-gray-200 rounded-xl px-4 py-3 focus-within:border-emerald-500 transition">
              <FiLock className="text-gray-400" />
              <input
                type="password"
                name="confirmPassword"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="••••••••"
                className="outline-none flex-1 text-sm text-gray-700"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition disabled:opacity-60 flex items-center justify-center"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : "Register করুন"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Already account আছে?{" "}
          <Link href="/login" className="text-emerald-600 font-semibold hover:underline">
            Login করুন
          </Link>
        </p>
      </motion.div>
    </div>
  );
}