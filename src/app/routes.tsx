import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { DashboardLayout } from "./components/DashboardLayout";
import { HomePage } from "./pages/HomePage";
import { MutualFundPage } from "./pages/MutualFundPage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { TopFundPage } from "./pages/TopFundPage";
import { FundDividendPage } from "./pages/FundDividendPage";
import { CompareFundsPage } from "./pages/CompareFundsPage";
import { NavGraphPage } from "./pages/NavGraphPage";
import { FundFactsheetPage } from "./pages/FundFactsheetPage";
import { NFOUpdatePage } from "./pages/NFOUpdatePage";
import { MutualFundFAQPage } from "./pages/MutualFundFAQPage";
import { FixedDepositFAQPage } from "./pages/FixedDepositFAQPage";
import { FloatingRateBondsPage } from "./pages/FloatingRateBondsPage";
import { FixedDepositPage } from "./pages/FixedDepositPage";
import { EquityPage } from "./pages/EquityPage";
import { CareersPage } from "./pages/CareersPage";
import { HomeServicePage } from "./pages/HomeServicePage";
import { BranchLocatorPage } from "./pages/BranchLocatorPage";
import { AboutUsPage } from "./pages/AboutUsPage";
import { PolicyPage } from "./pages/PolicyPage";
import { UserDashboardPage } from "./pages/UserDashboardPage";
import { UserPortfolioPage } from "./pages/UserPortfolioPage";
import { UserTransactionsPage } from "./pages/UserTransactionsPage";
import { UserReportsPage } from "./pages/UserReportsPage";
import { BulletinPage } from "./pages/BulletinPage";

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

const MF_FAQS = [
  { question: "What is a Mutual Fund?", answer: "A mutual fund is a pool of money managed by a professional Fund Manager. It is a trust that collects money from a number of investors who share a common investment objective and invests the same in equities, bonds, money market instruments and/or other securities." },
  { question: "How to invest in Mutual Funds?", answer: "You can invest in mutual funds through Bluechip by visiting any of our branches or using our online portal. You will need to complete your KYC (Know Your Customer) process before investing." },
  { question: "What is an SIP?", answer: "SIP stands for Systematic Investment Plan. It is a method of investing a fixed sum of money in a mutual fund scheme at regular intervals (monthly, quarterly, etc.) rather than making a lump sum investment." },
  { question: "What are the tax implications of Mutual Fund investments?", answer: "Taxation depends on the type of fund (Equity or Debt) and the holding period. Equity funds held for more than a year are subject to Long Term Capital Gains (LTCG) tax, while those held for less than a year are subject to Short Term Capital Gains (STCG) tax." },
];

const FD_FAQS = [
  { question: "What is a Corporate Fixed Deposit?", answer: "A Corporate Fixed Deposit is a term deposit held for a fixed tenure at a fixed rate of interest. These are issued by companies (Non-Banking Financial Companies or Manufacturing Companies) rather than banks." },
  { question: "Are Corporate FDs safe?", answer: "Corporate FDs carry a higher risk than bank FDs. It is important to check the credit rating (e.g., AAA, AA) of the company before investing. Bluechip only distributes FDs from highly-rated and reputed companies." },
  { question: "Can I withdraw my FD before maturity?", answer: "Yes, most corporate FDs allow premature withdrawal after a minimum lock-in period (usually 3-6 months), subject to a penalty on the interest rate as per the company's policy." },
  { question: "Is interest from FDs taxable?", answer: "Yes, interest earned from Fixed Deposits is fully taxable as per your income tax slab. TDS (Tax Deducted at Source) is applicable if the interest exceeds specified limits, unless you submit Form 15G/15H." },
];

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: HomePage },
      { path: "top-fund", Component: TopFundPage },
      { path: "mutual-fund", Component: MutualFundPage },
      { path: "portfolio", Component: PortfolioPage },
      { path: "fund-dividend", Component: FundDividendPage },
      { path: "compare-funds", Component: CompareFundsPage },
      { path: "nav-graph", Component: NavGraphPage },
      { path: "fund-factsheet", Component: FundFactsheetPage },
      { path: "nfo-update", Component: NFOUpdatePage },
      { path: "fd-bonds", Component: FixedDepositPage },
      { path: "floating-rate-bonds", Component: FloatingRateBondsPage },
      { path: "equity", Component: EquityPage },
      { path: "about-us", Component: AboutUsPage },
      { path: "csr-policy", Component: PolicyPage },
      { path: "bulletin", Component: BulletinPage },
      { path: "mf-faq", Component: MutualFundFAQPage },
      { path: "fd-faq", Component: FixedDepositFAQPage },
      { path: "knowledge-center", Component: HomePage },
      { path: "careers", Component: CareersPage },
      { path: "home-service", Component: HomeServicePage },
      { path: "branch-locator", Component: BranchLocatorPage },
      { path: "*", Component: NotFound },
    ],
  },
  {
    path: "/dashboard",
    Component: DashboardLayout,
    children: [
      { index: true, Component: UserDashboardPage },
      { path: "portfolio", Component: UserPortfolioPage },
      { path: "transactions", Component: UserTransactionsPage },
      { path: "reports", Component: UserReportsPage },
    ],
  }
]);