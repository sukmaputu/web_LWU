import { useState, useEffect } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, ChevronRight } from "lucide-react";

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efek shadow muncul saat scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Vision & Mission", path: "/vision" },
    { name: "Products & Services", path: "/services" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 font-['Inter'] ${
        scrolled
          ? "bg-white/80 backdrop-blur-md border-b border-[#E2E8F0] py-3 shadow-sm"
          : "bg-white py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2 group">
          <div className="w-10 h-10 bg-[#2563EB] rounded-xl flex items-center justify-center transform group-hover:rotate-6 transition-transform">
            <span className="text-white font-bold text-xl">L</span>
          </div>
          <span className="text-xl font-bold text-[#1E293B] tracking-tight">
            Learning<span className="text-[#2563EB]">WithUs</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <NavLink
              key={link.name}
              to={link.path}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors hover:text-[#2563EB] ${
                  isActive ? "text-[#2563EB]" : "text-[#64748B]"
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </div>

        {/* Auth Buttons (Desktop) */}
        <div className="hidden md:flex items-center space-x-4">
          <Link className="px-5 py-2 text-sm font-semibold text-[#1E293B] hover:text-[#2563EB] transition-colors">
            Log in
          </Link>
          <Link className="px-6 py-2.5 bg-[#2563EB] text-white text-sm font-semibold rounded-full hover:bg-[#4F46E5] shadow-lg shadow-blue-200 transition-all active:scale-95">
            Sign Up
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 text-[#1E293B] hover:bg-[#F8FAFC] rounded-lg transition-colors"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-[72px] bg-white z-40 transition-transform duration-300 ease-in-out md:hidden ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex flex-col p-6 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className="flex justify-between items-center p-4 rounded-xl hover:bg-[#F8FAFC] text-[#1E293B] font-medium border border-transparent hover:border-[#E2E8F0]"
            >
              {link.name}
              <ChevronRight size={18} className="text-[#64748B]" />
            </Link>
          ))}

          <div className="pt-6 space-y-3">
            <Link
              to="/login"
              onClick={() => setIsOpen(false)}
              className="block w-full py-4 text-center font-semibold text-[#1E293B] bg-[#F8FAFC] rounded-xl"
            >
              Log in
            </Link>
            <Link
              to="/signup"
              onClick={() => setIsOpen(false)}
              className="block w-full py-4 text-center font-semibold text-white bg-[#2563EB] rounded-xl shadow-lg shadow-blue-100"
            >
              Sign Up
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
