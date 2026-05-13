import { 
  ChevronRight, 
  ChevronDown 
} from "lucide-react";
import { Link } from "react-router";
import { useState } from "react";

const FAQ_DATA = [
  {
    question: "What is a Fixed Deposit?",
    answer: "As an investment instrument offered by banks and NBFCs (non-banking financial companies), Fixed Deposit is a great way to grow your savings with utmost safety. It is one of the most preferred avenues that enables you to deposit a lump sum amount with your financier, and choose a tenure as per your convenience. On completion of the pre-decided tenure, your deposit starts earning an interest, throughout the chosen duration, as per the interest rate at which you locked in your deposit. Once your investment amount has been locked in at a specific interest rate, it remains unaffected by further changes in interest rates or market fluctuations. Thus, you can get guaranteed returns on your deposit, and you can choose to get your interest on a periodic basis, or at maturity. Usually, the defining criteria for FD is that the money cannot be withdrawn before maturity, but you may withdraw them after paying a penalty."
  },
  {
    question: "Features of Fixed Deposit",
    answer: "• The returns on your deposit are assured and remain unaffected by market fluctuations\n• FD interest rates offered by NBFCs are higher than FD rates offered by banks\n• Fixed Deposit can be easily renewed, and you can also reap additional rate benefits on renewing your deposits\n• Tax is deducted at source, from interest on Fixed Deposit as applicable, as per the Income Tax Act, 1961."
  },
  {
    question: "Benefits of Fixed Deposit",
    answer: "• Fixed Deposit is one of the safest investment instruments, which offers highest stability\n• Returns on Fixed Deposit are assured, and there is no risk of loss of principal\n• You can opt for periodic interest payouts, to help you manage your monthly expenses\n• There is no effect of market fluctuations on your Fixed Deposit, which ensures greater safety of your investment capital\n• Some financiers also offer higher FD interest rates for senior citizens"
  },
  {
    question: "Taxability on Fixed Deposit",
    answer: "The interest earned from Fixed Deposit is taxable. The tax deducted at source on FD can range from 0% to 30%, depending on income tax bracket of the investor. Financiers deduct 7.5% TDS if interest earned is more than Rs. 10,000 in a year, only if your PAN details are available with them. However, in case your PAN details are not provided to your financial institution, 20% TDS will be deducted. If your total income is below the minimum tax slab of 10%, you can claim a refund of the deducted TDS. You can also avoid the deduction by submitting Form 15G to your financial institution, and submitting Form 15H if you’re a senior citizen. If you fall in the higher tax bracket (20% or 30%), you would have to pay extra tax over and above the TDS deducted by your NBFC or bank."
  },
  {
    question: "What is PF (Provident fund)?",
    answer: "Provident Fund is a compulsory, government-managed retirement savings scheme for employees, who can contribute a part of their savings towards their pension fund, every month. These monthly savings get accumulated every month, and can be accessed as a lump sum amount at the time of retirement, or end of employment. Since the provident fund money consists of a large chunk of savings, it can be used to grow your retirement corpus easily."
  },
  {
    question: "Types of Provident Funds",
    answer: "There are mainly three different types of PFs, which include the following:\n\n1. The General Provident Fund is a type of PF which is maintained by governmental bodies, including local authorities, the Railways and other such bodies. Thus, these types of PFs are mainly defined by the government bodies.\n\n2. The Recognized Provident Fund is the one which applies to all privately-owned organizations that contain more than 20 employees. Moreover, holding a rightful claim to the PF associated with your organization, you will be given a UAN or Universal Account Number. This enables you to transfer your PF funds from one employer to another whenever you move from one occupation to another.\n\n3. The Public Provident Fund is defined by the voluntary nature of investment on the part of the employee. The PPF is also associated with a minimum deposit of INR 50 and a maximum amount of Rs. 1.5 lakhs. This PF also comes with a pre-determined maturity period of 15 years, only after which any form of withdrawal can be done from the account."
  }
];

const ADDITIONAL_QUESTIONS = [
  "Why should you invest your PF earnings in Fixed Deposit?",
  "How can Form 15G and Form 15H help?",
  "Types of Fixed Deposit",
  "TDS on Fixed Deposit Interest",
  "How to apply for TDS Waiver?",
  "How can I save TDS on FD?",
  "What is the exemption limit for TDS?",
  "Is interest on FD exempt from tax?",
  "What is the TDS rate on FD interest?",
  "How is TDS on Fixed Deposit calculated?",
  "Everything You Need To Know About Form 15G and Form 15H",
  "What is Form 15G?",
  "What is Form 15H?",
  "How to fill Form 15G or Form 15H?",
  "How to download Form 15G and Form 15H PDF?",
  "How is Fixed Deposit interest calculated?",
  "How to use FD Calculator to calculate interest?",
  "How to maximise the returns on your deposit?",
  "How to Calculate Fixed Deposit Maturity Amount?",
  "Everything you need to know about Cumulative Fixed Deposit",
  "How is cumulative FD different from non-cumulative FD?",
  "Should you invest in cumulative FD or non-cumulative FD?",
  "What is a non-cumulative fixed deposit?",
  "Difference between cumulative and non-cumulative Fixed Deposit",
  "Cumulative FD vs Non-Cumulative FD: Where should you invest?",
  "RISIL Ratings and their Effect on Fixed Deposits",
  "Who does CRISIL rating cater to?",
  "What is the role of CRISIL ratings?",
  "What are the CRISIL rating criteria?",
  "How CRISIL Ratings affect Depositors?",
  "Here’s a look at CRISIL’s rating system for Fixed Deposit ratings:",
  "What are the CRISIL Ratings for Bajaj Finance Fixed Deposits?",
  "What other benefits do Bajaj Finance Fixed Deposits offer?",
  "ICRA Ratings and their effect on Fixed Deposits",
  "What is the role of ICRA ratings?",
  "What are the rating criteria for ICRA?",
  "How ICRA Ratings affect Depositors?",
  "What are the ICRA Ratings for Bajaj Finance Fixed Deposits?",
  "What is the penalty for premature withdrawal of fixed deposit?",
  "Can we withdraw money from fixed deposit before maturity?",
  "Disadvantages of breaking your FD prematurely"
];

export function FixedDepositFAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div style={{ background: "#ffffff", minHeight: "100vh", paddingBottom: 100 }}>
      {/* Breadcrumb */}
      <div className="max-w-[1000px] mx-auto px-4 pt-6">
        <div className="flex items-center gap-2">
          <Link to="/" style={{ fontFamily: "Inter, sans-serif", fontSize: 11, color: "#94a3b8", textDecoration: "none" }}>HOME</Link>
          <ChevronRight size={10} color="#94a3b8" />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: 11, fontWeight: 600, color: "#1e40af" }}>FIXED DEPOSIT FAQS</span>
        </div>
      </div>

      <div className="max-w-[1000px] mx-auto px-4 mt-8">
        <h1 style={{ fontFamily: "Inter, sans-serif", fontSize: 24, fontWeight: 800, color: "#0f172a", marginBottom: 32, textTransform: "uppercase" }}>
          INVESTMENTS IN FIXED DEPOSIT - FAQs
        </h1>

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
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: 14, color: "#475569", lineHeight: "1.7", whiteSpace: "pre-line" }}>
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
                      Detailed information for this section is available at Bluechip branches or through our financial experts.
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
