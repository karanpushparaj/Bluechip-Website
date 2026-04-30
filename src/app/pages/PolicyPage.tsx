import svgPaths from "../../imports/Policy-1/svg-2u8qmkuznz";

/* ─── Data ─── */
const focusAreas = [
  {
    iconPath: svgPaths.p15d8a000,
    viewBox: "0 0 18.333 15",
    title: "a. Education & Literacy",
    desc: "Promoting education and vocational skills for children and elderly.",
  },
  {
    iconPath: svgPaths.p32d8f180,
    viewBox: "0 0 13.333 16.667",
    title: "b. Health & Sanitation",
    desc: "Eradicating hunger and poverty; promoting preventive health care.",
  },
  {
    iconPath: svgPaths.p37ecf00,
    viewBox: "0 0 18.333 13.333",
    title: "c. Gender Equality",
    desc: "Empowering women and orphans; reducing group inequalities.",
  },
  {
    iconPath: svgPaths.p15d6e300,
    viewBox: "0 0 14.163 14.16",
    title: "d. Environment",
    desc: "Ensuring sustainability, ecological balance, and animal welfare.",
  },
  {
    iconPath: svgPaths.p2c28580,
    viewBox: "0 0 16.667 16.667",
    title: "e. National Heritage",
    desc: "Protection of heritage, art, and historical site restoration.",
  },
  {
    iconPath: svgPaths.p1b3bf500,
    viewBox: "0 0 8.333 16.667",
    title: "f. Armed Forces",
    desc: "Support for veterans, war widows and their dependents.",
  },
];

const committeeMembers = [
  { role: "Chairperson", name: "Mr. Rajesh Khanna", title: "Independent Director" },
  { role: "Member", name: "Ms. Anita Sharma", title: "Executive Director" },
  { role: "Member", name: "Mr. Vikram Mehta", title: "Non-Executive Director" },
];

const committeeFunctions = [
  "Formulate and recommend to the Board, a Corporate Social Responsibility Policy indicating activities to be undertaken.",
  "Recommend the amount of expenditure to be incurred on the activities referred to in point (a).",
  "Monitor the Corporate Social Responsibility Policy of the company from time to time.",
  "Oversee the selection of projects and implementation partners according to defined criteria.",
  "Review the impact assessment reports for the CSR activities as mandated by the law.",
  "Ensure transparent reporting of CSR activities in the Board's Report and on the company website.",
];

/* ─── Gradient Icon Helper ─── */
function GradIcon({
  pathD,
  viewBox,
  uid,
  w = 20,
  h = 20,
}: {
  pathD: string;
  viewBox: string;
  uid: string;
  w?: number;
  h?: number;
}) {
  return (
    <svg width={w} height={h} viewBox={viewBox} fill="none">
      <defs>
        <linearGradient id={`gp-${uid}`} x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop stopColor="#1E40AF" />
          <stop offset="1" stopColor="#F97316" />
        </linearGradient>
      </defs>
      <path d={pathD} fill={`url(#gp-${uid})`} />
    </svg>
  );
}

export function PolicyPage() {
  return (
    <div style={{ background: "#f8f9fb", minHeight: "100vh" }}>

      {/* ── Breadcrumb ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pt-6 pb-4">
        <div className="flex items-center gap-2">
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#94a3b8", textTransform: "uppercase", letterSpacing: "0.6px" }}>
            Home
          </span>
          <svg width="5" height="9" viewBox="0 0 5.697 9.131" fill="none">
            <path d={svgPaths.p2ef38080} stroke="#94a3b8" strokeWidth="1.6" />
          </svg>
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 12, fontWeight: 700, color: "#0f172a", textTransform: "uppercase", letterSpacing: "0.6px" }}>
            CSR Policy
          </span>
        </div>
      </div>

      {/* ── Hero Card ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-8">
        <div
          className="relative rounded-[24px] overflow-hidden"
          style={{
            background: "linear-gradient(163.89deg, #f1f5f9 0%, #eff6ff 100%)",
            border: "1px solid #e2e8f0",
            minHeight: 280,
          }}
        >
          {/* Decorative circle – top right */}
          <div className="absolute top-0 bottom-0 right-0 w-1/2 opacity-10 pointer-events-none overflow-hidden flex items-center justify-end">
            <svg width="320" height="320" viewBox="0 0 508.8 508.8" fill="none">
              <path d={svgPaths.p1dead00} fill="#1F65D6" />
            </svg>
          </div>

          <div className="relative flex flex-col gap-5 p-6 md:p-12">
            <h1
              className="font-sans text-[32px] md:text-[48px] font-bold text-[#0f172a] leading-[1.1] mb-2"
            >
              Corporate Social
              <br />
              Responsibility{" "}
              <span
                style={{
                  background: "linear-gradient(90deg, #1e40af, #f97316)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Policy
              </span>
            </h1>
            <p
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 18,
                color: "#475569",
                lineHeight: "28px",
                maxWidth: 575,
                margin: 0,
              }}
            >
              Bluechip's commitment to sustainable progress and ethical corporate citizenship in the fintech landscape.
            </p>
          </div>
        </div>
      </div>

      {/* ── Scope of CSR Policy + Right Cards ── */}
      <div
        className="w-full"
        style={{ background: "linear-gradient(227.74deg, #ffffff 74.99%, #ecf3ff 98.37%)" }}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-10 md:py-14">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-start">

            {/* Left – Scope text + 2% stat */}
            <div className="flex flex-col gap-6">
              {/* Badge */}
              <div
                className="inline-flex self-start items-center px-3 py-1 rounded-full"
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
                  Our Initiative
                </span>
              </div>

              <h2
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 28,
                  fontWeight: 700,
                  color: "#0f172a",
                  margin: 0,
                }}
              >
                Scope of CSR Policy
              </h2>

              <p
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 16,
                  color: "#475569",
                  lineHeight: "26px",
                  margin: 0,
                }}
              >
                Our CSR policy encompasses a wide range of initiatives designed to create long-term value for our stakeholders and the environment. We focus on ethical operations, social equity, and environmental responsibility to ensure sustainable success across all business functions.
              </p>

              {/* 2% stat card */}
              <div
                className="flex items-center gap-4 rounded-[24px] px-5 py-7"
                style={{
                  background: "rgba(13,48,104,0.05)",
                  border: "1px solid rgba(13,48,104,0.1)",
                }}
              >
                <span
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 36,
                    fontWeight: 800,
                    color: "#0f172a",
                    flexShrink: 0,
                  }}
                >
                  2%
                </span>
                <p
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 14,
                    color: "#334155",
                    lineHeight: "17.5px",
                    margin: 0,
                  }}
                >
                  Annual contribution of average net profits toward high-impact social ventures and community development.
                </p>
              </div>
            </div>

            {/* Right – Ethical Operations + Social Equity */}
            <div className="flex flex-col gap-6">
              {/* Ethical Operations card */}
              <div
                className="relative rounded-[24px] p-8"
                style={{
                  background: "white",
                  border: "1px solid #f1f5f9",
                  boxShadow: "0px 4px 24px 0px rgba(16,92,171,0.12)",
                }}
              >
                <div
                  className="flex items-center justify-center rounded-[20px] mb-4"
                  style={{ background: "#eff6ff", width: 48, height: 48 }}
                >
                  <GradIcon
                    pathD={svgPaths.p41beb00}
                    viewBox="0 0 25 23.75"
                    uid="ethical"
                    w={24}
                    h={23}
                  />
                </div>
                <h3
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#0f172a",
                    marginBottom: 8,
                  }}
                >
                  Ethical Operations
                </h3>
                <p
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 14,
                    color: "#475569",
                    lineHeight: "26px",
                    margin: 0,
                  }}
                >
                  Maintaining the highest standards of transparency and integrity in every transaction and community interaction.
                </p>
              </div>

              {/* Social Equity card */}
              <div
                className="relative rounded-[24px] p-8"
                style={{
                  background: "white",
                  border: "1px solid #f1f5f9",
                  boxShadow: "0px 4px 24px 0px rgba(16,92,171,0.12)",
                }}
              >
                <div
                  className="flex items-center justify-center rounded-[20px] mb-4"
                  style={{ background: "#eff6ff", width: 48, height: 48 }}
                >
                  <GradIcon
                    pathD={svgPaths.p411d2c0}
                    viewBox="0 0 30 15"
                    uid="social"
                    w={28}
                    h={14}
                  />
                </div>
                <h3
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 18,
                    fontWeight: 700,
                    color: "#0f172a",
                    marginBottom: 8,
                  }}
                >
                  Social Equity
                </h3>
                <p
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 14,
                    color: "#475569",
                    lineHeight: "26px",
                    margin: 0,
                  }}
                >
                  Promoting diversity, inclusion, and equal opportunities within our workforce and supported communities.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Policy Focus Areas + Implementation & Governance ── */}
      <div
        className="w-full"
        style={{ background: "linear-gradient(191.71deg, #ffffff 50.47%, #ecf3ff 86.64%)" }}
      >
        <div className="max-w-[1200px] mx-auto px-4 md:px-8 py-10 md:py-14">

          {/* Policy Focus Areas */}
          <div className="mb-12">
            <h2
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 32,
                fontWeight: 700,
                color: "#0f172a",
                marginBottom: 8,
              }}
            >
              Policy Focus Areas
            </h2>
            <p
              style={{
                fontFamily: "Plus Jakarta Sans, sans-serif",
                fontSize: 14,
                color: "#64748b",
                marginBottom: 32,
              }}
            >
              Our strategic pillars for social contribution and community growth.
            </p>

            {/* 3×2 grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {focusAreas.map((area, i) => (
                <div
                  key={i}
                  className="rounded-[12px] p-[17px] flex gap-3 items-start"
                  style={{ background: "white", border: "1px solid #e2e8f0" }}
                >
                  <div
                    className="flex items-center justify-center rounded-[8px] shrink-0"
                    style={{ background: "#f8fafc", width: 40, height: 40 }}
                  >
                    <GradIcon
                      pathD={area.iconPath}
                      viewBox={area.viewBox}
                      uid={`area${i}`}
                      w={18}
                      h={16}
                    />
                  </div>
                  <div>
                    <p
                      style={{
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                        fontSize: 14,
                        fontWeight: 700,
                        color: "#0f172a",
                        marginBottom: 4,
                      }}
                    >
                      {area.title}
                    </p>
                    <p
                      style={{
                        fontFamily: "Plus Jakarta Sans, sans-serif",
                        fontSize: 12,
                        color: "#475569",
                        lineHeight: "15px",
                        margin: 0,
                      }}
                    >
                      {area.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Implementation & Governance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Implementation */}
            <div
              className="rounded-[24px] p-[33px]"
              style={{ background: "white", border: "1px solid #e2e8f0" }}
            >
              <h3
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#0f172a",
                  marginBottom: 16,
                  lineHeight: "32px",
                }}
              >
                Implementation
              </h3>
              <p
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 16,
                  color: "#475569",
                  lineHeight: "26px",
                  margin: 0,
                }}
              >
                The Company's CSR programs will be implemented through dedicated internal teams or through partnerships with registered trusts, societies, or section 8 companies with a proven track record. All activities will be monitored against set KPIs.
              </p>
            </div>

            {/* Governance */}
            <div
              className="rounded-[24px] p-[33px]"
              style={{ background: "white", border: "1px solid #e2e8f0" }}
            >
              <h3
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 24,
                  fontWeight: 700,
                  color: "#0f172a",
                  marginBottom: 16,
                  lineHeight: "32px",
                }}
              >
                Governance
              </h3>
              <p
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 16,
                  color: "#475569",
                  lineHeight: "26px",
                  margin: 0,
                }}
              >
                The CSR Governance structure is led by the Board of Directors, which oversees the functioning of the CSR Committee to ensure adherence to the policy and timely execution of the approved budget.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Constitution of the Committee (dark) ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-8">
        <div
          className="relative rounded-[24px] overflow-hidden p-6 md:p-12"
          style={{ background: "#0f172a" }}
        >
          {/* Decorative glow */}
          <div
            className="absolute bottom-[-40px] right-[-40px] rounded-full pointer-events-none"
            style={{
              width: 256,
              height: 256,
              background: "rgba(31,101,214,0.2)",
              filter: "blur(32px)",
            }}
          />

          <h2
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: 30,
              fontWeight: 700,
              color: "white",
              marginBottom: 32,
              position: "relative",
            }}
          >
            Constitution of the Committee
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative">
            {committeeMembers.map((m, i) => (
              <div
                key={i}
                className="relative rounded-[16px] p-6"
                style={{
                  background: "rgba(255,255,255,0.1)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(2px)",
                }}
              >
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 12,
                    fontWeight: 700,
                    textTransform: "uppercase",
                    letterSpacing: "1.2px",
                    background: "linear-gradient(90deg, #6e90ff 38%, #f97316 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    marginBottom: 8,
                  }}
                >
                  {m.role}
                </p>
                <p
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 20,
                    fontWeight: 700,
                    color: "white",
                    marginBottom: 4,
                  }}
                >
                  {m.name}
                </p>
                <p
                  style={{
                    fontFamily: "Inter, sans-serif",
                    fontSize: 14,
                    color: "#94a3b8",
                    margin: 0,
                  }}
                >
                  {m.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Functions of the Committee ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-8">
        <div
          className="rounded-[24px] p-6 md:p-12"
          style={{
            background: "white",
            border: "1px solid #e2e8f0",
            boxShadow: "0px 4px 40px 0px rgba(16,92,171,0.24)",
          }}
        >
          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Left */}
            <div className="shrink-0 w-full lg:w-[258px] text-center lg:text-left">
              <h2
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 30,
                  fontWeight: 700,
                  color: "#0f172a",
                  lineHeight: "36px",
                  marginBottom: 16,
                }}
              >
                Functions of<br />the Committee
              </h2>
              <p
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 16,
                  color: "#64748b",
                  lineHeight: "24px",
                  marginBottom: 24,
                }}
              >
                The core responsibilities and operational mandates of our CSR governing body.
              </p>

              {/* Institution icon */}
              <div className="flex items-center justify-center mt-4">
                <div
                  className="rounded-full flex items-center justify-center"
                  style={{ background: "#f1f5f9", width: 192, height: 192 }}
                >
                  <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                    <defs>
                      <linearGradient id="funcGrad" x1="0" y1="0" x2="80" y2="0" gradientUnits="userSpaceOnUse">
                        <stop stopColor="#1E40AF" />
                        <stop offset="1" stopColor="#F97316" />
                      </linearGradient>
                    </defs>
                    <path d={svgPaths.pf0bc800} fill="url(#funcGrad)" />
                  </svg>
                </div>
              </div>
            </div>

            {/* Right – list */}
            <div className="flex-1 flex flex-col gap-6">
              {committeeFunctions.map((fn, i) => (
                <div key={i} className="flex gap-4 items-start">
                  <div
                    className="flex items-center justify-center rounded-full shrink-0"
                    style={{
                      background: "rgba(31,101,214,0.1)",
                      width: 32,
                      height: 32,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "Inter, sans-serif",
                        fontSize: 16,
                        fontWeight: 700,
                        color: "#0f172a",
                      }}
                    >
                      {String.fromCharCode(97 + i)}
                    </span>
                  </div>
                  <p
                    style={{
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      fontSize: 16,
                      color: "#334155",
                      lineHeight: "24px",
                      margin: 0,
                    }}
                  >
                    {fn}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Footer CTA ── */}
      <div className="max-w-[1200px] mx-auto px-4 md:px-8 pb-16">
        <div
          className="rounded-[24px] p-8 md:p-12 text-center"
          style={{
            background: "linear-gradient(154.5deg, #105cab 0%, #1e1b4b 100%)",
          }}
        >
          <h2
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: 30,
              fontWeight: 700,
              color: "white",
              marginBottom: 16,
            }}
          >
            Want to learn more about our impact?
          </h2>
          <p
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: 16,
              color: "rgba(255,255,255,0.8)",
              lineHeight: "24px",
              marginBottom: 24,
              maxWidth: 600,
              margin: "0 auto 24px",
            }}
          >
            Download our annual CSR impact report to see how we are making a difference in communities across the country.
          </p>
          <div className="flex items-center justify-center gap-4 flex-wrap">
            {/* Download Report */}
            <button
              className="flex items-center gap-2 rounded-[12px] px-8 py-3"
              style={{
                background: "white",
                border: "none",
                cursor: "pointer",
                boxShadow: "0px 10px 15px -3px rgba(0,0,0,0.1), 0px 4px 6px -4px rgba(0,0,0,0.1)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d={svgPaths.p1c92c780} fill="#1f65d6" />
              </svg>
              <span
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "#1f65d6",
                }}
              >
                Download Report
              </span>
            </button>

            {/* View Case Studies */}
            <button
              className="flex items-center justify-center rounded-[12px] px-8 py-3"
              style={{
                background: "rgba(15,23,42,0.4)",
                border: "1px solid rgba(255,255,255,0.2)",
                backdropFilter: "blur(2px)",
                cursor: "pointer",
              }}
            >
              <span
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 16,
                  fontWeight: 700,
                  color: "white",
                }}
              >
                View Case Studies
              </span>
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
