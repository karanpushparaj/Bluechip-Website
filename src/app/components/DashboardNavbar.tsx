import { Link, useLocation, useNavigate } from "react-router";
import { useState, useRef } from "react";
import { Menu, X, ChevronDown, Bell, User, LogOut } from "lucide-react";
import logo from "../../assets/5bb936a66bc42067f91fc1840bd6756920bbe0d8.png";

type NavLink = {
  label: string;
  path: string;
};

const dashboardLinks: NavLink[] = [
  { label: "Overview", path: "/dashboard" },
  { label: "Portfolio", path: "/dashboard/portfolio" },
  { label: "Transactions", path: "/dashboard/transactions" },
  { label: "Reports", path: "/dashboard/reports" },
];

export function DashboardNavbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const handleLogout = () => {
    // Perform logout logic here
    navigate("/");
  };

  return (
    <div className="w-full bg-white shadow-sm relative z-50">
      <div className="max-w-[1280px] mx-auto px-4 md:px-8 h-[80px] flex items-center justify-between">
        <Link to="/dashboard" className="flex-shrink-0">
          <img src={logo} alt="Bluechip Logo" className="h-8 md:h-10 w-auto" />
        </Link>

        {/* Desktop Nav & Profile */}
        <div className="hidden lg:flex items-center gap-8">
          <nav className="flex items-center gap-8">
            {dashboardLinks.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  style={{
                    fontFamily: "Plus Jakarta Sans, sans-serif",
                    fontSize: 14,
                    fontWeight: 600,
                    color: isActive ? "#1e40af" : "#475569",
                    textDecoration: "none",
                    whiteSpace: "nowrap",
                    position: "relative",
                    paddingBottom: 4,
                    display: "inline-block",
                  }}
                  className="hover:text-[#1e40af] transition-colors"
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
                        background: "#1e40af",
                        borderRadius: 8,
                      }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Actions */}
          <div className="flex items-center gap-4 border-l border-slate-200 pl-6">
            <button className="text-slate-400 hover:text-[#1e40af] transition-colors relative">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-2 h-2 bg-orange-500 rounded-full border border-white"></span>
            </button>
            
            <div className="relative">
              <button 
                onClick={() => setIsProfileOpen(!isProfileOpen)}
                className="flex items-center gap-2 hover:bg-slate-50 p-1.5 rounded-full transition-colors"
              >
                <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-[#1e40af]">
                  <User size={16} />
                </div>
                <ChevronDown size={14} className="text-slate-400" />
              </button>

              {isProfileOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setIsProfileOpen(false)} />
                  <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-xl shadow-lg border border-slate-100 py-2 z-50">
                    <div className="px-4 py-2 border-b border-slate-100 mb-2">
                      <p className="text-[13px] font-bold text-slate-800">Demo User</p>
                      <p className="text-[11px] font-medium text-slate-500">client_88291</p>
                    </div>
                    <Link 
                      to="/dashboard/settings" 
                      onClick={() => setIsProfileOpen(false)}
                      className="block px-4 py-2 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 hover:text-[#1e40af]"
                    >
                      Account Settings
                    </Link>
                    <button 
                      onClick={() => {
                        setIsProfileOpen(false);
                        handleLogout();
                      }}
                      className="w-full text-left px-4 py-2 text-[13px] font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2"
                    >
                      <LogOut size={14} />
                      Logout
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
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
            {/* User Info Mobile */}
            <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl mb-4">
               <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-[#1e40af]">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-[14px] font-bold text-slate-800">Demo User</p>
                  <p className="text-[12px] font-medium text-slate-500">client_88291</p>
                </div>
            </div>

            {dashboardLinks.map((link) => (
              <div key={link.path}>
                <Link
                  to={link.path}
                  className={`flex items-center justify-between p-3 rounded-lg no-underline ${
                    location.pathname === link.path 
                      ? "bg-blue-50 text-[#1e40af] font-bold" 
                      : "text-slate-600 font-semibold hover:bg-slate-50"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              </div>
            ))}

            <div className="pt-4 mt-2 border-t border-gray-100 space-y-2">
              <Link
                to="/dashboard/settings"
                className="flex items-center p-3 rounded-lg text-slate-600 font-semibold hover:bg-slate-50 no-underline"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Account Settings
              </Link>
              <button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleLogout();
                }}
                className="flex items-center gap-2 w-full p-3 rounded-lg text-red-600 font-semibold hover:bg-red-50"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
