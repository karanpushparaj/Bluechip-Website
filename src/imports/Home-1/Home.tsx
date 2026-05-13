import svgPaths from "./svg-p5u0g1j5g1";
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
      <div className="absolute bg-[#0f172a] h-[2px] left-[327px] rounded-[8px] top-[53px] w-[50px]" />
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

function Heading1Margin() {
  return (
    <div className="absolute content-stretch flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] items-start leading-[0] left-[96px] not-italic pb-[24px] right-[544px] text-[54px] top-[292px]" data-name="Heading 1:margin">
      <div className="bg-clip-text bg-gradient-to-r flex flex-col from-[#105cab] from-[29.81%] justify-center relative shrink-0 text-[transparent] to-[#f47734] w-[285px]">
        <p className="leading-[normal]">Bluechip</p>
      </div>
      <div className="flex flex-col justify-center relative shrink-0 text-[#0f172a] tracking-[-1.5px] w-[514px]">
        <p className="leading-[60px] mb-0">{`36 Years of Trust &`}</p>
        <p className="leading-[60px]">Excellence.</p>
      </div>
    </div>
  );
}

function Container9() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[576px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[18px] w-full">
        <p className="leading-[28px] mb-0">{`Invest in your future with India's most trusted financial distributor.`}</p>
        <p className="leading-[28px] mb-0">Access curated Mutual Funds, Corporate FDs, and Government</p>
        <p className="leading-[28px]">Bonds with expert guidance.</p>
      </div>
    </div>
  );
}

function Margin() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-[96px] max-w-[576px] pb-[32px] right-[608px] top-[504px]" data-name="Margin">
      <Container9 />
    </div>
  );
}

function Container11() {
  return (
    <div className="h-[15px] relative shrink-0 w-[30px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 30 15">
        <g id="Container">
          <path d={svgPaths.p1d03b200} fill="var(--fill-0, #0D3068)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#eff6ff] relative rounded-[9999px] shrink-0 size-[48px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container11 />
      </div>
    </div>
  );
}

function Container13() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-[44.66px]">
        <p className="leading-[28px]">5M+</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] uppercase w-[98.38px]">
        <p className="leading-[16px]">Active Clients</p>
      </div>
    </div>
  );
}

function Container12() {
  return (
    <div className="relative shrink-0 w-[98.38px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container13 />
        <Container14 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow() {
  return (
    <div className="bg-white relative rounded-[12px] self-stretch shrink-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_40px_0px_rgba(37,119,250,0.2)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[17px] relative size-full">
          <Background />
          <Container12 />
        </div>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 size-[25px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 25 25">
        <g id="Container">
          <path d={svgPaths.p34a70300} fill="var(--fill-0, #F97316)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#fff7ed] relative rounded-[9999px] shrink-0 size-[48px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center relative size-full">
        <Container15 />
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-[53px]">
        <p className="leading-[28px]">500+</p>
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[12px] uppercase w-[130.27px]">
        <p className="leading-[16px]">Branches PAN India</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="relative shrink-0 w-[130.27px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container17 />
        <Container18 />
      </div>
    </div>
  );
}

function BackgroundBorderShadow1() {
  return (
    <div className="bg-white relative rounded-[12px] self-stretch shrink-0" data-name="Background+Border+Shadow">
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_1px_40px_0px_rgba(37,119,250,0.2)]" />
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[12px] items-center p-[17px] relative size-full">
          <Background1 />
          <Container16 />
        </div>
      </div>
    </div>
  );
}

function Container10() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex gap-[16px] h-[82px] items-start left-[96px] right-[544px] top-[calc(50%+245px)]" data-name="Container">
      <BackgroundBorderShadow />
      <BackgroundBorderShadow1 />
    </div>
  );
}

function Container19() {
  return (
    <div className="h-[12.25px] relative shrink-0 w-[12.833px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 12.25">
        <g id="Container">
          <path d={svgPaths.p26f9d500} fill="var(--fill-0, #105CAB)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Overlay() {
  return (
    <div className="absolute bg-[rgba(16,92,171,0.1)] content-stretch flex gap-[8px] items-center left-[96px] px-[16px] py-[8px] rounded-[9999px] top-[240px]" data-name="Overlay">
      <Container19 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e40af] text-[14px] w-[127px]">
        <p className="leading-[20px]">ESTABLISHED 1989</p>
      </div>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[96px] top-[240px]">
      <Heading1Margin />
      <Margin />
      <Container10 />
      <Overlay />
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

function Container21() {
  return (
    <div className="relative shrink-0 size-[15.729px]" data-name="Container">
      <div className="absolute inset-[0_-14.43%_-14.43%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
          <g id="Container">
            <path d={svgPaths.p30837e80} fill="var(--fill-0, #0D3068)" id="Icon" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="content-stretch flex gap-[6.991px] items-center relative shrink-0" data-name="Heading 2">
      <Container21 />
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[17.477px] w-[149px]">
        <p className="leading-[24.468px]">Market Snapshot</p>
      </div>
    </div>
  );
}

function Button() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center px-[13.982px] py-[5.243px] relative rounded-[6.991px] shrink-0" style={{ backgroundImage: "linear-gradient(149.166deg, rgb(16, 92, 171) 0%, rgb(30, 27, 75) 100%)" }} data-name="Button">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[13.982px] justify-center leading-[0] not-italic relative shrink-0 text-[10.486px] text-center text-white w-[47.94px]">
        <p className="leading-[13.982px]">NIFTY 50</p>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-center justify-center px-[13.982px] py-[5.243px] relative rounded-[6.991px] shrink-0" data-name="Button">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[13.982px] justify-center leading-[0] not-italic relative shrink-0 text-[#475569] text-[10.486px] text-center w-[42.216px]">
        <p className="leading-[13.982px]">SENSEX</p>
      </div>
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex gap-[6.991px] items-start relative shrink-0" data-name="Container">
      <Button />
      <Button1 />
    </div>
  );
}

function Container20() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between relative size-full">
        <Heading1 />
        <Container22 />
      </div>
    </div>
  );
}

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[19.431px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[13.879px] w-[63.441px]">
        <p className="leading-[19.431px]">NIFTY 50</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="h-[22.206px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[22.206px] justify-center leading-[0] left-0 not-italic text-[#94a3b8] text-[8.327px] top-[11.1px] w-[85.453px]">
        <p className="leading-[normal]">As On 16-MAR-2026</p>
      </div>
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col gap-[2.776px] items-start relative shrink-0 w-[63.441px]" data-name="Container">
      <Heading2 />
      <Container27 />
    </div>
  );
}

function Container29() {
  return (
    <div className="relative shrink-0 size-[6.477px]" data-name="Container">
      <div className="absolute inset-[0_-44.1%_-44.1%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
          <g id="Container">
            <path d={svgPaths.p1f49bc80} fill="var(--fill-0, #059669)" id="Icon" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex gap-[6.991px] items-center relative shrink-0" data-name="Container">
      <Container29 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[13.879px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[9.715px] w-[72.462px]">
        <p className="leading-[13.879px]">102.30 (0.44%)</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[5.552px] items-start justify-center relative shrink-0 w-[89.519px]">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[22.206px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16.655px] w-[122.135px]">
        <p className="leading-[22.206px]">23,454.05</p>
      </div>
      <Container28 />
    </div>
  );
}

function Container25() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container26 />
        <Frame3 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[10.409px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[6.939px] w-[23.594px]">
        <p className="leading-[10.409px]">23,500</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[10.409px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[6.939px] w-[23.594px]">
        <p className="leading-[10.409px]">23,450</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[25.676px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[10.409px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[6.939px] w-[23.608px]">
        <p className="leading-[10.409px]">23,400</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[10.409px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[6.939px] w-full">
        <p className="leading-[10.409px]">23,350</p>
      </div>
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[10.409px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[6.939px] w-full">
        <p className="leading-[10.409px]">23,300</p>
      </div>
    </div>
  );
}

function YAxisLabels() {
  return (
    <div className="h-full relative shrink-0" data-name="Y-Axis Labels">
      <div className="content-stretch flex flex-col items-start justify-between pb-[16.655px] pr-[5.552px] relative size-full">
        <Container30 />
        <Container31 />
        <Container32 />
        <Container33 />
        <Container34 />
      </div>
    </div>
  );
}

function GridLines() {
  return (
    <div className="absolute inset-[0.69px_1.31px_0.44px_0.69px]" data-name="Grid Lines">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
        <div className="h-[0.694px] relative shrink-0 w-full" data-name="Horizontal Divider">
          <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t-[0.694px] inset-0 pointer-events-none" />
        </div>
        <div className="h-[0.694px] relative shrink-0 w-full" data-name="Horizontal Divider">
          <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t-[0.694px] inset-0 pointer-events-none" />
        </div>
        <div className="h-[0.694px] relative shrink-0 w-full" data-name="Horizontal Divider">
          <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t-[0.694px] inset-0 pointer-events-none" />
        </div>
        <div className="h-[0.694px] relative shrink-0 w-full" data-name="Horizontal Divider">
          <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t-[0.694px] inset-0 pointer-events-none" />
        </div>
        <div className="h-[0.694px] relative shrink-0 w-full" data-name="Horizontal Divider">
          <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t-[0.694px] inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function TooltipIndicator() {
  return <div className="absolute inset-[-16.32%_30.47%_70%_50.47%]" data-name="Tooltip Indicator" />;
}

function Group11() {
  return (
    <div className="absolute inset-[17.39%_-0.07%_4.31%_0.01%]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 325.255 125.994">
        <g id="Group 12">
          <path d={svgPaths.p1345a500} fill="url(#paint0_linear_2_5446)" id="Vector 2" />
          <g id="Group 10">
            <path d={svgPaths.p170dde80} id="Vector 1" stroke="var(--stroke-0, #22C55E)" strokeWidth="1.29771" />
            <g id="Group 5">
              <circle cx="4.46687" cy="121.526" fill="var(--fill-0, #22C55E)" id="Ellipse 13" r="2.23347" />
              <circle cx="4.46693" cy="121.527" id="Ellipse 14" r="4.14251" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.648853" />
            </g>
            <g id="Group 6">
              <circle cx="84.2755" cy="101.081" fill="var(--fill-0, #22C55E)" id="Ellipse 13_2" r="2.23347" />
              <circle cx="84.2756" cy="101.081" id="Ellipse 14_2" r="4.14251" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.648853" />
            </g>
            <g id="Group 7">
              <circle cx="164.734" cy="70.6094" fill="var(--fill-0, #22C55E)" id="Ellipse 13_3" r="2.23347" />
              <circle cx="164.734" cy="70.6095" id="Ellipse 14_3" r="4.14251" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.648853" />
            </g>
            <g id="Group 8">
              <circle cx="245.191" cy="37.17" fill="var(--fill-0, #22C55E)" id="Ellipse 13_4" r="2.23347" />
              <circle cx="245.191" cy="37.1701" id="Ellipse 14_4" r="4.14251" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.648853" />
            </g>
            <g id="Group 9">
              <circle cx="319.044" cy="4.46682" fill="var(--fill-0, #22C55E)" id="Ellipse 13_5" r="2.23347" />
              <circle cx="319.044" cy="4.46693" id="Ellipse 14_5" r="4.14251" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.648853" />
            </g>
          </g>
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_5446" x1="325.341" x2="325.341" y1="121.513" y2="3.84375">
            <stop stopColor="#BBFFD4" />
            <stop offset="0.95196" stopColor="#D0DFFF" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Container36() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="flex flex-col justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pt-[11.103px] px-[5.552px] relative size-full">
          <TooltipIndicator />
          <Group11 />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f8fafc] flex-[1_0_0] min-h-px relative rounded-[11.103px] w-full z-[2]" data-name="Background+Border">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-[0.694px] relative rounded-[inherit] size-full">
        <GridLines />
        <Container36 />
      </div>
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-[0.694px] border-solid inset-0 pointer-events-none rounded-[11.103px]" />
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[10.409px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[6.939px] w-[19.431px]">
        <p className="leading-[10.409px]">09:15</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[20.818px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[10.409px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[6.939px] w-full">
        <p className="leading-[10.409px]">10:30</p>
      </div>
    </div>
  );
}

function Container39() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[10.409px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[6.939px] w-[18.737px]">
        <p className="leading-[10.409px]">12:00</p>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[10.409px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[6.939px] w-[19.431px]">
        <p className="leading-[10.409px]">13:30</p>
      </div>
    </div>
  );
}

function Container41() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[10.409px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[6.939px] w-[18.737px]">
        <p className="leading-[10.409px]">15:30</p>
      </div>
    </div>
  );
}

function XAxisLabels() {
  return (
    <div className="relative shrink-0 w-full" data-name="X-Axis Labels">
      <div className="content-stretch flex items-start justify-between pl-[5.552px] pr-[5.572px] relative size-full">
        <Container37 />
        <Container38 />
        <Container39 />
        <Container40 />
        <Container41 />
      </div>
    </div>
  );
}

function XAxisLabelsMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[5.552px] relative shrink-0 w-full z-[1]" data-name="X-Axis Labels:margin">
      <XAxisLabels />
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full isolate items-start min-w-px relative" data-name="Container">
      <BackgroundBorder />
      <XAxisLabelsMargin />
    </div>
  );
}

function EnhancedChartVisualization() {
  return (
    <div className="h-[178.267px] relative shrink-0 w-[357.409px]" data-name="Enhanced Chart Visualization">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <YAxisLabels />
        <Container35 />
      </div>
    </div>
  );
}

function ChartArea() {
  return (
    <div className="relative self-stretch shrink-0 w-[373.344px]" data-name="Chart Area">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-r-[0.694px] border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col gap-[16.655px] items-start pl-[16.655px] pr-[17.349px] py-[16.655px] relative size-full">
        <Container25 />
        <EnhancedChartVisualization />
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="bg-white content-stretch flex h-[283.747px] items-start p-[5.552px] relative rounded-[5.552px] shrink-0 w-[378.895px]" data-name="Container">
      <ChartArea />
    </div>
  );
}

function Container23() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container24 />
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-text flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold justify-center leading-[0] not-italic relative shrink-0 text-[10.486px] text-[transparent] uppercase w-full" style={{ backgroundImage: "linear-gradient(174.809deg, rgb(163, 250, 96) 0%, rgb(0, 208, 132) 100%)" }}>
        <p className="leading-[13.982px]">High</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10.486px] w-full">
        <p className="leading-[13.982px]">22,525.20</p>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative size-full">
        <Container43 />
        <Container44 />
      </div>
    </div>
  );
}

function OverlayBorder() {
  return (
    <div className="bg-[rgba(241,244,255,0.8)] content-stretch flex flex-col items-start px-[12.961px] py-[8.592px] relative rounded-[10.486px] shrink-0 w-[180.015px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border-[0.727px] border-solid border-white inset-0 pointer-events-none rounded-[10.486px]" />
      <Container42 />
    </div>
  );
}

function Container46() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold from-[#ef4444] justify-center leading-[0] not-italic relative shrink-0 text-[10.486px] text-[transparent] to-[#892727] uppercase w-full">
        <p className="leading-[13.982px]">LOW</p>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10.486px] w-full">
        <p className="leading-[13.982px]">22,345.10</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center relative size-full">
        <Container46 />
        <Container47 />
      </div>
    </div>
  );
}

function OverlayBorder1() {
  return (
    <div className="bg-[rgba(241,244,255,0.8)] content-stretch flex flex-col items-start px-[12.961px] py-[8.592px] relative rounded-[10.486px] shrink-0 w-[180.015px]" data-name="Overlay+Border">
      <div aria-hidden="true" className="absolute border-[0.727px] border-solid border-white inset-0 pointer-events-none rounded-[10.486px]" />
      <Container45 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="relative shrink-0 w-[381.877px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[20.973px] items-start relative size-full">
        <OverlayBorder />
        <OverlayBorder1 />
      </div>
    </div>
  );
}

function SectionMarketSnapshot() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[20.973px] items-start left-[739px] p-[21.847px] right-[116.3px] rounded-[10.486px] top-[248px]" data-name="Section - Market Snapshot">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-[0.874px] border-solid inset-0 pointer-events-none rounded-[10.486px] shadow-[0px_3.495px_20.973px_0px_rgba(16,92,171,0.24)]" />
      <Container20 />
      <Container23 />
      <Frame4 />
    </div>
  );
}

function Component() {
  return (
    <div className="-translate-x-1/2 absolute h-[832px] left-1/2 overflow-clip top-0 w-[1280px]" style={{ backgroundImage: "linear-gradient(56.9761deg, rgb(255, 255, 255) 22.598%, rgb(225, 237, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="1">
      <Frame1 />
      <TopUtilityBar />
      <Group4 />
      <Frame2 />
      <SectionMarketSnapshot />
    </div>
  );
}

function Container49() {
  return (
    <div className="h-[21.25px] relative shrink-0 w-[27.5px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 27.5 21.25">
        <g id="Container">
          <path d={svgPaths.p2e510380} fill="url(#paint0_linear_4_5060)" id="Icon" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_5060" x1="0" x2="27.5" y1="10.625" y2="10.625">
            <stop offset="0.298097" stopColor="#105CAB" />
            <stop offset="1" stopColor="#F47734" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Overlay1() {
  return (
    <div className="bg-[rgba(43,108,238,0.1)] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]" data-name="Overlay">
      <Container49 />
    </div>
  );
}

function Margin1() {
  return (
    <div className="h-[80px] relative shrink-0 w-[56px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24px] relative size-full">
        <Overlay1 />
      </div>
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111318] text-[20px] w-full">
        <p className="leading-[28px]">Mutual Funds</p>
      </div>
    </div>
  );
}

function Heading3Margin() {
  return (
    <div className="relative shrink-0 w-[196px]" data-name="Heading 3:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[12px] relative size-full">
        <Heading3 />
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="h-[45px] relative shrink-0 w-[196px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[45px] justify-center leading-[0] not-italic relative shrink-0 text-[#616f89] text-[14px] w-[182px]">
          <p className="leading-[22.75px]">Diversified portfolios managed by experts.</p>
        </div>
      </div>
    </div>
  );
}

function Container51() {
  return (
    <div className="relative shrink-0 size-[10.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 10.6667">
        <g id="Container">
          <path d={svgPaths.p2b41a9d0} fill="var(--fill-0, #4B5563)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link2() {
  return (
    <div className="relative shrink-0 w-[196px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center py-[12px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] w-[104px]">
          <p className="leading-[20px]">Start Investing</p>
        </div>
        <Container51 />
      </div>
    </div>
  );
}

function Card1MutualFunds() {
  return (
    <div className="backdrop-blur-[6px] bg-white flex-[1_0_0] h-[263px] min-w-px relative rounded-[24px]" data-name="Card 1: Mutual Funds">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="content-stretch flex flex-col items-start p-[33px] relative size-full">
        <Margin1 />
        <Heading3Margin />
        <Container50 />
        <Link2 />
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="h-[22.5px] relative shrink-0 w-[23.75px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23.75 22.5">
        <g id="Container">
          <path d={svgPaths.pc0b5000} fill="url(#paint0_linear_4_5057)" id="Icon" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_5057" x1="0" x2="23.75" y1="11.25" y2="11.25">
            <stop offset="0.298097" stopColor="#105CAB" />
            <stop offset="1" stopColor="#F47734" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Overlay2() {
  return (
    <div className="bg-[rgba(43,108,238,0.1)] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]" data-name="Overlay">
      <Container52 />
    </div>
  );
}

function Margin2() {
  return (
    <div className="h-[80px] relative shrink-0 w-[56px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24px] relative size-full">
        <Overlay2 />
      </div>
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#111318] text-[20px] w-full">
        <p className="leading-[28px]">Fixed Deposits</p>
      </div>
    </div>
  );
}

function Heading3Margin1() {
  return (
    <div className="relative shrink-0 w-[196px]" data-name="Heading 3:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[12px] relative size-full">
        <Heading4 />
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="relative shrink-0 size-[10.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 10.6667">
        <g id="Container">
          <path d={svgPaths.p2b41a9d0} fill="var(--fill-0, #4B5563)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link3() {
  return (
    <div className="relative shrink-0 w-[196px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center py-[12px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] w-[77.69px]">
          <p className="leading-[20px]">Learn more</p>
        </div>
        <Container53 />
      </div>
    </div>
  );
}

function Card2FixedDeposits() {
  return (
    <div className="backdrop-blur-[6px] bg-white flex-[1_0_0] h-[263px] min-w-px relative rounded-[24px]" data-name="Card 2: Fixed Deposits">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="content-stretch flex flex-col items-start p-[33px] relative size-full">
        <Margin2 />
        <Heading3Margin1 />
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[45px] justify-center leading-[0] not-italic relative shrink-0 text-[#616f89] text-[14px] w-[168px]">
          <p className="leading-[22.75px]">Secure returns with competitive rates.</p>
        </div>
        <Link3 />
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="h-[20px] relative shrink-0 w-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 20">
        <g id="Container">
          <path d={svgPaths.p15aec574} fill="url(#paint0_linear_4_5051)" id="Icon" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_5051" x1="0" x2="16" y1="10" y2="10">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Overlay3() {
  return (
    <div className="bg-[rgba(43,108,238,0.1)] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]" data-name="Overlay">
      <Container54 />
    </div>
  );
}

function Margin3() {
  return (
    <div className="h-[80px] relative shrink-0 w-[56px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24px] relative size-full">
        <Overlay3 />
      </div>
    </div>
  );
}

function Heading5() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111318] text-[20px] w-full">
        <p className="leading-[28px]">Insurance</p>
      </div>
    </div>
  );
}

function Heading3Margin2() {
  return (
    <div className="relative shrink-0 w-[196px]" data-name="Heading 3:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[12px] relative size-full">
        <Heading5 />
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="relative shrink-0 size-[10.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 10.6667">
        <g id="Container">
          <path d={svgPaths.p2b41a9d0} fill="var(--fill-0, #4B5563)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link4() {
  return (
    <div className="relative shrink-0 w-[196px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center py-[12px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] w-[84px]">
          <p className="leading-[20px]">Secure now</p>
        </div>
        <Container55 />
      </div>
    </div>
  );
}

function Card3Equity() {
  return (
    <div className="backdrop-blur-[6px] bg-white flex-[1_0_0] h-[263px] min-w-px relative rounded-[24px]" data-name="Card 3: Equity">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="content-stretch flex flex-col items-start p-[33px] relative size-full">
        <Margin3 />
        <Heading3Margin2 />
        <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[45px] leading-[22.75px] not-italic relative shrink-0 text-[#616f89] text-[14px] w-[192px]">Protect what matters most to you.</p>
        <Link4 />
      </div>
    </div>
  );
}

function Container56() {
  return (
    <div className="relative shrink-0 size-[21px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
        <g id="Container">
          <path d={svgPaths.p12614000} fill="url(#paint0_linear_4_5054)" id="Icon" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_5054" x1="0" x2="21" y1="10.5" y2="10.5">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Overlay4() {
  return (
    <div className="bg-[rgba(43,108,238,0.1)] content-stretch flex items-center justify-center relative rounded-[16px] shrink-0 size-[56px]" data-name="Overlay">
      <Container56 />
    </div>
  );
}

function Margin4() {
  return (
    <div className="h-[80px] relative shrink-0 w-[56px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[24px] relative size-full">
        <Overlay4 />
      </div>
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#111318] text-[20px] w-full">
        <p className="leading-[28px]">Home advice</p>
      </div>
    </div>
  );
}

function Heading3Margin3() {
  return (
    <div className="relative shrink-0 w-[196px]" data-name="Heading 3:margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[12px] relative size-full">
        <Heading6 />
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="relative shrink-0 size-[10.667px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10.6667 10.6667">
        <g id="Container">
          <path d={svgPaths.p2b41a9d0} fill="var(--fill-0, #4B5563)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Link5() {
  return (
    <div className="relative shrink-0 w-[196px]" data-name="Link">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center py-[12px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] w-[103px]">
          <p className="leading-[20px]">Consult expert</p>
        </div>
        <Container57 />
      </div>
    </div>
  );
}

function Card4Tools() {
  return (
    <div className="backdrop-blur-[6px] bg-white flex-[1_0_0] h-[263px] min-w-px relative rounded-[24px]" data-name="Card 4: Tools">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.3)] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <div className="content-stretch flex flex-col items-start p-[33px] relative size-full">
        <Margin4 />
        <Heading3Margin3 />
        <p className="font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[45px] leading-[22.75px] not-italic relative shrink-0 text-[#616f89] text-[14px] w-[183px]">Expert guidance for property investments.</p>
        <Link5 />
      </div>
    </div>
  );
}

function ServicesGrid() {
  return (
    <div className="content-stretch flex gap-[24px] h-[263px] items-start justify-center pb-[16px] relative shrink-0 w-full" data-name="Services Grid">
      <Card1MutualFunds />
      <Card2FixedDeposits />
      <Card3Equity />
      <Card4Tools />
    </div>
  );
}

function Container48() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[64px] items-start left-1/2 max-w-[1280px] top-1/2 w-[1120px]" data-name="Container">
      <ServicesGrid />
    </div>
  );
}

function Component1() {
  return (
    <div className="absolute h-[394px] left-0 overflow-clip top-[832px] w-[1280px]" style={{ backgroundImage: "linear-gradient(-1.72299e-06deg, rgb(225, 237, 255) 16.829%, rgb(255, 255, 255) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="2">
      <Container48 />
    </div>
  );
}

function Heading7() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[24px] tracking-[-0.6px] w-[191.22px]">
        <p className="leading-[32px]">Market Snapshot</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[14px] w-[235.11px]">
        <p className="leading-[20px]">Real-time market performance data</p>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[235.11px]" data-name="Container">
      <Heading7 />
      <Container59 />
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex items-start relative shrink-0 size-[8px]" data-name="Container">
      <div className="absolute bg-[#34d399] inset-0 opacity-75 rounded-[9999px]" data-name="Background" />
      <div className="bg-[#10b981] rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#d1fae5] content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Background">
      <Container60 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#047857] text-[12px] w-[79.56px]">
        <p className="leading-[16px]">LIVE MARKET</p>
      </div>
    </div>
  );
}

function HeaderSection() {
  return (
    <div className="content-stretch flex items-center justify-between px-[8px] relative shrink-0 w-[1131px]" data-name="Header Section">
      <Container58 />
      <Background2 />
    </div>
  );
}

function Heading8() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-[91.42px]">
        <p className="leading-[28px]">NIFTY 50</p>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="relative shrink-0 size-[9.333px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 9.33333">
        <g id="Container">
          <path d={svgPaths.p1f49bc80} fill="var(--fill-0, #059669)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container65() {
  return (
    <div className="absolute content-stretch flex items-center left-[131.14px] top-[6.5px]" data-name="Container">
      <Container66 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[14px] w-[104.42px]">
        <p className="leading-[20px]">102.30 (0.44%)</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[32px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[24px] top-[16px] w-[123.14px]">
        <p className="leading-[32px]">23,454.05</p>
      </div>
      <Container65 />
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[91.42px]" data-name="Container">
      <Heading8 />
      <Container64 />
    </div>
  );
}

function Button2() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center px-[16px] py-[8px] relative rounded-[16px] shrink-0" style={{ backgroundImage: "linear-gradient(152.947deg, rgb(16, 92, 171) 0%, rgb(30, 27, 75) 100%)" }} data-name="Button">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-center text-white w-[84.03px]">
        <p className="leading-[16px]">VIEW DETAILS</p>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[-0.5px] uppercase w-[43.77px]">
        <p>
          <span className="leading-[15px]">{`O: `}</span>
          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[15px] not-italic text-[#475569]">23,385</span>
        </p>
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[-0.5px] uppercase w-[44.59px]">
        <p>
          <span className="leading-[15px]">{`H: `}</span>
          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[15px] not-italic text-[#475569]">23,480</span>
        </p>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[-0.5px] uppercase w-[40.05px]">
        <p>
          <span className="leading-[15px]">{`L: `}</span>
          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[15px] not-italic text-[#475569]">23,310</span>
        </p>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] tracking-[-0.5px] uppercase w-[41.26px]">
        <p>
          <span className="leading-[15px]">{`C: `}</span>
          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[15px] not-italic text-[#475569]">23,351</span>
        </p>
      </div>
    </div>
  );
}

function MiniMetricsOverlay() {
  return (
    <div className="content-stretch flex gap-[12px] h-[15px] items-start relative shrink-0" data-name="Mini Metrics Overlay">
      <Container68 />
      <Container69 />
      <Container70 />
      <Container71 />
    </div>
  );
}

function Container67() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-end relative shrink-0" data-name="Container">
      <Button2 />
      <MiniMetricsOverlay />
    </div>
  );
}

function Container62() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container63 />
        <Container67 />
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[33.34px]">
        <p className="leading-[15px]">23,500</p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[33.64px]">
        <p className="leading-[15px]">23,450</p>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[34.02px]">
        <p className="leading-[15px]">23,400</p>
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[33.09px]">
        <p className="leading-[15px]">23,350</p>
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[33.47px]">
        <p className="leading-[15px]">23,300</p>
      </div>
    </div>
  );
}

function YAxisLabels1() {
  return (
    <div className="h-full relative shrink-0 w-[42.02px]" data-name="Y-Axis Labels">
      <div className="content-stretch flex flex-col items-start justify-between pb-[24px] pr-[8px] relative size-full">
        <Container72 />
        <Container73 />
        <Container74 />
        <Container75 />
        <Container76 />
      </div>
    </div>
  );
}

function GridLines1() {
  return (
    <div className="absolute inset-[1px_0.99px_1px_1px]" data-name="Grid Lines">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-between relative size-full">
        <div className="h-px relative shrink-0 w-full" data-name="Horizontal Divider">
          <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t inset-0 pointer-events-none" />
        </div>
        <div className="h-px relative shrink-0 w-full" data-name="Horizontal Divider">
          <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t inset-0 pointer-events-none" />
        </div>
        <div className="h-px relative shrink-0 w-full" data-name="Horizontal Divider">
          <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t inset-0 pointer-events-none" />
        </div>
        <div className="h-px relative shrink-0 w-full" data-name="Horizontal Divider">
          <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t inset-0 pointer-events-none" />
        </div>
        <div className="h-px relative shrink-0 w-full" data-name="Horizontal Divider">
          <div aria-hidden="true" className="absolute border-[rgba(226,232,240,0.5)] border-solid border-t inset-0 pointer-events-none" />
        </div>
      </div>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents inset-[93.66%_97.21%_0_0]">
      <div className="absolute inset-[95.25%_97.91%_1.59%_0.69%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.80687 6.80687">
          <circle cx="3.40344" cy="3.40344" fill="var(--fill-0, #22C55E)" id="Ellipse 13" r="3.40344" />
        </svg>
      </div>
      <div className="absolute inset-[93.66%_97.21%_0_0]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6137 13.6137">
          <circle cx="6.80687" cy="6.80687" id="Ellipse 14" r="6.3125" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.988746" />
        </svg>
      </div>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents inset-[79.17%_72.23%_14.49%_24.97%]">
      <div className="absolute inset-[80.76%_72.93%_16.08%_25.67%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.80687 6.80687">
          <circle cx="3.40344" cy="3.40344" fill="var(--fill-0, #22C55E)" id="Ellipse 13" r="3.40344" />
        </svg>
      </div>
      <div className="absolute inset-[79.17%_72.23%_14.49%_24.97%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6137 13.6137">
          <circle cx="6.80687" cy="6.80687" id="Ellipse 14" r="6.3125" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.988746" />
        </svg>
      </div>
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents inset-[57.58%_47.06%_36.09%_50.15%]">
      <div className="absolute inset-[59.16%_47.76%_37.67%_50.85%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.80687 6.80687">
          <circle cx="3.40344" cy="3.40344" fill="var(--fill-0, #22C55E)" id="Ellipse 13" r="3.40344" />
        </svg>
      </div>
      <div className="absolute inset-[57.58%_47.06%_36.09%_50.15%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6137 13.6137">
          <circle cx="6.80687" cy="6.80687" id="Ellipse 14" r="6.3125" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.988746" />
        </svg>
      </div>
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents inset-[33.88%_21.88%_59.79%_75.33%]">
      <div className="absolute inset-[35.46%_22.58%_61.37%_76.02%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.80687 6.80687">
          <circle cx="3.40344" cy="3.40344" fill="var(--fill-0, #22C55E)" id="Ellipse 13" r="3.40344" />
        </svg>
      </div>
      <div className="absolute inset-[33.88%_21.88%_59.79%_75.33%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6137 13.6137">
          <circle cx="6.80687" cy="6.80687" id="Ellipse 14" r="6.3125" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.988746" />
        </svg>
      </div>
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents inset-[10.7%_-1.23%_82.97%_98.44%]">
      <div className="absolute inset-[12.28%_-0.53%_84.55%_99.14%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 6.80687 6.80687">
          <circle cx="3.40344" cy="3.40344" fill="var(--fill-0, #22C55E)" id="Ellipse 13" r="3.40344" />
        </svg>
      </div>
      <div className="absolute inset-[10.7%_-1.23%_82.97%_98.44%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 13.6137 13.6137">
          <circle cx="6.80687" cy="6.80687" id="Ellipse 14" r="6.3125" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.988746" />
        </svg>
      </div>
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents inset-[10.7%_-1.69%_0_0]">
      <div className="absolute inset-[13.78%_-1.69%_2.4%_1.11%]">
        <div className="absolute inset-[-0.55%_0_-0.52%_0]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 490.538 182.137">
            <path d={svgPaths.p31f45400} id="Vector 1" stroke="var(--stroke-0, #22C55E)" strokeWidth="1.97749" />
          </svg>
        </div>
      </div>
      <Group5 />
      <Group6 />
      <Group7 />
      <Group8 />
      <Group9 />
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents inset-[10.7%_-1.7%_0_0]">
      <div className="absolute inset-[13.42%_-1.7%_2.67%_1.39%]">
        <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 488.44 180.395">
          <path d={svgPaths.p2716bd00} fill="url(#paint0_linear_2_5487)" id="Vector 2" />
          <defs>
            <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_5487" x1="488.96" x2="488.96" y1="179.308" y2="-8.7246e-07">
              <stop stopColor="#BBFFD4" />
              <stop offset="0.95196" stopColor="#D0DFFF" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      <Group10 />
    </div>
  );
}

function Svg() {
  return (
    <div className="h-[215px] relative shrink-0 w-full" data-name="SVG">
      <Group12 />
    </div>
  );
}

function TooltipIndicator1() {
  return <div className="absolute inset-[-16.32%_30.47%_70%_50.47%]" data-name="Tooltip Indicator" />;
}

function Container78() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="flex flex-col justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pt-[16px] px-[8px] relative size-full">
          <Svg />
          <TooltipIndicator1 />
        </div>
      </div>
    </div>
  );
}

function BackgroundBorder1() {
  return (
    <div className="bg-[#f8fafc] flex-[1_0_0] min-h-px relative rounded-[16px] w-full z-[2]" data-name="Background+Border">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <GridLines1 />
        <Container78 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container79() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[25.39px]">
        <p className="leading-[15px]">09:15</p>
      </div>
    </div>
  );
}

function Container80() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[25.75px]">
        <p className="leading-[15px]">10:30</p>
      </div>
    </div>
  );
}

function Container81() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[25.67px]">
        <p className="leading-[15px]">12:00</p>
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[25.63px]">
        <p className="leading-[15px]">13:30</p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[25.38px]">
        <p className="leading-[15px]">15:30</p>
      </div>
    </div>
  );
}

function XAxisLabels1() {
  return (
    <div className="h-[15px] relative shrink-0 w-full" data-name="X-Axis Labels">
      <div className="content-stretch flex items-start justify-between pl-[8px] pr-[8.03px] relative size-full">
        <Container79 />
        <Container80 />
        <Container81 />
        <Container82 />
        <Container83 />
      </div>
    </div>
  );
}

function XAxisLabelsMargin1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-full z-[1]" data-name="X-Axis Labels:margin">
      <XAxisLabels1 />
    </div>
  );
}

function Container77() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full isolate items-start min-w-px relative" data-name="Container">
      <BackgroundBorder1 />
      <XAxisLabelsMargin1 />
    </div>
  );
}

function EnhancedChartVisualization1() {
  return (
    <div className="h-[256px] relative shrink-0 w-full" data-name="Enhanced Chart Visualization">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <YAxisLabels1 />
        <Container77 />
      </div>
    </div>
  );
}

function ChartArea1() {
  return (
    <div className="relative self-stretch shrink-0 w-[595.98px]" data-name="Chart Area">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-r border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col gap-[24px] items-start pl-[24px] pr-[25px] py-[24px] relative size-full">
        <Container62 />
        <EnhancedChartVisualization1 />
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">ADVANCES</p>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16.431px] text-center w-[76.621px]">
        <p className="leading-[25.559px]">1808</p>
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container85 />
        <Container86 />
      </div>
    </div>
  );
}

function IndexItem() {
  return (
    <div className="bg-white h-[61.158px] relative rounded-[21.907px] shrink-0 w-full" data-name="Index Item 1">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container84 />
        </div>
      </div>
    </div>
  );
}

function Container88() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">Unchange</p>
      </div>
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16.431px] text-center w-[76.621px]">
        <p className="leading-[25.559px]">339</p>
      </div>
    </div>
  );
}

function Container87() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container88 />
        <Container89 />
      </div>
    </div>
  );
}

function IndexItem2() {
  return (
    <div className="bg-white h-[61.158px] relative rounded-[21.907px] shrink-0 w-full" data-name="Index Item 3">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container87 />
        </div>
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">High</p>
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16.431px] text-center w-[83.065px]">
        <p className="leading-[25.559px]">22955.25</p>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container91 />
        <Container92 />
      </div>
    </div>
  );
}

function IndexItem4() {
  return (
    <div className="bg-white h-[61.158px] relative rounded-[21.907px] shrink-0 w-full" data-name="Index Item 5">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container90 />
        </div>
      </div>
    </div>
  );
}

function Container94() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">Declines</p>
      </div>
    </div>
  );
}

function Container95() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16.431px] text-center w-[76.621px]">
        <p className="leading-[25.559px]">2378</p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container94 />
        <Container95 />
      </div>
    </div>
  );
}

function IndexItem1() {
  return (
    <div className="bg-white h-[61.158px] relative rounded-[21.907px] shrink-0 w-full" data-name="Index Item 2">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container93 />
        </div>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">High</p>
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16.431px] text-center w-[83.065px]">
        <p className="leading-[25.559px]">23284.65</p>
      </div>
    </div>
  );
}

function Container96() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container97 />
        <Container98 />
      </div>
    </div>
  );
}

function IndexItem3() {
  return (
    <div className="bg-white h-[61.158px] relative rounded-[21.907px] shrink-0 w-full" data-name="Index Item 4">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container96 />
        </div>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="bg-white content-stretch flex flex-col gap-[8px] items-start px-[24px] py-[40px] relative shrink-0 w-[195px]">
      <IndexItem />
      <IndexItem2 />
      <IndexItem4 />
      <IndexItem1 />
      <IndexItem3 />
    </div>
  );
}

function Container99() {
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

function Heading9() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container99 />
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[138.36px]">
          <p className="leading-[24px]">Other Key Indices</p>
        </div>
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-[79.05px]">
        <p className="leading-[24px]">Bank Nifty</p>
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[83.14px]">
        <p className="leading-[24px]">49,980.45</p>
      </div>
    </div>
  );
}

function Container105() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[94.38px]">
        <p className="leading-[16px]">+342.10 (0.69%)</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[94.38px]" data-name="Container">
      <Container104 />
      <Container105 />
    </div>
  );
}

function Container101() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] pr-[11.99px] py-[12px] relative size-full">
          <Container102 />
          <Container103 />
        </div>
      </div>
    </div>
  );
}

function Container107() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-[55.69px]">
        <p className="leading-[24px]">Nifty IT</p>
      </div>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[79.11px]">
        <p className="leading-[24px]">34,512.90</p>
      </div>
    </div>
  );
}

function Container110() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#e11d48] text-[12px] text-right w-[91.02px]">
        <p className="leading-[16px]">-12.30 (-0.04%)</p>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[91.02px]" data-name="Container">
      <Container109 />
      <Container110 />
    </div>
  );
}

function Container106() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[12px] relative size-full">
          <Container107 />
          <Container108 />
        </div>
      </div>
    </div>
  );
}

function Container112() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-[100.92px]">
        <p className="leading-[24px]">Nifty Next 50</p>
      </div>
    </div>
  );
}

function Container114() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[70.84px]">
        <p className="leading-[24px]">67,112.25</p>
      </div>
    </div>
  );
}

function Container115() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[95.13px]">
        <p className="leading-[16px]">+156.40 (0.23%)</p>
      </div>
    </div>
  );
}

function Container113() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[95.13px]" data-name="Container">
      <Container114 />
      <Container115 />
    </div>
  );
}

function Container111() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] pr-[11.99px] py-[12px] relative size-full">
          <Container112 />
          <Container113 />
        </div>
      </div>
    </div>
  );
}

function Container117() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-[100.92px]">
        <p className="leading-[24px]">Nifty Next 50</p>
      </div>
    </div>
  );
}

function Container119() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[70.84px]">
        <p className="leading-[24px]">67,112.25</p>
      </div>
    </div>
  );
}

function Container120() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[95.13px]">
        <p className="leading-[16px]">+156.40 (0.23%)</p>
      </div>
    </div>
  );
}

function Container118() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[95.13px]" data-name="Container">
      <Container119 />
      <Container120 />
    </div>
  );
}

function Container116() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] pr-[11.99px] py-[12px] relative size-full">
          <Container117 />
          <Container118 />
        </div>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[12px] items-start relative size-full">
        <Container101 />
        <Container106 />
        <Container111 />
        <Container116 />
      </div>
    </div>
  );
}

function OtherKeyIndices() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] h-[418px] items-start p-[24px] relative rounded-br-[24px] rounded-tr-[24px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-[339px]" data-name="Other Key Indices">
      <Heading9 />
      <Container100 />
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <ChartArea1 />
        <Frame5 />
        <OtherKeyIndices />
      </div>
    </div>
  );
}

function MainSpotlightCard() {
  return (
    <div className="bg-white relative rounded-[24px] shrink-0 w-[1132px]" data-name="Main Spotlight Card">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container61 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_40px_0px_rgba(31,101,214,0.24)]" />
    </div>
  );
}

function Container121() {
  return (
    <div className="h-[12.25px] relative shrink-0 w-[12.833px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.8333 12.25">
        <g id="Container">
          <path d={svgPaths.p26f9d500} fill="var(--fill-0, #94A3B8)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Container122() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[17px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[11px] text-center w-[439.06px]">
        <p className="leading-[16.5px]">Market data is delayed by 15 minutes. Data provided for informational purposes only.</p>
      </div>
    </div>
  );
}

function FooterInfo() {
  return (
    <div className="content-stretch flex gap-[8px] items-center justify-center pt-[8px] relative shrink-0 w-[1123px]" data-name="Footer Info">
      <Container121 />
      <Container122 />
    </div>
  );
}

function MarketSnapshotContainer() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col gap-[24px] items-start left-1/2 top-[calc(50%+0.5px)] w-[1132px]" data-name="Market Snapshot Container">
      <HeaderSection />
      <MainSpotlightCard />
      <FooterInfo />
    </div>
  );
}

function Component4() {
  return (
    <div className="absolute bg-white h-[682px] left-0 overflow-clip top-[1651px] w-[1280px]" data-name="15">
      <MarketSnapshotContainer />
    </div>
  );
}

function Container126() {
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

function Container127() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[384px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] w-full">
        <p className="leading-[26px] mb-0">{`Bluechip Corporate Investment Centre Private Limited is one of India's largest and most respected financial product distributors.`}</p>
        <p className="leading-[26px]">Serving millions since 1989.</p>
      </div>
    </div>
  );
}

function Svg1() {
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

function Link6() {
  return (
    <div className="bg-[rgba(30,41,59,0.5)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Link">
      <Svg1 />
    </div>
  );
}

function Svg2() {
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

function Link7() {
  return (
    <div className="bg-[rgba(30,41,59,0.5)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Link">
      <Svg2 />
    </div>
  );
}

function Svg3() {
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

function Link8() {
  return (
    <div className="bg-[rgba(30,41,59,0.5)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Link">
      <Svg3 />
    </div>
  );
}

function Container128() {
  return (
    <div className="content-stretch flex gap-[16px] items-start pt-[8px] relative shrink-0 w-full" data-name="Container">
      <Link6 />
      <Link7 />
      <Link8 />
    </div>
  );
}

function Container125() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[373.33px]" data-name="Container">
      <Container126 />
      <Container127 />
      <Container128 />
    </div>
  );
}

function Heading10() {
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

function Container129() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[119px]" data-name="Container">
      <Heading10 />
      <List />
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

function Container130() {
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

function Container131() {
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
        <p className="leading-[24px]">Contact Us</p>
      </div>
    </div>
  );
}

function Container133() {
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
      <Container133 />
    </div>
  );
}

function Container134() {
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

function Container135() {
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
      <Container134 />
      <Container135 />
    </div>
  );
}

function Container136() {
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

function Container137() {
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
      <Container136 />
      <Container137 />
    </div>
  );
}

function Container138() {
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
      <Container138 />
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

function Container139() {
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

function Container140() {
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
          <Container140 />
        </div>
      </div>
    </div>
  );
}

function Container141() {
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

function Button3() {
  return (
    <div className="bg-[#105cab] content-stretch flex flex-col h-[44px] items-center justify-center px-[16px] py-[8px] relative rounded-br-[6px] rounded-tr-[6px] shrink-0" data-name="Button">
      <Container141 />
    </div>
  );
}

function Form() {
  return (
    <div className="relative shrink-0 w-full" data-name="Form">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Input />
        <Button3 />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pt-[41px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#1e293b] border-solid border-t inset-0 pointer-events-none" />
      <Container139 />
      <Form />
    </div>
  );
}

function Container132() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[268px]" data-name="Container">
      <Heading13 />
      <List3 />
      <HorizontalBorder />
    </div>
  );
}

function Container124() {
  return (
    <div className="absolute content-stretch flex gap-[48px] h-[351px] items-start justify-center left-[32px] right-[32px] top-0" data-name="Container">
      <Container125 />
      <Container129 />
      <Container130 />
      <Container131 />
      <Container132 />
    </div>
  );
}

function Link9() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[92.58px]">
        <p className="leading-[20px]">Privacy Policy</p>
      </div>
    </div>
  );
}

function Link10() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[112.77px]">
        <p className="leading-[20px]">Terms of Service</p>
      </div>
    </div>
  );
}

function Link11() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[70px]" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[111px]">
        <p className="leading-[20px]">Disclaimer</p>
      </div>
    </div>
  );
}

function Link12() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[97px]" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[71px]">
        <p className="leading-[20px]">Feedback</p>
      </div>
    </div>
  );
}

function Container142() {
  return (
    <div className="h-[20px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-start relative size-full">
        <Link9 />
        <Link10 />
        <Link11 />
        <Link12 />
      </div>
    </div>
  );
}

function Container143() {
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
      <Container142 />
      <Container143 />
    </div>
  );
}

function Container144() {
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
      <Container144 />
    </div>
  );
}

function Container123() {
  return (
    <div className="h-[532.25px] max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container124 />
        <HorizontalBorder1 />
        <OverlayBorder2 />
      </div>
    </div>
  );
}

function Component3() {
  return (
    <div className="-translate-x-1/2 absolute bg-[#0b1120] bottom-[-0.25px] content-stretch flex flex-col items-start left-1/2 pb-[32px] pt-[65px] w-[1280px]" data-name="13">
      <div aria-hidden="true" className="absolute border-[rgba(30,58,138,0.5)] border-solid border-t inset-0 pointer-events-none" />
      <Container123 />
    </div>
  );
}

function Container147() {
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

function Container148() {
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

function Container149() {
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
          <Container147 />
          <Container148 />
          <Container149 />
        </div>
      </div>
    </div>
  );
}

function Container150() {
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

function Container151() {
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

function Container152() {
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
          <Container150 />
          <Container151 />
          <Container152 />
        </div>
      </div>
    </div>
  );
}

function Container153() {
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

function Container154() {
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

function Container155() {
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
          <Container153 />
          <Container154 />
          <Container155 />
        </div>
      </div>
    </div>
  );
}

function Container156() {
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

function Container157() {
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

function Container158() {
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
          <Container156 />
          <Container157 />
          <Container158 />
        </div>
      </div>
    </div>
  );
}

function Container159() {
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

function Container160() {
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

function Container161() {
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
          <Container159 />
          <Container160 />
          <Container161 />
        </div>
      </div>
    </div>
  );
}

function Container162() {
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

function Container163() {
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

function Container164() {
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
          <Container162 />
          <Container163 />
          <Container164 />
        </div>
      </div>
    </div>
  );
}

function Container165() {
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

function Container166() {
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

function Container167() {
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
          <Container165 />
          <Container166 />
          <Container167 />
        </div>
      </div>
    </div>
  );
}

function Container168() {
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

function Container169() {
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

function Container170() {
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
          <Container168 />
          <Container169 />
          <Container170 />
        </div>
      </div>
    </div>
  );
}

function Container171() {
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

function Container172() {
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

function Container173() {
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
          <Container171 />
          <Container172 />
          <Container173 />
        </div>
      </div>
    </div>
  );
}

function Container174() {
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

function Container175() {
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

function Container176() {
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
          <Container174 />
          <Container175 />
          <Container176 />
        </div>
      </div>
    </div>
  );
}

function Container177() {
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

function Container178() {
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

function Container179() {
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
          <Container177 />
          <Container178 />
          <Container179 />
        </div>
      </div>
    </div>
  );
}

function Container180() {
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

function Container181() {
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

function Container182() {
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
          <Container180 />
          <Container181 />
          <Container182 />
        </div>
      </div>
    </div>
  );
}

function Container146() {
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

function Container145() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip px-[2px] py-[8px] right-0 top-[112px]" data-name="Container">
      <Container146 />
    </div>
  );
}

function Container184() {
  return (
    <div className="h-[8.28px] relative shrink-0 w-[6.624px]" data-name="Container">
      <div className="absolute inset-[0_-40.9%_-40.9%_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 9.33333 11.6667">
          <g id="Container">
            <path d={svgPaths.pf270e00} fill="var(--fill-0, #105CAB)" id="Icon" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Overlay5() {
  return (
    <div className="bg-[rgba(30,64,175,0.1)] content-stretch flex gap-[5.678px] items-center px-[11.355px] py-[5.678px] relative rounded-[7096.33px] shrink-0" data-name="Overlay">
      <Container184 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[14.194px] justify-center leading-[0] not-italic relative shrink-0 text-[#105cab] text-[9.936px] w-[107.875px]">
        <p className="leading-[14.194px]">Secure. Fast. Global.</p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 1">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[42.582px] tracking-[-1.0646px] w-[315.109px]">
        <p className="leading-[42.582px] mb-0">Invest Anytime.</p>
        <p className="text-[transparent]">
          <span className="bg-clip-text bg-gradient-to-r from-[#105cab] from-[29.81%] leading-[42.582px] to-[#f47734]">Anywhere</span>
          <span className="bg-clip-text bg-gradient-to-r from-[#1e40af] leading-[42.582px] to-[#f97316]">.</span>
        </p>
      </div>
    </div>
  );
}

function Container185() {
  return <div className="h-[20px] max-w-[408.7894592285156px] shrink-0 w-full" data-name="Container" />;
}

function Container183() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[22.711px] items-start left-[110.87px] right-[747.56px] top-[101px]" data-name="Container">
      <Overlay5 />
      <Heading />
      <Container185 />
    </div>
  );
}

function Svg4() {
  return (
    <div className="relative shrink-0 size-[22.711px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.7105 22.7105">
        <g clipPath="url(#clip0_2_5434)" id="SVG">
          <path d={svgPaths.p1a2dfe40} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2_5434">
            <rect fill="white" height="22.7105" width="22.7105" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container188() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-70 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[11.355px] justify-center leading-[0] not-italic relative shrink-0 text-[8.516px] text-white uppercase w-[85.399px]">
        <p className="leading-[11.355px]">Download on the</p>
      </div>
    </div>
  );
}

function Container189() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[14.194px] justify-center leading-[0] not-italic relative shrink-0 text-[14.194px] text-white w-[85.164px]">
        <p className="leading-[14.194px]">App Store</p>
      </div>
    </div>
  );
}

function Container187() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[85.399px]" data-name="Container">
      <Container188 />
      <Container189 />
    </div>
  );
}

function Link13() {
  return (
    <div className="bg-[#0f172a] flex-[1_0_0] min-w-px relative rounded-[11.355px]" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[8.516px] items-center px-[22.711px] py-[11.355px] relative size-full">
          <Svg4 />
          <Container187 />
        </div>
      </div>
    </div>
  );
}

function Svg5() {
  return (
    <div className="relative shrink-0 size-[22.711px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22.7105 22.7105">
        <g clipPath="url(#clip0_2_5408)" id="SVG">
          <path d={svgPaths.p1cf5ab00} fill="var(--fill-0, white)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_2_5408">
            <rect fill="white" height="22.7105" width="22.7105" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function Container191() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-70 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[11.355px] justify-center leading-[0] not-italic relative shrink-0 text-[8.516px] text-white uppercase w-[40.389px]">
        <p className="leading-[11.355px]">Get it on</p>
      </div>
    </div>
  );
}

function Container192() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[14.194px] justify-center leading-[0] not-italic relative shrink-0 text-[14.194px] text-white w-full">
        <p className="leading-[14.194px]">Google Play</p>
      </div>
    </div>
  );
}

function Container190() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[96.52px]" data-name="Container">
      <Container191 />
      <Container192 />
    </div>
  );
}

function Link14() {
  return (
    <div className="bg-[#0f172a] content-stretch flex gap-[8.516px] items-center px-[22.711px] py-[11.355px] relative rounded-[11.355px] shrink-0" data-name="Link">
      <Svg5 />
      <Container190 />
    </div>
  );
}

function Container186() {
  return (
    <div className="absolute content-stretch flex gap-[11.355px] items-center left-[111px] right-[822px] top-[271px]" data-name="Container">
      <Link13 />
      <Link14 />
    </div>
  );
}

function Container197() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[6.618px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[4.964px] w-full">
        <p className="leading-[6.618px]">Total Balance</p>
      </div>
    </div>
  );
}

function Heading14() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[61.635px]" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[11.582px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[8.273px] w-full">
        <p className="leading-[11.582px]">₹45,230.80</p>
      </div>
    </div>
  );
}

function Container196() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container197 />
      <Heading14 />
    </div>
  );
}

function HumbleiconsBell() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="humbleicons:bell">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="humbleicons:bell">
          <path d={svgPaths.p1e1bc980} id="Vector" stroke="var(--stroke-0, #105CAB)" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </svg>
    </div>
  );
}

function Container198() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <HumbleiconsBell />
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex items-center justify-center relative rounded-[4136.146px] shrink-0 size-[16.546px]" data-name="Background">
      <Container198 />
    </div>
  );
}

function Container195() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[3.309px] relative size-full">
          <Container196 />
          <Background4 />
        </div>
      </div>
    </div>
  );
}

function Container201() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-80 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[6.618px] justify-center leading-[0] not-italic relative shrink-0 text-[4.964px] text-white w-[25.911px]">
        <p className="leading-[6.618px]">Profit/Loss</p>
      </div>
    </div>
  );
}

function Heading15() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[11.582px] justify-center leading-[0] not-italic relative shrink-0 text-[7.446px] text-white w-[27.839px]">
        <p className="leading-[11.582px]">+12.4%</p>
      </div>
    </div>
  );
}

function Container200() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[27.839px]" data-name="Container">
      <Container201 />
      <Heading15 />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute inset-[29.17%_12.5%]" data-name="Group">
      <div className="absolute inset-[-15%_-8.33%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 4.33333">
          <g id="Group">
            <path d={svgPaths.p2b3f5f80} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5.16667 0.5H6.5V1.83333" id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconamoonTrendUp() {
  return (
    <div className="overflow-clip relative shrink-0 size-[8px]" data-name="iconamoon:trend-up">
      <Group />
    </div>
  );
}

function Overlay6() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] content-stretch flex flex-col items-start p-[3.309px] relative rounded-[3.309px] shrink-0" data-name="Overlay">
      <IconamoonTrendUp />
    </div>
  );
}

function Container199() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container200 />
      <Overlay6 />
    </div>
  );
}

function Container202() {
  return (
    <div className="content-stretch flex gap-[1.655px] h-[26.474px] items-end justify-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[10.585px] min-w-px rounded-tl-[4.964px] rounded-tr-[4.964px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[15.88px] min-w-px rounded-tl-[4.964px] rounded-tr-[4.964px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[11.913px] min-w-px rounded-tl-[4.964px] rounded-tr-[4.964px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.4)] flex-[1_0_0] h-[21.175px] min-w-px rounded-tl-[4.964px] rounded-tr-[4.964px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[14.557px] min-w-px rounded-tl-[4.964px] rounded-tr-[4.964px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[18.532px] min-w-px rounded-tl-[4.964px] rounded-tr-[4.964px]" data-name="Overlay" />
    </div>
  );
}

function Background5() {
  return (
    <div className="bg-[#105cab] relative rounded-[6.618px] shrink-0 w-full" data-name="Background">
      <div className="content-stretch flex flex-col gap-[6.618px] items-start p-[6.618px] relative size-full">
        <Container199 />
        <Container202 />
      </div>
    </div>
  );
}

function Heading16() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 5">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[9.928px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[6.618px] w-[32.671px]">
        <p className="leading-[9.928px]">My Assets</p>
      </div>
    </div>
  );
}

function Button4() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[7px] justify-center leading-[0] not-italic relative shrink-0 text-[#105cab] text-[4.964px] text-center w-[23px]">
        <p className="leading-[6.618px]">View All</p>
      </div>
    </div>
  );
}

function Container204() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[3.309px] relative size-full">
          <Heading16 />
          <Button4 />
        </div>
      </div>
    </div>
  );
}

function FlowbiteRocketSolid() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="flowbite:rocket-solid">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="flowbite:rocket-solid">
          <path clipRule="evenodd" d={svgPaths.p3217780} fill="var(--fill-0, #FF6700)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container205() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <FlowbiteRocketSolid />
    </div>
  );
}

function Overlay7() {
  return (
    <div className="bg-[rgba(249,115,22,0.2)] content-stretch flex items-center justify-center relative rounded-[3.309px] shrink-0 size-[16.546px]" data-name="Overlay">
      <Container205 />
    </div>
  );
}

function Container207() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[5.791px] w-full">
        <p className="leading-[8.273px]">Growth Fund</p>
      </div>
    </div>
  );
}

function Container208() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[4.137px] w-full">
        <p className="leading-[6.205px]">Mutual Fund</p>
      </div>
    </div>
  );
}

function Container206() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Container">
      <Container207 />
      <Container208 />
    </div>
  );
}

function Container210() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-[32.265px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[8.273px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[5.791px] text-right w-[32.265px]">
        <p className="leading-[8.273px]">₹12,400</p>
      </div>
    </div>
  );
}

function Container211() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[6.205px] justify-center leading-[0] not-italic relative shrink-0 text-[#10b981] text-[4.137px] text-right w-[12.753px]">
        <p className="leading-[6.205px]">+2.5%</p>
      </div>
    </div>
  );
}

function Container209() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container210 />
      <Container211 />
    </div>
  );
}

function Background6() {
  return (
    <div className="bg-[#f8fafc] relative rounded-[4.964px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4.964px] items-center p-[4.964px] relative size-full">
          <Overlay7 />
          <Container206 />
          <Container209 />
        </div>
      </div>
    </div>
  );
}

function MaterialSymbolsShieldOutline() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="material-symbols:shield-outline">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="material-symbols:shield-outline">
          <path d={svgPaths.p228d2a00} fill="var(--fill-0, #0046FF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container212() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <MaterialSymbolsShieldOutline />
    </div>
  );
}

function Overlay8() {
  return (
    <div className="bg-[rgba(30,64,175,0.2)] content-stretch flex items-center justify-center relative rounded-[3.309px] shrink-0 size-[16.546px]" data-name="Overlay">
      <Container212 />
    </div>
  );
}

function Container214() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[5.791px] w-full">
        <p className="leading-[8.273px]">Index Tracker</p>
      </div>
    </div>
  );
}

function Container215() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[4.137px] w-full">
        <p className="leading-[6.205px]">Equity</p>
      </div>
    </div>
  );
}

function Container213() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Container">
      <Container214 />
      <Container215 />
    </div>
  );
}

function Container217() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[8.273px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[5.791px] text-right w-full">
        <p className="leading-[8.273px]">₹8,200</p>
      </div>
    </div>
  );
}

function Container218() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[6.205px] justify-center leading-[0] not-italic relative shrink-0 text-[#f43f5e] text-[4.137px] text-right w-[19.855px]">
        <p className="leading-[6.205px]">-0.4%</p>
      </div>
    </div>
  );
}

function Container216() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[23.992px]" data-name="Container">
      <Container217 />
      <Container218 />
    </div>
  );
}

function Background7() {
  return (
    <div className="bg-[#f8fafc] relative rounded-[4.964px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[4.964px] items-center p-[4.964px] relative size-full">
          <Overlay8 />
          <Container213 />
          <Container216 />
        </div>
      </div>
    </div>
  );
}

function Container203() {
  return (
    <div className="content-stretch flex flex-col gap-[6.618px] items-start relative shrink-0 w-full" data-name="Container">
      <Container204 />
      <Background6 />
      <Background7 />
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px relative w-[134.025px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[9.928px] items-start pb-[6.618px] pt-[16.546px] px-[6.618px] relative size-full">
        <Container195 />
        <Background5 />
        <Container203 />
      </div>
    </div>
  );
}

function IcBaselinePlus() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="ic:baseline-plus">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="ic:baseline-plus">
          <path d={svgPaths.p34141100} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container219() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <IcBaselinePlus />
    </div>
  );
}

function Background8() {
  return (
    <div className="absolute bg-[#f97316] content-stretch flex items-center justify-center left-0 rounded-[4136.146px] size-[16.546px] top-[-16.55px]" data-name="Background">
      <div className="-translate-y-1/2 absolute bg-[rgba(255,255,255,0)] left-0 rounded-[4136.146px] shadow-[0px_4.137px_6.205px_-1.241px_rgba(249,115,22,0.3),0px_1.655px_2.482px_-1.655px_rgba(249,115,22,0.3)] size-[16.546px] top-1/2" data-name="Overlay+Shadow" />
      <Container219 />
    </div>
  );
}

function Margin5() {
  return (
    <div className="h-0 relative shrink-0 w-[16.546px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Background8 />
      </div>
    </div>
  );
}

function BackgroundHorizontalBorder() {
  return (
    <div className="absolute bg-white bottom-[3.31px] h-[26.474px] left-[3.31px] right-[3.31px]" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[0.414px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[15.711px] pr-[15.723px] pt-[0.414px] relative size-full">
        <Margin5 />
      </div>
    </div>
  );
}

function Container220() {
  return (
    <div className="absolute h-[13.237px] left-[3.31px] right-[3.31px] top-[3.31px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pb-[0.827px] pt-[4.137px] relative size-full">
        <div className="bg-black h-[8.273px] rounded-[4136.146px] shrink-0 w-[33.092px]" data-name="Background" />
      </div>
    </div>
  );
}

function BackgroundBorderShadow2() {
  return (
    <div className="bg-[#1e293b] h-[289.559px] relative rounded-[16.546px] shrink-0 w-[140.643px]" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-[3.309px] relative rounded-[inherit] size-full">
        <Background3 />
        <BackgroundHorizontalBorder />
        <Container220 />
      </div>
      <div aria-hidden="true" className="absolute border-[#1e293b] border-[3.309px] border-solid inset-0 pointer-events-none rounded-[16.546px] shadow-[-8.273px_16.546px_33.092px_-4.137px_rgba(30,64,175,0.15)]" />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[20.83%_12.5%]" data-name="Group">
      <div className="absolute inset-[-10.71%_-8.33%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 7 5.66667">
          <g id="Group">
            <path d={svgPaths.p24e9d700} id="Vector" stroke="var(--stroke-0, #00AF56)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p3ebf5d80} id="Vector_2" stroke="var(--stroke-0, #00AF56)" strokeLinecap="round" strokeLinejoin="round" />
            <path d={svgPaths.p33d3fa00} id="Vector_3" stroke="var(--stroke-0, #00AF56)" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function TablerCash() {
  return (
    <div className="overflow-clip relative shrink-0 size-[8px]" data-name="tabler:cash">
      <Group1 />
    </div>
  );
}

function Background9() {
  return (
    <div className="bg-[#d1fae5] content-stretch flex flex-col items-start p-[3.309px] relative rounded-[3.309px] shrink-0" data-name="Background">
      <TablerCash />
    </div>
  );
}

function Container222() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[6.618px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[4.964px] w-[33.047px]">
        <p className="leading-[6.618px]">Dividend Paid</p>
      </div>
    </div>
  );
}

function Container221() {
  return (
    <div className="relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[4.964px] items-center pr-[9.965px] relative size-full">
        <Background9 />
        <Container222 />
      </div>
    </div>
  );
}

function BackgroundBorder2() {
  return (
    <div className="absolute bg-white bottom-[33.09px] content-stretch flex flex-col gap-[3.102px] items-start left-[-19.86px] max-w-[74.45808410644531px] p-[7.032px] rounded-[6.618px]" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-[0.414px] border-solid inset-0 pointer-events-none rounded-[6.618px]" />
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0_0.07px_0] rounded-[6.618px] shadow-[0px_10.341px_20.683px_-4.964px_rgba(0,0,0,0.25)]" data-name="Overlay+Shadow" />
      <Container221 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[13.237px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[4.964px] w-[60.311px]">
        <p className="mb-0">
          <span className="leading-[6.618px]">{`You just received `}</span>
          <span className="font-['Plus_Jakarta_Sans:Bold',sans-serif] leading-[6.618px] not-italic text-[#10b981]">₹142.50</span>
        </p>
        <p className="leading-[6.618px]">from your Tech Index.</p>
      </div>
    </div>
  );
}

function Container194() {
  return (
    <div className="content-stretch flex flex-col h-full items-center relative shrink-0" data-name="Container">
      <BackgroundBorderShadow2 />
      <BackgroundBorder2 />
    </div>
  );
}

function Container226() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[5.029px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[3.771px] w-full">
        <p className="leading-[5.029px]">Total Balance</p>
      </div>
    </div>
  );
}

function Heading17() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[46.829px]" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[8.8px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[6.286px] w-full">
        <p className="leading-[8.8px]">₹45,230.80</p>
      </div>
    </div>
  );
}

function Container225() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container226 />
      <Heading17 />
    </div>
  );
}

function HumbleiconsBell1() {
  return (
    <div className="relative shrink-0 size-[12.156px]" data-name="humbleicons:bell">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.1564 12.1564">
        <g id="humbleicons:bell">
          <path d={svgPaths.p27c1b00} id="Vector" stroke="var(--stroke-0, #105CAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.759776" />
        </g>
      </svg>
    </div>
  );
}

function Container227() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <HumbleiconsBell1 />
    </div>
  );
}

function Background11() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex items-center justify-center relative rounded-[3142.542px] shrink-0 size-[12.571px]" data-name="Background">
      <Container227 />
    </div>
  );
}

function Container224() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2.514px] relative size-full">
          <Container225 />
          <Background11 />
        </div>
      </div>
    </div>
  );
}

function Container230() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-80 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[5.029px] justify-center leading-[0] not-italic relative shrink-0 text-[3.771px] text-white w-[19.687px]">
        <p className="leading-[5.029px]">Profit/Loss</p>
      </div>
    </div>
  );
}

function Heading18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[8.8px] justify-center leading-[0] not-italic relative shrink-0 text-[5.657px] text-white w-[21.151px]">
        <p className="leading-[8.8px]">+12.4%</p>
      </div>
    </div>
  );
}

function Container229() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[21.151px]" data-name="Container">
      <Container230 />
      <Heading18 />
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute inset-[29.17%_12.51%_29.16%_12.48%]" data-name="Group">
      <div className="absolute inset-[-15%_-8.33%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.31868 3.29236">
          <g id="Group">
            <path d={svgPaths.p3e2ad100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.759776" />
            <path d={svgPaths.p1f8c5ee0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.759776" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconamoonTrendUp1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[6.078px]" data-name="iconamoon:trend-up">
      <Group2 />
    </div>
  );
}

function Overlay9() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] content-stretch flex flex-col items-start p-[2.514px] relative rounded-[2.514px] shrink-0" data-name="Overlay">
      <IconamoonTrendUp1 />
    </div>
  );
}

function Container228() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container229 />
      <Overlay9 />
    </div>
  );
}

function Container231() {
  return (
    <div className="content-stretch flex gap-[1.257px] h-[20.114px] items-end justify-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[8.043px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[12.065px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[9.051px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.4)] flex-[1_0_0] h-[16.088px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[11.06px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[14.08px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
    </div>
  );
}

function Background12() {
  return (
    <div className="bg-[#105cab] relative rounded-[5.029px] shrink-0 w-full" data-name="Background">
      <div className="content-stretch flex flex-col gap-[5.029px] items-start p-[5.029px] relative size-full">
        <Container228 />
        <Container231 />
      </div>
    </div>
  );
}

function Heading19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 5">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[7.543px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[5.029px] w-[24.822px]">
        <p className="leading-[7.543px]">My Assets</p>
      </div>
    </div>
  );
}

function Button5() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[5.318px] justify-center leading-[0] not-italic relative shrink-0 text-[#105cab] text-[3.771px] text-center w-[17.475px]">
        <p className="leading-[5.029px]">View All</p>
      </div>
    </div>
  );
}

function Container233() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2.514px] relative size-full">
          <Heading19 />
          <Button5 />
        </div>
      </div>
    </div>
  );
}

function FlowbiteRocketSolid1() {
  return (
    <div className="relative shrink-0 size-[12.156px]" data-name="flowbite:rocket-solid">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.1564 12.1564">
        <g id="flowbite:rocket-solid">
          <path clipRule="evenodd" d={svgPaths.p31624000} fill="var(--fill-0, #FF6700)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container234() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <FlowbiteRocketSolid1 />
    </div>
  );
}

function Overlay10() {
  return (
    <div className="bg-[rgba(249,115,22,0.2)] content-stretch flex items-center justify-center relative rounded-[2.514px] shrink-0 size-[12.571px]" data-name="Overlay">
      <Container234 />
    </div>
  );
}

function Container236() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[4.4px] w-full">
        <p className="leading-[6.286px]">Growth Fund</p>
      </div>
    </div>
  );
}

function Container237() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[3.143px] w-full">
        <p className="leading-[4.714px]">Mutual Fund</p>
      </div>
    </div>
  );
}

function Container235() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Container">
      <Container236 />
      <Container237 />
    </div>
  );
}

function Container239() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-[24.514px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[6.286px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[4.4px] text-right w-[24.514px]">
        <p className="leading-[6.286px]">₹12,400</p>
      </div>
    </div>
  );
}

function Container240() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[4.714px] justify-center leading-[0] not-italic relative shrink-0 text-[#10b981] text-[3.143px] text-right w-[9.689px]">
        <p className="leading-[4.714px]">+2.5%</p>
      </div>
    </div>
  );
}

function Container238() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container239 />
      <Container240 />
    </div>
  );
}

function Background13() {
  return (
    <div className="bg-[#f8fafc] relative rounded-[3.771px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[3.771px] items-center p-[3.771px] relative size-full">
          <Overlay10 />
          <Container235 />
          <Container238 />
        </div>
      </div>
    </div>
  );
}

function MaterialSymbolsShieldOutline1() {
  return (
    <div className="relative shrink-0 size-[12.156px]" data-name="material-symbols:shield-outline">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.1564 12.1564">
        <g id="material-symbols:shield-outline">
          <path d={svgPaths.p2e82500} fill="var(--fill-0, #0046FF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container241() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <MaterialSymbolsShieldOutline1 />
    </div>
  );
}

function Overlay11() {
  return (
    <div className="bg-[rgba(30,64,175,0.2)] content-stretch flex items-center justify-center relative rounded-[2.514px] shrink-0 size-[12.571px]" data-name="Overlay">
      <Container241 />
    </div>
  );
}

function Container243() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[4.4px] w-full">
        <p className="leading-[6.286px]">Index Tracker</p>
      </div>
    </div>
  );
}

function Container244() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[3.143px] w-full">
        <p className="leading-[4.714px]">Equity</p>
      </div>
    </div>
  );
}

function Container242() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Container">
      <Container243 />
      <Container244 />
    </div>
  );
}

function Container246() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[6.286px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[4.4px] text-right w-full">
        <p className="leading-[6.286px]">₹8,200</p>
      </div>
    </div>
  );
}

function Container247() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[4.714px] justify-center leading-[0] not-italic relative shrink-0 text-[#f43f5e] text-[3.143px] text-right w-[15.086px]">
        <p className="leading-[4.714px]">-0.4%</p>
      </div>
    </div>
  );
}

function Container245() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[18.229px]" data-name="Container">
      <Container246 />
      <Container247 />
    </div>
  );
}

function Background14() {
  return (
    <div className="bg-[#f8fafc] relative rounded-[3.771px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[3.771px] items-center p-[3.771px] relative size-full">
          <Overlay11 />
          <Container242 />
          <Container245 />
        </div>
      </div>
    </div>
  );
}

function Container232() {
  return (
    <div className="content-stretch flex flex-col gap-[5.029px] items-start relative shrink-0 w-full" data-name="Container">
      <Container233 />
      <Background13 />
      <Background14 />
    </div>
  );
}

function Background10() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px relative w-[101.829px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7.543px] items-start pb-[5.029px] pt-[12.571px] px-[5.029px] relative size-full">
        <Container224 />
        <Background12 />
        <Container232 />
      </div>
    </div>
  );
}

function IcBaselinePlus1() {
  return (
    <div className="relative shrink-0 size-[12.156px]" data-name="ic:baseline-plus">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.1564 12.1564">
        <g id="ic:baseline-plus">
          <path d={svgPaths.p22d01d00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container248() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <IcBaselinePlus1 />
    </div>
  );
}

function Background15() {
  return (
    <div className="absolute bg-[#f97316] content-stretch flex items-center justify-center left-0 rounded-[3142.542px] size-[12.571px] top-[-12.57px]" data-name="Background">
      <div className="-translate-y-1/2 absolute bg-[rgba(255,255,255,0)] left-0 rounded-[3142.542px] shadow-[0px_3.143px_4.714px_-0.943px_rgba(249,115,22,0.3),0px_1.257px_1.886px_-1.257px_rgba(249,115,22,0.3)] size-[12.571px] top-1/2" data-name="Overlay+Shadow" />
      <Container248 />
    </div>
  );
}

function Margin6() {
  return (
    <div className="h-0 relative shrink-0 w-[12.571px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Background15 />
      </div>
    </div>
  );
}

function BackgroundHorizontalBorder1() {
  return (
    <div className="absolute bg-white bottom-[2.51px] h-[20.114px] left-[2.51px] right-[2.51px]" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[0.314px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[11.937px] pr-[11.946px] pt-[0.314px] relative size-full">
        <Margin6 />
      </div>
    </div>
  );
}

function Container249() {
  return (
    <div className="absolute h-[10.057px] left-[2.51px] right-[2.51px] top-[2.51px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pb-[0.629px] pt-[3.143px] relative size-full">
        <div className="bg-black h-[6.286px] rounded-[3142.542px] shrink-0 w-[25.143px]" data-name="Background" />
      </div>
    </div>
  );
}

function BackgroundBorderShadow3() {
  return (
    <div className="bg-[#1e293b] h-[220px] relative rounded-[12.571px] shrink-0 w-[106.857px]" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-[2.514px] relative rounded-[inherit] size-full">
        <Background10 />
        <BackgroundHorizontalBorder1 />
        <Container249 />
      </div>
      <div aria-hidden="true" className="absolute border-[#1e293b] border-[2.514px] border-solid inset-0 pointer-events-none rounded-[12.571px] shadow-[-6.286px_12.571px_25.143px_-3.143px_rgba(30,64,175,0.15)]" />
    </div>
  );
}

function Container223() {
  return (
    <div className="absolute content-stretch flex flex-col h-[220px] items-center left-[90px] top-[35px]" data-name="Container">
      <BackgroundBorderShadow3 />
    </div>
  );
}

function Container253() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[5.029px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[3.771px] w-full">
        <p className="leading-[5.029px]">Total Balance</p>
      </div>
    </div>
  );
}

function Heading20() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[46.829px]" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[8.8px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[6.286px] w-full">
        <p className="leading-[8.8px]">₹45,230.80</p>
      </div>
    </div>
  );
}

function Container252() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container253 />
      <Heading20 />
    </div>
  );
}

function HumbleiconsBell2() {
  return (
    <div className="relative shrink-0 size-[12.156px]" data-name="humbleicons:bell">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.1564 12.1564">
        <g id="humbleicons:bell">
          <path d={svgPaths.p27c1b00} id="Vector" stroke="var(--stroke-0, #105CAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.759776" />
        </g>
      </svg>
    </div>
  );
}

function Container254() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <HumbleiconsBell2 />
    </div>
  );
}

function Background17() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex items-center justify-center relative rounded-[3142.542px] shrink-0 size-[12.571px]" data-name="Background">
      <Container254 />
    </div>
  );
}

function Container251() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2.514px] relative size-full">
          <Container252 />
          <Background17 />
        </div>
      </div>
    </div>
  );
}

function Container257() {
  return (
    <div className="content-stretch flex flex-col items-start opacity-80 relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[5.029px] justify-center leading-[0] not-italic relative shrink-0 text-[3.771px] text-white w-[19.687px]">
        <p className="leading-[5.029px]">Profit/Loss</p>
      </div>
    </div>
  );
}

function Heading21() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 4">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[8.8px] justify-center leading-[0] not-italic relative shrink-0 text-[5.657px] text-white w-[21.151px]">
        <p className="leading-[8.8px]">+12.4%</p>
      </div>
    </div>
  );
}

function Container256() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[21.151px]" data-name="Container">
      <Container257 />
      <Heading21 />
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute inset-[29.17%_12.51%_29.16%_12.48%]" data-name="Group">
      <div className="absolute inset-[-15%_-8.33%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 5.31868 3.29236">
          <g id="Group">
            <path d={svgPaths.p3e2ad100} id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.759776" />
            <path d={svgPaths.p1f8c5ee0} id="Vector_2" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="0.759776" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconamoonTrendUp2() {
  return (
    <div className="overflow-clip relative shrink-0 size-[6.078px]" data-name="iconamoon:trend-up">
      <Group3 />
    </div>
  );
}

function Overlay12() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] content-stretch flex flex-col items-start p-[2.514px] relative rounded-[2.514px] shrink-0" data-name="Overlay">
      <IconamoonTrendUp2 />
    </div>
  );
}

function Container255() {
  return (
    <div className="content-stretch flex items-start justify-between relative shrink-0 w-full" data-name="Container">
      <Container256 />
      <Overlay12 />
    </div>
  );
}

function Container258() {
  return (
    <div className="content-stretch flex gap-[1.257px] h-[20.114px] items-end justify-center relative shrink-0 w-full" data-name="Container">
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[8.043px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[12.065px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[9.051px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.4)] flex-[1_0_0] h-[16.088px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[11.06px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
      <div className="bg-[rgba(255,255,255,0.2)] flex-[1_0_0] h-[14.08px] min-w-px rounded-tl-[3.771px] rounded-tr-[3.771px]" data-name="Overlay" />
    </div>
  );
}

function Background18() {
  return (
    <div className="bg-[#105cab] relative rounded-[5.029px] shrink-0 w-full" data-name="Background">
      <div className="content-stretch flex flex-col gap-[5.029px] items-start p-[5.029px] relative size-full">
        <Container255 />
        <Container258 />
      </div>
    </div>
  );
}

function Heading22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 5">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[7.543px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[5.029px] w-[24.822px]">
        <p className="leading-[7.543px]">My Assets</p>
      </div>
    </div>
  );
}

function Button6() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center relative shrink-0" data-name="Button">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[5.318px] justify-center leading-[0] not-italic relative shrink-0 text-[#105cab] text-[3.771px] text-center w-[17.475px]">
        <p className="leading-[5.029px]">View All</p>
      </div>
    </div>
  );
}

function Container260() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[2.514px] relative size-full">
          <Heading22 />
          <Button6 />
        </div>
      </div>
    </div>
  );
}

function FlowbiteRocketSolid2() {
  return (
    <div className="relative shrink-0 size-[12.156px]" data-name="flowbite:rocket-solid">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.1564 12.1564">
        <g id="flowbite:rocket-solid">
          <path clipRule="evenodd" d={svgPaths.p31624000} fill="var(--fill-0, #FF6700)" fillRule="evenodd" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container261() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <FlowbiteRocketSolid2 />
    </div>
  );
}

function Overlay13() {
  return (
    <div className="bg-[rgba(249,115,22,0.2)] content-stretch flex items-center justify-center relative rounded-[2.514px] shrink-0 size-[12.571px]" data-name="Overlay">
      <Container261 />
    </div>
  );
}

function Container263() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[4.4px] w-full">
        <p className="leading-[6.286px]">Growth Fund</p>
      </div>
    </div>
  );
}

function Container264() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[3.143px] w-full">
        <p className="leading-[4.714px]">Mutual Fund</p>
      </div>
    </div>
  );
}

function Container262() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Container">
      <Container263 />
      <Container264 />
    </div>
  );
}

function Container266() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-[24.514px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[6.286px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[4.4px] text-right w-[24.514px]">
        <p className="leading-[6.286px]">₹12,400</p>
      </div>
    </div>
  );
}

function Container267() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[4.714px] justify-center leading-[0] not-italic relative shrink-0 text-[#10b981] text-[3.143px] text-right w-[9.689px]">
        <p className="leading-[4.714px]">+2.5%</p>
      </div>
    </div>
  );
}

function Container265() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container266 />
      <Container267 />
    </div>
  );
}

function Background19() {
  return (
    <div className="bg-[#f8fafc] relative rounded-[3.771px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[3.771px] items-center p-[3.771px] relative size-full">
          <Overlay13 />
          <Container262 />
          <Container265 />
        </div>
      </div>
    </div>
  );
}

function MaterialSymbolsShieldOutline2() {
  return (
    <div className="relative shrink-0 size-[12.156px]" data-name="material-symbols:shield-outline">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.1564 12.1564">
        <g id="material-symbols:shield-outline">
          <path d={svgPaths.p2e82500} fill="var(--fill-0, #0046FF)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container268() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <MaterialSymbolsShieldOutline2 />
    </div>
  );
}

function Overlay14() {
  return (
    <div className="bg-[rgba(30,64,175,0.2)] content-stretch flex items-center justify-center relative rounded-[2.514px] shrink-0 size-[12.571px]" data-name="Overlay">
      <Container268 />
    </div>
  );
}

function Container270() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[4.4px] w-full">
        <p className="leading-[6.286px]">Index Tracker</p>
      </div>
    </div>
  );
}

function Container271() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[3.143px] w-full">
        <p className="leading-[4.714px]">Equity</p>
      </div>
    </div>
  );
}

function Container269() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-w-px relative" data-name="Container">
      <Container270 />
      <Container271 />
    </div>
  );
}

function Container273() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[6.286px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[4.4px] text-right w-full">
        <p className="leading-[6.286px]">₹8,200</p>
      </div>
    </div>
  );
}

function Container274() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[4.714px] justify-center leading-[0] not-italic relative shrink-0 text-[#f43f5e] text-[3.143px] text-right w-[15.086px]">
        <p className="leading-[4.714px]">-0.4%</p>
      </div>
    </div>
  );
}

function Container272() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[18.229px]" data-name="Container">
      <Container273 />
      <Container274 />
    </div>
  );
}

function Background20() {
  return (
    <div className="bg-[#f8fafc] relative rounded-[3.771px] shrink-0 w-full" data-name="Background">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex gap-[3.771px] items-center p-[3.771px] relative size-full">
          <Overlay14 />
          <Container269 />
          <Container272 />
        </div>
      </div>
    </div>
  );
}

function Container259() {
  return (
    <div className="content-stretch flex flex-col gap-[5.029px] items-start relative shrink-0 w-full" data-name="Container">
      <Container260 />
      <Background19 />
      <Background20 />
    </div>
  );
}

function Background16() {
  return (
    <div className="bg-white flex-[1_0_0] min-h-px relative w-[101.829px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[7.543px] items-start pb-[5.029px] pt-[12.571px] px-[5.029px] relative size-full">
        <Container251 />
        <Background18 />
        <Container259 />
      </div>
    </div>
  );
}

function IcBaselinePlus2() {
  return (
    <div className="relative shrink-0 size-[12.156px]" data-name="ic:baseline-plus">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 12.1564 12.1564">
        <g id="ic:baseline-plus">
          <path d={svgPaths.p22d01d00} fill="var(--fill-0, white)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function Container275() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <IcBaselinePlus2 />
    </div>
  );
}

function Background21() {
  return (
    <div className="absolute bg-[#f97316] content-stretch flex items-center justify-center left-0 rounded-[3142.542px] size-[12.571px] top-[-12.57px]" data-name="Background">
      <div className="-translate-y-1/2 absolute bg-[rgba(255,255,255,0)] left-0 rounded-[3142.542px] shadow-[0px_3.143px_4.714px_-0.943px_rgba(249,115,22,0.3),0px_1.257px_1.886px_-1.257px_rgba(249,115,22,0.3)] size-[12.571px] top-1/2" data-name="Overlay+Shadow" />
      <Container275 />
    </div>
  );
}

function Margin7() {
  return (
    <div className="h-0 relative shrink-0 w-[12.571px]" data-name="Margin">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Background21 />
      </div>
    </div>
  );
}

function BackgroundHorizontalBorder2() {
  return (
    <div className="absolute bg-white bottom-[2.51px] h-[20.114px] left-[2.51px] right-[2.51px]" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-solid border-t-[0.314px] inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pl-[11.937px] pr-[11.946px] pt-[0.314px] relative size-full">
        <Margin7 />
      </div>
    </div>
  );
}

function Container276() {
  return (
    <div className="absolute h-[10.057px] left-[2.51px] right-[2.51px] top-[2.51px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-center pb-[0.629px] pt-[3.143px] relative size-full">
        <div className="bg-black h-[6.286px] rounded-[3142.542px] shrink-0 w-[25.143px]" data-name="Background" />
      </div>
    </div>
  );
}

function BackgroundBorderShadow4() {
  return (
    <div className="bg-[#1e293b] h-[220px] relative rounded-[12.571px] shrink-0 w-[106.857px]" data-name="Background+Border+Shadow">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-[2.514px] relative rounded-[inherit] size-full">
        <Background16 />
        <BackgroundHorizontalBorder2 />
        <Container276 />
      </div>
      <div aria-hidden="true" className="absolute border-[#1e293b] border-[2.514px] border-solid inset-0 pointer-events-none rounded-[12.571px] shadow-[-6.286px_12.571px_25.143px_-3.143px_rgba(30,64,175,0.15)]" />
    </div>
  );
}

function Container250() {
  return (
    <div className="absolute content-stretch flex flex-col h-[220px] items-center left-[392px] top-[35px]" data-name="Container">
      <BackgroundBorderShadow4 />
    </div>
  );
}

function Container193() {
  return (
    <div className="absolute content-stretch flex items-center justify-center left-[640px] right-[51px] top-[66px]" data-name="Container">
      <div className="absolute bg-[rgba(30,64,175,0.05)] inset-[-8.98%_0_-11.2%_0] rounded-[4136.146px]" data-name="Overlay" />
      <div className="flex flex-row items-center self-stretch">
        <Container194 />
      </div>
      <Container223 />
      <Container250 />
    </div>
  );
}

function Component2() {
  return (
    <div className="-translate-x-1/2 absolute h-[441px] left-1/2 overflow-clip top-[2901px] w-[1280px]" data-name="9">
      <Container183 />
      <Container186 />
      <Container193 />
    </div>
  );
}

function Svg6() {
  return (
    <div className="h-[564px] overflow-clip relative shrink-0 w-full" data-name="SVG">
      <div className="absolute inset-[0_-4.89%_0_0]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 126.22 564">
          <path d="M0 0H126.22V564L0 0" fill="var(--fill-0, white)" id="Vector" />
        </svg>
      </div>
    </div>
  );
}

function Container277() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[0_0_0_66.67%] items-start justify-center opacity-10" data-name="Container">
      <Svg6 />
    </div>
  );
}

function Overlay15() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Overlay">
      <div className="bg-[#f97316] rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[1.2px] uppercase w-[174.98px]">
        <p className="leading-[16px]">New Edition Available</p>
      </div>
    </div>
  );
}

function Heading23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-white w-full">
        <p className="leading-[36px]">Bluechip Bulletin</p>
      </div>
    </div>
  );
}

function Container280() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#dbeafe] text-[16px] w-full">
        <p className="leading-[26px]">Stay ahead of the curve with our monthly dose of high-conviction investment ideas, market volatility analysis, and sectoral deep-dives curated by our CIO office.</p>
      </div>
    </div>
  );
}

function Container279() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <Overlay15 />
      <Heading23 />
      <Container280 />
    </div>
  );
}

function Container282() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="Container">
          <path d={svgPaths.p1c92c780} fill="url(#paint0_linear_4_5048)" id="Icon" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_5048" x1="0" x2="16" y1="8" y2="8">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Button7() {
  return (
    <div className="bg-white h-[64px] relative rounded-[24px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[7.99px] items-center justify-center px-[24px] py-[12px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.34px_0_0] rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
          <Container282 />
          <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] from-[#1e40af] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[transparent] text-center to-[#f97316] w-[128px]">
            <p className="leading-[24px]">Download Copy</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container281() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start relative shrink-0 w-full" data-name="Container">
      <Button7 />
    </div>
  );
}

function Container278() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <Container279 />
      <Container281 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white w-full">
        <p className="leading-[20px]">View Previous Editions</p>
      </div>
    </div>
  );
}

function SectionBluechipBulletinBanner() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col h-[419px] items-start left-[calc(50%+0.5px)] overflow-clip pb-[178px] pt-[32px] px-[32px] rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(31,101,214,0.2),0px_8px_10px_-6px_rgba(31,101,214,0.2)] top-[74px] w-[361px]" style={{ backgroundImage: "linear-gradient(114.952deg, rgb(16, 92, 171) 0%, rgb(30, 27, 75) 100%)" }} data-name="Section - Bluechip Bulletin Banner">
      <Container277 />
      <Container278 />
    </div>
  );
}

function Heading24() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20.883px] w-full">
          <p className="leading-[27.844px]">Book an Appointment</p>
        </div>
      </div>
    </div>
  );
}

function Container284() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[13.922px] w-full">
          <p className="leading-[normal]">John Doe</p>
        </div>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="absolute bg-white left-0 right-[-0.56px] rounded-[20.883px] top-[22.62px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip p-[14.792px] relative rounded-[inherit] size-full">
        <Container284 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.87px] border-solid inset-0 pointer-events-none rounded-[20.883px]" />
    </div>
  );
}

function Container283() {
  return (
    <div className="h-[69.61px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[17.403px] justify-center leading-[0] left-[3.48px] not-italic text-[#334155] text-[12.182px] top-[8.27px] w-[58.081px]">
        <p className="leading-[17.403px]">Full Name</p>
      </div>
      <Input1 />
    </div>
  );
}

function Container287() {
  return (
    <div className="relative shrink-0 w-[128px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[13.922px] w-[133px]">
          <p className="leading-[normal]">+1 (555) 000-000</p>
        </div>
      </div>
    </div>
  );
}

function Input2() {
  return (
    <div className="absolute bg-white left-[0.4px] right-[-13.32px] rounded-[20.883px] top-[22.45px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip p-[14.792px] relative rounded-[inherit] size-full">
        <Container287 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.87px] border-solid inset-0 pointer-events-none rounded-[20.883px]" />
    </div>
  );
}

function Container286() {
  return (
    <div className="col-1 h-[69.61px] justify-self-stretch relative row-1 shrink-0" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[17.403px] justify-center leading-[0] left-[3.48px] not-italic text-[#334155] text-[12.182px] top-[8.27px] w-[90.224px]">
        <p className="leading-[17.403px]">Mobile Number</p>
      </div>
      <Input2 />
    </div>
  );
}

function Container289() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[13.922px] w-full">
          <p className="leading-[normal]">e.g. New York</p>
        </div>
      </div>
    </div>
  );
}

function Input3() {
  return (
    <div className="absolute bg-white left-0 right-[0.22px] rounded-[20.883px] top-[22.62px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip p-[14.792px] relative rounded-[inherit] size-full">
        <Container289 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.87px] border-solid inset-0 pointer-events-none rounded-[20.883px]" />
    </div>
  );
}

function Container288() {
  return (
    <div className="col-2 h-[69.61px] justify-self-stretch relative row-1 shrink-0" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[18px] justify-center leading-[0] left-[3.8px] not-italic text-[#334155] text-[12.182px] top-[8.39px] w-[37px]">
        <p className="leading-[17.403px]">City</p>
      </div>
      <Input3 />
    </div>
  );
}

function Container285() {
  return (
    <div className="gap-x-[17.402597427368164px] gap-y-[17.402597427368164px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_69.61px] relative shrink-0 w-full" data-name="Container">
      <Container286 />
      <Container288 />
    </div>
  );
}

function Svg7() {
  return (
    <div className="absolute left-[263.42px] size-[20.883px] top-[13.06px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20.8831 20.8831">
        <g id="SVG">
          <path d={svgPaths.p279da680} id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.56623" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill() {
  return (
    <div className="absolute h-[47px] left-[-0.47px] top-[-1.06px] w-[304px]" data-name="image fill">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[372.416px] pr-[7.831px] py-[13.052px] relative size-full">
          <Svg7 />
        </div>
      </div>
    </div>
  );
}

function Container291() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[13.92px] overflow-clip right-[13.92px] top-1/2" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[21px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[13.922px] w-[125px]">
        <p className="leading-[20.883px]">Select an option</p>
      </div>
    </div>
  );
}

function Options() {
  return (
    <div className="absolute bg-white border-[#e2e8f0] border-[0.87px] border-solid h-[46.987px] left-0 right-[-0.56px] rounded-[20.883px] top-[22.62px]" data-name="Options">
      <ImageFill />
      <Container291 />
    </div>
  );
}

function Container290() {
  return (
    <div className="h-[69.61px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[18px] justify-center leading-[0] left-[3.4px] not-italic text-[#334155] text-[12.182px] top-[8.43px] w-[124px]">
        <p className="leading-[17.403px]">Investment Interest</p>
      </div>
      <Options />
    </div>
  );
}

function Button8() {
  return (
    <div className="bg-[#1e40af] content-stretch flex items-center justify-center py-[13.922px] relative rounded-[20.883px] shrink-0 w-full" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.56px_0.12px_0] rounded-[20.883px] shadow-[0px_8.701px_13.052px_-2.61px_rgba(31,101,214,0.3),0px_3.481px_5.221px_-3.481px_rgba(31,101,214,0.3)]" data-name="Button:shadow" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[21px] justify-center leading-[0] not-italic relative shrink-0 text-[13.922px] text-center text-white w-[133px]">
        <p className="leading-[20.883px]">Request Callback</p>
      </div>
    </div>
  );
}

function Form1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Form">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[17.403px] items-start pb-[6.961px] relative size-full">
        <Container283 />
        <Container285 />
        <Container290 />
        <Button8 />
      </div>
    </div>
  );
}

function BackgroundBorder3() {
  return (
    <div className="bg-white relative rounded-[13.922px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-[0.87px] border-solid inset-0 pointer-events-none rounded-[13.922px]" />
      <div className="content-stretch flex flex-col gap-[20.883px] items-start p-[28.714px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.44px_-0.61px_0] rounded-[13.922px] shadow-[0px_21.753px_43.506px_-10.442px_rgba(226,232,240,0.5)]" data-name="Overlay+Shadow" />
        <Heading24 />
        <Form1 />
      </div>
    </div>
  );
}

function RightColumnFormCard() {
  return (
    <div className="absolute content-stretch flex flex-col h-[419px] items-start left-[74px] right-[845px] top-[74px]" data-name="Right Column: Form Card">
      <div className="absolute bg-[rgba(31,101,214,0.05)] blur-[27.844px] right-[-20.44px] rounded-[8700.429px] size-[111.377px] top-[-20.88px]" data-name="Decorative background element" />
      <div className="absolute bg-[rgba(31,101,214,0.1)] blur-[27.844px] bottom-[-21.65px] left-[-20.88px] rounded-[8700.429px] size-[111.377px]" data-name="Overlay+Blur" />
      <BackgroundBorder3 />
    </div>
  );
}

function Container293() {
  return (
    <div className="relative shrink-0 size-[17px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 17 17">
        <g id="Container">
          <path d={svgPaths.p26742100} fill="url(#paint0_linear_4_5045)" id="Icon" />
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_4_5045" x1="0" x2="17" y1="8.5" y2="8.5">
            <stop stopColor="#1E40AF" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function Heading25() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[90.25px]">
        <p className="leading-[20px]">Market News</p>
      </div>
    </div>
  );
}

function Container292() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container293 />
        <Heading25 />
      </div>
    </div>
  );
}

function Container295() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10px] w-[23.36px]">
        <p className="leading-[15px]">MAR</p>
      </div>
    </div>
  );
}

function Container296() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[16.86px]">
        <p className="leading-[16px]">15</p>
      </div>
    </div>
  );
}

function Background22() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container295 />
        <Container296 />
      </div>
    </div>
  );
}

function Overlay16() {
  return (
    <div className="absolute bg-[rgba(31,101,214,0.1)] content-stretch flex items-start left-0 px-[6px] py-px rounded-[12px] top-[-1px]" data-name="Overlay">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f65d6] text-[8px] uppercase w-[34.64px]">
        <p className="leading-[12px]">Launch</p>
      </div>
    </div>
  );
}

function Container297() {
  return (
    <div className="h-[40px] relative shrink-0 w-[168px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Overlay16 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[11px] top-[24px] w-[168.13px]">
          <p className="leading-[16px]">Multi-Asset Fund NFO opens</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder2() {
  return (
    <div className="content-stretch flex gap-[16px] h-[52px] items-center pb-[13px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-b border-solid inset-0 pointer-events-none" />
      <Background22 />
      <Container297 />
    </div>
  );
}

function Container299() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10px] w-[23.36px]">
        <p className="leading-[15px]">MAR</p>
      </div>
    </div>
  );
}

function Container300() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[17.72px]">
        <p className="leading-[16px]">14</p>
      </div>
    </div>
  );
}

function Background23() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <Container299 />
      <Container300 />
    </div>
  );
}

function Overlay17() {
  return (
    <div className="absolute bg-[rgba(31,101,214,0.1)] content-stretch flex items-start left-0 px-[6px] py-px rounded-[12px] top-[-1px]" data-name="Overlay">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f65d6] text-[8px] uppercase w-[32.44px]">
        <p className="leading-[12px]">Update</p>
      </div>
    </div>
  );
}

function Container301() {
  return (
    <div className="h-[40px] relative shrink-0 w-[168px]" data-name="Container">
      <Overlay17 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[11px] top-[24px] w-[168.16px]">
        <p className="leading-[16px]">Tax planning guide FY 24-25</p>
      </div>
    </div>
  );
}

function Container298() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[4px] relative shrink-0 w-full" data-name="Container">
      <Background23 />
      <Container301 />
    </div>
  );
}

function Container303() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10px] w-[23.36px]">
        <p className="leading-[15px]">MAR</p>
      </div>
    </div>
  );
}

function Container304() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[18px]">
        <p className="leading-[16px]">12</p>
      </div>
    </div>
  );
}

function Background24() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <Container303 />
      <Container304 />
    </div>
  );
}

function Overlay18() {
  return (
    <div className="absolute bg-[rgba(31,101,214,0.1)] content-stretch flex items-start left-0 px-[6px] py-px rounded-[12px] top-[-1px]" data-name="Overlay">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f65d6] text-[8px] uppercase w-[35px]">
        <p className="leading-[12px]">Launch</p>
      </div>
    </div>
  );
}

function Container305() {
  return (
    <div className="h-full relative shrink-0 w-[168.16px]" data-name="Container">
      <Overlay18 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[27px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[11px] top-[29.5px] w-[239px]">
        <p className="leading-[16px]">Kotak Multi-Asset Active FoF NFO opens for subscription</p>
      </div>
    </div>
  );
}

function Container302() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[4px] relative shrink-0 w-full" data-name="Container">
      <Background24 />
      <div className="flex flex-row items-center self-stretch">
        <Container305 />
      </div>
    </div>
  );
}

function Container307() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10px] w-[23.36px]">
        <p className="leading-[15px]">MAR</p>
      </div>
    </div>
  );
}

function Container308() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[22px]">
        <p className="leading-[16px]">10</p>
      </div>
    </div>
  );
}

function Background25() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <Container307 />
      <Container308 />
    </div>
  );
}

function Overlay19() {
  return (
    <div className="absolute bg-[rgba(31,101,214,0.1)] content-stretch flex items-start left-0 px-[6px] py-px rounded-[12px] top-[-1px]" data-name="Overlay">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f65d6] text-[8px] uppercase w-[42px]">
        <p className="leading-[12px]">analysis</p>
      </div>
    </div>
  );
}

function Container309() {
  return (
    <div className="h-[40px] relative shrink-0 w-[168px]" data-name="Container">
      <Overlay19 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[28px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[11px] top-[30px] w-[247px]">
        <p className="leading-[16px]">Strait of Hormuz: Impact of energy shocks on Indian markets</p>
      </div>
    </div>
  );
}

function Container306() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[4px] relative shrink-0 w-full" data-name="Container">
      <Background25 />
      <Container309 />
    </div>
  );
}

function Container311() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10px] w-[23.36px]">
        <p className="leading-[15px]">MAR</p>
      </div>
    </div>
  );
}

function Container312() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[22px]">
        <p className="leading-[16px]">09</p>
      </div>
    </div>
  );
}

function Background26() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <Container311 />
      <Container312 />
    </div>
  );
}

function Overlay20() {
  return (
    <div className="absolute bg-[rgba(31,101,214,0.1)] content-stretch flex items-start left-0 px-[6px] py-px rounded-[12px] top-[-1px]" data-name="Overlay">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f65d6] text-[8px] uppercase w-[34px]">
        <p className="leading-[12px]">Update</p>
      </div>
    </div>
  );
}

function Container313() {
  return (
    <div className="h-[40px] relative shrink-0 w-[168px]" data-name="Container">
      <Overlay20 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[24px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[11px] top-[28px] w-[245px]">
        <p className="leading-[16px]">{`New STT rates for F&O: Calculating your transaction costs`}</p>
      </div>
    </div>
  );
}

function Container310() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[4px] relative shrink-0 w-full" data-name="Container">
      <Background26 />
      <Container313 />
    </div>
  );
}

function Container294() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative size-full">
        <HorizontalBorder2 />
        <Container298 />
        <Container302 />
        <Container306 />
        <Container310 />
      </div>
    </div>
  );
}

function MarketNews() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[16px] h-[419px] items-start left-[846px] p-[25px] right-[75px] rounded-[24px] top-[74px]" data-name="Market News">
      <div aria-hidden="true" className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container292 />
      <Container294 />
    </div>
  );
}

function Component5() {
  return (
    <div className="absolute h-[568px] left-0 overflow-clip top-[2333px] w-[1280px]" style={{ backgroundImage: "linear-gradient(-5.09747e-06deg, rgba(225, 237, 255, 0.5) 0%, rgba(255, 255, 255, 0.5) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="16">
      <SectionBluechipBulletinBanner />
      <RightColumnFormCard />
      <MarketNews />
    </div>
  );
}

function Background27() {
  return (
    <div className="bg-gradient-to-r content-stretch flex from-[#1e40af] items-start px-[12px] py-[4px] relative rounded-[9999px] shrink-0 to-[#f97316]" data-name="Background">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#e3e8ff] text-[10px] tracking-[1px] uppercase w-[146.81px]">
        <p className="leading-[15px]">Performance Insights</p>
      </div>
    </div>
  );
}

function Heading26() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[672px] pt-[0.7px] relative shrink-0 w-[672px]" data-name="Heading 1">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[120px] justify-center leading-[0] not-italic relative shrink-0 text-[#191c1e] text-[60px] tracking-[-1.5px] w-[445.59px]">
        <p className="leading-[60px] mb-0">Track Real-Time</p>
        <p className="leading-[60px]">Performance</p>
      </div>
    </div>
  );
}

function Container315() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[672px] pb-[0.75px] relative shrink-0 w-[672px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[65px] justify-center leading-[0] not-italic relative shrink-0 text-[#424653] text-[20px] w-[642.56px]">
        <p className="leading-[32.5px] mb-0">Compare the best-performing funds and calculate potential returns</p>
        <p className="leading-[32.5px]">for your portfolio with institutional-grade precision tools.</p>
      </div>
    </div>
  );
}

function LeftSideValueProp() {
  return (
    <div className="col-[1/span_8] content-stretch flex flex-col gap-[15.3px] items-start justify-self-stretch relative row-1 self-center shrink-0" data-name="Left Side: Value Prop">
      <Background27 />
      <Heading26 />
      <Container315 />
    </div>
  );
}

function Container316() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p37380800} fill="var(--fill-0, white)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button9() {
  return (
    <div className="bg-[#1e40af] relative rounded-[8px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[11.99px] items-center justify-center px-[24px] py-[16px] relative size-full">
          <Container316 />
          <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-center text-white w-[185.97px]">
            <p className="leading-[24px]">View Performance Table</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container317() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="Container">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="Container">
          <path d={svgPaths.p27cfa400} fill="var(--fill-0, #0F172A)" id="Icon" />
        </g>
      </svg>
    </div>
  );
}

function Button10() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Button">
      <div aria-hidden="true" className="absolute border-2 border-[#c2c6d6] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[12px] items-center justify-center px-[26px] py-[18px] relative size-full">
          <Container317 />
          <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-center w-[188.64px]">
            <p className="leading-[24px]">Open Returns Calculator</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function RightSideActionButtonsNewPlacement() {
  return (
    <div className="col-[9/span_4] content-stretch flex flex-col gap-[16px] items-start justify-self-stretch relative row-1 self-center shrink-0" data-name="Right Side: Action Buttons (New Placement)">
      <Button9 />
      <Button10 />
    </div>
  );
}

function Container314() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="gap-x-[32px] gap-y-[32px] grid grid-cols-[repeat(12,minmax(0,1fr))] grid-rows-[_240px] p-[64px] relative size-full">
        <LeftSideValueProp />
        <RightSideActionButtonsNewPlacement />
      </div>
    </div>
  );
}

function SummaryCardPerformanceSummaryLandingSection() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col items-start left-1/2 top-[20px] w-[1216px]" data-name="Summary Card: Performance Summary Landing Section">
      <div className="absolute inset-0 rounded-[8px]" data-name="Background Layering" />
      <Container314 />
    </div>
  );
}

function Component6() {
  return (
    <div className="-translate-x-1/2 absolute h-[425px] left-1/2 overflow-clip top-[1226px] w-[1280px]" style={{ backgroundImage: "linear-gradient(-3.81413e-06deg, rgba(225, 237, 255, 0.5) 0%, rgba(255, 255, 255, 0.5) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="15">
      <SummaryCardPerformanceSummaryLandingSection />
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-white relative size-full" data-name="Home">
      <Component />
      <Component1 />
      <Component4 />
      <Component3 />
      <Container145 />
      <Component2 />
      <Component5 />
      <Component6 />
    </div>
  );
}
