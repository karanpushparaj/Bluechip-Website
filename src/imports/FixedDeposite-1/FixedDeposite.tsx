import svgPaths from "./svg-6ss52vdald";
import imgBluechipLogo12 from "../../assets/5bb936a66bc42067f91fc1840bd6756920bbe0d8.png";

function Frame() {
  return (
    <div className="content-stretch flex font-['Plus_Jakarta_Sans:Medium',sans-serif] gap-[24px] items-start justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-center">
      <div className="flex flex-col h-[24px] justify-center relative shrink-0 w-[49px]">
        <p className="leading-[24px]">Home</p>
      </div>
      <div className="flex flex-col h-[24px] justify-center relative shrink-0 w-[92px]">
        <p className="leading-[24px]">Mutual fund</p>
      </div>
      <div className="flex flex-col h-[24px] justify-center relative shrink-0 w-[92px]">
        <p className="leading-[24px]">{`FD & Bonds`}</p>
      </div>
      <div className="flex flex-col h-[24px] justify-center relative shrink-0 w-[49px]">
        <p className="leading-[24px]">Equity</p>
      </div>
      <div className="flex flex-col h-[24px] justify-center relative shrink-0 w-[145px]">
        <p className="leading-[24px]">Knowledge Center</p>
      </div>
      <div className="flex flex-col h-[24px] justify-center relative shrink-0 w-[92px]">
        <p className="leading-[24px]">My Account</p>
      </div>
      <div className="flex flex-col h-[24px] justify-center relative shrink-0 w-[117px]">
        <p className="leading-[24px]">Branch Locator</p>
      </div>
    </div>
  );
}

function Container() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex h-[80px] items-center justify-between left-[calc(50%-7px)] top-1/2 w-[1108px]" data-name="Container">
      <div className="h-[40px] relative shrink-0 w-[133px]" data-name="bluechip-logo (1) 2">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[110.09%] left-[-1.89%] max-w-none top-[-5.05%] w-[106.95%]" src={imgBluechipLogo12} />
        </div>
      </div>
      <Frame />
      <div className="absolute bg-[#0f172a] h-[2px] left-[518px] rounded-[8px] top-[53px] w-[90px]" />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bg-white h-[80px] left-0 overflow-clip top-[32px] w-[1280px]">
      <Container />
    </div>
  );
}

function Container3() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Container">
          <path d={svgPaths.p2a4a7600} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white w-[134.44px]">
        <p className="leading-[16px]">Helpline: 1800-222-123</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative self-stretch shrink-0" data-name="Container">
      <Container3 />
      <Container4 />
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[10.667px] relative shrink-0 w-[13.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3333 10.6667">
        <g id="Container">
          <path d={svgPaths.p1ddd3340} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white w-[172.63px]">
        <p className="leading-[16px]">helpdesk@bluechipindia.co.in</p>
      </div>
    </div>
  );
}

function Container5() {
  return (
    <div className="content-stretch flex gap-[4px] items-center relative self-stretch shrink-0" data-name="Container">
      <Container6 />
      <Container7 />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex gap-[24px] h-[16px] items-start relative shrink-0" data-name="Container">
      <Container2 />
      <Container5 />
    </div>
  );
}

function Link() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white w-[45.23px]">
        <p className="leading-[16px]">Careers</p>
      </div>
    </div>
  );
}

function Link1() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white w-[63.78px]">
        <p className="leading-[16px]">Contact Us</p>
      </div>
    </div>
  );
}

function Container8() {
  return (
    <div className="content-stretch flex gap-[16px] h-[16px] items-start relative shrink-0" data-name="Container">
      <Link />
      <Link1 />
    </div>
  );
}

function TopUtilityBar() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-0 px-[80px] py-[8px] right-0 top-0" style={{ backgroundImage: "linear-gradient(177.35deg, rgb(16, 92, 171) 0%, rgb(30, 27, 75) 100%)" }} data-name="Top Utility Bar">
      <Container1 />
      <Container8 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute h-[9.167px] left-[935px] top-[682px] w-[55px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 55 9.16667">
        <g id="Frame 5" opacity="0.75">
          <circle cx="4.58333" cy="4.58333" fill="var(--fill-0, white)" id="Ellipse 4" r="4.58333" />
          <circle cx="16.0417" cy="4.58333" fill="var(--fill-0, white)" id="Ellipse 5" r="4.58333" />
          <circle cx="27.5" cy="4.58333" fill="var(--fill-0, white)" id="Ellipse 6" r="4.58333" />
          <circle cx="38.9583" cy="4.58333" fill="var(--fill-0, white)" id="Ellipse 7" r="4.58333" />
          <circle cx="50.4167" cy="4.58333" fill="var(--fill-0, white)" id="Ellipse 8" r="4.58333" />
        </g>
      </svg>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[97px]" data-name="Link">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] tracking-[0.6px] uppercase w-full">
        <p className="leading-[16px]">{`FD & Bonds`}</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[12px] tracking-[0.6px] uppercase w-[107px]">
        <p className="leading-[16px]">Fixed deposit</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex gap-[8px] items-center left-0 right-0 top-[24px]" data-name="Container">
      <Link2 />
      <div className="h-[8px] relative shrink-0 w-[4px]" data-name="Vector">
        <div className="absolute inset-[-7.07%_-28.28%_-7.07%_-14.14%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.69706 9.13137">
            <path d={svgPaths.p2ef38080} id="Vector" stroke="var(--stroke-0, black)" strokeWidth="1.6" />
          </svg>
        </div>
      </div>
      <Container11 />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute h-[152px] left-[80px] top-[182px] w-[1200px]" data-name="Container">
      <Container10 />
    </div>
  );
}

function GrommetIconsFormNext() {
  return <div className="absolute left-[44px] size-[16px] top-[221px]" data-name="grommet-icons:form-next" />;
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Heading 1">
      <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] from-[#105cab] from-[29.81%] h-[40px] justify-center leading-[0] not-italic relative shrink-0 text-[36px] text-[transparent] text-center to-[#f47734] w-[306px]">
        <p className="leading-[40px]">Fixed Deposits</p>
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-center max-w-[672px] relative shrink-0 w-[672px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[56px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[18px] text-center w-[608.89px]">
        <p className="leading-[28px] mb-0">{`Secure your future with high-yield investment options from India's most`}</p>
        <p className="leading-[28px]">trusted financial institutions. Stable returns with zero market risk.</p>
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path d={svgPaths.p3e909e00} fill="url(#paint0_linear_4_4988)" id="Vector" />
          <path clipRule="evenodd" d={svgPaths.p33d7ff00} fill="url(#paint1_linear_4_4988)" fillRule="evenodd" id="Vector_2" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_4988" x1="6.4" x2="9.6" y1="2.4" y2="2.4">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint1_linear_4_4988" x1="3.2" x2="12.8" y1="8.4" y2="8.4">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#eff6ff] relative rounded-[9999px] self-stretch shrink-0" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pb-[6.5px] pt-[5.5px] px-[16px] relative size-full">
          <Svg />
          <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[121.17px]">
            <p className="leading-[20px]">CRISIL AAA Rated</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path clipRule="evenodd" d={svgPaths.p3b0fd120} fill="url(#paint0_linear_4_4985)" fillRule="evenodd" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_4985" x1="1.6" x2="14.4" y1="8.1048" y2="8.1048">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#eff6ff] flex-[1_0_0] min-h-px relative rounded-[9999px]" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8px] items-center pb-[6.5px] pt-[5.5px] px-[16px] relative size-full">
          <Svg1 />
          <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[127px]">
            <p className="leading-[20px]">Capital Protection</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pl-[16px] relative self-stretch shrink-0" data-name="Margin">
      <Background1 />
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex h-[48px] items-start justify-center pt-[16px] relative shrink-0 w-full" data-name="Container">
      <Background />
      <Margin />
    </div>
  );
}

function Container12() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col gap-[16px] items-center left-[calc(50%-1px)] max-w-[1280px] px-[16px] top-[246px] w-[1280px]" data-name="Container">
      <Heading />
      <Container13 />
      <Container14 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-full">
        <p className="leading-[28px]">Available Schemes</p>
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[191.41px]">
        <p className="leading-[28px]">SUNDARAM FINANCE</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#bfdbfe] text-[12px] tracking-[0.6px] uppercase w-[128.77px]">
        <p className="leading-[16px]">Rating: CRISIL AAA</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[191.41px]" data-name="Container">
      <Heading2 />
      <Container17 />
    </div>
  );
}

function Svg2() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d="M9 5L16 12L9 19" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container16 />
        <Svg2 />
      </div>
    </div>
  );
}

function SchemeCard1Active() {
  return (
    <div className="relative rounded-[12px] shrink-0 w-full" style={{ backgroundImage: "linear-gradient(155.535deg, rgb(16, 92, 171) 0%, rgb(30, 27, 75) 100%)" }} data-name="Scheme Card 1: Active">
      <div aria-hidden="true" className="absolute border border-[#0d3068] border-solid inset-0 pointer-events-none rounded-[12px]" />
      <div className="content-stretch flex flex-col items-start p-[21px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.34px_0_0] rounded-[12px] shadow-[0px_0px_0px_4px_#dbeafe,0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Scheme Card 1: Active:shadow" />
        <Container15 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[18px] w-[250.69px]">
        <p className="leading-[28px]">SUNDARAM HOME FINANCE</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.6px] uppercase w-[128.77px]">
        <p className="leading-[16px]">Rating: CRISIL AAA</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[250.69px]" data-name="Container">
      <Heading3 />
      <Container20 />
    </div>
  );
}

function Svg3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d="M9 5L16 12L9 19" id="Vector" stroke="var(--stroke-0, #D1D5DB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Container18() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container19 />
        <Svg3 />
      </div>
    </div>
  );
}

function OtherSchemeCards() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Other Scheme Cards">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="content-stretch flex flex-col items-start p-[21px] relative size-full">
        <Container18 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[18px] w-[186.09px]">
        <p className="leading-[28px]">ICICI HOME FINANCE</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.6px] uppercase w-[128.77px]">
        <p className="leading-[16px]">Rating: CRISIL AAA</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[186.09px]" data-name="Container">
      <Heading4 />
      <Container23 />
    </div>
  );
}

function Svg4() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d="M9 5L16 12L9 19" id="Vector" stroke="var(--stroke-0, #D1D5DB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Container21() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container22 />
        <Svg4 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="content-stretch flex flex-col items-start p-[21px] relative size-full">
        <Container21 />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[18px] w-[182.31px]">
        <p className="leading-[28px]">BAJAJ FINANCE LTD</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.6px] uppercase w-[128.77px]">
        <p className="leading-[16px]">Rating: CRISIL AAA</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[182.31px]" data-name="Container">
      <Heading5 />
      <Container26 />
    </div>
  );
}

function Svg5() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d="M9 5L16 12L9 19" id="Vector" stroke="var(--stroke-0, #D1D5DB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container25 />
        <Svg5 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="content-stretch flex flex-col items-start p-[21px] relative size-full">
        <Container24 />
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[18px] w-[185.7px]">
        <p className="leading-[28px]">MAHINDRA FINANCE</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] tracking-[0.6px] uppercase w-[128.77px]">
        <p className="leading-[16px]">Rating: CRISIL AAA</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[185.7px]" data-name="Container">
      <Heading6 />
      <Container29 />
    </div>
  );
}

function Svg6() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d="M9 5L16 12L9 19" id="Vector" stroke="var(--stroke-0, #D1D5DB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Container27() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container28 />
        <Svg6 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-full" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="content-stretch flex flex-col items-start p-[21px] relative size-full">
        <Container27 />
      </div>
    </div>
  );
}

function AsideSchemeSidebar() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pb-[404px] relative shrink-0 w-[350px]" data-name="Aside - SchemeSidebar">
      <Heading1 />
      <SchemeCard1Active />
      <OtherSchemeCards />
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
      <BackgroundBorderShadow2 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="relative shrink-0" data-name="Heading 2">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[12px] items-center relative size-full">
        <div className="bg-gradient-to-r from-[#1e40af] h-[24px] rounded-[9999px] shrink-0 to-[#f97316] w-[8px]" data-name="Background" />
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[293.06px]">
          <p className="leading-[24px]">SUNDARAM FINANCE - Interest Rates</p>
        </div>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] w-[128.48px]">
          <p className="leading-[16px]">Effective July 01, 2025</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundHorizontalBorder() {
  return (
    <div className="bg-[#f9fafb] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[17px] pt-[16px] px-[24px] relative size-full">
          <Heading7 />
          <Container30 />
        </div>
      </div>
    </div>
  );
}

function Svg7() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path clipRule="evenodd" d={svgPaths.p1d6d0f80} fill="url(#paint0_linear_4_4982)" fillRule="evenodd" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_4982" x1="1.6" x2="14.4" y1="8" y2="8">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Heading8() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 3">
      <Svg7 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[134.53px]">
        <p className="leading-[20px]">REGULAR CITIZENS</p>
      </div>
    </div>
  );
}

function Cell() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[31.25px] pl-[16px] pr-[17px] pt-[29.75px] relative shrink-0 w-[187.91px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[14px] text-center w-[108.98px]">
        <p className="leading-[20px]">Period (Months)</p>
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[12.75px] pt-[11.25px] px-[16px] relative shrink-0 w-[436.45px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[14px] text-center w-[170px]">
        <p className="leading-[20px]">Non-Cumulative Payout</p>
      </div>
    </div>
  );
}

function Cell2() {
  return (
    <div className="content-stretch flex flex-col items-center pl-[17px] pr-[16px] py-[12px] relative shrink-0 w-[144.98px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[14px] text-center w-[76.63px]">
        <p className="leading-[20px]">Cumulative</p>
      </div>
    </div>
  );
}

function Row() {
  return (
    <div className="absolute content-stretch flex items-start justify-center left-0 right-[-0.01px] top-0" data-name="Row">
      <Cell />
      <Cell1 />
      <Cell2 />
    </div>
  );
}

function Cell3() {
  return (
    <div className="content-stretch flex flex-col items-center pl-[22.42px] pr-[22.44px] py-[8.5px] relative shrink-0 w-[100.84px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center uppercase w-[55.98px]">
        <p className="leading-[20px]">Monthly</p>
      </div>
    </div>
  );
}

function Cell4() {
  return (
    <div className="content-stretch flex flex-col items-center px-[22.17px] py-[8.5px] relative shrink-0 w-[110.72px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center uppercase w-[66.38px]">
        <p className="leading-[20px]">Quarterly</p>
      </div>
    </div>
  );
}

function Cell5() {
  return (
    <div className="content-stretch flex flex-col items-center px-[23.92px] py-[8.5px] relative shrink-0 w-[124.86px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center uppercase w-[77.02px]">
        <p className="leading-[20px]">Half-Yearly</p>
      </div>
    </div>
  );
}

function Cell6() {
  return (
    <div className="content-stretch flex flex-col items-center pl-[28.29px] pr-[28.27px] py-[8.5px] relative shrink-0 w-[100.03px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center uppercase w-[43.47px]">
        <p className="leading-[20px]">Yearly</p>
      </div>
    </div>
  );
}

function Cell7() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[8.75px] pt-[8.25px] px-[8px] relative shrink-0 w-[144.98px]" data-name="Cell">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center uppercase w-[53.88px]">
        <p className="leading-[20px]">Interest</p>
      </div>
    </div>
  );
}

function Row1() {
  return (
    <div className="absolute content-stretch flex items-start justify-center left-0 pl-[187.9px] right-[-0.01px] top-[44px]" data-name="Row">
      <Cell3 />
      <Cell4 />
      <Cell5 />
      <Cell6 />
      <Cell7 />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-[#f9fafb] h-[81px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Row />
      <Row1 />
    </div>
  );
}

function Data() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[17px] pl-[16px] pr-[17px] pt-[16px] relative shrink-0 w-[187.91px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[14.44px]">
        <p className="leading-[20px]">12</p>
      </div>
    </div>
  );
}

function Data1() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[17px] pl-[28.96px] pr-[28.94px] pt-[16px] relative shrink-0 w-[100.84px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[42.94px]">
        <p className="leading-[20px]">6.50%</p>
      </div>
    </div>
  );
}

function Data2() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[17px] pt-[16px] px-[33.78px] relative shrink-0 w-[110.72px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[43.16px]">
        <p className="leading-[20px]">6.54%</p>
      </div>
    </div>
  );
}

function Data3() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[17px] pl-[59.2px] pr-[59.21px] pt-[16px] relative shrink-0 w-[124.86px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center w-[6.45px]">
        <p className="leading-[20px]">-</p>
      </div>
    </div>
  );
}

function Data4() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[17px] pt-[16px] px-[28.85px] relative shrink-0 w-[100.03px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[42.33px]">
        <p className="leading-[20px]">6.70%</p>
      </div>
    </div>
  );
}

function Data5() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[17px] pt-[16px] px-[16px] relative shrink-0 w-[144.98px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[44.58px]">
        <p className="leading-[20px]">6.70%</p>
      </div>
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <Data />
      <Data1 />
      <Data2 />
      <Data3 />
      <Data4 />
      <Data5 />
    </div>
  );
}

function Data6() {
  return (
    <div className="relative shrink-0 w-[187.91px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[17px] pl-[16px] pr-[17px] pt-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[17.61px]">
          <p className="leading-[20px]">24</p>
        </div>
      </div>
    </div>
  );
}

function Data7() {
  return (
    <div className="relative shrink-0 w-[100.84px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[17px] pl-[29.33px] pr-[29.32px] pt-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[42.19px]">
          <p className="leading-[20px]">6.78%</p>
        </div>
      </div>
    </div>
  );
}

function Data8() {
  return (
    <div className="relative shrink-0 w-[110.72px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[17px] pt-[16px] px-[33.92px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[42.88px]">
          <p className="leading-[20px]">6.82%</p>
        </div>
      </div>
    </div>
  );
}

function Data9() {
  return (
    <div className="relative shrink-0 w-[124.86px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[17px] pl-[59.2px] pr-[59.21px] pt-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center w-[6.45px]">
          <p className="leading-[20px]">-</p>
        </div>
      </div>
    </div>
  );
}

function Data10() {
  return (
    <div className="relative shrink-0 w-[100.03px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[17px] pt-[16px] px-[29.38px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[41.27px]">
          <p className="leading-[20px]">7.00%</p>
        </div>
      </div>
    </div>
  );
}

function Data11() {
  return (
    <div className="relative shrink-0 w-[144.98px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[17px] pl-[50.86px] pr-[50.35px] pt-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[43.77px]">
          <p className="leading-[20px]">7.00%</p>
        </div>
      </div>
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t inset-0 pointer-events-none" />
      <Data6 />
      <Data7 />
      <Data8 />
      <Data9 />
      <Data10 />
      <Data11 />
    </div>
  );
}

function Data12() {
  return (
    <div className="relative shrink-0 w-[187.91px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pl-[16px] pr-[17px] py-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[17.61px]">
          <p className="leading-[20px]">36</p>
        </div>
      </div>
    </div>
  );
}

function Data13() {
  return (
    <div className="relative shrink-0 w-[100.84px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pl-[29.33px] pr-[29.32px] py-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[42.19px]">
          <p className="leading-[20px]">6.78%</p>
        </div>
      </div>
    </div>
  );
}

function Data14() {
  return (
    <div className="relative shrink-0 w-[110.72px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center px-[33.92px] py-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[42.88px]">
          <p className="leading-[20px]">6.82%</p>
        </div>
      </div>
    </div>
  );
}

function Data15() {
  return (
    <div className="relative shrink-0 w-[124.86px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pl-[59.2px] pr-[59.21px] py-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center w-[6.45px]">
          <p className="leading-[20px]">-</p>
        </div>
      </div>
    </div>
  );
}

function Data16() {
  return (
    <div className="relative shrink-0 w-[100.03px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center px-[29.38px] py-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[41.27px]">
          <p className="leading-[20px]">7.00%</p>
        </div>
      </div>
    </div>
  );
}

function Data17() {
  return (
    <div className="relative shrink-0 w-[144.98px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pl-[50.86px] pr-[50.35px] py-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[43.77px]">
          <p className="leading-[20px]">7.00%</p>
        </div>
      </div>
    </div>
  );
}

function Row4() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t inset-0 pointer-events-none" />
      <Data12 />
      <Data13 />
      <Data14 />
      <Data15 />
      <Data16 />
      <Data17 />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="Body">
      <Row2 />
      <Row3 />
      <Row4 />
    </div>
  );
}

function Table() {
  return (
    <div className="relative shrink-0 w-full" data-name="Table">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Header />
        <Body />
      </div>
    </div>
  );
}

function Border() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Border">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Table />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function NonCumulativeSection() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Non-Cumulative Section">
      <Heading8 />
      <Border />
    </div>
  );
}

function Svg8() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="SVG">
          <path d={svgPaths.p2fea4edc} fill="url(#paint0_linear_4_4979)" id="Vector" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_4979" x1="0.8" x2="15.2" y1="8.4" y2="8.4">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Heading9() {
  return (
    <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-name="Heading 3">
      <Svg8 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[130.2px]">
        <p className="leading-[20px]">SENIOR CITIZENS*</p>
      </div>
    </div>
  );
}

function Cell8() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[31.25px] pl-[16px] pr-[17px] pt-[29.75px] relative shrink-0 w-[187.48px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[14px] text-center w-[108.98px]">
        <p className="leading-[20px]">Period (Months)</p>
      </div>
    </div>
  );
}

function Cell9() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[12.75px] pt-[11.25px] px-[16px] relative shrink-0 w-[435.2px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[14px] text-center w-[210px]">
        <p className="leading-[20px]">Non-Cumulative Payout</p>
      </div>
    </div>
  );
}

function Cell10() {
  return (
    <div className="content-stretch flex flex-col items-center pl-[17px] pr-[16px] py-[12px] relative shrink-0 w-[144.66px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-l border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[14px] text-center w-[76.63px]">
        <p className="leading-[20px]">Cumulative</p>
      </div>
    </div>
  );
}

function Row5() {
  return (
    <div className="absolute content-stretch flex items-start justify-center left-0 right-[-0.01px] top-0" data-name="Row">
      <Cell8 />
      <Cell9 />
      <Cell10 />
    </div>
  );
}

function Cell11() {
  return (
    <div className="content-stretch flex flex-col items-center pl-[21.84px] pr-[21.87px] py-[8.5px] relative shrink-0 w-[99.69px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center uppercase w-[55.98px]">
        <p className="leading-[20px]">Monthly</p>
      </div>
    </div>
  );
}

function Cell12() {
  return (
    <div className="content-stretch flex flex-col items-center px-[22.05px] py-[8.5px] relative shrink-0 w-[110.48px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center uppercase w-[68px]">
        <p className="leading-[20px]">Quarterly</p>
      </div>
    </div>
  );
}

function Cell13() {
  return (
    <div className="content-stretch flex flex-col items-center px-[23.78px] py-[8.5px] relative shrink-0 w-[124.58px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center uppercase w-[77.02px]">
        <p className="leading-[20px]">Half-Yearly</p>
      </div>
    </div>
  );
}

function Cell14() {
  return (
    <div className="content-stretch flex flex-col items-center px-[28.49px] py-[8.5px] relative shrink-0 w-[100.45px]" data-name="Cell">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center uppercase w-[43.47px]">
        <p className="leading-[20px]">Yearly</p>
      </div>
    </div>
  );
}

function Cell15() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[8.75px] pt-[8.25px] px-[8px] relative shrink-0 w-[144.66px]" data-name="Cell">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[11px] text-center uppercase w-[53.88px]">
        <p className="leading-[20px]">Interest</p>
      </div>
    </div>
  );
}

function Row6() {
  return (
    <div className="absolute content-stretch flex items-start justify-center left-0 pl-[187.48px] right-[-0.01px] top-[44px]" data-name="Row">
      <Cell11 />
      <Cell12 />
      <Cell13 />
      <Cell14 />
      <Cell15 />
    </div>
  );
}

function Header1() {
  return (
    <div className="bg-[rgba(239,246,255,0.5)] h-[81px] relative shrink-0 w-full" data-name="Header">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <Row5 />
      <Row6 />
    </div>
  );
}

function Data18() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[21px] pl-[16px] pr-[17px] pt-[20px] relative shrink-0 w-[187.48px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[14.44px]">
        <p className="leading-[20px]">12</p>
      </div>
    </div>
  );
}

function Data19() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[21px] pl-[28.72px] pr-[28.74px] pt-[20px] relative shrink-0 w-[99.69px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[42.23px]">
        <p className="leading-[20px]">6.97%</p>
      </div>
    </div>
  );
}

function Data20() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[21px] pl-[36.17px] pr-[36.18px] pt-[20px] relative shrink-0 w-[110.48px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[38.13px]">
        <p className="leading-[20px]">7.01%</p>
      </div>
    </div>
  );
}

function Data21() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[21px] pl-[59.07px] pr-[59.06px] pt-[20px] relative shrink-0 w-[124.58px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center w-[6.45px]">
        <p className="leading-[20px]">-</p>
      </div>
    </div>
  );
}

function Data22() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[21px] pl-[28.81px] pr-[28.83px] pt-[20px] relative shrink-0 w-[100.45px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[42.81px]">
        <p className="leading-[20px]">7.20%</p>
      </div>
    </div>
  );
}

function Data23() {
  return (
    <div className="content-stretch flex flex-col items-center pb-[17px] pt-[16px] px-[16px] relative shrink-0 w-[144.66px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[18px] text-center w-[56px]">
        <p className="leading-[28px]">7.20%</p>
      </div>
    </div>
  );
}

function Row7() {
  return (
    <div className="bg-[rgba(239,246,255,0.3)] content-stretch flex items-start justify-center mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <Data18 />
      <Data19 />
      <Data20 />
      <Data21 />
      <Data22 />
      <Data23 />
    </div>
  );
}

function Data24() {
  return (
    <div className="relative shrink-0 w-[187.48px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[21px] pl-[16px] pr-[17px] pt-[20px] relative size-full">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[17.61px]">
          <p className="leading-[20px]">24</p>
        </div>
      </div>
    </div>
  );
}

function Data25() {
  return (
    <div className="relative shrink-0 w-[99.69px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[21px] pl-[29.44px] pr-[29.45px] pt-[20px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[40.8px]">
          <p className="leading-[20px]">7.25%</p>
        </div>
      </div>
    </div>
  );
}

function Data26() {
  return (
    <div className="relative shrink-0 w-[110.48px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[21px] pl-[34.7px] pr-[34.72px] pt-[20px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[41.06px]">
          <p className="leading-[20px]">7.30%</p>
        </div>
      </div>
    </div>
  );
}

function Data27() {
  return (
    <div className="relative shrink-0 w-[124.58px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[21px] pl-[59.07px] pr-[59.06px] pt-[20px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center w-[6.45px]">
          <p className="leading-[20px]">-</p>
        </div>
      </div>
    </div>
  );
}

function Data28() {
  return (
    <div className="relative shrink-0 w-[100.45px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[21px] pl-[28.95px] pr-[28.97px] pt-[20px] relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[42.53px]">
          <p className="leading-[20px]">7.50%</p>
        </div>
      </div>
    </div>
  );
}

function Data29() {
  return (
    <div className="relative shrink-0 w-[144.66px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[17px] pt-[16px] px-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[18px] text-center w-[55.73px]">
          <p className="leading-[28px]">7.50%</p>
        </div>
      </div>
    </div>
  );
}

function Row8() {
  return (
    <div className="bg-[rgba(239,246,255,0.3)] content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t inset-0 pointer-events-none" />
      <Data24 />
      <Data25 />
      <Data26 />
      <Data27 />
      <Data28 />
      <Data29 />
    </div>
  );
}

function Data30() {
  return (
    <div className="relative shrink-0 w-[187.48px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[20.5px] pl-[16px] pr-[17px] pt-[20px] relative size-full">
        <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[17.61px]">
          <p className="leading-[20px]">36</p>
        </div>
      </div>
    </div>
  );
}

function Data31() {
  return (
    <div className="relative shrink-0 w-[99.69px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[20.5px] pl-[29.44px] pr-[29.45px] pt-[20px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[40.8px]">
          <p className="leading-[20px]">7.25%</p>
        </div>
      </div>
    </div>
  );
}

function Data32() {
  return (
    <div className="relative shrink-0 w-[110.48px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[20.5px] pl-[34.7px] pr-[34.72px] pt-[20px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[41.06px]">
          <p className="leading-[20px]">7.30%</p>
        </div>
      </div>
    </div>
  );
}

function Data33() {
  return (
    <div className="relative shrink-0 w-[124.58px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[20.5px] pl-[59.07px] pr-[59.06px] pt-[20px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#9ca3af] text-[14px] text-center w-[6.45px]">
          <p className="leading-[20px]">-</p>
        </div>
      </div>
    </div>
  );
}

function Data34() {
  return (
    <div className="relative shrink-0 w-[100.45px]" data-name="Data">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-r border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center pb-[20.5px] pl-[28.95px] pr-[28.97px] pt-[20px] relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[42.53px]">
          <p className="leading-[20px]">7.50%</p>
        </div>
      </div>
    </div>
  );
}

function Data35() {
  return (
    <div className="relative shrink-0 w-[144.66px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center p-[16px] relative size-full">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[18px] text-center w-[55.73px]">
          <p className="leading-[28px]">7.50%</p>
        </div>
      </div>
    </div>
  );
}

function Row9() {
  return (
    <div className="bg-[rgba(239,246,255,0.3)] content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-solid border-t inset-0 pointer-events-none" />
      <Data30 />
      <Data31 />
      <Data32 />
      <Data33 />
      <Data34 />
      <Data35 />
    </div>
  );
}

function Body1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="Body">
      <Row7 />
      <Row8 />
      <Row9 />
    </div>
  );
}

function Table1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Table">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Header1 />
        <Body1 />
      </div>
    </div>
  );
}

function Border1() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Border">
      <div className="content-stretch flex flex-col items-start overflow-clip p-[2px] relative rounded-[inherit] size-full">
        <Table1 />
      </div>
      <div aria-hidden="true" className="absolute border-2 border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function SeniorCitizensSection() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Senior Citizens Section">
      <Heading9 />
      <Border1 />
    </div>
  );
}

function Container31() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[32px] items-start p-[24px] relative size-full">
        <NonCumulativeSection />
        <SeniorCitizensSection />
      </div>
    </div>
  );
}

function MainInterestRatesCard() {
  return (
    <div className="bg-white relative rounded-[16px] shrink-0 w-full" data-name="Main Interest Rates Card">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <BackgroundHorizontalBorder />
        <Container31 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f3f4f6] border-solid inset-0 pointer-events-none rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(0,0,0,0.1),0px_8px_10px_-6px_rgba(0,0,0,0.1)]" />
    </div>
  );
}

function Heading10() {
  return (
    <div className="relative shrink-0 w-[176px]" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] from-[#1e40af] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-[transparent] to-[#f97316] tracking-[1.2px] uppercase w-full">
          <p className="leading-[16px]">Important Guidelines</p>
        </div>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[6.64px]">
        <p className="leading-[20px]">•</p>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Item">
      <Margin1 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] w-[414.38px]">
        <p className="leading-[20px]">* (Completed Age : 60 years on the Date of Deposit / Renewal)</p>
      </div>
    </div>
  );
}

function Margin2() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[6.64px]">
        <p className="leading-[20px]">•</p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Item">
      <Margin2 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] w-[352.14px]">
        <p className="leading-[20px]">Please ensure to issue CTS-2010 compliant cheques.</p>
      </div>
    </div>
  );
}

function Margin3() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[6.64px]">
        <p className="leading-[20px]">•</p>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Item">
      <Margin3 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] w-[427.17px]">
        <p className="leading-[20px]">Cheques for the deposit should be issued by first depositor only.</p>
      </div>
    </div>
  );
}

function Margin4() {
  return (
    <div className="content-stretch flex flex-col items-start pr-[8px] relative shrink-0" data-name="Margin">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[6.64px]">
        <p className="leading-[20px]">•</p>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 w-full" data-name="Item">
      <Margin4 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] w-[333.05px]">
        <p className="leading-[20px]">FATCA Declaration is mandatory for all Depositors.</p>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="relative shrink-0 w-full" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
        <Item />
        <Item1 />
        <Item2 />
        <Item3 />
      </div>
    </div>
  );
}

function PolicyTerms() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Policy & Terms">
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="content-stretch flex flex-col gap-[16px] items-start p-[25px] relative size-full">
        <Heading10 />
        <List />
      </div>
    </div>
  );
}

function SectionRateTables() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] h-[941.5px] items-start relative shrink-0 w-[821.333px]" data-name="Section - RateTables">
      <MainInterestRatesCard />
      <PolicyTerms />
    </div>
  );
}

function Main() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[24px] items-center left-[calc(50%+8.5px)] top-[479px] w-[1195px]" data-name="Main">
      <AsideSchemeSidebar />
      <SectionRateTables />
    </div>
  );
}

function Component() {
  return (
    <div className="-translate-x-1/2 absolute h-[2337px] left-1/2 overflow-clip top-0 w-[1280px]" style={{ backgroundImage: "linear-gradient(47.8482deg, rgb(225, 237, 255) 25.57%, rgb(255, 255, 255) 56.232%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="1">
      <Frame1 />
      <TopUtilityBar />
      <Frame2 />
      <Container9 />
      <GrommetIconsFormNext />
      <Container12 />
      <Main />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Container">
      <div className="h-[49px] relative shrink-0 w-[155px]" data-name="bluechip-logo (1) 1">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <img alt="" className="absolute h-[102.41%] left-[-0.38%] max-w-none top-[-1.2%] w-[105.36%]" src={imgBluechipLogo12} />
        </div>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[384px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] w-full">
        <p className="leading-[26px] mb-0">{`Bluechip Corporate Investment Centre Private Limited is one of India's largest and most respected financial product distributors.`}</p>
        <p className="leading-[26px]">Serving millions since 1989.</p>
      </div>
    </div>
  );
}

function Svg9() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2_5217)" id="SVG">
          <path d={svgPaths.p330a0740} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2_5217">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Link3() {
  return (
    <div className="bg-[rgba(30,41,59,0.5)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Link">
      <Svg9 />
    </div>
  );
}

function Svg10() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2_5195)" id="SVG">
          <path d={svgPaths.p198ba080} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2_5195">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Link4() {
  return (
    <div className="bg-[rgba(30,41,59,0.5)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Link">
      <Svg10 />
    </div>
  );
}

function Svg11() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g clipPath="url(#clip0_2_5192)" id="SVG">
          <path d={svgPaths.p213de800} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2_5192">
            <rect fill="white" height="20" width="20" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Link5() {
  return (
    <div className="bg-[rgba(30,41,59,0.5)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Link">
      <Svg11 />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex gap-[16px] items-start pt-[8px] relative shrink-0 w-full" data-name="Container">
      <Link3 />
      <Link4 />
      <Link5 />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[373.33px]" data-name="Container">
      <Container35 />
      <Container36 />
      <Container37 />
    </div>
  );
}

function Heading11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white tracking-[0.4px] w-full">
        <p className="leading-[24px]">Company</p>
      </div>
    </div>
  );
}

function Item4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">About Us</p>
      </div>
    </div>
  );
}

function Item5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">Mutual Funds</p>
      </div>
    </div>
  );
}

function Item6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">{`FD & Bonds `}</p>
      </div>
    </div>
  );
}

function Item7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">Equity</p>
      </div>
    </div>
  );
}

function Item8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">Careers</p>
      </div>
    </div>
  );
}

function Item9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">Branch Locator</p>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="List">
      <Item4 />
      <Item5 />
      <Item6 />
      <Item7 />
      <Item8 />
      <Item9 />
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[119px]" data-name="Container">
      <Heading11 />
      <List1 />
    </div>
  );
}

function Heading12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white tracking-[0.4px] w-full">
        <p className="leading-[24px]">Useful Links</p>
      </div>
    </div>
  );
}

function Item10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">NSE</p>
      </div>
    </div>
  );
}

function Item11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">BSE</p>
      </div>
    </div>
  );
}

function Item12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">CDSL</p>
      </div>
    </div>
  );
}

function Item13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">NCDEX</p>
      </div>
    </div>
  );
}

function Item14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">MCX</p>
      </div>
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="List">
      <Item10 />
      <Item11 />
      <Item12 />
      <Item13 />
      <Item14 />
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[119px]" data-name="Container">
      <Heading12 />
      <List2 />
    </div>
  );
}

function Heading13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white tracking-[0.4px] w-full">
        <p className="leading-[24px]">Useful Links</p>
      </div>
    </div>
  );
}

function Item15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">SEBI</p>
      </div>
    </div>
  );
}

function Item16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">RBI</p>
      </div>
    </div>
  );
}

function Item17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">RIDA</p>
      </div>
    </div>
  );
}

function Item18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">AMFI</p>
      </div>
    </div>
  );
}

function List3() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="List">
      <Item15 />
      <Item16 />
      <Item17 />
      <Item18 />
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[119px]" data-name="Container">
      <Heading13 />
      <List3 />
    </div>
  );
}

function Heading14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white tracking-[0.4px] w-full">
        <p className="leading-[24px]">Contact Us</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col h-[51px] items-start justify-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[40px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[248px]">
        <p className="leading-[20px]">101, 1st Floor, Majithia Chambers, Abdul Razzak Allana Marg, Fort, Mumbai Mumbai City MH IN 400001.</p>
      </div>
    </div>
  );
}

function Item19() {
  return (
    <div className="content-stretch flex gap-[12px] h-[53px] items-start relative shrink-0 w-full" data-name="Item">
      <div className="h-[16.377px] relative shrink-0 w-[13.359px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3594 16.377">
          <path d={svgPaths.p34411a80} fill="var(--fill-0, #105CAB)" id="Icon" />
        </svg>
      </div>
      <Container42 />
    </div>
  );
}

function Container43() {
  return (
    <div className="relative shrink-0 size-[14.966px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.9663 14.9663">
        <g id="Container">
          <path d={svgPaths.p6c85c00} fill="var(--fill-0, #105CAB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[157px]">
        <p className="leading-[20px]">+1 (800) 555-INVEST</p>
      </div>
    </div>
  );
}

function Item20() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Item">
      <Container43 />
      <Container44 />
    </div>
  );
}

function Container45() {
  return (
    <div className="h-[13.359px] relative shrink-0 w-[16.641px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16.6406 13.3594">
        <g id="Container">
          <path d={svgPaths.p1308f500} fill="var(--fill-0, #105CAB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[158.69px]">
        <p className="leading-[20px]">support@bluechip.com</p>
      </div>
    </div>
  );
}

function Item21() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Item">
      <Container45 />
      <Container46 />
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[270px]">
        <p>
          <span className="font-['Plus_Jakarta_Sans:Bold',sans-serif] leading-[20px] not-italic">CIN :</span>
          <span className="leading-[20px]">{` U65990MH1996PTC096899`}</span>
        </p>
      </div>
    </div>
  );
}

function Item22() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Item">
      <Container47 />
    </div>
  );
}

function List4() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="List">
      <Item19 />
      <Item20 />
      <Item21 />
      <Item22 />
    </div>
  );
}

function Container48() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[12px] tracking-[1.2px] uppercase w-full">
          <p className="leading-[16px]">Subscribe to Newsletter</p>
        </div>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-full">
        <p className="leading-[normal]">Email Address</p>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[#1e293b] flex-[1_0_0] min-w-px relative rounded-bl-[6px] rounded-tl-[6px] self-stretch" data-name="Input">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[14px] pt-[13px] px-[16px] relative size-full">
          <Container49 />
        </div>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[12.71px] relative shrink-0 w-[14.581px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14.5811 12.7103">
        <g id="Container">
          <path d={svgPaths.p383c8b00} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="bg-[#105cab] content-stretch flex flex-col h-[44px] items-center justify-center px-[16px] py-[8px] relative rounded-br-[6px] rounded-tr-[6px] shrink-0" data-name="Button">
      <Container50 />
    </div>
  );
}

function Form() {
  return (
    <div className="relative shrink-0 w-full" data-name="Form">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Input />
        <Button />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pt-[41px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#1e293b] border-solid border-t inset-0 pointer-events-none" />
      <Container48 />
      <Form />
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[268px]" data-name="Container">
      <Heading14 />
      <List4 />
      <HorizontalBorder />
    </div>
  );
}

function Container33() {
  return (
    <div className="absolute content-stretch flex gap-[48px] h-[351px] items-start justify-center left-[32px] right-[32px] top-0" data-name="Container">
      <Container34 />
      <Container38 />
      <Container39 />
      <Container40 />
      <Container41 />
    </div>
  );
}

function Link6() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[92.58px]">
        <p className="leading-[20px]">Privacy Policy</p>
      </div>
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[112.77px]">
        <p className="leading-[20px]">Terms of Service</p>
      </div>
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[70px]" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[111px]">
        <p className="leading-[20px]">Disclaimer</p>
      </div>
    </div>
  );
}

function Link9() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[97px]" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[71px]">
        <p className="leading-[20px]">Feedback</p>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="h-[20px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-start relative size-full">
        <Link6 />
        <Link7 />
        <Link8 />
        <Link9 />
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[14px] w-[485px]">
          <p className="leading-[20px]">© 2024 Bluechip Corporate Investment Centre Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[32px] pt-[33px] right-[32px] top-[397px]" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#1e293b] border-solid border-t inset-0 pointer-events-none" />
      <Container51 />
      <Container52 />
    </div>
  );
}

function Container53() {
  return (
    <div className="relative shrink-0 w-[1182px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#8093ae] text-[14px] text-center w-[1147.42px]">
          <p className="leading-[16.25px]">AMFI Registered Mutual Fund Distributor. Register Number - ARN-0016, Date of inital Registration - 19/02/2002, Valid upto - 18/02/2027</p>
        </div>
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="absolute bg-[rgba(15,23,42,0.5)] content-stretch flex flex-col h-[56px] items-start left-[32px] p-[17px] right-[32px] rounded-[8px] top-[476px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(30,41,59,0.5)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container53 />
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[532.25px] max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container33 />
        <HorizontalBorder1 />
        <OverlayBorder />
      </div>
    </div>
  );
}

function Component1() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#0b1120] bottom-[-0.25px] content-stretch flex flex-col items-start left-1/2 pb-[32px] pt-[65px] w-[1280px]" data-name="13">
      <div aria-hidden="true" className="absolute border-[rgba(30,58,138,0.5)] border-solid border-t inset-0 pointer-events-none" />
      <Container32 />
    </div>
  );
}

function Container56() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[51.72px]">
          <p className="leading-[16px]">NIFTY 50</p>
        </div>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[56.36px]">
          <p className="leading-[16px]">22,419.65</p>
        </div>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] w-[98.19px]">
          <p className="leading-[16px]">+110.20 (0.49%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#10b981] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container56 />
          <Container57 />
          <Container58 />
        </div>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[74.7px]">
          <p className="leading-[16px]">BAJFINANCE</p>
        </div>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[48.03px]">
          <p className="leading-[16px]">1,038.15</p>
        </div>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] w-[83.27px]">
          <p className="leading-[16px]">+7.95 (0.77%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow1() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#10b981] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container59 />
          <Container60 />
          <Container61 />
        </div>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[21.95px]">
          <p className="leading-[16px]">BEL</p>
        </div>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[43.66px]">
          <p className="leading-[16px]">436.00</p>
        </div>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#dc2626] text-[12px] w-[82.41px]">
          <p className="leading-[16px]">-5.15 (-1.17%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow2() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#ef4444] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container62 />
          <Container63 />
          <Container64 />
        </div>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[57.22px]">
          <p className="leading-[16px]">DRREDDY</p>
        </div>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[50.55px]">
          <p className="leading-[16px]">1,298.20</p>
        </div>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] w-[91.83px]">
          <p className="leading-[16px]">+12.40 (0.96%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow3() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#10b981] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container65 />
          <Container66 />
          <Container67 />
        </div>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[72.44px]">
          <p className="leading-[16px]">BHARTIARTL</p>
        </div>
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[49.86px]">
          <p className="leading-[16px]">1,999.20</p>
        </div>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] w-[86.61px]">
          <p className="leading-[16px]">+21.80 (1.10%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow4() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#10b981] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container68 />
          <Container69 />
          <Container70 />
        </div>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[35.48px]">
          <p className="leading-[16px]">CIPLA</p>
        </div>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[47.47px]">
          <p className="leading-[16px]">1,319.20</p>
        </div>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#dc2626] text-[12px] w-[94.38px]">
          <p className="leading-[16px]">-21.90 (-1.63%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow5() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#ef4444] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container71 />
          <Container72 />
          <Container73 />
        </div>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[51.72px]">
          <p className="leading-[16px]">NIFTY 50</p>
        </div>
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[56.36px]">
          <p className="leading-[16px]">22,419.65</p>
        </div>
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] w-[98.19px]">
          <p className="leading-[16px]">+110.20 (0.49%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow6() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#10b981] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container74 />
          <Container75 />
          <Container76 />
        </div>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[74.7px]">
          <p className="leading-[16px]">BAJFINANCE</p>
        </div>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[48.03px]">
          <p className="leading-[16px]">1,038.15</p>
        </div>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] w-[83.27px]">
          <p className="leading-[16px]">+7.95 (0.77%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow7() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#10b981] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container77 />
          <Container78 />
          <Container79 />
        </div>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[21.95px]">
          <p className="leading-[16px]">BEL</p>
        </div>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[43.66px]">
          <p className="leading-[16px]">436.00</p>
        </div>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#dc2626] text-[12px] w-[82.41px]">
          <p className="leading-[16px]">-5.15 (-1.17%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow8() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#ef4444] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container80 />
          <Container81 />
          <Container82 />
        </div>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[57.22px]">
          <p className="leading-[16px]">DRREDDY</p>
        </div>
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[50.55px]">
          <p className="leading-[16px]">1,298.20</p>
        </div>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] w-[91.83px]">
          <p className="leading-[16px]">+12.40 (0.96%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow9() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#10b981] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container83 />
          <Container84 />
          <Container85 />
        </div>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[72.44px]">
          <p className="leading-[16px]">BHARTIARTL</p>
        </div>
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[49.86px]">
          <p className="leading-[16px]">1,999.20</p>
        </div>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] w-[86.61px]">
          <p className="leading-[16px]">+21.80 (1.10%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow10() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#10b981] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container86 />
          <Container87 />
          <Container88 />
        </div>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[12px] w-[35.48px]">
          <p className="leading-[16px]">CIPLA</p>
        </div>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] w-[47.47px]">
          <p className="leading-[16px]">1,319.20</p>
        </div>
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#dc2626] text-[12px] w-[94.38px]">
          <p className="leading-[16px]">-21.90 (-1.63%)</p>
        </div>
      </div>
    </div>
  );
}

function OverlayVerticalBorderShadow11() {
  return (
    <div className="bg-white flex-[1_0_0] min-w-px relative rounded-[6px]" data-name="Overlay+VerticalBorder+Shadow">
      <div aria-hidden="true" className="absolute border-[#ef4444] border-l-4 border-solid inset-0 pointer-events-none rounded-[6px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center pl-[16px] pr-[12px] py-[4px] relative size-full">
          <Container89 />
          <Container90 />
          <Container91 />
        </div>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex gap-[8px] items-start px-[16px] relative shrink-0 w-[3250.92px]" data-name="Container">
      <OverlayVerticalBorderShadow />
      <OverlayVerticalBorderShadow1 />
      <OverlayVerticalBorderShadow2 />
      <OverlayVerticalBorderShadow3 />
      <OverlayVerticalBorderShadow4 />
      <OverlayVerticalBorderShadow5 />
      <OverlayVerticalBorderShadow6 />
      <OverlayVerticalBorderShadow7 />
      <OverlayVerticalBorderShadow8 />
      <OverlayVerticalBorderShadow9 />
      <OverlayVerticalBorderShadow10 />
      <OverlayVerticalBorderShadow11 />
    </div>
  );
}

function Container54() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip px-[2px] py-[8px] right-0 top-[112px]" data-name="Container">
      <Container55 />
    </div>
  );
}

export default function FixedDeposite() {
  return (
    <div className="bg-white relative size-full" data-name="Fixed deposite">
      <Component />
      <Component1 />
      <Container54 />
    </div>
  );
}
