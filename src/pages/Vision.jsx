import React from "react";
import {
  Eye,
  Target,
  CheckCircle2,
  Lightbulb,
  Shield,
  Users,
  ArrowRight,
} from "lucide-react";

const VisionMissionPage = () => {
  return (
    <div className="min-h-screen font-['Inter'] bg-[#F8FAFC] text-[#1E293B]">
      {/* --- SECTION 1: HERO with Background Image --- */}
      <section className="relative h-[80vh] min-h-[600px] flex items-center overflow-hidden">
        {/* Background Image Container */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay to ensure text readability - White to Transparent Gradient */}
          <div className="absolute inset-0 bg-white/90 md:bg-gradient-to-r md:from-white/95 md:to-white/40"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-[#2563EB] uppercase bg-[#2563EB]/10 rounded-full">
              Our Purpose
            </span>
            <h1 className="text-4xl md:text-6xl font-extrabold text-[#1E293B] mb-8 leading-[1.1]">
              Setting New Standards <br />
              <span className="text-[#2563EB]">
                Through Digital Innovation.
              </span>
            </h1>
            <p className="max-w-xl text-lg md:text-xl text-[#64748B] leading-relaxed mb-8">
              We are here to provide transformative solutions that not only
              address today's challenges but also prepare a better future for
              the global industry.
            </p>
            <div className="flex gap-4">
              <button className="bg-[#2563EB] text-white px-8 py-3 rounded-full font-bold hover:bg-[#4F46E5] transition-colors shadow-lg shadow-[#2563EB]/20">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: VISION & MISSION CARDS --- */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Left Column: Vision Card */}
            <div className="p-10 bg-[#FFFFFF] rounded-[2rem] border border-[#E2E8F0] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col">
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#2563EB] text-[#FFFFFF] group-hover:scale-110 transition-transform duration-300">
                <Eye size={28} />
              </div>
              <h2 className="text-3xl font-bold text-[#1E293B] mb-6">
                Our Vision
              </h2>
              <p className="text-[#64748B] text-lg leading-relaxed flex-grow">
                To be the leading digital transformation partner in Southeast
                Asia, recognized for integrity, limitless innovation, and a
                steadfast commitment to sustainability by 2030.
              </p>
              <div className="mt-8 pt-6 border-t border-[#E2E8F0] opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[#2563EB] font-bold flex items-center gap-2 text-sm uppercase tracking-wider">
                  Realizing the Future <ArrowRight size={16} />
                </span>
              </div>
            </div>

            {/* Right Column: Mission Card */}
            <div className="p-10 bg-[#FFFFFF] rounded-[2rem] border border-[#E2E8F0] shadow-sm hover:shadow-xl transition-all duration-300 group flex flex-col">
              <div className="mb-6 inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#4F46E5] text-[#FFFFFF] group-hover:scale-110 transition-transform duration-300">
                <Target size={28} />
              </div>
              <h2 className="text-3xl font-bold text-[#1E293B] mb-6">
                Our Mission
              </h2>
              <ul className="space-y-5 flex-grow">
                {[
                  "Empowering local businesses through scalable technology solutions.",
                  "Creating an inclusive, diverse, and creative work environment.",
                  "Reducing our operational carbon footprint by 50% through green tech.",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <div className="bg-[#38BDF8]/10 p-1 rounded-full mt-1">
                      <CheckCircle2
                        className="text-[#38BDF8] shrink-0"
                        size={20}
                      />
                    </div>
                    <span className="text-[#64748B] text-lg leading-snug">
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-6 border-t border-[#E2E8F0] opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-[#4F46E5] font-bold flex items-center gap-2 text-sm uppercase tracking-wider">
                  Strategic Steps <ArrowRight size={16} />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: CORE VALUES --- */}
      <section className="py-24 bg-[#FFFFFF]">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-4">
            Our Core Values
          </h2>
          <p className="text-[#64748B] mb-16 max-w-xl mx-auto text-lg">
            The philosophy that guides every line of code and every business
            decision to deliver the absolute best for our clients.
          </p>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Lightbulb />,
                title: "Innovation",
                color: "#2563EB",
                desc: "Constantly exploring new and relevant ideas to solve complex problems.",
              },
              {
                icon: <Shield />,
                title: "Integrity",
                color: "#4F46E5",
                desc: "Building and maintaining trust through complete transparency and ethics.",
              },
              {
                icon: <Users />,
                title: "Collaboration",
                color: "#38BDF8",
                desc: "Working together across boundaries to achieve extraordinary results.",
              },
              {
                icon: <Target />,
                title: "Excellence",
                color: "#2563EB",
                desc: "Delivering only the highest quality without any compromises.",
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="group p-8 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] hover:bg-[#FFFFFF] hover:border-transparent hover:shadow-2xl transition-all duration-300"
              >
                <div
                  style={{ color: value.color }}
                  className={`mb-6 flex justify-center group-hover:scale-110 transition-transform`}
                >
                  {React.cloneElement(value.icon, {
                    size: 48,
                    strokeWidth: 1.5,
                  })}
                </div>
                <h3 className="text-xl font-bold text-[#1E293B] mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-[#64748B] leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 4: CTA with Image Background --- */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="relative p-12 md:p-24 rounded-[3rem] overflow-hidden shadow-2xl">
            {/* Background Image for CTA */}
            <div
              className="absolute inset-0 z-0"
              style={{
                backgroundImage: `url('https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=1600')`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Primary Blue Overlay */}
              <div className="absolute inset-0 bg-[#2563EB]/90"></div>
            </div>

            <div className="relative z-10 max-w-3xl mx-auto text-center text-[#FFFFFF]">
              <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight italic">
                "It’s not just about reaching the destination, it’s about
                creating an impact."
              </h2>
              <p className="text-[#38BDF8] text-lg md:text-xl font-medium mb-12 uppercase tracking-[0.2em]">
                — Join Us Toward the Future
              </p>
              <button className="bg-[#FFFFFF] text-[#2563EB] px-10 py-4 rounded-full font-bold text-lg hover:bg-[#38BDF8] hover:text-[#FFFFFF] transition-all duration-300 shadow-lg">
                Start Collaboration
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VisionMissionPage;
