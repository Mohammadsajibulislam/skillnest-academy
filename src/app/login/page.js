"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FiMail, FiLock, FiEye, FiEyeOff, FiBookOpen } from "react-icons/fi";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { motion } from "framer-motion";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirect = searchParams.get("redirect") || "/";

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!email || !password) return toast.error("সব field পূরণ করুন!");
    if (password.length < 6) return toast.error("Password কমপক্ষে ৬ character হতে হবে!");

    setLoading(true);
    const { data, error } = await signIn.email({ email, password });
    setLoading(false);

    if (error) return toast.error(error.message || "Login failed!");
    toast.success("Login সফল হয়েছে! 🎉");
    router.push(redirect);
  };

  const handleGoogleLogin = async () => {
    await signIn.social({ provider: "google", callbackURL: redirect });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 to-teal-50 flex items-center justify-center px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <FiBookOpen className="text-3xl text-emerald-600" />
            <span className="text-xl font-bold text-emerald-700">SkillNest Academy</span>
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Welcome Back!</h1>
          <p className="text-gray-500 text-sm mt-1">আপনার account এ login করুন</p>
        </div>

        {/* Google Login */}
        <button
          onClick={handleGoogleLogin}
          className="w-full flex items-center justify-center gap-3 border-2 border-gray-200 rounded-xl py-3 hover:bg-gray-50 transition mb-6 font-medium text-gray-700"
        >
          <FcGoogle className="text-2xl" />
          Google দিয়ে Login করুন
        </button>

        <div className="flex items-center gap-3 mb-6">
          <hr className="flex-1 border-gray-200" />
          <span className="text-gray-400 text-sm">অথবা</span>
          <hr className="flex-1 border-gray-200" />
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Email</label>
            <div className="flex items-center gap-2 border-2 border-gray-200 rounded-xl px-4 py-3 focus-within:border-emerald-500 transition">
              <FiMail className="text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="outline-none flex-1 text-sm text-gray-700"
              />
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 block">Password</label>
            <div className="flex items-center gap-2 border-2 border-gray-200 rounded-xl px-4 py-3 focus-within:border-emerald-500 transition">
              <FiLock className="text-gray-400" />
              <input
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="outline-none flex-1 text-sm text-gray-700"
              />
              <button type="button" onClick={() => setShowPass(!showPass)} className="text-gray-400 hover:text-gray-600">
                {showPass ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
              <input type="checkbox" className="accent-emerald-600" />
              Remember Me
            </label>
            <button type="button" className="text-emerald-600 hover:underline">
              Forgot Password?
            </button>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 text-white py-3 rounded-xl font-semibold hover:bg-emerald-700 transition disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : "Login করুন"}
          </button>
        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Account নেই?{" "}
          <Link href="/register" className="text-emerald-600 font-semibold hover:underline">
            Register করুন
          </Link>
        </p>
      </motion.div>
    </div>
  );
}