import svgPaths from "./svg-of7zmzbs7b";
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
      <div className="absolute bg-[#0f172a] h-[2px] left-[402px] rounded-[8px] top-[53px] w-[90px]" />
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

function Heading() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 right-0 top-[48px]" data-name="Heading 1">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[40px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[36px] w-[533.91px]">
        <p className="leading-[40px]">Portfolio Performance</p>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 max-w-[672px] right-[544px] top-[96px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[27px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[18px] w-full">
        <p className="leading-[28px]">Detailed breakdown of your institutional debt holdings and market exposure.</p>
      </div>
    </div>
  );
}

function Link2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[97px]" data-name="Link">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] tracking-[0.6px] uppercase w-full">
        <p className="leading-[16px]">Mutual Fund</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[12px] tracking-[0.6px] uppercase w-[168.97px]">
        <p className="leading-[16px]">Portfolio</p>
      </div>
    </div>
  );
}

function Container11() {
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
      <Container12 />
    </div>
  );
}

function Container9() {
  return (
    <div className="absolute h-[152px] left-[80px] top-[182px] w-[1200px]" data-name="Container">
      <Heading />
      <Container10 />
      <Container11 />
    </div>
  );
}

function GrommetIconsFormNext() {
  return <div className="absolute left-[44px] size-[16px] top-[221px]" data-name="grommet-icons:form-next" />;
}

function Svg() {
  return (
    <div className="absolute left-[132.59px] size-[21px] top-[12.5px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="SVG">
          <path d="M6.3 8.4L10.5 12.6L14.7 8.4" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.575" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill() {
  return (
    <div className="absolute content-stretch flex flex-col h-[46px] items-start justify-center left-[-1px] overflow-clip pl-[177.59px] pr-[9px] py-[12.5px] top-[-1px] w-[207.59px]" data-name="image fill">
      <Svg />
    </div>
  );
}

function Container15() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[16px] overflow-clip right-[16px] top-1/2" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[70px]">
        <p className="leading-[20px]">Debt</p>
      </div>
    </div>
  );
}

function Options() {
  return (
    <div className="absolute bg-[#f8fafc] border border-[#e2e8f0] border-solid h-[46px] left-0 right-[0.41px] rounded-[12px] top-[24.5px]" data-name="Options">
      <ImageFill />
      <Container15 />
    </div>
  );
}

function Container14() {
  return (
    <div className="h-[71px] relative shrink-0 w-[166px]" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[17px] justify-center leading-[0] left-[4px] not-italic text-[#64748b] text-[11px] top-[8px] tracking-[1.1px] uppercase w-[69.52px]">
        <p className="leading-[16.5px]">Category</p>
      </div>
      <Options />
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative shrink-0 size-[21px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="SVG">
          <path d="M6.3 8.4L10.5 12.6L14.7 8.4" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.575" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill1() {
  return (
    <div className="absolute content-stretch flex flex-col h-[46px] items-start justify-center left-[-1px] overflow-clip pl-[177.59px] pr-[9px] py-[12.5px] top-[-1px] w-[207.59px]" data-name="image fill">
      <Svg1 />
    </div>
  );
}

function Container17() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[16px] overflow-clip right-[16px] top-1/2" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[128px]">
        <p className="leading-[20px]">Dynamic Bond</p>
      </div>
    </div>
  );
}

function Options1() {
  return (
    <div className="absolute bg-[#f8fafc] border border-[#e2e8f0] border-solid h-[46px] left-0 right-[0.41px] rounded-[12px] top-[24.5px]" data-name="Options">
      <ImageFill1 />
      <Container17 />
    </div>
  );
}

function Container16() {
  return (
    <div className="flex-[1_0_0] h-[70.5px] min-w-px relative" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[17px] justify-center leading-[0] left-[4px] not-italic text-[#64748b] text-[11px] top-[7.5px] tracking-[1.1px] uppercase w-[204px]">
        <p className="leading-[16.5px]">Sub-Category</p>
      </div>
      <Options1 />
    </div>
  );
}

function Svg2() {
  return (
    <div className="absolute left-[123.61px] size-[21px] top-[12.5px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="SVG">
          <path d="M6.3 8.4L10.5 12.6L14.7 8.4" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.575" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill2() {
  return (
    <div className="absolute h-[46px] left-[-1px] top-[-0.5px] w-[156px]" data-name="image fill">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[177.61px] pr-[9px] py-[12.5px] relative size-full">
          <Svg2 />
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[16px] overflow-clip right-[16px] top-1/2" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[87px]">
        <p className="leading-[20px]">Open Ended</p>
      </div>
    </div>
  );
}

function Options2() {
  return (
    <div className="absolute bg-[#f8fafc] border border-[#e2e8f0] border-solid h-[46px] left-0 right-[0.39px] rounded-[12px] top-[24.5px]" data-name="Options">
      <ImageFill2 />
      <Container19 />
    </div>
  );
}

function Container18() {
  return (
    <div className="h-[71px] relative shrink-0 w-[156px]" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[17px] justify-center leading-[0] left-[4px] not-italic text-[#64748b] text-[11px] top-[8px] tracking-[1.1px] uppercase w-[33.66px]">
        <p className="leading-[16.5px]">Type</p>
      </div>
      <Options2 />
    </div>
  );
}

function Svg3() {
  return (
    <div className="absolute left-[225.59px] size-[21px] top-[12.5px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="SVG">
          <path d="M6.3 8.4L10.5 12.6L14.7 8.4" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.575" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill3() {
  return (
    <div className="absolute content-stretch flex flex-col h-[46px] items-start justify-center left-[-1px] overflow-clip pl-[177.59px] pr-[9px] py-[12.5px] top-[-0.5px] w-[260px]" data-name="image fill">
      <Svg3 />
    </div>
  );
}

function Container21() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[16px] overflow-clip right-[16px] top-1/2" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[207px]">
        <p className="leading-[20px]">360 ONE Dynamic Bond Fund</p>
      </div>
    </div>
  );
}

function Options3() {
  return (
    <div className="absolute bg-[#f8fafc] border border-[#e2e8f0] border-solid h-[46px] left-0 right-[0.41px] rounded-[12px] top-[24.5px]" data-name="Options">
      <ImageFill3 />
      <Container21 />
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[71px] relative shrink-0 w-[260px]" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[17px] justify-center leading-[0] left-[4px] not-italic text-[#64748b] text-[11px] top-[8px] tracking-[1.1px] uppercase w-[135.39px]">
        <p className="leading-[16.5px]">Mutual Fund Name</p>
      </div>
      <Options3 />
    </div>
  );
}

function Svg4() {
  return (
    <div className="absolute left-[132.61px] size-[21px] top-[12.5px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="SVG">
          <path d="M6.3 8.4L10.5 12.6L14.7 8.4" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.575" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill4() {
  return (
    <div className="absolute content-stretch flex flex-col h-[46px] items-start justify-center left-[-1px] overflow-clip pl-[177.61px] pr-[9px] py-[12.5px] top-[-1px] w-[207.61px]" data-name="image fill">
      <Svg4 />
    </div>
  );
}

function Container23() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[16px] overflow-clip right-[16px] top-1/2" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[87px]">
        <p className="leading-[20px]">Growth Plan</p>
      </div>
    </div>
  );
}

function Options4() {
  return (
    <div className="absolute bg-[#f8fafc] border border-[#e2e8f0] border-solid h-[46px] left-0 right-[0.39px] rounded-[12px] top-[24.5px]" data-name="Options">
      <ImageFill4 />
      <Container23 />
    </div>
  );
}

function Container22() {
  return (
    <div className="h-[70px] relative shrink-0 w-[166px]" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[17px] justify-center leading-[0] left-[4px] not-italic text-[#64748b] text-[11px] top-[8px] tracking-[1.1px] uppercase w-[55.2px]">
        <p className="leading-[16.5px]">Scheme</p>
      </div>
      <Options4 />
    </div>
  );
}

function Container13() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-start relative size-full">
        <Container14 />
        <Container16 />
        <Container18 />
        <Container20 />
        <Container22 />
      </div>
    </div>
  );
}

function SectionSelectionForm() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col items-start left-[60px] p-[33px] rounded-[16px] top-[334px] w-[1167px]" data-name="Section - Selection Form">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[16px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_0.5px_0] rounded-[16px] shadow-[0px_2px_15px_-3px_rgba(0,0,0,0.07),0px_4px_6px_-2px_rgba(0,0,0,0.02)]" data-name="Section - Selection Form:shadow" />
      <Container13 />
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="relative shrink-0 size-[64px]" data-name="Overlay+Border">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 64">
        <g id="Overlay+Border">
          <rect fill="var(--fill-0, #2563EB)" fillOpacity="0.05" height="64" rx="16" width="64" />
          <rect height="63" rx="15.5" stroke="var(--stroke-0, #2563EB)" strokeOpacity="0.1" width="63" x="0.5" y="0.5" />
          <path d={svgPaths.p3289ef00} fill="url(#paint0_linear_4_4976)" id="Icon" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_4976" x1="17" x2="47" y1="32" y2="32">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[24px] w-[345.45px]">
        <p className="leading-[32px]">360 ONE Dynamic Bond Fund</p>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#ecfdf5] content-stretch flex flex-col items-start px-[11px] py-[5px] relative rounded-[8px] shrink-0" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border border-[#d1fae5] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[10px] uppercase w-[38.08px]">
        <p className="leading-[15px]">Direct</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Container">
      <Heading1 />
      <BackgroundBorder />
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[33px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[14px] tracking-[0.35px] uppercase w-[357px]">
        <p className="leading-[20px]">ISIN: INF201001234 • Growth Option • Regular</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[417.53px]" data-name="Container">
      <Container26 />
      <Container27 />
    </div>
  );
}

function Container24() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-center relative size-full">
        <OverlayBorder />
        <Container25 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[2px] uppercase w-[93.97px]">
        <p className="leading-[15px]">Current NAV</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="h-[36px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[36px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[30px] top-[18px] w-[111.78px]">
        <p className="leading-[36px]">₹42.84</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.p1f49bc80} fill="var(--fill-0, #10B981)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex gap-[1.99px] items-center relative shrink-0" data-name="Container">
      <Container33 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#10b981] text-[14px] w-[56px]">
        <p className="leading-[20px]">1.24%</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative self-stretch shrink-0" data-name="Container">
      <Container30 />
      <Container31 />
      <Container32 />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] tracking-[2px] uppercase w-[29.28px]">
        <p className="leading-[15px]">AUM</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative self-stretch shrink-0" data-name="Container">
      <Container35 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[36px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[30px] w-[145.95px]">
        <p className="leading-[36px]">₹2,410 Cr</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] tracking-[2px] uppercase w-[28.38px]">
        <p className="leading-[15px]">YTM</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative self-stretch shrink-0" data-name="Container">
      <Container37 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[36px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[30px] w-[96px]">
        <p className="leading-[36px]">7.82%</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="h-[87px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[48px] items-start relative size-full">
        <Container29 />
        <Container34 />
        <Container36 />
      </div>
    </div>
  );
}

function SpecificFundInsightBar() {
  return (
    <div className="absolute bg-white content-stretch flex items-center justify-between left-[60px] px-[33px] py-[25px] rounded-[24px] top-[520px] w-[1167px]" data-name="Specific Fund Insight Bar">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[-8px_0] rounded-[24px] shadow-[0px_2px_15px_-3px_rgba(0,0,0,0.07),0px_4px_6px_-2px_rgba(0,0,0,0.02)]" data-name="Specific Fund Insight Bar:shadow" />
      <Container24 />
      <Container28 />
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-[197px]">
        <p className="leading-[28px]">Top Holdings</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[266px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-full">
        <p className="leading-[16px]">Concentration across major assets</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[4px] items-start relative size-full">
        <Heading2 />
        <Container39 />
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="h-[7px] relative shrink-0 w-[4.317px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 4.31667 7">
        <g id="Container">
          <path d={svgPaths.p35022f90} fill="var(--fill-0, #2563EB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="relative shrink-0" data-name="Button">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4px] items-center relative size-full">
        <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[16px] justify-center leading-[0] relative shrink-0 text-[#2563eb] text-[12px] text-center tracking-[1.2px] uppercase w-[67.3px]">
          <p className="leading-[16px]">View All</p>
        </div>
        <Container40 />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[25px] pl-[32px] pr-[32.01px] pt-[24px] relative size-full">
          <Container38 />
          <Button />
        </div>
      </div>
    </div>
  );
}

function Cell() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 px-[32px] py-[16px] right-[361px] top-0" data-name="Cell">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[12px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-[98.56px]">
        <p className="leading-[normal]">Company Name</p>
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[337px] px-[32px] py-[16px] right-[144px] top-0" data-name="Cell">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[12px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-[73.94px]">
        <p className="leading-[normal]">Asset Type</p>
      </div>
    </div>
  );
}

function Cell2() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[554px] px-[32px] py-[16px] right-0 top-0" data-name="Cell">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[12px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] text-right tracking-[1px] uppercase w-[75.83px]">
        <p className="leading-[normal]">Allocation</p>
      </div>
    </div>
  );
}

function Row() {
  return (
    <div className="h-[44px] relative shrink-0 w-full" data-name="Row">
      <Cell />
      <Cell1 />
      <Cell2 />
    </div>
  );
}

function Header() {
  return (
    <div className="bg-[rgba(248,250,252,0.5)] content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Header">
      <Row />
    </div>
  );
}

function Data() {
  return (
    <div className="content-stretch flex flex-col items-start px-[32px] py-[20px] relative shrink-0 w-[357.47px]" data-name="Data">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[16px] w-[242px]">
        <p className="leading-[normal]">Government of India (SOV)</p>
      </div>
    </div>
  );
}

function Data1() {
  return (
    <div className="content-stretch flex flex-col items-start px-[32px] py-[20px] relative shrink-0 w-[239.69px]" data-name="Data">
      <div className="flex flex-col font-['Public_Sans:Medium',sans-serif] font-medium h-[19px] justify-center leading-[0] relative shrink-0 text-[#64748b] text-[16px] w-[46.23px]">
        <p className="leading-[normal]">G-Sec</p>
      </div>
    </div>
  );
}

function Data2() {
  return (
    <div className="content-stretch flex gap-[8px] items-center px-[32px] py-[20px] relative shrink-0" data-name="Data">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[19px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[16px] text-right w-[53.5px]">
        <p className="not-italic">
          <span className="font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] leading-[normal]">14.2%</span>
          <span className="font-['Plus_Jakarta_Sans:Regular',sans-serif] leading-[normal]">{` `}</span>
        </p>
      </div>
      <div className="bg-[#10b981] rounded-[9999px] shrink-0 size-[6px]" data-name="Background" />
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <Data />
      <Data1 />
      <Data2 />
    </div>
  );
}

function Data3() {
  return (
    <div className="relative shrink-0 w-[357.47px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20.5px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[16px] w-[161px]">
          <p className="leading-[normal]">HDFC Bank Ltd.</p>
        </div>
      </div>
    </div>
  );
}

function Data4() {
  return (
    <div className="relative shrink-0 w-[239.69px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20.5px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Medium',sans-serif] font-medium h-[19px] justify-center leading-[0] relative shrink-0 text-[#64748b] text-[16px] w-[114.77px]">
          <p className="leading-[normal]">Corporate Debt</p>
        </div>
      </div>
    </div>
  );
}

function Data5() {
  return (
    <div className="relative shrink-0 w-[131.5px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20.5px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[48px]">
          <p className="leading-[normal]">8.4%</p>
        </div>
      </div>
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-solid border-t inset-0 pointer-events-none" />
      <Data3 />
      <Data4 />
      <Data5 />
    </div>
  );
}

function Data6() {
  return (
    <div className="relative shrink-0 w-[357.47px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20.5px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[16px] w-[69.2px]">
          <p className="leading-[normal]">NABARD</p>
        </div>
      </div>
    </div>
  );
}

function Data7() {
  return (
    <div className="relative shrink-0 w-[239.69px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20.5px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Medium',sans-serif] font-medium h-[19px] justify-center leading-[0] relative shrink-0 text-[#64748b] text-[16px] w-[75.19px]">
          <p className="leading-[normal]">PSU Bond</p>
        </div>
      </div>
    </div>
  );
}

function Data8() {
  return (
    <div className="relative shrink-0 w-[131.5px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20.5px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[46px]">
          <p className="leading-[normal]">7.1%</p>
        </div>
      </div>
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-solid border-t inset-0 pointer-events-none" />
      <Data6 />
      <Data7 />
      <Data8 />
    </div>
  );
}

function Data9() {
  return (
    <div className="relative shrink-0 w-[357.47px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20.5px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[16px] w-[146.8px]">
          <p className="leading-[normal]">Reliance Industries</p>
        </div>
      </div>
    </div>
  );
}

function Data10() {
  return (
    <div className="relative shrink-0 w-[239.69px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20.5px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Medium',sans-serif] font-medium h-[19px] justify-center leading-[0] relative shrink-0 text-[#64748b] text-[16px] w-[114.77px]">
          <p className="leading-[normal]">Corporate Debt</p>
        </div>
      </div>
    </div>
  );
}

function Data11() {
  return (
    <div className="relative shrink-0 w-[131.5px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20.5px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[45px]">
          <p className="leading-[normal]">6.8%</p>
        </div>
      </div>
    </div>
  );
}

function Row4() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-solid border-t inset-0 pointer-events-none" />
      <Data9 />
      <Data10 />
      <Data11 />
    </div>
  );
}

function Data12() {
  return (
    <div className="relative shrink-0 w-[357.47px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e293b] text-[16px] w-[216px]">
          <p className="leading-[normal]">REC Limited</p>
        </div>
      </div>
    </div>
  );
}

function Data13() {
  return (
    <div className="relative shrink-0 w-[239.69px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Medium',sans-serif] font-medium h-[19px] justify-center leading-[0] relative shrink-0 text-[#64748b] text-[16px] w-[114.77px]">
          <p className="leading-[normal]">Corporate Debt</p>
        </div>
      </div>
    </div>
  );
}

function Data14() {
  return (
    <div className="relative shrink-0 w-[131.5px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[20px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[19px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[44px]">
          <p className="leading-[normal]">5.2%</p>
        </div>
      </div>
    </div>
  );
}

function Row5() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-solid border-t inset-0 pointer-events-none" />
      <Data12 />
      <Data13 />
      <Data14 />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="Body">
      <Row1 />
      <Row2 />
      <Row3 />
      <Row4 />
      <Row5 />
    </div>
  );
}

function Table() {
  return (
    <div className="relative shrink-0 w-full" data-name="Table">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <Header />
        <Body />
      </div>
    </div>
  );
}

function TopHoldingsTable() {
  return (
    <div className="bg-white relative rounded-[24px] shrink-0 w-[741px]" data-name="Top Holdings Table">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <HorizontalBorder />
        <Table />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_2px_15px_-3px_rgba(0,0,0,0.07),0px_4px_6px_-2px_rgba(0,0,0,0.02)]" />
    </div>
  );
}

function Heading3() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-full">
          <p className="leading-[28px]">Top Sector Allocation</p>
        </div>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#334155] text-[14px] w-[121.61px]">
        <p className="leading-[20px]">Financial Services</p>
      </div>
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[20px] justify-center leading-[0] relative shrink-0 text-[#2563eb] text-[14px] w-[32.52px]">
        <p className="leading-[20px]">42%</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex h-[20px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container45 />
      <Container46 />
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#f1f5f9] h-[10px] overflow-clip relative rounded-[9999px] shrink-0 w-full" data-name="Background">
      <div className="absolute bg-[#2563eb] inset-[0_58.01%_0_0] rounded-[9999px]" data-name="Background" />
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Container44 />
      <Background />
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#334155] text-[14px] w-[67.22px]">
        <p className="leading-[20px]">Sovereign</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[20px] justify-center leading-[0] relative shrink-0 text-[#1e293b] text-[14px] w-[32.67px]">
        <p className="leading-[20px]">28%</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex h-[20px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container49 />
      <Container50 />
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#f1f5f9] h-[10px] overflow-clip relative rounded-[9999px] shrink-0 w-full" data-name="Background">
      <div className="absolute bg-[#60a5fa] inset-[0_72%_0_0] rounded-[9999px]" data-name="Background" />
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Container48 />
      <Background1 />
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#334155] text-[14px] w-[94.19px]">
        <p className="leading-[20px]">Infrastructure</p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[20px] justify-center leading-[0] relative shrink-0 text-[#1e293b] text-[14px] w-[29.55px]">
        <p className="leading-[20px]">18%</p>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex h-[20px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container53 />
      <Container54 />
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#f1f5f9] h-[10px] overflow-clip relative rounded-[9999px] shrink-0 w-full" data-name="Background">
      <div className="absolute bg-[#93c5fd] inset-[0_82%_0_0] rounded-[9999px]" data-name="Background" />
    </div>
  );
}

function Container51() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Container52 />
      <Background2 />
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#334155] text-[14px] w-[47.67px]">
        <p className="leading-[20px]">Energy</p>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[20px] justify-center leading-[0] relative shrink-0 text-[#1e293b] text-[14px] w-[29.25px]">
        <p className="leading-[20px]">12%</p>
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="content-stretch flex h-[20px] items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container57 />
      <Container58 />
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#f1f5f9] h-[10px] overflow-clip relative rounded-[9999px] shrink-0 w-full" data-name="Background">
      <div className="absolute bg-[#dbeafe] inset-[0_88%_0_0] rounded-[9999px]" data-name="Background" />
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Container">
      <Container56 />
      <Background3 />
    </div>
  );
}

function Container42() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[24px] items-start relative size-full">
        <Container43 />
        <Container47 />
        <Container51 />
        <Container55 />
      </div>
    </div>
  );
}

function SectorAllocation() {
  return (
    <div className="bg-white col-1 justify-self-stretch relative rounded-[24px] row-1 self-start shrink-0" data-name="Sector Allocation">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="content-stretch flex flex-col gap-[32px] items-start pb-[77px] pt-[33px] px-[33px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.33px_0_0] rounded-[24px] shadow-[0px_2px_15px_-3px_rgba(0,0,0,0.07),0px_4px_6px_-2px_rgba(0,0,0,0.02)]" data-name="Sector Allocation:shadow" />
        <Heading3 />
        <Container42 />
      </div>
    </div>
  );
}

function Heading4Margin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[33px] pb-[32px] top-[33px]" data-name="Heading 4:margin">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-[161.06px]">
        <p className="leading-[28px]">Asset Allocation</p>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#475569] text-[12px] w-[57.8px]">
        <p className="leading-[16px]">Corporate</p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="col-1 content-stretch flex gap-[8px] items-center justify-self-start relative row-1 self-start shrink-0" data-name="Container">
      <div className="bg-[#2563eb] rounded-[9999px] shrink-0 size-[10px]" data-name="Background" />
      <Container61 />
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#475569] text-[12px] w-[35.34px]">
        <p className="leading-[16px]">G-Sec</p>
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="col-2 content-stretch flex gap-[8px] items-center justify-self-start pr-[22.46px] relative row-1 self-start shrink-0" data-name="Container">
      <div className="bg-[#93c5fd] rounded-[9999px] shrink-0 size-[10px]" data-name="Background" />
      <Container63 />
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#475569] text-[12px] w-[28.63px]">
        <p className="leading-[16px]">Cash</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="col-1 content-stretch flex gap-[8px] items-center justify-self-start pr-[29.17px] relative row-2 self-start shrink-0" data-name="Container">
      <div className="bg-[#f1f5f9] rounded-[9999px] shrink-0 size-[10px]" data-name="Background" />
      <Container65 />
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#475569] text-[12px] w-[39.31px]">
        <p className="leading-[16px]">Others</p>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="col-2 content-stretch flex gap-[8px] items-center justify-self-start pr-[18.49px] relative row-2 self-start shrink-0" data-name="Container">
      <div className="bg-[#dbeafe] rounded-[9999px] shrink-0 size-[10px]" data-name="Background" />
      <Container67 />
    </div>
  );
}

function Container59() {
  return (
    <div className="gap-x-[32px] gap-y-[12px] grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[__16px_16px] inline-grid relative shrink-0" data-name="Container">
      <Container60 />
      <Container62 />
      <Container64 />
      <Container66 />
    </div>
  );
}

function Margin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[94.86px] pt-[32px] top-[285px]" data-name="Margin">
      <Container59 />
    </div>
  );
}

function Svg5() {
  return (
    <div className="relative size-[192px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 192 192">
        <g id="SVG">
          <path d={svgPaths.p37383800} id="Vector" stroke="var(--stroke-0, #F1F5F9)" strokeWidth="18" />
          <path d={svgPaths.p37383800} id="Vector_2" stroke="var(--stroke-0, #2563EB)" strokeLinecap="round" strokeWidth="18" />
          <path d={svgPaths.p37383800} id="Vector_3" stroke="var(--stroke-0, #93C5FD)" strokeLinecap="round" strokeWidth="18" />
        </g>
      </svg>
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] text-center tracking-[1px] uppercase w-[87.67px]">
        <p className="leading-[15px]">Fixed Income</p>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[30px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[30px] text-center w-[98.47px]">
        <p className="leading-[30px]">72.4%</p>
      </div>
    </div>
  );
}

function Margin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[4px] relative shrink-0" data-name="Margin">
      <Container71 />
    </div>
  );
}

function Container69() {
  return (
    <div className="absolute content-stretch flex flex-col inset-0 items-center justify-center" data-name="Container">
      <Container70 />
      <Margin1 />
    </div>
  );
}

function Container68() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex items-center justify-center left-[calc(50%+0.15px)] size-[192px] top-[93px]" data-name="Container">
      <div className="flex items-center justify-center relative shrink-0 size-[192px]" style={{ "--transform-inner-width": "1185", "--transform-inner-height": "22" } as React.CSSProperties}>
        <div className="-rotate-90 flex-none">
          <Svg5 />
        </div>
      </div>
      <Container69 />
    </div>
  );
}

function AssetAllocationDonut() {
  return (
    <div className="bg-white col-2 h-[394px] justify-self-stretch relative rounded-[24px] row-1 shrink-0" data-name="Asset Allocation Donut">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.33px_0_0] rounded-[24px] shadow-[0px_2px_15px_-3px_rgba(0,0,0,0.07),0px_4px_6px_-2px_rgba(0,0,0,0.02)]" data-name="Asset Allocation Donut:shadow" />
      <Heading4Margin />
      <Margin />
      <Container68 />
    </div>
  );
}

function Container41() {
  return (
    <div className="gap-x-[40px] gap-y-[40px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_394px] relative shrink-0 w-[742px]" data-name="Container">
      <SectorAllocation />
      <AssetAllocationDonut />
    </div>
  );
}

function Heading4() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[18px] w-full">
          <p className="leading-[28px]">Credit Rating</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder1() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[25px] pt-[24px] px-[32px] relative size-full">
        <Heading4 />
      </div>
    </div>
  );
}

function Data15() {
  return (
    <div className="content-stretch flex flex-col items-start px-[32px] py-[16px] relative shrink-0 w-[221.02px]" data-name="Data">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#334155] text-[14px] w-[108.36px]">
        <p className="leading-[20px]">AAA / SOV / A1+</p>
      </div>
    </div>
  );
}

function Data16() {
  return (
    <div className="content-stretch flex flex-col items-end pb-[17px] pt-[16.5px] px-[32px] relative shrink-0 w-[150.31px]" data-name="Data">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[19px] justify-center leading-[0] relative shrink-0 text-[#2563eb] text-[16px] text-right w-[53.2px]">
        <p className="leading-[normal]">82.4%</p>
      </div>
    </div>
  );
}

function Row6() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <Data15 />
      <Data16 />
    </div>
  );
}

function Data17() {
  return (
    <div className="relative shrink-0 w-[221.02px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[16.5px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#334155] text-[14px] w-[98.38px]">
          <p className="leading-[20px]">AA+ / AA / AA-</p>
        </div>
      </div>
    </div>
  );
}

function Data18() {
  return (
    <div className="relative shrink-0 w-[150.31px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end px-[32px] py-[17px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[19px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[16px] text-right w-[49.61px]">
          <p className="leading-[normal]">14.2%</p>
        </div>
      </div>
    </div>
  );
}

function Row7() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-solid border-t inset-0 pointer-events-none" />
      <Data17 />
      <Data18 />
    </div>
  );
}

function Data19() {
  return (
    <div className="relative shrink-0 w-[221.02px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[16px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#334155] text-[14px] w-[68.3px]">
          <p className="leading-[20px]">{`A & Below`}</p>
        </div>
      </div>
    </div>
  );
}

function Data20() {
  return (
    <div className="relative shrink-0 w-[150.31px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[16.5px] pt-[17px] px-[32px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[19px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[16px] text-right w-[42.55px]">
          <p className="leading-[normal]">3.4%</p>
        </div>
      </div>
    </div>
  );
}

function Row8() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-solid border-t inset-0 pointer-events-none" />
      <Data19 />
      <Data20 />
    </div>
  );
}

function TableBody() {
  return (
    <div className="relative shrink-0 w-full" data-name="Table → Body">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px relative size-full">
        <Row6 />
        <Row7 />
        <Row8 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white col-1 justify-self-stretch relative rounded-[24px] row-1 self-start shrink-0" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <HorizontalBorder1 />
        <TableBody />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_2px_15px_-3px_rgba(0,0,0,0.07),0px_4px_6px_-2px_rgba(0,0,0,0.02)]" />
    </div>
  );
}

function Heading5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[18px] w-full">
          <p className="leading-[28px]">Instrument Breakup</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[25px] pt-[24px] px-[32px] relative size-full">
        <Heading5 />
      </div>
    </div>
  );
}

function Data21() {
  return (
    <div className="content-stretch flex flex-col items-start mr-[-0.01px] px-[32px] py-[16px] relative shrink-0 w-[228.16px]" data-name="Data">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#334155] text-[14px] w-[78.11px]">
        <p className="leading-[20px]">Debentures</p>
      </div>
    </div>
  );
}

function Data22() {
  return (
    <div className="content-stretch flex flex-col items-end mr-[-0.01px] pb-[17px] pt-[16.5px] px-[32px] relative shrink-0 w-[143.17px]" data-name="Data">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[19px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[16px] text-right w-[53.52px]">
        <p className="leading-[normal]">48.2%</p>
      </div>
    </div>
  );
}

function Row9() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pr-[0.01px] relative shrink-0 w-full" data-name="Row">
      <Data21 />
      <Data22 />
    </div>
  );
}

function Data23() {
  return (
    <div className="mr-[-0.01px] relative shrink-0 w-[228.16px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[16.5px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#334155] text-[14px] w-[92.28px]">
          <p className="leading-[20px]">Treasury Bills</p>
        </div>
      </div>
    </div>
  );
}

function Data24() {
  return (
    <div className="mr-[-0.01px] relative shrink-0 w-[143.17px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end px-[32px] py-[17px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[19px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[16px] text-right w-[53.42px]">
          <p className="leading-[normal]">24.5%</p>
        </div>
      </div>
    </div>
  );
}

function Row10() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pr-[0.01px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-solid border-t inset-0 pointer-events-none" />
      <Data23 />
      <Data24 />
    </div>
  );
}

function Data25() {
  return (
    <div className="mr-[-0.01px] relative shrink-0 w-[228.16px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-[32px] py-[16px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[20px] justify-center leading-[0] relative shrink-0 text-[#334155] text-[14px] w-[123.3px]">
          <p className="leading-[20px]">Commercial Paper</p>
        </div>
      </div>
    </div>
  );
}

function Data26() {
  return (
    <div className="mr-[-0.01px] relative shrink-0 w-[143.17px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[16.5px] pt-[17px] px-[32px] relative size-full">
        <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[19px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[16px] text-right w-[51.05px]">
          <p className="leading-[normal]">27.3%</p>
        </div>
      </div>
    </div>
  );
}

function Row11() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pr-[0.01px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-solid border-t inset-0 pointer-events-none" />
      <Data25 />
      <Data26 />
    </div>
  );
}

function TableBody1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Table → Body">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-px relative size-full">
        <Row9 />
        <Row10 />
        <Row11 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-white col-2 justify-self-stretch relative rounded-[24px] row-1 self-start shrink-0" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <HorizontalBorder2 />
        <TableBody1 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_2px_15px_-3px_rgba(0,0,0,0.07),0px_4px_6px_-2px_rgba(0,0,0,0.02)]" />
    </div>
  );
}

function CreditInstruments() {
  return (
    <div className="gap-x-[40px] gap-y-[40px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_237px] relative shrink-0 w-[742px]" data-name="Credit & Instruments">
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
    </div>
  );
}

function MainContentAreaLeft() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] h-[1487px] items-start left-[60px] pb-[334.34px] right-[532px] top-[691px]" data-name="Main Content Area (Left 2/3)">
      <TopHoldingsTable />
      <Container41 />
      <CreditInstruments />
    </div>
  );
}

function Container72() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p4c2b800} fill="url(#paint0_linear_4_4973)" id="Icon" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_4973" x1="0" x2="18" y1="9" y2="9">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex gap-[11.99px] items-center relative shrink-0 w-full" data-name="Heading 4">
      <Container72 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-white w-[143.66px]">
        <p className="leading-[28px]">Portfolio Stats</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="relative shrink-0 w-[163px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] w-[158px]">
          <p className="leading-[20px]">Avg. Maturity</p>
        </div>
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[95.61px]">
          <p className="leading-[28px]">4.24 Years</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder3() {
  return (
    <div className="content-stretch flex items-center justify-between pb-[17px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container74 />
      <Container75 />
    </div>
  );
}

function Container76() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] w-[153px]">
          <p className="leading-[20px]">Modified Duration</p>
        </div>
      </div>
    </div>
  );
}

function Container77() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[91.7px]">
          <p className="leading-[28px]">3.18 Years</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder4() {
  return (
    <div className="content-stretch flex items-center justify-between pb-[17px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container76 />
      <Container77 />
    </div>
  );
}

function Container78() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] w-[170px]">
          <p className="leading-[20px]">Macaulay Duration</p>
        </div>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[95.78px]">
          <p className="leading-[28px]">3.32 Years</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder5() {
  return (
    <div className="content-stretch flex items-center justify-between pb-[17px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[rgba(255,255,255,0.1)] border-b border-solid inset-0 pointer-events-none" />
      <Container78 />
      <Container79 />
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-[rgba(255,255,255,0.6)] w-[139px]">
        <p className="leading-[20px]">Expense Ratio</p>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-[68px]">
        <p className="leading-[28px]">0.35%</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex items-center justify-between relative shrink-0 w-full" data-name="Container">
      <Container81 />
      <Container82 />
    </div>
  );
}

function Container73() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start pb-[8px] relative shrink-0 w-full" data-name="Container">
      <HorizontalBorder3 />
      <HorizontalBorder4 />
      <HorizontalBorder5 />
      <Container80 />
    </div>
  );
}

function Container83() {
  return (
    <div className="relative shrink-0 size-[12px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12 12">
        <g id="Container">
          <path d={svgPaths.p38806900} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-gradient-to-r content-stretch flex from-[#1e40af] gap-[8px] items-center justify-center py-[16px] relative rounded-[16px] shrink-0 to-[#f97316] w-full" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.34px_0_0] rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(37,99,235,0.3),0px_8px_10px_-6px_rgba(37,99,235,0.3)]" data-name="Button:shadow" />
      <Container83 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white tracking-[1.8px] uppercase w-[180.77px]">
        <p className="leading-[16px]">Download Factsheet</p>
      </div>
    </div>
  );
}

function KeyStatsCard() {
  return (
    <div className="bg-[#0f172a] relative rounded-[40px] shadow-[0px_25px_50px_-12px_rgba(15,23,42,0.2)] shrink-0 w-full" data-name="Key Stats Card">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col gap-[32px] items-start p-[32px] relative size-full">
          <div className="absolute bg-[rgba(37,99,235,0.1)] blur-[32px] right-[-48.34px] rounded-[9999px] size-[192px] top-[-48px]" data-name="Overlay+Blur" />
          <Heading6 />
          <Container73 />
          <Button1 />
        </div>
      </div>
    </div>
  );
}

function Heading7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 4">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-full">
          <p className="leading-[28px]">Maturity Profile</p>
        </div>
      </div>
    </div>
  );
}

function Background5() {
  return (
    <div className="absolute bg-[#0f172a] content-stretch flex flex-col items-start left-[11.93%] opacity-0 px-[8px] py-[4px] right-[11.97%] rounded-[8px] top-[-32px]" data-name="Background">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] relative shrink-0 text-[10px] text-white w-[23.49px]">
        <p className="leading-[15px]">25%</p>
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#dbeafe] flex-[1_0_0] h-[48px] min-w-px relative rounded-tl-[12px] rounded-tr-[12px]" data-name="Background">
      <Background5 />
    </div>
  );
}

function Background7() {
  return (
    <div className="absolute bg-[#0f172a] content-stretch flex flex-col items-start left-[7.86%] px-[10px] py-[6px] right-[7.9%] rounded-[8px] top-[-40px]" data-name="Background">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-0 rounded-[8px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Overlay+Shadow" />
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] relative shrink-0 text-[10px] text-white w-[23.71px]">
        <p className="leading-[15px]">85%</p>
      </div>
    </div>
  );
}

function Background6() {
  return (
    <div className="bg-[#2563eb] flex-[1_0_0] h-[163.19px] min-w-px relative rounded-tl-[12px] rounded-tr-[12px]" data-name="Background">
      <Background7 />
    </div>
  );
}

function Container84() {
  return (
    <div className="h-[176px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-end justify-between relative size-full">
        <Background4 />
        <div className="bg-[#93c5fd] flex-[1_0_0] h-[86.39px] min-w-px rounded-tl-[12px] rounded-tr-[12px]" data-name="Background" />
        <Background6 />
        <div className="bg-[#3b82f6] flex-[1_0_0] h-[115.19px] min-w-px rounded-tl-[12px] rounded-tr-[12px]" data-name="Background" />
        <div className="bg-[#bfdbfe] flex-[1_0_0] h-[28.8px] min-w-px rounded-tl-[12px] rounded-tr-[12px]" data-name="Background" />
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-[20.77px]">
        <p className="leading-[15px]">{`<1Y`}</p>
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-[26.73px]">
        <p className="leading-[15px]">1-3Y</p>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-[29.33px]">
        <p className="leading-[15px]">3-5Y</p>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-[27.73px]">
        <p className="leading-[15px]">5-7Y</p>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[10px] tracking-[1px] uppercase w-[22.91px]">
        <p className="leading-[15px]">7Y+</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between px-[4px] relative size-full">
        <Container86 />
        <Container87 />
        <Container88 />
        <Container89 />
        <Container90 />
      </div>
    </div>
  );
}

function MaturityProfileBarChart() {
  return (
    <div className="bg-white h-[389px] relative rounded-[24px] shrink-0 w-full" data-name="Maturity Profile Bar Chart">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="content-stretch flex flex-col gap-[40px] items-start p-[33px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.34px_0_0] rounded-[24px] shadow-[0px_2px_15px_-3px_rgba(0,0,0,0.07),0px_4px_6px_-2px_rgba(0,0,0,0.02)]" data-name="Maturity Profile Bar Chart:shadow" />
        <Heading7 />
        <Container84 />
        <Container85 />
      </div>
    </div>
  );
}

function Heading8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-[167.91px]">
        <p className="leading-[28px]">Investment Style</p>
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="relative shrink-0 size-[20px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Container">
          <path d={svgPaths.p6c8ea80} fill="var(--fill-0, #CBD5E1)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container91() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[33px] right-[32.66px] top-[33px]" data-name="Container">
      <Heading8 />
      <Container92 />
    </div>
  );
}

function Background8() {
  return (
    <div className="bg-[#2563eb] relative rounded-[8198.631px] shrink-0 size-[13.119px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <div className="-translate-x-1/2 -translate-y-1/2 absolute bg-[rgba(255,255,255,0)] left-1/2 rounded-[8198.631px] shadow-[0px_8.199px_12.299px_-2.46px_rgba(37,99,235,0.4),0px_3.28px_4.92px_-3.28px_rgba(37,99,235,0.4)] size-[13.119px] top-1/2" data-name="Overlay+Shadow" />
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[#c8e3ff] col-2 h-[84.003px] justify-self-stretch relative rounded-[6.56px] row-2 shrink-0" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border-[0.82px] border-[rgba(37,99,235,0.2)] border-solid inset-0 pointer-events-none rounded-[6.56px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center p-[0.82px] relative size-full">
        <Background8 />
      </div>
    </div>
  );
}

function Border() {
  return (
    <div className="absolute aspect-square gap-x-[6.55959939956665px] gap-y-[6.55959939956665px] grid grid-cols-[repeat(3,minmax(0,1fr))] grid-rows-[___69.23px_84.01px_69.25px] left-[33px] p-[8.2px] right-[88px] rounded-[13.119px] top-[107px]" data-name="Border">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-[1.64px] border-solid inset-0 pointer-events-none rounded-[13.119px]" />
      <div className="bg-[#c8e3ff] col-1 h-[69.236px] justify-self-stretch rounded-[6.56px] row-1 shrink-0" data-name="Background" />
      <div className="bg-[#c8e3ff] col-2 h-[69.236px] justify-self-stretch rounded-[6.56px] row-1 shrink-0" data-name="Background" />
      <div className="bg-[#c8e3ff] col-3 h-[69.236px] justify-self-stretch rounded-[6.56px] row-1 shrink-0" data-name="Background" />
      <div className="bg-[#c8e3ff] col-1 h-[84.003px] justify-self-stretch rounded-[6.56px] row-2 shrink-0" data-name="Background" />
      <OverlayBorder1 />
      <div className="bg-[#c8e3ff] col-3 h-[84.003px] justify-self-stretch rounded-[6.56px] row-2 shrink-0" data-name="Background" />
      <div className="bg-[#c8e3ff] col-1 h-[69.244px] justify-self-stretch rounded-[6.56px] row-3 shrink-0" data-name="Background" />
      <div className="bg-[#c8e3ff] col-2 h-[69.244px] justify-self-stretch rounded-[6.56px] row-3 shrink-0" data-name="Background" />
      <div className="bg-[#c8e3ff] col-3 h-[69.244px] justify-self-stretch rounded-[6.56px] row-3 shrink-0" data-name="Background" />
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[39px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[13px] text-center w-[252.58px]">
        <p className="leading-[19.5px]">{`Moderate Interest Rate & Low Credit Risk Profile`}</p>
      </div>
    </div>
  );
}

function Background9() {
  return (
    <div className="absolute bg-[#f8fafc] content-stretch flex flex-col items-start left-[33px] p-[16px] right-[32.66px] rounded-[16px] top-[416px]" data-name="Background">
      <Container93 />
    </div>
  );
}

function StyleBoxGrid() {
  return (
    <div className="bg-white h-[520px] relative rounded-[24px] shrink-0 w-full" data-name="Style Box (Grid)">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.34px_-0.34px_0] rounded-[24px] shadow-[0px_2px_15px_-3px_rgba(0,0,0,0.07),0px_4px_6px_-2px_rgba(0,0,0,0.02)]" data-name="Style Box (Grid):shadow" />
      <Container91 />
      <Border />
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] left-[80.15px] text-[#94a3b8] text-[10px] text-center top-[380.5px] tracking-[1px] uppercase w-[62.3px]">
        <p className="leading-[15px]">Long</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] left-[293px] text-[#94a3b8] text-[10px] top-[149.5px] tracking-[1px] uppercase w-[62.3px]">
        <p className="leading-[15px]">High</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] left-[293px] text-[#94a3b8] text-[10px] top-[240.5px] tracking-[1px] uppercase w-[62.3px]">
        <p className="leading-[15px]">Medium</p>
      </div>
      <div className="-translate-y-1/2 absolute flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] left-[293px] text-[#94a3b8] text-[10px] top-[315.5px] tracking-[1px] uppercase w-[62.3px]">
        <p className="leading-[15px]">Low</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] left-[159.15px] text-[#94a3b8] text-[10px] text-center top-[380.5px] tracking-[1px] uppercase w-[62.3px]">
        <p className="leading-[15px]">Mid</p>
      </div>
      <div className="-translate-x-1/2 -translate-y-1/2 absolute flex flex-col font-['Public_Sans:Black',sans-serif] font-black h-[15px] justify-center leading-[0] left-[238.15px] text-[#94a3b8] text-[10px] text-center top-[380.5px] tracking-[1px] uppercase w-[62.3px]">
        <p className="leading-[15px]">Short</p>
      </div>
      <Background9 />
    </div>
  );
}

function SidebarRight() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[40px] h-[1436px] items-start left-[843px] right-[64px] top-[687px]" data-name="Sidebar (Right 1/3)">
      <KeyStatsCard />
      <MaturityProfileBarChart />
      <StyleBoxGrid />
    </div>
  );
}

function Component() {
  return (
    <div className="-translate-x-1/2 absolute h-[2337px] left-1/2 overflow-clip top-0 w-[1280px]" style={{ backgroundImage: "linear-gradient(76.9707deg, rgb(255, 255, 255) 22.598%, rgb(225, 237, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="1">
      <Frame1 />
      <TopUtilityBar />
      <Frame2 />
      <Container9 />
      <GrommetIconsFormNext />
      <SectionSelectionForm />
      <SpecificFundInsightBar />
      <MainContentAreaLeft />
      <SidebarRight />
    </div>
  );
}

function Container97() {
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

function Container98() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[384px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] w-full">
        <p className="leading-[26px] mb-0">{`Bluechip Corporate Investment Centre Private Limited is one of India's largest and most respected financial product distributors.`}</p>
        <p className="leading-[26px]">Serving millions since 1989.</p>
      </div>
    </div>
  );
}

function Svg6() {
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
      <Svg6 />
    </div>
  );
}

function Svg7() {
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
      <Svg7 />
    </div>
  );
}

function Svg8() {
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
      <Svg8 />
    </div>
  );
}

function Container99() {
  return (
    <div className="content-stretch flex gap-[16px] items-start pt-[8px] relative shrink-0 w-full" data-name="Container">
      <Link3 />
      <Link4 />
      <Link5 />
    </div>
  );
}

function Container96() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[373.33px]" data-name="Container">
      <Container97 />
      <Container98 />
      <Container99 />
    </div>
  );
}

function Heading9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white tracking-[0.4px] w-full">
        <p className="leading-[24px]">Company</p>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">About Us</p>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">Mutual Funds</p>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">{`FD & Bonds `}</p>
      </div>
    </div>
  );
}

function Item3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">Equity</p>
      </div>
    </div>
  );
}

function Item4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">Careers</p>
      </div>
    </div>
  );
}

function Item5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">Branch Locator</p>
      </div>
    </div>
  );
}

function List() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="List">
      <Item />
      <Item1 />
      <Item2 />
      <Item3 />
      <Item4 />
      <Item5 />
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[119px]" data-name="Container">
      <Heading9 />
      <List />
    </div>
  );
}

function Heading10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white tracking-[0.4px] w-full">
        <p className="leading-[24px]">Useful Links</p>
      </div>
    </div>
  );
}

function Item6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">NSE</p>
      </div>
    </div>
  );
}

function Item7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">BSE</p>
      </div>
    </div>
  );
}

function Item8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">CDSL</p>
      </div>
    </div>
  );
}

function Item9() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">NCDEX</p>
      </div>
    </div>
  );
}

function Item10() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">MCX</p>
      </div>
    </div>
  );
}

function List1() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="List">
      <Item6 />
      <Item7 />
      <Item8 />
      <Item9 />
      <Item10 />
    </div>
  );
}

function Container101() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[119px]" data-name="Container">
      <Heading10 />
      <List1 />
    </div>
  );
}

function Heading11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white tracking-[0.4px] w-full">
        <p className="leading-[24px]">Useful Links</p>
      </div>
    </div>
  );
}

function Item11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">SEBI</p>
      </div>
    </div>
  );
}

function Item12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">RBI</p>
      </div>
    </div>
  );
}

function Item13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">RIDA</p>
      </div>
    </div>
  );
}

function Item14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Item">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[16px] w-full">
        <p className="leading-[24px]">AMFI</p>
      </div>
    </div>
  );
}

function List2() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="List">
      <Item11 />
      <Item12 />
      <Item13 />
      <Item14 />
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[119px]" data-name="Container">
      <Heading11 />
      <List2 />
    </div>
  );
}

function Heading12() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white tracking-[0.4px] w-full">
        <p className="leading-[24px]">Contact Us</p>
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="content-stretch flex flex-col h-[51px] items-start justify-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[40px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[248px]">
        <p className="leading-[20px]">101, 1st Floor, Majithia Chambers, Abdul Razzak Allana Marg, Fort, Mumbai Mumbai City MH IN 400001.</p>
      </div>
    </div>
  );
}

function Item15() {
  return (
    <div className="content-stretch flex gap-[12px] h-[53px] items-start relative shrink-0 w-full" data-name="Item">
      <div className="h-[16.377px] relative shrink-0 w-[13.359px]" data-name="Icon">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.3594 16.377">
          <path d={svgPaths.p34411a80} fill="var(--fill-0, #105CAB)" id="Icon" />
        </svg>
      </div>
      <Container104 />
    </div>
  );
}

function Container105() {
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

function Container106() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[157px]">
        <p className="leading-[20px]">+1 (800) 555-INVEST</p>
      </div>
    </div>
  );
}

function Item16() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Item">
      <Container105 />
      <Container106 />
    </div>
  );
}

function Container107() {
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

function Container108() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[158.69px]">
        <p className="leading-[20px]">support@bluechip.com</p>
      </div>
    </div>
  );
}

function Item17() {
  return (
    <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-name="Item">
      <Container107 />
      <Container108 />
    </div>
  );
}

function Container109() {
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

function Item18() {
  return (
    <div className="content-stretch flex items-center relative shrink-0 w-full" data-name="Item">
      <Container109 />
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

function Container110() {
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

function Container111() {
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
          <Container111 />
        </div>
      </div>
    </div>
  );
}

function Container112() {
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

function Button2() {
  return (
    <div className="bg-[#105cab] content-stretch flex flex-col h-[44px] items-center justify-center px-[16px] py-[8px] relative rounded-br-[6px] rounded-tr-[6px] shrink-0" data-name="Button">
      <Container112 />
    </div>
  );
}

function Form() {
  return (
    <div className="relative shrink-0 w-full" data-name="Form">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Input />
        <Button2 />
      </div>
    </div>
  );
}

function HorizontalBorder6() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pt-[41px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#1e293b] border-solid border-t inset-0 pointer-events-none" />
      <Container110 />
      <Form />
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[268px]" data-name="Container">
      <Heading12 />
      <List3 />
      <HorizontalBorder6 />
    </div>
  );
}

function Container95() {
  return (
    <div className="absolute content-stretch flex gap-[48px] h-[351px] items-start justify-center left-[32px] right-[32px] top-0" data-name="Container">
      <Container96 />
      <Container100 />
      <Container101 />
      <Container102 />
      <Container103 />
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

function Container113() {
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

function Container114() {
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

function HorizontalBorder7() {
  return (
    <div className="absolute content-stretch flex items-center justify-between left-[32px] pt-[33px] right-[32px] top-[397px]" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#1e293b] border-solid border-t inset-0 pointer-events-none" />
      <Container113 />
      <Container114 />
    </div>
  );
}

function Container115() {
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

function OverlayBorder2() {
  return (
    <div className="absolute bg-[rgba(15,23,42,0.5)] content-stretch flex flex-col h-[56px] items-start left-[32px] p-[17px] right-[32px] rounded-[8px] top-[476px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border border-[rgba(30,41,59,0.5)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <Container115 />
    </div>
  );
}

function Container94() {
  return (
    <div className="h-[532.25px] max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container95 />
        <HorizontalBorder7 />
        <OverlayBorder2 />
      </div>
    </div>
  );
}

function Component1() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#0b1120] bottom-[-0.25px] content-stretch flex flex-col items-start left-1/2 pb-[32px] pt-[65px] w-[1280px]" data-name="13">
      <div aria-hidden="true" className="absolute border-[rgba(30,58,138,0.5)] border-solid border-t inset-0 pointer-events-none" />
      <Container94 />
    </div>
  );
}

function Container118() {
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

function Container119() {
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

function Container120() {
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
          <Container118 />
          <Container119 />
          <Container120 />
        </div>
      </div>
    </div>
  );
}

function Container121() {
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

function Container122() {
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

function Container123() {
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
          <Container121 />
          <Container122 />
          <Container123 />
        </div>
      </div>
    </div>
  );
}

function Container124() {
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

function Container125() {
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

function Container126() {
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
          <Container124 />
          <Container125 />
          <Container126 />
        </div>
      </div>
    </div>
  );
}

function Container127() {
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

function Container128() {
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

function Container129() {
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
          <Container127 />
          <Container128 />
          <Container129 />
        </div>
      </div>
    </div>
  );
}

function Container130() {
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

function Container131() {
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

function Container132() {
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
          <Container130 />
          <Container131 />
          <Container132 />
        </div>
      </div>
    </div>
  );
}

function Container133() {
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

function Container134() {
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

function Container135() {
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
          <Container133 />
          <Container134 />
          <Container135 />
        </div>
      </div>
    </div>
  );
}

function Container136() {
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

function Container137() {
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

function Container138() {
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
          <Container136 />
          <Container137 />
          <Container138 />
        </div>
      </div>
    </div>
  );
}

function Container139() {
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

function Container140() {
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

function Container141() {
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
          <Container139 />
          <Container140 />
          <Container141 />
        </div>
      </div>
    </div>
  );
}

function Container142() {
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

function Container143() {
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

function Container144() {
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
          <Container142 />
          <Container143 />
          <Container144 />
        </div>
      </div>
    </div>
  );
}

function Container145() {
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

function Container146() {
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

function Container147() {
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
          <Container145 />
          <Container146 />
          <Container147 />
        </div>
      </div>
    </div>
  );
}

function Container148() {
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

function Container149() {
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

function Container150() {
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
          <Container148 />
          <Container149 />
          <Container150 />
        </div>
      </div>
    </div>
  );
}

function Container151() {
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

function Container152() {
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

function Container153() {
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
          <Container151 />
          <Container152 />
          <Container153 />
        </div>
      </div>
    </div>
  );
}

function Container117() {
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

function Container116() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip px-[2px] py-[8px] right-0 top-[112px]" data-name="Container">
      <Container117 />
    </div>
  );
}

export default function Portfolio() {
  return (
    <div className="bg-white relative size-full" data-name="portfolio">
      <Component />
      <Component1 />
      <Container116 />
    </div>
  );
}
