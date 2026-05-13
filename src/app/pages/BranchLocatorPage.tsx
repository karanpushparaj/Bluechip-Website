import { 
  Search, 
  MapPin, 
  Phone, 
  Mail, 
  Navigation, 
  ChevronRight,
  ExternalLink,
  Home,
  ChevronDown
} from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

const STATES = [
  "ANDHRA PRADESH", "ASSAM", "BIHAR", "CHHATTISGARH", "DELHI", 
  "GUJARAT", "HARYANA", "JHARKHAND", "KARNATAKA", "KERALA", 
  "MADHYA PRADESH", "MAHARASHTRA", "ODISHA", "PUDUCHERRY", 
  "TAMIL NADU", "TELANGANA", "UTTAR PRADESH", "WEST BENGAL"
];

const SAMPLE_BRANCHES = [
  {
    city: "Mumbai",
    area: "Andheri (East)",
    address: "Shop No. 5, Ground Floor, Vertex Vikas Building, Near Andheri Station, Andheri (East), Mumbai 400069.",
    phone: ["022-6692316", "022-26831234"],
    email: "andheri@bluechipindia.co.in"
  },
  {
    city: "Mumbai",
    area: "Borivali (West)",
    address: "Shop No. 12, Pranay Nagar, Near Shimpoli Telephone Exchange, Borivali (West), Mumbai 400092.",
    phone: ["022-6695316", "022-28984567"],
    email: "borivali@bluechipindia.co.in"
  },
  {
    city: "Delhi",
    area: "Connaught Place",
    address: "Flat No. 204, 2nd Floor, New Delhi House, 27 Barakhamba Road, Connaught Place, New Delhi 110001.",
    phone: ["011-6630316", "011-23351234"],
    email: "delhi@bluechipindia.co.in"
  },
  {
    city: "Bengaluru",
    area: "Jayanagar",
    address: "No. 450, 1st Floor, 9th Main, 2nd Block, Jayanagar, Bengaluru 560011.",
    phone: ["080-6661316", "080-26567890"],
    email: "jayanagar@bluechipindia.co.in"
  },
  {
    city: "Chennai",
    area: "Adyar",
    address: "Old No. 12, New No. 25, 1st Floor, 2nd Main Road, Kasturba Nagar, Adyar, Chennai 600020.",
    phone: ["044-6642316", "044-24412345"],
    email: "adyar@bluechipindia.co.in"
  },
  {
    city: "Pune",
    area: "Kothrud",
    address: "Shop No. 4, Ground Floor, Sahajanand Complex, Near Gandhi Bhavan, Kothrud, Pune 411038.",
    phone: ["020-6620316", "020-25456789"],
    email: "kothrud@bluechipindia.co.in"
  },
  {
    city: "Hyderabad",
    area: "Ameerpet",
    address: "Flat No. 102, 1st Floor, Maheswari Complex, Near Ameerpet Metro Station, Ameerpet, Hyderabad 500016.",
    phone: ["040-6666316", "040-23412345"],
    email: "ameerpet@bluechipindia.co.in"
  },
  {
    city: "Ahmedabad",
    area: "Navrangpura",
    address: "203, 2nd Floor, Zodiac Plaza, Near H.L. Commerce College, Navrangpura, Ahmedabad 380009.",
    phone: ["079-6631316", "079-26441234"],
    email: "navrangpura@bluechipindia.co.in"
  },
  {
    city: "Kolkata",
    area: "Salt Lake",
    address: "Block-AE, No. 345, Sector-1, Near AE Market, Salt Lake City, Kolkata 700064.",
    phone: ["033-6621316", "033-23371234"],
    email: "saltlake@bluechipindia.co.in"
  },
  {
    city: "Guntur",
    area: "Arundelpet",
    address: "Sri Mattupalli Complex, 1st Floor, D.No. 6-19-48 & 49, Main Road, Arundelpet, Opp M.R.O Office, Guntur 522002.",
    phone: ["0863-6632526", "0863-2240530"],
    email: "guntur@bluechipindia.co.in"
  },
  {
    city: "Vizag",
    area: "Dwaraka Nagar",
    address: "Shop No 2 and 16, Ground Floor, H No 47-3-28/1, Bharat Towers, 5th Lane, Dwaraka Nagar, Vizag 530016.",
    phone: ["0891-6666316", "0891-2757755"],
    email: "vizag@bluechipindia.co.in"
  },
  {
    city: "Vizag",
    area: "Gajuwaka",
    address: "D.No. 26-11-21, 1st Floor, Main Road, Near Old Gajuwaka Junction, Vizag 530026.",
    phone: ["0891-6648316", "0891-2512121"],
    email: "gajuwaka@bluechipindia.co.in"
  }
];

export function BranchLocatorPage() {
  const [selectedState, setSelectedState] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeBranch, setActiveBranch] = useState(0);

  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>
      {/* ── Breadcrumb ── */}
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 pt-6 pb-2">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={12} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 600, color: "#1e40af" }}>BRANCH LOCATOR</span>
        </div>
      </div>

      {/* ── Search & Filter Section ── */}
      <section className="py-8 px-4">
        <div className="max-w-[1400px] mx-auto">
          <div className="bg-white rounded-[24px] border border-slate-200 shadow-xl shadow-blue-900/5 p-6 md:p-8">
            <h1 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 24 }}>
              Locate a Bluechip Branch
            </h1>
            
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_240px_240px_180px] gap-4 items-end">
              {/* Main Search */}
              <div className="relative">
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Search by Location</label>
                <div className="relative">
                  <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    placeholder="Search by City, Area, or Pin Code" 
                    className="w-full h-12 pl-12 pr-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:bg-white focus:border-blue-400 transition-all text-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              {/* State Filter */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Select State</label>
                <div className="relative">
                   <select 
                      className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl outline-none appearance-none text-sm font-medium focus:bg-white focus:border-blue-400 cursor-pointer"
                      value={selectedState}
                      onChange={(e) => setSelectedState(e.target.value)}
                   >
                      <option value="">(Select State)</option>
                      {STATES.map(state => (
                        <option key={state} value={state}>{state}</option>
                      ))}
                   </select>
                   <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* City Filter */}
              <div>
                <label className="block text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-2">Select City</label>
                <div className="relative">
                   <select className="w-full h-12 px-4 bg-slate-50 border border-slate-200 rounded-xl outline-none appearance-none text-sm font-medium focus:bg-white focus:border-blue-400 cursor-pointer">
                      <option value="">(Select City)</option>
                   </select>
                   <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                </div>
              </div>

              {/* Find Button */}
              <button className="h-12 bg-[#1e40af] text-white rounded-xl font-bold text-sm hover:bg-[#1e3a8a] transition-all shadow-lg shadow-blue-900/10">
                Find Branches
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── Main Results Area ── */}
      <section className="px-4 pb-12">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col lg:grid lg:grid-cols-[400px_1fr] gap-6 lg:h-[700px]">
            
            {/* Sidebar: Branch List */}
            <div className="bg-white rounded-[24px] border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[400px] lg:h-auto">
              <div className="p-5 border-b border-slate-100 flex items-center justify-between">
                 <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{SAMPLE_BRANCHES.length} Branches Found</span>
              </div>
              <div className="flex-1 overflow-y-auto divide-y divide-slate-50">
                 {SAMPLE_BRANCHES.map((branch, i) => (
                   <div 
                      key={i} 
                      className={`p-6 cursor-pointer transition-all ${activeBranch === i ? 'bg-blue-50/50 border-l-4 border-[#1e40af]' : 'hover:bg-slate-50'}`}
                      onClick={() => setActiveBranch(i)}
                   >
                      <div className="flex items-start justify-between mb-3">
                         <div>
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-1">{branch.city}</h3>
                            <p style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 18, fontWeight: 700, color: "#0f172a" }}>
                               {branch.area}
                            </p>
                         </div>
                         <MapPin size={18} className={activeBranch === i ? 'text-[#1e40af]' : 'text-slate-300'} />
                      </div>
                      <p className="text-xs text-slate-600 leading-relaxed mb-4">
                         {branch.address}
                      </p>
                      <div className="space-y-2 mb-6">
                         {branch.phone.map((p, idx) => (
                           <div key={idx} className="flex items-center gap-2 text-xs font-medium text-slate-500">
                              <Phone size={12} /> {p}
                           </div>
                         ))}
                         <div className="flex items-center gap-2 text-xs font-medium text-blue-600">
                            <Mail size={12} /> {branch.email}
                         </div>
                      </div>
                      <div className="flex items-center gap-3">
                         <button className="flex-1 h-10 bg-white border border-slate-200 rounded-lg text-[11px] font-bold text-slate-700 flex items-center justify-center gap-2 hover:bg-slate-50">
                            <Navigation size={12} /> Get Directions
                         </button>
                         <button className="flex-1 h-10 bg-blue-600 text-white rounded-lg text-[11px] font-bold flex items-center justify-center gap-2 hover:bg-blue-700">
                            <Phone size={12} /> Call Branch
                         </button>
                      </div>
                   </div>
                 ))}
              </div>
            </div>

            {/* Map Area */}
            <div className="bg-slate-200 rounded-[24px] overflow-hidden relative border border-slate-200 h-[300px] lg:h-auto">
               {/* Map Placeholder with pins */}
               <div className="absolute inset-0 bg-[#e5e7eb] flex items-center justify-center">
                  <div className="text-center opacity-20">
                     <MapPin size={100} className="mx-auto mb-4" />
                     <p className="text-xl font-bold uppercase tracking-widest">Map View Integration</p>
                  </div>
                  
                  {/* Mock Pins */}
                  <div className="absolute top-[30%] left-[40%] animate-bounce">
                     <div className="relative group cursor-pointer">
                        <MapPin size={32} className="text-[#1e40af] fill-[#1e40af]/20" />
                        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-[200px] bg-white p-3 rounded-xl shadow-2xl border border-slate-100 opacity-0 group-hover:opacity-100 transition-opacity">
                           <p className="text-xs font-bold text-blue-600 uppercase mb-1">Dwaraka Nagar</p>
                           <p className="text-[10px] text-slate-500 mb-2">Bharat Towers, 5th Lane, Vizag 530016.</p>
                           <p className="text-[10px] font-bold text-[#0f172a]">0891-6666316</p>
                        </div>
                     </div>
                  </div>
                  <div className="absolute top-[50%] left-[55%]">
                     <MapPin size={32} className="text-slate-400" />
                  </div>
               </div>

               {/* Map Controls */}
               <div className="absolute top-6 right-6 flex flex-col gap-2">
                  <button className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-700 hover:bg-slate-50">+</button>
                  <button className="w-10 h-10 bg-white rounded-xl shadow-lg flex items-center justify-center text-slate-700 hover:bg-slate-50">-</button>
               </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── Secondary CTA: Home Service ── */}
      <section className="max-w-[1400px] mx-auto px-4 pb-20">
         <div className="bg-gradient-to-r from-[#0f172a] to-[#1e3a8a] rounded-[32px] p-8 md:p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            <div className="relative z-10">
               <h2 style={{ fontFamily: "Plus Jakarta Sans, sans-serif", fontSize: 28, fontWeight: 800, marginBottom: 12 }}>
                  Can't reach a branch?
               </h2>
               <p style={{ fontFamily: "Inter, sans-serif", fontSize: 16, color: "#94a3b8" }}>
                  We'll come to you. Schedule a personalized visit from our investment experts.
               </p>
            </div>
            <Link 
              to="/home-service" 
              className="relative z-10 h-14 px-10 bg-white text-[#1e40af] rounded-2xl font-bold flex items-center gap-3 hover:bg-blue-50 transition-all shadow-xl no-underline"
            >
               <Home size={20} /> Avail Bluechip Home Service <ExternalLink size={16} />
            </Link>
            
            {/* Decorative circles */}
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
            <div className="absolute -left-20 -top-20 w-64 h-64 bg-blue-400/10 rounded-full blur-3xl" />
         </div>
      </section>
    </div>
  );
}
