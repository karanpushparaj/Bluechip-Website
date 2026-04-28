import { Outlet } from "react-router";
import { TopBar } from "./TopBar";
import { Navbar } from "./Navbar";
import { MarketTicker } from "./MarketTicker";
import { Footer } from "./Footer";

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", background: "#f8f9fb" }}>
      <TopBar />
      <Navbar />
      <MarketTicker />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
