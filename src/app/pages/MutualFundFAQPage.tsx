import { 
  ChevronRight, 
  ChevronDown 
} from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

const FAQ_DATA = [
  {
    question: "What is a Mutual Fund?",
    answer: "Mutual fund is a mechanism for pooling money by issuing units to the investors and investing funds in securities in accordance with objectives as disclosed in offer document. Investments in securities are spread across a wide cross-section of industries and sectors and thus the risk is diversified because all stocks may not move in the same direction in the same proportion at the same time. Mutual funds issue units to the investors in accordance with quantum of money invested by them. Investors of mutual funds are known as unitholders. The profits or losses are shared by investors in proportion to their investments. Mutual funds normally come out with a number of schemes which are launched from time to time with different investment objectives. A mutual fund is required to be registered with Securities and Exchange Board of India (SEBI) before it can collect funds from the public."
  },
  {
    question: "What is the history of Mutual Funds in India and role of SEBI in mutual funds industry?",
    answer: "Unit Trust of India was the first mutual fund set up in India in the year 1963. In late 1980s, Government allowed public sector banks and institutions to set up mutual funds. In the year 1992, Securities and Exchange Board of India (SEBI) Act was passed. The objectives of SEBI are – to protect the interest of investors in securities and to promote the development of and to regulate the securities market. As far as mutual funds are concerned, SEBI formulates policies, regulates and supervises mutual funds to protect the interest of the investors. SEBI notified regulations for mutual funds in 1993. Thereafter, mutual funds sponsored by private sector entities were allowed to enter the capital market. The regulations were fully revised in 1996 and have been amended thereafter from time to time. SEBI has also issued guidelines through circulars to mutual funds from time to time to protect the interests of investors. All mutual funds whether promoted by public sector or private sector entities including those promoted by foreign entities are governed by the same set of Regulations. There is no distinction in regulatory requirements for these mutual funds and all are subject to monitoring and inspections by SEBI."
  },
  {
    question: "How is a Mutual Fund set up?",
    answer: "A Mutual Fund is set up in the form of a trust, which has sponsor, trustees, Asset Management Company (AMC) and custodian. The trust is established by a sponsor or more than one sponsor who is like promoter of a company. The trustees of the mutual fund hold its property for the benefit of the unitholders. AMC approved by SEBI manages the funds by making investments in various types of securities. Custodian, who is required to be registered with SEBI, holds the securities of various schemes of the fund in its custody. The trustees are vested with the general power of superintendence and direction over AMC. They monitor the performance and compliance of SEBI Regulations by the mutual fund. SEBI Regulations require that at least two-thirds of the directors of trustee company or board of trustees must be independent i.e. they should not be associated with the sponsors. Also, 50% of the directors of AMC must be independent. All mutual funds are required to be registered with SEBI before they launch any scheme."
  },
  {
    question: "What is Net Asset Value (NAV) of a scheme?",
    answer: "The performance of a particular scheme of a mutual fund is denoted by Net Asset Value (NAV). Mutual funds invest the money collected from investors in securities markets. In simple words, NAV is the market value of the securities held by the scheme. Since market value of securities changes every day, NAV of a scheme also varies on day to day basis. The NAV per unit is the market value of securities of a scheme divided by the total number of units of the scheme on any particular date. For example, if the market value of securities of a mutual fund scheme is INR 200 lakh and the mutual fund has issued 10 lakh units of INR 10 each to the investors, then the NAV per unit of the fund is INR 20 (i.e.200 lakh/10 lakh). NAV is required to be disclosed by the mutual funds on a daily basis. The NAV per unit of all mutual fund schemes have to be updated on AMFI‟s website and the Mutual Funds‟ website by 9 p.m. of the same day. Fund of Funds are allowed time till 10 a.m. the following business day to update the information."
  }
];

const ADDITIONAL_QUESTIONS = [
  "How is the applicable NAV determined?",
  "What are the different Types of Mutual Fund Schemes?",
  "What are Sector specific Funds / Schemes?",
  "What are Tax Saving Schemes?",
  "What is a Fund of Funds (FoF) scheme?",
  "What are Exchange Traded Funds (ETFs)?",
  "What is a Capital Protection Oriented Scheme?",
  "What is a Load or no-load Fund?",
  "Can a Mutual Fund impose fresh load or increase the load beyond the level mentioned in the offer documents?",
  "What is Sale and Repurchase / Redemption Price?",
  "What is Expense Ratio?",
  "What is a Consolidated Account Statement (CAS)?",
  "Do I need to pay anything to the distributor who sells me mutual fund schemes?",
  "How does an investor know how much commission the distributor is earning and what is the TER being charged in a scheme?",
  "Where and how can I access information with respect to the remuneration of key executives of a Mutual Funds / AMC?",
  "Can a Mutual Fund change the Asset Allocation while deploying Funds of Investors?",
  "How to invest in a Scheme of a Mutual Fund?",
  "What is application supported by blocked amounts (ASBA)?",
  "How to fill up the application form of a Mutual Fund Scheme?",
  "What is a direct plan?",
  "What is a Systematic Investment Plan (SIP)?",
  "Can I invest in Cash?",
  "Can non-resident Indians (NRIs) invest in mutual funds?",
  "How much should one invest in debt or equity oriented schemes?",
  "What should an investor look into an offer document?",
  "When will the investor get certificate or statement of account after investing in a mutual fund?",
  "As a unit holder, how much time will it take to receive dividends/repurchase proceeds?",
  "Can a mutual fund change the nature of the scheme from the one specified in the offer document?",
  "How will an investor come to know about the changes, if any, which may occur in the mutual fund?",
  "How to know the performance of a mutual fund scheme?",
  "How to know where the mutual fund scheme has invested the money mobilized from investors?",
  "Is there any difference between investing in a mutual fund and in an initial public offering (IPO) of a company?",
  "If schemes in the same category of different mutual funds are available, should one choose a scheme with lower NAV?",
  "How to choose a scheme for investment from a number of schemes available?",
  "Are the companies having names like mutual benefit the same as mutual funds schemes?",
  "Where can an investor look out for information on mutual funds?",
  "Where can I check whether there is any unclaimed amount (dividend/redemption) in my name lying with a mutual fund?",
  "Can an investor appoint a nominee for his investment in units of a Mutual Fund?",
  "If Mutual Fund scheme is wound up, what happens to money invested?",
  "How can investors redress their complaints?",
  "What is SEBI Complaints Redress System (SCORES)?"
];

export function MutualFundFAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div style={{ background: "#ffffff", minHeight: "100vh", paddingBottom: 100 }}>
      {/* Breadcrumb */}
      <div className="max-w-[1000px] mx-auto px-4 pt-6">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={10} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "#1e40af" }}>MUTUAL FUND FAQS</span>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 mt-8">
        <h1 style={{ fontFamily: "Inter, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 24, textTransform: "uppercase" }}>
          INVESTMENTS IN MUTUAL FUNDS - FAQs
        </h1>

        <div className="mb-12">
          <h2 style={{ fontFamily: "Inter, sans-serif", fontSize: 18, fontWeight: 700, color: "#1e40af", marginBottom: 12 }}>Introduction</h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#475569", lineHeight: "1.7" }}>
            Different investment avenues are available to investors. Mutual funds also offer good investment opportunities to the investors. Like all investments, they also carry certain risks. The investors should compare the risks and expected returns after adjustment of tax on various instruments while taking investment decisions. The investors may seek advice from experts while making investment decisions. With an objective to make the investors aware of functioning of mutual funds, an attempt has been made to provide information in question-answer format which may help the investors in taking investment decisions.
          </p>
        </div>

        <div className="space-y-4">
          {FAQ_DATA.map((faq, i) => (
            <div key={i} className="border border-slate-200 rounded-lg overflow-hidden bg-white">
              <button 
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
              >
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a" }}>
                  {faq.question}
                </span>
                <ChevronDown size={18} className={`text-slate-400 transition-transform ${openIndex === i ? 'rotate-180' : ''}`} />
              </button>
              {openIndex === i && (
                <div className="px-6 pb-5 pt-2 border-t border-slate-100">
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#475569", lineHeight: "1.7" }}>
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}

          {ADDITIONAL_QUESTIONS.map((q, i) => {
            const index = i + FAQ_DATA.length;
            return (
              <div key={index} className="border border-slate-200 rounded-lg overflow-hidden bg-white">
                <button 
                  onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                >
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: 15, fontWeight: 700, color: "#0f172a" }}>
                    {q}
                  </span>
                  <ChevronDown size={18} className={`text-slate-400 transition-transform ${openIndex === index ? 'rotate-180' : ''}`} />
                </button>
                {openIndex === index && (
                  <div className="px-6 pb-5 pt-2 border-t border-slate-100">
                    <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#94a3b8", fontStyle: "italic" }}>
                      Detailed information for this section is available at Bluechip branches or the AMFI website.
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
