import { Link, useLocation } from "react-router";
import { useState, useRef } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import logo from "../../assets/5bb936a66bc42067f91fc1840bd6756920bbe0d8.png";

type NavLink = {
  label: string;
  path: string;
  dropdown?: { label: string; path: string }[];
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
      { label: "Return Calculator", path: "/mutual-fund" },
      { label: "Portfolio", path: "/portfolio" },
    ],
  },
  {
    label: "FD & Bonds",
    path: "/fd-bonds",
  },
  {
    label: "Equity",
    path: "/equity",
  },
  {
    label: "Knowledge Center",
    path: "/knowledge-center",
  },
  { label: "My Account", path: "/my-account" },
  { label: "Branch Locator", path: "/branch-locator" },
];

export function Navbar() {
  const location = useLocation();
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const timeoutRef = useRef<ReturnType<
    typeof setTimeout
  > | null>(null);

  const handleMouseEnter = (label: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setOpenMenu(label);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(
      () => setOpenMenu(null),
      150,
    );
  };

  return (
    <div className="w-full bg-white shadow-sm relative z-50">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-[80px] flex items-center justify-between">
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="Bluechip Logo"
            className="h-8 md:h-10 w-auto"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const isActive =
              location.pathname === link.path ||
              link.dropdown?.some(
                (d) => d.path === location.pathname,
              );

            return (
              <div
                key={link.path}
                className="relative"
                onMouseEnter={() =>
                  link.dropdown
                    ? handleMouseEnter(link.label)
                    : undefined
                }
                onMouseLeave={
                  link.dropdown ? handleMouseLeave : undefined
                }
              >
                <Link
                  to={link.path}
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
                    onMouseEnter={() =>
                      handleMouseEnter(link.label)
                    }
                    onMouseLeave={handleMouseLeave}
                  >
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.path}
                        to={item.path}
                        style={{
                          display: "block",
                          padding: "9px 16px",
                          fontFamily: "Inter, sans-serif",
                          fontSize: 13,
                          fontWeight: 500,
                          color:
                            location.pathname === item.path
                              ? "#1e40af"
                              : "#334155",
                          textDecoration: "none",
                          background:
                            location.pathname === item.path
                              ? "#eff6ff"
                              : "transparent",
                        }}
                        className="hover:bg-blue-50 hover:text-blue-700 transition-colors"
                        onClick={() => setOpenMenu(null)}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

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
                    {link.dropdown.map((sub) => (
                      <Link
                        key={sub.path}
                        to={sub.path}
                        className="block p-2 text-sm text-[#475569] no-underline hover:text-blue-600"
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
        </div>
      )}
    </div>
  );
}