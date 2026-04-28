import svgPaths from "../../imports/AboutUs-1-1/svg-l0tlhtsrg9";

/* ─── Data ─── */
const stats = [
  { value: "3800+", label: "Daily Clients" },
  { value: "600+", label: "FIN-ADVISORS" },
  { value: "7500+", label: "Daily Clients" },
  { value: "8 Lakh+", label: "Active Members" },
];

const services = [
  {
    iconPath: svgPaths.p16cee90,
    viewBox: "0 0 20 22.5",
    title: "Fixed Income",
    desc: "Diversified portfolio solutions and securities with controlled outcomes on Net.",
  },
  {
    iconPath: svgPaths.p1430df00,
    viewBox: "0 0 25 15",
    title: "Mutual Funds",
    desc: "Critical selection of funds of great quality in equity and debt funds aligned with your specific risk/time.",
  },
  {
    iconPath: svgPaths.p1f8309a0,
    viewBox: "0 0 20 25",
    title: "Life Insurance",
    desc: "Manages protection plans and wealth to ensure premiums, and policy, and protection plans.",
  },
  {
    iconPath: svgPaths.p30b4c680,
    viewBox: "0 0 20 25",
    title: "Health Insurance",
    desc: "Premium medical coverage solutions for individuals and families from India's leading health providers.",
  },
  {
    iconPath: svgPaths.p34a70300,
    viewBox: "0 0 25 25",
    title: "GOI Bonds",
    desc: "Direct access to Government of India's various bond and capital plus investments for maximum security.",
  },
  {
    iconPath: svgPaths.p28f65780,
    viewBox: "0 0 25 22.5",
    title: "Real Estate Advice",
    desc: "Institutional grade insights on property investments and strategic portfolio advisory.",
  },
];

/* ─── Reusable gradient icon renderer ─── */
function GradIcon({ pathD, viewBox, uid }: { pathD: string; viewBox: string; uid: string }) {
  return (
    <svg width="22" height="22" viewBox={viewBox} fill="none">
      <defs>
        <linearGradient id={`gi-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop stopColor="#1e40af" />
          <stop offset="1" stopColor="#f97316" />
        </linearGradient>
      </defs>
      <path d={pathD} fill={`url(#gi-${uid})`} />
    </svg>
  );
}

export function AboutUsPage() {
  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>

      {/* ── Breadcrumb ── */}
      <div className="max-w-[1200px] mx-auto px-8 pt-6 pb-4">
        <div className="flex items-center gap-2">
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 12,
              fontWeight: 700,
              color: "#94a3b8",
              textTransform: "uppercase",
              letterSpacing: "0.6px",
            }}
          >
            Home
          </span>
          <svg width="5" height="9" viewBox="0 0 5.697 9.131" fill="none">
            <path d={svgPaths.p2ef38080} stroke="#94a3b8" strokeWidth="1.6" />
          </svg>
          <span
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 12,
              fontWeight: 700,
              color: "#0f172a",
              textTransform: "uppercase",
              letterSpacing: "0.6px",
            }}
          >
            About Us
          </span>
        </div>
      </div>

      {/* ── Hero Card ── */}
      <div className="max-w-[1200px] mx-auto px-8 pb-8">
        <div
          className="relative rounded-[24px] overflow-hidden"
          style={{
            background: "linear-gradient(163.13deg, #f1f5f9 0%, #eff6ff 100%)",
            border: "1px solid #e2e8f0",
            minHeight: 320,
          }}
        >
          {/* Decorative circle – right side, very faint */}
          <div
            className="absolute top-0 bottom-0 right-0 w-1/2 opacity-10 pointer-events-none overflow-hidden flex items-center justify-end"
          >
            <svg width="360" height="360" viewBox="0 0 508.8 508.8" fill="none">
              <path d={svgPaths.p1dead00} fill="#1F65D6" />
            </svg>
          </div>

          <div className="relative flex flex-col gap-5 p-12">
            {/* "Established 1989" badge */}
            <div
              className="inline-flex self-start items-center justify-center px-4 py-[7px] rounded-full"
              style={{
                background: "rgba(255,255,255,0.1)",
                border: "1px solid #105cab",
                backdropFilter: "blur(2px)",
              }}
            >
              <span
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 12,
                  fontWeight: 700,
                  letterSpacing: "2.4px",
                  textTransform: "uppercase",
                  background: "linear-gradient(90deg, #1e40af, #f97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Established 1989
              </span>
            </div>

            {/* Heading + subtitle */}
            <div>
              <h1
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 48,
                  fontWeight: 700,
                  color: "#0f172a",
                  lineHeight: "1.1",
                  marginBottom: 16,
                }}
              >
                Elevating Financial<br />Distinction
              </h1>
              <p
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 18,
                  color: "#475569",
                  lineHeight: "28px",
                  maxWidth: 576,
                  margin: 0,
                }}
              >
                A legacy of trust, strategic growth, and financial excellence serving
                millions of investors across India.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Three Decades of Financial Stewardship + Stats ── */}
      <div className="max-w-[1200px] mx-auto px-8 pb-8">
        <div
          className="rounded-2xl p-10"
          style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
        >
          <div className="grid grid-cols-2 gap-12 items-start">
            {/* Left – text */}
            <div>
              <div
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-5"
                style={{ background: "#dcfce7" }}
              >
                <span
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#15803d",
                  }}
                >
                  OUR JOURNEY
                </span>
              </div>
              <h2
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 32,
                  fontWeight: 700,
                  color: "#0f172a",
                  lineHeight: 1.25,
                  marginBottom: 20,
                }}
              >
                Three Decades of<br />Financial Stewardship
              </h2>
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 14,
                  color: "#475569",
                  lineHeight: 1.8,
                  marginBottom: 14,
                }}
              >
                Since its founding in 1989, Bluechip has evolved into one of India's most
                prominent financial distributors. We bridge the gap between complex financial
                instruments and the everyday investor with unwavering clarity.
              </p>
              <p
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 14,
                  color: "#475569",
                  lineHeight: 1.8,
                }}
              >
                Our trajectory from one financial distributor to a national institution is
                defined by a singular commitment: placing the client's philosophy at the
                heart of every strategy.
              </p>
            </div>

            {/* Right – Stats 2×2 */}
            <div className="grid grid-cols-2 gap-5">
              {stats.map((s, i) => (
                <div
                  key={i}
                  className="rounded-2xl p-6"
                  style={{
                    background: "linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)",
                    border: "1px solid rgba(16,92,171,0.1)",
                  }}
                >
                  <p
                    style={{
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      fontSize: 30,
                      fontWeight: 800,
                      background: "linear-gradient(90deg, #1e40af, #f97316)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      margin: 0,
                      marginBottom: 4,
                    }}
                  >
                    {s.value}
                  </p>
                  <p
                    style={{
                      fontFamily: "Inter, sans-serif",
                      fontSize: 12,
                      fontWeight: 600,
                      color: "#475569",
                      textTransform: "uppercase",
                      letterSpacing: 0.5,
                      margin: 0,
                    }}
                  >
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Our Vision + Our Strength ── */}
      <div className="max-w-[1200px] mx-auto px-8 pb-8">
        <div className="grid grid-cols-2 gap-6">
          {/* Vision */}
          <div
            className="rounded-2xl p-8"
            style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "#eff6ff" }}
              >
                <svg width="20" height="25" viewBox="0 0 20 25" fill="none">
                  <defs>
                    <linearGradient id="visionGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop stopColor="#1e40af" />
                      <stop offset="1" stopColor="#f97316" />
                    </linearGradient>
                  </defs>
                  <path d={svgPaths.p1f8309a0} fill="url(#visionGrad)" />
                </svg>
              </div>
              <h3
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#0f172a",
                  margin: 0,
                }}
              >
                Our Vision
              </h3>
            </div>
            <p
              style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#475569", lineHeight: 1.8 }}
            >
              To empower our clients through a curated selection of financial products,
              delivered with absolute transparency. We strive to be the definitive partner
              in the pursuit of financial independence and intergenerational wealth creation.
            </p>
          </div>

          {/* Strength */}
          <div
            className="rounded-2xl p-8"
            style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                style={{ background: "#eff6ff" }}
              >
                <svg width="20" height="25" viewBox="0 0 20 25" fill="none">
                  <defs>
                    <linearGradient id="strengthGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop stopColor="#1e40af" />
                      <stop offset="1" stopColor="#f97316" />
                    </linearGradient>
                  </defs>
                  <path d={svgPaths.p30b4c680} fill="url(#strengthGrad)" />
                </svg>
              </div>
              <h3
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 18,
                  fontWeight: 700,
                  color: "#0f172a",
                  margin: 0,
                }}
              >
                Our Strength
              </h3>
            </div>
            <p
              style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#475569", lineHeight: 1.8 }}
            >
              A robust national network empowered with a cadre of elite financial
              professionals. Our 35-year track record of consistent performance positions
              the institutional depth uniquely in our favour.
            </p>
          </div>
        </div>
      </div>

      {/* ── Our Core Services ── */}
      <div className="max-w-[1200px] mx-auto px-8 pb-8">
        <div
          className="rounded-2xl p-10"
          style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
        >
          {/* Header */}
          <div className="text-center mb-10">
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-4"
              style={{ background: "rgba(16,92,171,0.08)" }}
            >
              <span
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: 11,
                  fontWeight: 700,
                  textTransform: "uppercase",
                  letterSpacing: "1.2px",
                  background: "linear-gradient(90deg, #1e40af, #f97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Services
              </span>
            </div>
            <h2
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 36,
                fontWeight: 700,
                color: "#0f172a",
                marginBottom: 12,
              }}
            >
              Our Core Services
            </h2>
            <p style={{ fontFamily: "Inter, sans-serif", fontSize: 15, color: "#64748b" }}>
              Comprehensive services exclusively designed for the utmost diverse investor.
            </p>
          </div>

          {/* 3 × 2 grid */}
          <div className="grid grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div
                key={i}
                className="rounded-xl p-6"
                style={{ background: "#f8fafc", border: "1px solid rgba(194,198,214,0.2)" }}
              >
                <div className="mb-4">
                  <GradIcon pathD={svc.iconPath} viewBox={svc.viewBox} uid={`svc${i}`} />
                </div>
                <h3
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 16,
                    fontWeight: 700,
                    color: "#0f172a",
                    marginBottom: 8,
                  }}
                >
                  {svc.title}
                </h3>
                <p
                  style={{ fontFamily: "Inter, sans-serif", fontSize: 13, color: "#64748b", lineHeight: 1.7 }}
                >
                  {svc.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Uncompromising Confidentiality (dark blue gradient) ── */}
      <div className="max-w-[1200px] mx-auto px-8 pb-8">
        <div
          className="rounded-2xl py-16 px-12 text-center"
          style={{ background: "linear-gradient(135deg, #1e1b4b 0%, #1e40af 100%)" }}
        >
          <div
            className="w-16 h-16 rounded-full mx-auto flex items-center justify-center mb-6"
            style={{ background: "rgba(255,255,255,0.1)" }}
          >
            <svg width="24" height="31.5" viewBox="0 0 24 31.5" fill="none">
              <path d={svgPaths.p415fb40} fill="white" />
            </svg>
          </div>
          <h2
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: 32,
              fontWeight: 700,
              color: "white",
              marginBottom: 16,
            }}
          >
            Uncompromising Confidentiality
          </h2>
          <p
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 15,
              color: "rgba(255,255,255,0.75)",
              lineHeight: 1.7,
              maxWidth: 680,
              margin: "0 auto",
            }}
          >
            As your trusted financial steward, we maintain the highest rigors of
            institutional data protection. Your transactions and portfolios are
            safeguarded by advanced encryption and a culture of absolute discretion.
          </p>
        </div>
      </div>

      {/* ── Legacy of Excellence ── */}
      <div className="max-w-[1200px] mx-auto px-8 pb-16">
        <div
          className="rounded-2xl py-16 px-12 text-center"
          style={{ background: "white", border: "1px solid rgba(194,198,214,0.2)" }}
        >
          <div
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full mb-6"
            style={{ background: "rgba(16,92,171,0.08)" }}
          >
            <span
              style={{
                fontFamily: "Inter, sans-serif",
                fontSize: 11,
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "1.2px",
                background: "linear-gradient(90deg, #1e40af, #f97316)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Legacy of Excellence
            </span>
          </div>
          <h2
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: 40,
              fontWeight: 700,
              color: "#0f172a",
              lineHeight: 1.2,
              marginBottom: 36,
            }}
          >
            A benchmark of stability in India's<br />financial sector for over 35 years.
          </h2>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            <button
              style={{
                background: "linear-gradient(90deg, #1e40af, #f97316)",
                color: "white",
                border: "none",
                borderRadius: 10,
                padding: "13px 28px",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Join 7,000+ Daily Clients
            </button>
            <button
              style={{
                background: "transparent",
                color: "#1e40af",
                border: "2px solid #1e40af",
                borderRadius: 10,
                padding: "13px 28px",
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 14,
                fontWeight: 700,
                cursor: "pointer",
              }}
            >
              Find a Branch Near You
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
