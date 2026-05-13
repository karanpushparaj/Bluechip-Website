import {
  Briefcase,
  MapPin,
  Clock,
  ChevronRight,
  Send,
  ChevronDown
} from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

const JOBS = [
  {
    title: "Insurance Advisor",
    department: "Sales & Distribution",
    type: "Full-time",
    location: "Mumbai, Maharashtra",
    experience: "1-3 years",
    description: "We are looking for a dedicated Insurance Advisor to join our team. You will be responsible for providing expert advice to clients on insurance products, assessing their needs, and helping them choose the right coverage."
  },
  {
    title: "Claims Executive",
    department: "Operations & Claims",
    type: "Full-time",
    location: "Pune, Maharashtra",
    experience: "2-4 years",
    description: "As a Claims Executive, you will handle the end-to-end claims process, ensuring timely and accurate settlement for our clients. Strong communication and analytical skills are essential."
  },
  {
    title: "Digital Marketing Executive",
    department: "Marketing & Communications",
    type: "Full-time",
    location: "Remote / Mumbai",
    experience: "1-2 years",
    description: "Join our marketing team to manage digital campaigns, social media, and SEO. You should have a passion for creative storytelling and data-driven marketing strategies."
  },
  {
    title: "Relationship Manager - Corporate",
    department: "Corporate Business",
    type: "Full-time",
    location: "Delhi / NCR",
    experience: "3-6 years",
    description: "You will be responsible for managing relationships with corporate clients, identifying their insurance needs, and providing customized risk management solutions."
  }
];

export function CareersPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div style={{ background: "#ffffff", minHeight: "100vh" }}>
      {/* ── Hero Section ── */}
      <section className="py-16 px-4 text-center" style={{ background: "linear-gradient(180deg, #0f172a 0%, #1e293b 100%)", color: "white" }}>
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 mb-6">
            <Briefcase size={12} className="text-blue-400" />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: 10, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase" }}>
              We're Hiring
            </span>
          </div>
          <h1 className="text-[28px] md:text-[36px] font-extrabold mb-4 tracking-tight leading-tight" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
            Build Your Career at Bluechip
          </h1>
          <p className="text-[15px] md:text-[16px] text-[#94a3b8] leading-relaxed max-w-[600px] mx-auto" style={{ fontFamily: "Inter, sans-serif" }}>
            Join a team of passionate professionals dedicated to protecting what matters most. Explore exciting opportunities and grow with one of India's trusted insurance brokers.
          </p>
        </div>
      </section>

      {/* ── Open Positions ── */}
      <section className="py-16 px-4">
        <div className="max-w-[900px] mx-auto">
          <div className="mb-10">
            <h2 className="text-[24px] md:text-[28px] font-extrabold text-[#0f172a] mb-2" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
              Open Positions
            </h2>
            <p className="text-[14px] text-[#64748b]" style={{ fontFamily: "Inter, sans-serif" }}>
              {JOBS.length} opportunities available across departments
            </p>
          </div>

          <div className="space-y-3">
            {JOBS.map((job, i) => (
              <div key={i} className="border border-slate-200 rounded-xl overflow-hidden bg-white hover:border-blue-200 hover:shadow-md transition-all">
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full p-5 md:p-6 flex flex-col md:flex-row md:items-center justify-between text-left gap-4"
                >
                  <div className="flex-1">
                    <div className="flex flex-wrap gap-2 mb-3">
                      <span className="px-2 py-0.5 rounded-md bg-blue-50 text-blue-600 text-[9px] font-bold uppercase tracking-wider">
                        {job.department}
                      </span>
                      <span className="px-2 py-0.5 rounded-md bg-orange-50 text-orange-600 text-[9px] font-bold uppercase tracking-wider">
                        {job.type}
                      </span>
                    </div>
                    <h3 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 18, fontWeight: 700, color: "#0f172a", marginBottom: 10 }}>
                      {job.title}
                    </h3>
                    <div className="flex flex-wrap gap-5 text-slate-500">
                      <div className="flex items-center gap-1.5">
                        <MapPin size={14} />
                        <span className="text-xs font-medium">{job.location}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Clock size={14} />
                        <span className="text-xs font-medium">{job.experience}</span>
                      </div>
                    </div>
                  </div>
                  <div className={`hidden md:flex w-8 h-8 rounded-full items-center justify-center transition-all ${openIndex === i ? 'bg-blue-600 text-white rotate-180' : 'bg-slate-50 text-slate-400'}`}>
                    <ChevronDown size={16} />
                  </div>
                </button>
                {openIndex === i && (
                  <div className="px-5 md:px-6 pb-6 animate-in slide-in-from-top-1">
                    <div className="pt-5 border-t border-slate-100">
                      <h4 className="text-xs font-bold text-[#0f172a] mb-2">Job Description</h4>
                      <p className="text-xs text-slate-600 leading-relaxed mb-5">
                        {job.description}
                      </p>
                      <button className="h-9 px-5 bg-[#0f172a] text-white rounded-lg text-[11px] font-bold hover:bg-slate-800 transition-colors">
                        Apply Now
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ── */}
      <section className="py-16 px-4 bg-slate-50 border-t border-slate-100">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-[24px] md:text-[28px] font-extrabold text-[#0f172a] mb-3" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
            Don't see the right role?
          </h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#64748b", lineHeight: "1.6", marginBottom: 24 }}>
            We're always on the lookout for talented individuals. Send us your resume and we'll reach out when the perfect opportunity arises.
          </p>
          <button className="h-12 px-8 bg-[#0f172a] text-white rounded-xl font-bold text-sm flex items-center justify-center gap-2 mx-auto hover:bg-slate-800 transition-all shadow-lg shadow-slate-900/10 group">
            Send Your Resume <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </section>
    </div>
  );
}

function ArrowRight({ size, className }: { size: number, className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );
}
