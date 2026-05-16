import {
  ArrowRight,
  PlayCircle,
  Star,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

import { Globe, Layers, Wand2, Award, Palette, Briefcase } from "lucide-react";

import { Search } from "lucide-react";

const courses = [
  {
    id: 1,
    title: "Web Design and Development",
    category: "Web Design",
    rating: 4.8,
    price: "Rp.250.000",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 2,
    title: "Wireframing and Prototyping",
    category: "UI/UX Design",
    rating: 4.2,
    price: "Rp.250.000",
    image:
      "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=800&auto=format&fit=crop",
  },
  {
    id: 3,
    title: "Python for Data Science",
    category: "Data Science",
    rating: 4.5,
    price: "Rp.280.000",
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=600",
  },
];

const benefits = [
  { icon: <Globe size={20} />, text: "Global Impact" },
  { icon: <Layers size={20} />, text: "Flexible Features" },
  { icon: <Wand2 size={20} />, text: "Innovative Teaching Tools" },
  { icon: <Award size={20} />, text: "Recognition" },
  { icon: <Palette size={20} />, text: "Creative Freedom" },
  { icon: <Briefcase size={20} />, text: "Professional Development" },
];

function Hero() {
  return (
    <main>
      <section className="relative w-full min-h-[90vh] flex items-center bg-[#F8FAFC] overflow-hidden font-['Inter']">
        {/* Background Decor - Glassmorphism Blobs */}
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-[#38BDF8]/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] bg-[#2563EB]/5 blur-[100px] rounded-full" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left Content: Text & CTAs */}
            <div className="text-center lg:text-left space-y-8">
              {/* Tag/Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#2563EB]/5 border border-[#2563EB]/10 text-[#2563EB] animate-fade-in">
                <Sparkles size={16} fill="#2563EB" className="animate-pulse" />
                <span className="text-xs md:text-sm font-bold tracking-wide uppercase">
                  The Future of Digital Learning
                </span>
              </div>

              {/* Main Headline */}
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-[#1E293B] leading-[1.1] tracking-tight">
                Master New Skills <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#2563EB] to-[#4F46E5]">
                  Without Limits.
                </span>
              </h1>

              {/* Sub-headline */}
              <p className="text-lg md:text-xl text-[#64748B] leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium">
                Empowering students and professionals through innovative digital
                experiences. Join{" "}
                <span className="text-[#2563EB] font-bold">20,000+</span>{" "}
                learners today.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
                <button className="group w-full sm:w-auto bg-[#2563EB] text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#4F46E5] transition-all shadow-xl shadow-blue-200 flex items-center justify-center gap-2 active:scale-95">
                  Get Started
                  <ArrowRight
                    size={20}
                    className="group-hover:translate-x-1 transition-transform"
                  />
                </button>

                <button className="w-full sm:w-auto bg-white text-[#1E293B] border border-[#E2E8F0] px-8 py-4 rounded-2xl font-bold text-lg hover:bg-[#F8FAFC] transition-all flex items-center justify-center gap-2 active:scale-95">
                  <PlayCircle size={22} className="text-[#2563EB]" />
                  Watch Demo
                </button>
              </div>

              {/* Trust Badges */}
              <div className="flex flex-wrap justify-center lg:justify-start items-center gap-6 pt-8 border-t border-[#E2E8F0]">
                <div className="flex items-center gap-2 text-[#64748B]">
                  <CheckCircle2 size={18} className="text-[#38BDF8]" />
                  <span className="text-sm font-semibold">Lifetime Access</span>
                </div>
                <div className="flex items-center gap-2 text-[#64748B]">
                  <CheckCircle2 size={18} className="text-[#38BDF8]" />
                  <span className="text-sm font-semibold">Expert Mentors</span>
                </div>
                <div className="flex items-center gap-2 text-[#64748B]">
                  <CheckCircle2 size={18} className="text-[#38BDF8]" />
                  <span className="text-sm font-semibold">
                    Official Certificates
                  </span>
                </div>
              </div>
            </div>

            {/* Right Content: Modern Visuals */}
            <div className="relative hidden lg:block">
              {/* Main Decorative Card */}
              <div className="relative z-10 w-full aspect-square bg-gradient-to-tr from-[#2563EB] to-[#38BDF8] rounded-[48px] shadow-2xl overflow-hidden p-2 transform rotate-2 hover:rotate-0 transition-transform duration-700 ease-out">
                <div className="w-full h-full bg-white rounded-[40px] overflow-hidden group">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1000&auto=format&fit=crop"
                    alt="Students collaborating"
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>
              </div>

              {/* Floating Card 1: Community Stats */}
              <div className="absolute top-12 -left-16 z-20 bg-white/90 backdrop-blur-md p-5 rounded-3xl shadow-2xl border border-white/50 flex items-center gap-4 animate-bounce-slow">
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className={`w-10 h-10 rounded-full border-2 border-white bg-[#E2E8F0] flex items-center justify-center text-[10px] font-bold`}
                    >
                      U{i}
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-2 border-white bg-[#2563EB] text-white flex items-center justify-center text-[10px] font-bold">
                    +
                  </div>
                </div>
                <div>
                  <p className="text-sm font-bold text-[#1E293B]">
                    20k+ Students
                  </p>
                  <div className="flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-ping" />
                    <p className="text-[10px] text-[#64748B] font-medium">
                      Online now
                    </p>
                  </div>
                </div>
              </div>

              {/* Floating Card 2: Rating */}
              <div className="absolute bottom-16 -right-10 z-20 bg-white p-6 rounded-[2rem] shadow-2xl border border-[#E2E8F0] space-y-2">
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      size={16}
                      fill="#FACC15"
                      className="text-[#FACC15]"
                    />
                  ))}
                </div>
                <div className="space-y-0.5">
                  <p className="text-base font-bold text-[#1E293B]">
                    4.9/5 Rating
                  </p>
                  <p className="text-xs text-[#64748B] font-medium">
                    From 5,000+ happy learners
                  </p>
                </div>
              </div>

              {/* Decorative Element */}
              <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-[#38BDF8]/20 rounded-full blur-2xl -z-10" />
            </div>
          </div>
        </div>
      </section>

      <section className="relative py-20 bg-gradient-to-br from-[#2563EB] to-[#4F46E5] font-['Inter'] overflow-hidden">
        {/* Subtle Background Decor */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-30">
          <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#38BDF8] blur-[100px] rounded-full" />
          <div className="absolute -bottom-24 -left-24 w-80 h-80 bg-black blur-[100px] rounded-full" />
        </div>

        <div className="max-w-6xl mx-auto px-6 relative z-10">
          {/* Header Section */}
          <div className="flex flex-col items-center mb-12 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-[#38BDF8] mb-5 backdrop-blur-md">
              <Sparkles size={14} className="text-white" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-white">
                Find your path
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              Search Your <span className="text-[#38BDF8]">Course</span>
            </h2>

            {/* Optimized Search Bar (More Compact) */}
            <div className="relative w-full max-w-lg group transition-all">
              <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                <Search size={18} className="text-[#64748B]" />
              </div>
              <input
                type="text"
                placeholder="Search for courses..."
                className="w-full pl-12 pr-32 py-3.5 bg-white rounded-xl shadow-xl outline-none text-[#1E293B] text-sm placeholder:text-[#64748B] focus:ring-2 focus:ring-[#38BDF8]"
              />
              <button className="absolute right-1.5 top-1.5 bottom-1.5 px-6 bg-[#2563EB] text-white text-sm font-bold rounded-lg hover:bg-[#1E293B] transition-all active:scale-95">
                Search
              </button>
            </div>
          </div>

          {/* Course Grid (More Compact Cards) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.2)] hover:shadow-[0_30px_60px_rgba(0,0,0,0.3)] hover:-translate-y-1.5 transition-all duration-300 group border border-white/10"
              >
                {/* Thumbnail (Height Reduced) */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={course.image}
                    alt={course.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 bg-white/95 backdrop-blur-sm px-2 py-1 rounded-lg flex items-center gap-1 shadow-md">
                    <Star size={12} fill="#FACC15" className="text-[#FACC15]" />
                    <span className="text-xs font-bold text-[#1E293B]">
                      {course.rating}
                    </span>
                  </div>
                </div>

                {/* Content (Padding Reduced) */}
                <div className="p-5">
                  <div className="mb-2">
                    <span className="text-[10px] font-bold text-[#2563EB] uppercase tracking-wider bg-blue-50 px-2 py-0.5 rounded">
                      {course.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-[#1E293B] mb-6 leading-snug line-clamp-2 h-12">
                    {course.title}
                  </h3>

                  {/* Footer Card */}
                  <div className="flex items-center justify-between pt-4 border-t border-[#E2E8F0]">
                    <div>
                      <p className="text-[9px] text-[#64748B] uppercase font-bold mb-0.5">
                        Price
                      </p>
                      <p className="text-base font-extrabold text-[#2563EB]">
                        {course.price}
                      </p>
                    </div>

                    <button className="flex items-center gap-1.5 bg-[#1E293B] text-white px-4 py-2 rounded-xl font-bold text-xs hover:bg-[#2563EB] transition-all shadow-md active:scale-95">
                      Enroll Now
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Explore All Link */}
          <div className="mt-12 text-center">
            <button className="text-white/80 text-sm font-semibold hover:text-white underline underline-offset-8 decoration-[#38BDF8] transition-all">
              View All 50+ Premium Courses
            </button>
          </div>
        </div>
      </section>
      <section className="py-20 bg-white font-['Inter'] overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            {/* Sisi Kiri: Konten Teks */}
            <div className="flex-1 space-y-6">
              <div className="space-y-4">
                {/* Badge kecil untuk konteks */}
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#2563EB]/5 rounded-full text-[#2563EB]">
                  <Sparkles size={14} />
                  <span className="text-[10px] font-bold uppercase tracking-wider">
                    Next-Gen Technology
                  </span>
                </div>

                {/* Header: Ukuran diperkecil (text-2xl ke text-4xl) */}
                <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-[#1E293B] leading-[1.2]">
                  If you are a passionate student <br />
                  Then use our{" "}
                  <span className="text-[#2563EB]">Generative AI</span>
                </h2>

                {/* Paragraf: Ukuran diperkecil ke text-sm/base agar lebih clean */}
                <p className="text-sm md:text-base text-[#64748B] leading-relaxed max-w-lg italic border-l-2 border-[#38BDF8]/30 pl-4">
                  "Unlock your full potential and transform your academic
                  journey with AI-powered tools built for the next generation of
                  innovators. Streamline your research, simplify complex
                  assignments, and reclaim your time."
                </p>
              </div>

              <div className="space-y-5 pt-2">
                {/* Ukuran diperkecil dari text-2xl ke text-xl */}
                <h3 className="text-lg md:text-xl font-bold text-[#1E293B] flex items-center gap-3">
                  Enjoy Many Benefits
                  <div className="h-[2px] w-8 bg-[#38BDF8] rounded-full"></div>
                </h3>

                {/* List Benefit - Grid 2 Kolom dengan padding lebih ringkas */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {benefits.map((benefit, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-3 p-3 rounded-xl border border-[#E2E8F0] hover:border-[#2563EB] hover:shadow-sm transition-all group bg-[#F8FAFC]/50"
                    >
                      <div className="text-[#2563EB] group-hover:scale-110 transition-transform bg-white p-1.5 rounded-lg shadow-sm">
                        {benefit.icon}
                      </div>
                      <span className="font-semibold text-[#1E293B] text-xs md:text-sm">
                        {benefit.text}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4">
                <button className="px-7 py-3.5 bg-[#2563EB] text-white text-sm font-bold rounded-xl hover:bg-[#1E293B] shadow-lg shadow-blue-100 transition-all active:scale-95 flex items-center gap-2">
                  Try AI Workspace
                  <CheckCircle2 size={16} />
                </button>
              </div>
            </div>

            {/* Sisi Kanan: Ilustrasi/Image */}
            <div className="flex-1 relative mt-12 lg:mt-0">
              {/* Background Decor yang lebih halus */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[100%] h-[100%] bg-gradient-to-tr from-[#2563EB]/5 to-[#38BDF8]/10 rounded-full blur-[80px] -z-10"></div>

              <div className="relative z-10 transition-all duration-500 hover:scale-[1.02]">
                <img
                  src="https://img.freepik.com/free-vector/ai-powered-content-creation-isometric-composition-with-human-characters-with-robotic-arms-laptop-with-icons-vector-illustration_1284-82525.jpg?w=1000"
                  alt="AI Illustration"
                  className="w-full h-auto rounded-2xl drop-shadow-xl border border-white/50"
                />

                {/* Floating Element - Ukuran diperkecil */}
                <div className="absolute -bottom-4 -left-4 bg-white p-3 rounded-xl shadow-xl border border-[#E2E8F0] animate-bounce-slow flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#38BDF8] rounded-full flex items-center justify-center text-white shadow-inner">
                    <CheckCircle2 size={16} />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-[#1E293B]">
                      AI Verified
                    </p>
                    <p className="text-[8px] text-[#64748B]">Safe & Reliable</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Hero;
