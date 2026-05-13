import { Link, useLocation } from "react-router";
import { useState, useRef } from "react";
import { Menu, X, ChevronDown, LogIn } from "lucide-react";
import logo from "../../assets/5bb936a66bc42067f91fc1840bd6756920bbe0d8.png";
import { LoginModal } from "./LoginModal";

type NavLink = {
  label: string;
  path: string;
  dropdown?: {
    label: string;
    path: string;
    subDropdown?: { label: string; path: string }[]
  }[];
};

const navLinks: NavLink[] = [
  {
    label: "Home",
    path: "/",
    dropdown: [
      { label: "Home", path: "/" },
      { label: "About Us", path: "/about-us" },
      { label: "CSR Policy", path: "/csr-policy" },
    ],
  },
  {
    label: "Mutual Fund",
    path: "/mutual-fund",
    dropdown: [
      { label: "Top Fund", path: "/top-fund" },
      { label: "Return Calculator", path: "/mutual-fund" },
      { label: "Portfolio", path: "/portfolio" },
      { label: "Fund Dividend", path: "/fund-dividend" },
      { label: "Compare Funds", path: "/compare-funds" },
      { label: "Nav Graph", path: "/nav-graph" },
      { label: "Fund Factsheet", path: "/fund-factsheet" },
      { label: "NFO Update", path: "/nfo-update" },
    ],
  },
  {
    label: "FD & Bonds",
    path: "/fd-bonds",
    dropdown: [
      { label: "Fixed Deposit", path: "/fd-bonds" },
      {
        label: "Bonds", path: "#", subDropdown: [
          { label: "Floating Rate Savings Bonds", path: "/floating-rate-bonds" }
        ]
      },
    ],
  },
  {
    label: "Equity",
    path: "/equity",
  },
  {
    label: "Knowledge Center",
    path: "/knowledge-center",
    dropdown: [
      { label: "Bulletin", path: "/bulletin" },
      { label: "MF-FAQs", path: "/mf-faq" },
      { label: "FD-FAQs", path: "/fd-faq" },
    ],
  },
  { label: "Careers", path: "/careers" },
  {
    label: "Branch Locator",
    path: "/branch-locator",
    dropdown: [
      { label: "Home Advice", path: "/home-service" },
      { label: "Locate Branch", path: "/branch-locator" },
    ]
  },
];

export function Navbar() {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [openSubMenu, setOpenSubMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenMenu(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setOpenMenu(null);
      setOpenSubMenu(null);
    }, 150);
  };

  return (
    <div className="w-full bg-white shadow-sm relative z-50">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-[80px] flex items-center justify-between">
        <Link to="/" className="flex-shrink-0">
          <img src={logo} alt="Bluechip Logo" className="h-8 md:h-10 w-auto" />
        </Link>

        {/* Desktop Nav & Login */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive =
                location.pathname === link.path ||
                link.dropdown?.some(
                  (d) => d.path === location.pathname || d.subDropdown?.some(sd => sd.path === location.pathname)
                );

              return (
                <div
                  key={link.path}
                  className="relative"
                  onMouseEnter={() => link.dropdown && handleMouseEnter(link.label)}
                  onMouseLeave={link.dropdown ? handleMouseLeave : undefined}
                >
                  <Link
                    to={link.path}
                    onClick={(e) => {
                      if (link.dropdown) {
                        e.preventDefault();
                      }
                    }}
                    style={{
                      fontFamily: "Plus Jakarta Sans, sans-serif",
                      fontSize: 14,
                      fontWeight: 500,
                      color: isActive ? "#1e40af" : "#0f172a",
                      textDecoration: "none",
                      whiteSpace: "nowrap",
                      position: "relative",
                      paddingBottom: 4,
                      display: "inline-block",
                      cursor: link.dropdown ? "default" : "pointer",
                    }}
                    className="hover:text-blue-700 transition-colors"
                  >
                    {link.label}
                    {isActive && (
                      <span
                        style={{
                          position: "absolute",
                          bottom: -2,
                          left: 0,
                          right: 0,
                          height: 2,
                          background: "#0f172a",
                          borderRadius: 8,
                        }}
                      />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {link.dropdown && openMenu === link.label && (
                    <div
                      className="absolute top-full left-0 py-2 rounded-xl shadow-lg"
                      style={{
                        background: "white",
                        border: "1px solid rgba(194,198,214,0.3)",
                        minWidth: 180,
                        marginTop: 8,
                        zIndex: 100,
                      }}
                      onMouseEnter={() => handleMouseEnter(link.label)}
                      onMouseLeave={handleMouseLeave}
                    >
                      {link.dropdown.map((item) => (
                        <div
                          key={item.label}
                          className="relative"
                          onMouseEnter={() => item.subDropdown && setOpenSubMenu(item.label)}
                          onMouseLeave={() => item.subDropdown && setOpenSubMenu(null)}
                        >
                          <Link
                            to={item.path}
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              padding: "9px 16px",
                              fontFamily: "Inter, sans-serif",
                              fontSize: 13,
                              fontWeight: 500,
                              color: location.pathname === item.path ? "#1e40af" : "#334155",
                              textDecoration: "none",
                              background: location.pathname === item.path ? "#eff6ff" : "transparent",
                              cursor: item.subDropdown ? "default" : "pointer",
                            }}
                            className="hover:bg-blue-50 hover:text-blue-700 transition-colors"
                            onClick={(e) => {
                              if (item.subDropdown) {
                                e.preventDefault();
                              } else {
                                setOpenMenu(null);
                              }
                            }}
                          >
                            {item.label}
                            {item.subDropdown && <ChevronDown size={14} className="-rotate-90 text-slate-400" />}
                          </Link>

                          {/* Sub Dropdown */}
                          {item.subDropdown && openSubMenu === item.label && (
                            <div
                              className="absolute left-full top-0 ml-1 py-2 rounded-xl shadow-lg"
                              style={{
                                background: "white",
                                border: "1px solid rgba(194,198,214,0.3)",
                                minWidth: 200,
                                zIndex: 110,
                              }}
                            >
                              {item.subDropdown.map((sub) => (
                                <Link
                                  key={sub.path}
                                  to={sub.path}
                                  style={{
                                    display: "block",
                                    padding: "8px 16px",
                                    fontFamily: "Inter, sans-serif",
                                    fontSize: 12,
                                    fontWeight: 500,
                                    color: location.pathname === sub.path ? "#1e40af" : "#475569",
                                    textDecoration: "none",
                                  }}
                                  className="hover:bg-blue-50 hover:text-blue-700 transition-colors"
                                  onClick={() => {
                                    setOpenMenu(null);
                                    setOpenSubMenu(null);
                                  }}
                                >
                                  {sub.label}
                                </Link>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <button
            onClick={() => setIsLoginModalOpen(true)}
            className="flex items-center gap-2 px-6 py-2 bg-[#1e40af] text-white rounded-full transition-all hover:bg-blue-800 shadow-md hover:shadow-lg active:scale-95 group"
            style={{
              fontFamily: "Plus Jakarta Sans, sans-serif",
              fontSize: 14,
              fontWeight: 600,
              border: "none",
              cursor: "pointer"
            }}
          >
            <LogIn size={18} className="transition-transform group-hover:translate-x-0.5" />
            Login
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="lg:hidden p-2 text-[#0f172a] hover:bg-gray-100 rounded-lg transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-[80px] bg-white z-[100] overflow-y-auto border-t border-gray-100">
          <div className="p-4 space-y-2">
            {navLinks.map((link) => (
              <div key={link.path}>
                <div
                  className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
                  onClick={() => {
                    if (!link.dropdown) {
                      setIsMobileMenuOpen(false);
                    } else {
                      setOpenMenu(openMenu === link.label ? null : link.label);
                    }
                  }}
                >
                  <Link
                    to={link.path}
                    className="font-semibold text-[#0f172a] no-underline"
                    onClick={(e) => {
                      if (link.dropdown) e.preventDefault();
                    }}
                  >
                    {link.label}
                  </Link>
                  {link.dropdown && (
                    <ChevronDown size={18} className={`transition-transform ${openMenu === link.label ? 'rotate-180' : ''}`} />
                  )}
                </div>
                {link.dropdown && openMenu === link.label && (
                  <div className="ml-4 pl-4 border-l-2 border-gray-100 space-y-1 my-1">
                    {link.dropdown.map((item) => (
                      <div key={item.label}>
                        <div
                          className="flex items-center justify-between p-2 rounded-lg hover:bg-gray-50 cursor-pointer"
                          onClick={() => {
                            if (item.subDropdown) {
                              setOpenSubMenu(openSubMenu === item.label ? null : item.label);
                            } else {
                              setIsMobileMenuOpen(false);
                            }
                          }}
                        >
                          <Link
                            to={item.path}
                            className="text-sm text-[#475569] no-underline"
                            onClick={(e) => {
                              if (item.subDropdown) e.preventDefault();
                            }}
                          >
                            {item.label}
                          </Link>
                          {item.subDropdown && (
                            <ChevronDown size={14} className={`transition-transform ${openSubMenu === item.label ? 'rotate-180' : ''}`} />
                          )}
                        </div>
                        {item.subDropdown && openSubMenu === item.label && (
                          <div className="ml-4 pl-4 border-l-2 border-slate-50 space-y-1 my-1 bg-slate-50/30 rounded-r-lg">
                            {item.subDropdown.map((sub) => (
                              <Link
                                key={sub.path}
                                to={sub.path}
                                className="block p-2 text-[12px] text-slate-500 no-underline hover:text-blue-600"
                                onClick={() => setIsMobileMenuOpen(false)}
                              >
                                {sub.label}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}

            <div className="pt-4 border-t border-gray-100">
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setIsLoginModalOpen(true);
                }}
                className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-[#1e40af] text-white rounded-xl transition-all hover:bg-blue-800"
                style={{
                  fontFamily: "Plus Jakarta Sans, sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer"
                }}
              >
                <LogIn size={20} />
                Login
              </button>
            </div>
          </div>
        </div>
      )}

      <LoginModal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
      />
    </div>
  );
}