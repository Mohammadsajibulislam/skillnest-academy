import Link from "next/link";
import { FiBookOpen, FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin } from "react-icons/fi";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-14 pb-6">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <FiBookOpen className="text-2xl text-emerald-400" />
            <span className="text-white font-bold text-lg">SkillNest Academy</span>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            আধুনিক online learning platform যেখানে আপনি দক্ষ instructor-দের কাছ থেকে premium course শিখতে পারবেন।
          </p>
          <div className="flex gap-3 mt-4 text-xl">
            <FiFacebook className="cursor-pointer hover:text-emerald-400 transition" />
            <FiTwitter className="cursor-pointer hover:text-emerald-400 transition" />
            <FiInstagram className="cursor-pointer hover:text-emerald-400 transition" />
            <FiLinkedin className="cursor-pointer hover:text-emerald-400 transition" />
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-semibold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            {[["Home", "/"], ["All Courses", "/courses"], ["Instructors", "/instructors"], ["Blog", "/blog"], ["Dashboard", "/dashboard"]].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-emerald-400 transition">{label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-white font-semibold mb-4">Categories</h4>
          <ul className="space-y-2 text-sm">
            {["Web Development", "Data Science", "UI/UX Design", "Digital Marketing", "Graphic Design"].map((cat) => (
              <li key={cat}>
                <Link href={`/courses?category=${cat}`} className="hover:text-emerald-400 transition">{cat}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-semibold mb-4">Contact Us</h4>
          <ul className="space-y-3 text-sm">
            <li className="flex items-center gap-2"><FiMail className="text-emerald-400" /> support@skillnest.com</li>
            <li className="flex items-center gap-2"><FiPhone className="text-emerald-400" /> +880 1700-000000</li>
            <li className="flex items-center gap-2"><FiMapPin className="text-emerald-400" /> Dhaka, Bangladesh</li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-10 pt-6 border-t border-gray-800 text-center text-sm text-gray-500">
        © {new Date().getFullYear()} SkillNest Academy. All rights reserved.
      </div>
    </footer>
  );
}