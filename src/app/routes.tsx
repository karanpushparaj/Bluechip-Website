import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { HomePage } from "./pages/HomePage";
import { MutualFundPage } from "./pages/MutualFundPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { FixedDepositPage } from "./pages/FixedDepositPage";
import { EquityPage } from "./pages/EquityPage";
import { AboutUsPage } from "./pages/AboutUsPage";
import { PolicyPage } from "./pages/PolicyPage";

function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-20 md:py-32 px-4 md:px-8 text-center">
      <h1 className="font-sans text-[32px] md:text-[48px] font-extrabold text-[#0f172a] mb-4">
        404
      </h1>
      <p style={{ fontFamily: "Inter, sans-serif", fontSize: 16, color: "#64748b", marginBottom: 24 }}>
        Oops! The page you're looking for doesn't exist.
      </p>
      <a
        href="/"
        style={{
          background: "linear-gradient(90deg, #1e40af, #f97316)",
          color: "white",
          padding: "12px 24px",
          borderRadius: 8,
          textDecoration: "none",
          fontFamily: "Plus Jakarta Sans, sans-serif",
          fontSize: 14,
          fontWeight: 600,
        }}
      >
        Go Home
      </a>
    </div>
  );
}

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "mutual-fund", Component: MutualFundPage },
      { path: "portfolio", Component: PortfolioPage },
      { path: "fd-bonds", Component: FixedDepositPage },
      { path: "equity", Component: EquityPage },
      { path: "about-us", Component: AboutUsPage },
      { path: "csr-policy", Component: PolicyPage },
      { path: "knowledge-center", Component: HomePage },
      { path: "my-account", Component: HomePage },
      { path: "branch-locator", Component: HomePage },
      { path: "*", Component: NotFound },
    ],
  },
]);