import { ChevronRight, Users, Award, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Target, Rocket, Heart, ShieldCheck, Zap, Users2 } from "lucide-react";
import { Eye, TrendingUp } from "lucide-react";

function AboutHero() {
  const features = [
    {
      title: "Expert Mentorship",
      description:
        "Learn directly from industry professionals who bring real-world experience and deep insights into every lesson.",
      buttonText: "Explore Mentors",
      gradient: "from-[#2563EB] to-[#4F46E5]", // Royal Blue to Indigo
    },
    {
      title: "Flexible Learning",
      description:
        "Access your courses anytime, anywhere. Our self-paced modules are designed to fit perfectly into your busy lifestyle.",
      buttonText: "See Paths",
      gradient: "from-[#4F46E5] to-[#7C3AED]", // Indigo to Violet
    },
    {
      title: "AI-Powered Tools",
      description:
        "Elevate your study experience with our advanced generative AI workspace, helping you research and learn 3x faster.",
      buttonText: "Try AI Now",
      gradient: "from-[#2563EB] to-[#38BDF8]", // Royal Blue to Sky Blue
    },
  ];

  const pillars = [
    {
      icon: <Target className="text-[#2563EB]" size={28} />,
      title: "Clear Vision",
      desc: "We simplify complex learning paths to help you reach your career goals faster and more efficiently.",
      color: "bg-blue-50",
    },
    {
      icon: <Rocket className="text-[#4F46E5]" size={28} />,
      title: "Innovation First",
      desc: "Using cutting-edge AI and interactive tools to ensure our curriculum stays ahead of industry trends.",
      color: "bg-indigo-50",
    },
    {
      icon: <Heart className="text-[#38BDF8]" size={28} />,
      title: "Student Centric",
      desc: "Your growth is our priority. We provide 24/7 community support to ensure no student is left behind.",
      color: "bg-sky-50",
    },
    {
      icon: <ShieldCheck className="text-[#2563EB]" size={28} />,
      title: "Quality Assured",
      desc: "Every course is curated and vetted by industry experts with at least 5+ years of professional experience.",
      color: "bg-blue-50",
    },
    {
      icon: <Zap className="text-[#4F46E5]" size={28} />,
      title: "Practical Learning",
      desc: "We focus on project-based learning. You don't just watch videos; you build real-world portfolios.",
      color: "bg-indigo-50",
    },
    {
      icon: <Users2 className="text-[#38BDF8]" size={28} />,
      title: "Inclusive Growth",
      desc: "We believe quality education should be accessible to everyone, regardless of their background.",
      color: "bg-sky-50",
    },
  ];

  const stats = [
    { label: "Active Students", value: "20K+", icon: <TrendingUp size={20} /> },
    { label: "Courses Published", value: "500+", icon: <Zap size={20} /> },
    { label: "Expert Mentors", value: "120+", icon: <Award size={20} /> },
    {
      label: "Satisfaction Rate",
      value: "99%",
      icon: <ShieldCheck size={20} />,
    },
  ];

  return (
    <main>
      <section className="relative w-full h-[60vh] md:h-[70vh] flex items-center overflow-hidden font-['Inter']">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?q=80&w=2070&auto=format&fit=crop"
            alt="Team Collaboration"
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay: Gelap di kiri agar teks terbaca, transparan di kanan */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#1E293B]/90 via-[#1E293B]/60 to-transparent"></div>
        </div>

        {/* Content Container */}
        <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
          <div className="max-w-3xl space-y-6">
            {/* Breadcrumbs */}
            <nav className="flex items-center space-x-2 text-white/70 text-sm mb-4">
              <Link to="/" className="hover:text-[#38BDF8] transition-colors">
                Home
              </Link>
              <ChevronRight size={14} />
              <span className="text-[#38BDF8] font-medium">About Us</span>
            </nav>

            {/* Heading */}
            <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight">
              We Build the Future of <br />
              <span className="text-[#38BDF8]">Digital Education.</span>
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-2xl">
              Learning With Us is more than just a platform. We are a community
              dedicated to bridging the gap between ambition and high-level
              technical skills.
            </p>

            {/* Simple Quick Stats (Optional but adds trust) */}
            <div className="flex flex-wrap gap-8 pt-6">
              <div className="flex items-center gap-3 text-white">
                <div className="p-2 bg-[#2563EB] rounded-lg">
                  <Users size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">10k+</p>
                  <p className="text-[10px] text-white/60 uppercase tracking-wider">
                    Students
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white">
                <div className="p-2 bg-[#2563EB] rounded-lg">
                  <BookOpen size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">500+</p>
                  <p className="text-[10px] text-white/60 uppercase tracking-wider">
                    Courses
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-white">
                <div className="p-2 bg-[#2563EB] rounded-lg">
                  <Award size={20} />
                </div>
                <div>
                  <p className="text-sm font-bold">50+</p>
                  <p className="text-[10px] text-white/60 uppercase tracking-wider">
                    Partners
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative Bottom Curve (Opsi untuk estetika modern) */}
        <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-[#F8FAFC] to-transparent"></div>
      </section>

      <section className="py-20 mt-10 font-['Inter'] relative overflow-hidden">
        {/* Efek Cahaya Halus di Background */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#2563EB]/10 blur-[120px] rounded-full -translate-y-1/2 translate-x-1/4"></div>

        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-0">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`relative px-0 lg:px-12 flex flex-col items-start ${
                  // Garis pembatas vertikal (hanya muncul di desktop)
                  index !== features.length - 1
                    ? "lg:border-r lg:border-white/10"
                    : ""
                }`}
              >
                {/* Title */}
                <h3 className="text-2xl font-bold mb-4 tracking-tight">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-[#94A3B8] text-sm md:text-base leading-relaxed mb-8 min-h-[80px]">
                  {feature.description}
                </p>

                {/* Gradient Button */}
                <button
                  className={`px-6 py-3 rounded-xl bg-gradient-to-r ${feature.gradient} text-white font-bold text-sm shadow-lg hover:shadow-blue-500/20 hover:scale-105 transition-all active:scale-95 flex items-center gap-2`}
                >
                  {feature.buttonText}
                  <ArrowRight size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-br from-[#2563EB] to-[#4F46E5] font-['Inter'] relative overflow-hidden">
        {/* Decorative Glows */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#2563EB]/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#38BDF8]/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Top Content: Mission & Vision */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
            <div className="space-y-6">
              <h2 className="text-[#38BDF8] font-bold tracking-widest uppercase text-sm">
                Our Core Purpose
              </h2>
              <h3 className="text-3xl md:text-5xl font-bold text-white leading-tight">
                Bridging the gap between <br />
                <span className="text-transparent bg-clip-text bg-[#38BDF8]">
                  Dream and Reality.
                </span>
              </h3>
              <p className="text-[#94A3B8] text-lg leading-relaxed">
                Founded in 2020, Learning With Us started with a simple belief:
                that world-class tech education should be accessible,
                affordable, and highly practical for everyone, everywhere.
              </p>
            </div>

            <div className="grid gap-6">
              {/* Mission Card */}
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-all">
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-[#2563EB] rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
                    <Target className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">
                      Our Mission
                    </h4>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">
                      To empower 1 million learners by 2030 through
                      project-based curriculum and direct mentorship from
                      industry leaders.
                    </p>
                  </div>
                </div>
              </div>

              {/* Vision Card */}
              <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm group hover:bg-white/10 transition-all">
                <div className="flex gap-5">
                  <div className="w-12 h-12 bg-[#38BDF8] rounded-2xl flex items-center justify-center shrink-0 shadow-lg shadow-sky-500/20">
                    <Eye className="text-white" size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-white mb-2">
                      Our Vision
                    </h4>
                    <p className="text-[#94A3B8] text-sm leading-relaxed">
                      Becoming the global standard for digital talent
                      development and a lifelong learning partner for creative
                      professionals.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Content: Impact Stats */}
          <div className="pt-20 border-t border-white/10">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center lg:text-left space-y-2">
                  <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/5 text-[#38BDF8] mb-2">
                    {stat.icon}
                  </div>
                  <h5 className="text-4xl font-extrabold text-white tracking-tight">
                    {stat.value}
                  </h5>
                  <p className="text-[#64748B] font-medium text-sm uppercase tracking-widest">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-[#F8FAFC] font-['Inter'] relative overflow-hidden">
        {/* Dekorasi halus di background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          {/* Header Section */}
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-[#2563EB] font-bold tracking-[0.2em] uppercase text-sm mb-4">
              Our Foundation
            </h2>
            <h3 className="text-3xl md:text-4xl font-extrabold text-[#1E293B] mb-6">
              Driven by Purpose, <br />
              Defined by <span className="text-[#4F46E5]">Our Excellence.</span>
            </h3>
            <p className="text-[#64748B] text-lg leading-relaxed">
              We don't just teach; we transform. Our strategic pillars guide
              every decision we make to provide the best learning experience for
              you.
            </p>
          </div>

          {/* Grid Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl border border-[#E2E8F0] hover:border-[#2563EB] hover:shadow-xl hover:shadow-blue-900/5 transition-all duration-300 group"
              >
                {/* Icon Container */}
                <div
                  className={`w-14 h-14 ${pillar.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                >
                  {pillar.icon}
                </div>

                {/* Text */}
                <h4 className="text-xl font-bold text-[#1E293B] mb-4 group-hover:text-[#2563EB] transition-colors">
                  {pillar.title}
                </h4>
                <p className="text-[#64748B] text-sm md:text-base leading-relaxed">
                  {pillar.desc}
                </p>
              </div>
            ))}
          </div>

          {/* Closing Quote / Action */}
          <div className="mt-20 p-10 bg-gradient-to-r from-[#2563EB] to-[#4F46E5] rounded-[2rem] text-center shadow-2xl shadow-blue-200">
            <h4 className="text-white text-xl md:text-2xl font-bold mb-4">
              "Education is the most powerful weapon which you can use to change
              the world."
            </h4>
            <p className="text-white/70 font-medium italic">— Nelson Mandela</p>
          </div>
        </div>
      </section>
    </main>
  );
}

export default AboutHero;
