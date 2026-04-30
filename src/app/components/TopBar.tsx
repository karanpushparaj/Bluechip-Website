import { Phone, Mail } from "lucide-react";

export function TopBar() {
  return (
    <div
      className="w-full flex items-center justify-between px-4 md:px-8 py-2"
      style={{
        backgroundImage: "linear-gradient(177.35deg, rgb(16, 92, 171) 0%, rgb(30, 27, 75) 100%)",
      }}
    >
      <div className="flex items-center gap-4 md:gap-6">
        <div className="flex items-center gap-1.5">
          <Phone size={10} color="white" className="md:w-[11px]" />
          <span
            className="text-[10px] md:text-xs text-white font-medium font-sans"
          >
            1800-222-123
          </span>
        </div>
        <div className="hidden sm:flex items-center gap-1.5">
          <Mail size={10} color="white" className="md:w-[11px]" />
          <span
            className="text-[10px] md:text-xs text-white font-medium font-sans"
          >
            helpdesk@bluechipindia.co.in
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <a
          href="#"
          className="text-[10px] md:text-xs text-white font-medium font-sans no-underline hover:opacity-80"
        >
          Careers
        </a>
        <a
          href="#"
          className="text-[10px] md:text-xs text-white font-medium font-sans no-underline hover:opacity-80"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
