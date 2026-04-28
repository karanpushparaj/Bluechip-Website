import { Link, useLocation } from "react-router";
import { useState, useRef } from "react";
import logo from "figma:asset/5bb936a66bc42067f91fc1840bd6756920bbe0d8.png";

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
      <div className="max-w-[1280px] mx-auto px-8 h-[80px] flex items-center justify-between">
        <Link to="/" className="flex-shrink-0">
          <img
            src={logo}
            alt="Bluechip Logo"
            style={{ height: 40, width: "auto" }}
          />
        </Link>
        <nav className="flex items-center gap-6">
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
      </div>
    </div>
  );
}