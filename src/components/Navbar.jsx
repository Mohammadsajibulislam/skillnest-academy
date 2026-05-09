"use client";
import { useState } from "react";
import Link from "next/link";
import { HiMenu, HiX } from "react-icons/hi";
import { FiBookOpen, FiUser } from "react-icons/fi";
import { useAuth } from "@/providers/AuthProvider";
import { signOut } from "@/lib/auth-client";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, loading } = useAuth();
  const router = useRouter();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/courses", label: "All Courses" },
    { href: "/instructors", label: "Instructors" },
    { href: "/blog", label: "Blog" },
    { href: "/dashboard", label: "Dashboard" },
  ];

  const handleLogout = async () => {
    await signOut();
    toast.success("Logout সফল হয়েছে!");
    router.push("/");
    setDropdownOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <FiBookOpen className="text-3xl text-emerald-600" />
          <span className="text-xl font-bold text-emerald-700">SkillNest</span>
          <span className="text-xl font-bold text-gray-700">Academy</span>
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex gap-6 text-gray-600 font-medium">
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className="hover:text-emerald-600 transition">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center gap-3">
          {loading ? (
            <div className="w-8 h-8 border-2 border-emerald-500 border-t-transparent rounded-full animate-spin" />
          ) : user ? (
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center gap-2 border border-gray-200 rounded-full px-3 py-1.5 hover:bg-gray-50 transition"
              >
                {user.image ? (
                  <img src={user.image} alt={user.name} className="w-8 h-8 rounded-full border-2 border-emerald-500" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                    <FiUser />
                  </div>
                )}
                <span className="text-sm font-medium text-gray-700">{user.name}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50">
                  <Link href="/dashboard" onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600">
                    Dashboard
                  </Link>
                  <Link href="/profile" onClick={() => setDropdownOpen(false)}
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-emerald-50 hover:text-emerald-600">
                    Profile Update
                  </Link>
                  <hr className="my-1" />
                  <button onClick={handleLogout}
                    className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50">
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link href="/login"
                className="border border-emerald-600 text-emerald-600 px-4 py-1.5 rounded-lg text-sm hover:bg-emerald-50 transition">
                Login
              </Link>
              <Link href="/register"
                className="bg-emerald-600 text-white px-4 py-1.5 rounded-lg text-sm hover:bg-emerald-700 transition">
                Register
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-2xl text-gray-600" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <HiX /> : <HiMenu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t px-4 py-4 flex flex-col gap-3">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}
              className="text-gray-600 hover:text-emerald-600 font-medium"
              onClick={() => setMenuOpen(false)}>
              {link.label}
            </Link>
          ))}
          <div className="flex gap-3 mt-2">
            {user ? (
              <button onClick={handleLogout}
                className="bg-red-500 text-white px-4 py-1.5 rounded-lg text-sm w-full">
                Logout
              </button>
            ) : (
              <>
                <Link href="/login" className="border border-emerald-600 text-emerald-600 px-4 py-1.5 rounded-lg text-sm">Login</Link>
                <Link href="/register" className="bg-emerald-600 text-white px-4 py-1.5 rounded-lg text-sm">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}