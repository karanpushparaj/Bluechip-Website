import { Link } from "react-router";
import { ChevronRight, Download } from "lucide-react";

const archiveData = [
  { title: "Bluechip Bulletin - 16th to 31st Mar’ 2026" },
  { title: "Bluechip Bulletin - 1st to 15th Mar’ 2026" },
  { title: "Bluechip Bulletin - 16th to 28th Feb’ 2026" },
  { title: "Bluechip Bulletin - 1st to 15th Feb’ 2026" },
];

export function BulletinPage() {
  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh", paddingBottom: 60 }}>
      {/* Breadcrumb */}
      <div className="max-w-[800px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={10} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "#1e40af" }}>BLUECHIP BULLETIN</span>
        </div>
      </div>

      <div className="max-w-[800px] mx-auto px-4 md:px-8 mt-6">
        <div className="bg-white rounded-[12px] border border-slate-200 shadow-sm overflow-hidden pb-8">
          
          {/* Header */}
          <div className="py-8 text-center">
            <h2 
              style={{ 
                fontFamily: "Inter, sans-serif", 
                fontSize: 22, 
                fontWeight: 700, 
                letterSpacing: "1.5px",
                background: "linear-gradient(90deg, #1e40af, #f97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                textTransform: "uppercase",
                margin: 0
              }}
            >
              DOWNLOAD BULLETIN
            </h2>
          </div>

          <div className="px-6 md:px-12">
            {/* Tagline */}
            <div className="text-center mb-6">
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 28, color: "#1e293b", fontWeight: 500, lineHeight: "1.2" }}>
                <span className="font-bold text-[#0d3068]">‘Bluechip Bulletin’</span> the most preferred <span className="font-bold text-[#334155]">Retail Customer Investment Newsletter</span> in India.
              </p>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#475569", marginTop: 12, lineHeight: "1.5" }}>
                It is updated with latest information on various financial products and availed by more than <span className="font-bold text-[#0d3068]">5 Lac Customers</span> every month.
              </p>
            </div>

            {/* Sub-CTA */}
            <div className="text-center py-6">
              <h3 
                style={{ 
                  fontFamily: "Inter, sans-serif", 
                  fontSize: 18, 
                  fontWeight: 700,
                  background: "linear-gradient(90deg, #1e40af, #f97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  margin: 0
                }}
              >
                Download Your Latest Copy below
              </h3>
            </div>

            {/* Archive Section */}
            <div className="mt-4 border border-slate-200 rounded-lg overflow-hidden">
               {/* Archive Header */}
               <div className="bg-[#f8f9fa] px-4 py-3 border-b border-slate-200">
                  <h4 style={{ fontFamily: "Inter, sans-serif", fontSize: 16, fontWeight: 700, color: "#334155", margin: 0 }}>
                    Bluechip Bulletin Archive
                  </h4>
               </div>
               
               {/* Archive List */}
               <div className="divide-y divide-slate-100">
                  {archiveData.map((item, i) => (
                    <div key={i} className="px-4 py-4 flex items-center justify-between hover:bg-slate-50 transition-colors">
                       <span style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#475569" }}>
                          {item.title}
                       </span>
                       <Download size={18} className="text-[#1e293b] cursor-pointer" />
                    </div>
                  ))}
               </div>
            </div>

            {/* Footer Text */}
            <div className="mt-8 text-center">
               <p style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#94a3b8" }}>
                  For any queries, please contact your nearest Bluechip branch.
               </p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
