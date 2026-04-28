import { Phone, Mail } from "lucide-react";

export function TopBar() {
  return (
    <div
      className="w-full flex items-center justify-between px-8 py-2"
      style={{
        backgroundImage: "linear-gradient(177.35deg, rgb(16, 92, 171) 0%, rgb(30, 27, 75) 100%)",
      }}
    >
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1.5">
          <Phone size={11} color="white" />
          <span
            style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "white", fontWeight: 500 }}
          >
            Helpline: 1800-222-123
          </span>
        </div>
        <div className="flex items-center gap-1.5">
          <Mail size={11} color="white" />
          <span
            style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "white", fontWeight: 500 }}
          >
            helpdesk@bluechipindia.co.in
          </span>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <a
          href="#"
          style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "white", fontWeight: 500 }}
          className="hover:opacity-80"
        >
          Careers
        </a>
        <a
          href="#"
          style={{ fontFamily: "Inter, sans-serif", fontSize: 12, color: "white", fontWeight: 500 }}
          className="hover:opacity-80"
        >
          Contact Us
        </a>
      </div>
    </div>
  );
}
