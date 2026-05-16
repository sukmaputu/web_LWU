import React from "react";
import { Code, Cloud, Smartphone, BarChart3, Headphones } from "lucide-react";

const ProductServicePage = () => {
  return (
    <div className="min-h-screen font-['Inter'] bg-[#F8FAFC] text-[#1E293B]">
      {/* --- SECTION 1: HERO WITH IMAGE --- */}
      <section className="relative min-h-[600px] flex items-center bg-[#FFFFFF] overflow-hidden">
        {/* Background Image with Gradient Overlay */}
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=2000')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay: White to Transparent to keep text readable on the left */}
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-transparent"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-2xl">
            <span className="inline-block px-4 py-1.5 mb-6 text-sm font-bold tracking-widest text-[#2563EB] uppercase bg-[#2563EB]/10 rounded-full">
              Digital Solutions
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-[#1E293B] mb-6 leading-tight">
              Unlimited <br />
              <span className="text-[#2563EB]">Digital Solutions.</span>
            </h1>
            <p className="text-xl text-[#64748B] mb-10 leading-relaxed">
              We deliver innovative products and professional services to
              accelerate your business growth in the era of digital
              transformation.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-4 bg-[#2563EB] text-[#FFFFFF] rounded-xl font-bold hover:bg-[#4F46E5] transition-all shadow-lg shadow-[#2563EB]/20">
                View Catalog
              </button>
              <button className="px-8 py-4 border-2 border-[#E2E8F0] text-[#1E293B] rounded-xl font-bold hover:bg-[#F8FAFC] transition-all">
                Free Consultation
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: SERVICES (GRID) --- */}
      <section className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B] mb-4">
              Our Core Services
            </h2>
            <p className="text-[#64748B] max-w-2xl mx-auto">
              Deep expertise across various technology domains to support your
              specific business requirements.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Code />,
                title: "Web Development",
                desc: "Custom, responsive, and high-performance web systems tailored for scale.",
              },
              {
                icon: <Smartphone />,
                title: "Mobile Apps",
                desc: "Android & iOS applications designed with premium user experiences.",
              },
              {
                icon: <Cloud />,
                title: "Cloud Solutions",
                desc: "Secure, stable, and easily managed infrastructure for modern needs.",
              },
              {
                icon: <BarChart3 />,
                title: "Data Analytics",
                desc: "Transform raw data into strategic insights to drive your company forward.",
              },
            ].map((service, index) => (
              <div
                key={index}
                className="p-8 bg-[#FFFFFF] rounded-2xl border border-[#E2E8F0] hover:border-[#38BDF8] transition-all group shadow-sm hover:-translate-y-2"
              >
                <div className="w-12 h-12 bg-[#F8FAFC] text-[#2563EB] rounded-lg flex items-center justify-center mb-6 group-hover:bg-[#2563EB] group-hover:text-[#FFFFFF] transition-all">
                  {React.cloneElement(service.icon, { size: 24 })}
                </div>
                <h3 className="text-xl font-bold text-[#1E293B] mb-3">
                  {service.title}
                </h3>
                <p className="text-[#64748B] text-sm leading-relaxed">
                  {service.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION 4: WHY WORK WITH US / SUPPORT --- */}
      <section className="relative py-24 bg-[#1E293B] text-[#FFFFFF] overflow-hidden">
        {/* Background Decorative Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000"
            alt="Security Background"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <h2 className="text-3xl font-bold mb-6">
                Why Choose Our Solutions?
              </h2>
              <p className="text-[#64748B] mb-8 leading-relaxed">
                We don't just sell products; we build long-term partnerships for
                your success through reliable and innovative technology.
              </p>
              <div className="flex items-center gap-4 p-6 bg-[#FFFFFF]/5 rounded-2xl border border-[#FFFFFF]/10 backdrop-blur-sm">
                <Headphones className="text-[#38BDF8]" size={40} />
                <div>
                  <p className="font-bold">24/7 Support</p>
                  <p className="text-sm text-[#64748B]">
                    Our expert team is always ready to assist you whenever
                    needed.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 grid sm:grid-cols-2 gap-8">
              {[
                {
                  t: "Rapid Implementation",
                  d: "Efficient deployment processes to minimize business downtime and maximize ROI.",
                },
                {
                  t: "High Scalability",
                  d: "Products that grow alongside your business without requiring a total overhaul.",
                },
                {
                  t: "Guaranteed Security",
                  d: "Multi-layered data protection according to international industry standards.",
                },
                {
                  t: "Regular Updates",
                  d: "Routine feature enhancements and security patches at no extra hidden cost.",
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="p-8 rounded-2xl border border-[#FFFFFF]/10 hover:bg-[#FFFFFF]/5 transition-all group"
                >
                  <div className="text-[#2563EB] font-bold text-xl mb-3 group-hover:text-[#38BDF8] transition-colors">
                    0{idx + 1}.
                  </div>
                  <h4 className="text-lg font-bold mb-2">{item.t}</h4>
                  <p className="text-[#64748B] text-sm leading-relaxed">
                    {item.d}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductServicePage;
