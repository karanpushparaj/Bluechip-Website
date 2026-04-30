import svgPaths from "./svg-t1wtvbk768";

function Svg() {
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

function Container() {
  return (
    <div className="absolute content-stretch flex flex-col inset-[0_0_0_66.67%] items-start justify-center opacity-10" data-name="Container">
      <Svg />
    </div>
  );
}

function Overlay() {
  return (
    <div className="bg-[rgba(255,255,255,0.2)] content-stretch flex gap-[8px] items-center px-[12px] py-[4px] relative rounded-[9999px] shrink-0" data-name="Overlay">
      <div className="bg-[#f97316] rounded-[9999px] shrink-0 size-[8px]" data-name="Background" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-white tracking-[1.2px] uppercase w-[174.98px]">
        <p className="leading-[16px]">New Edition Available</p>
      </div>
    </div>
  );
}

function Heading() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 2">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[30px] text-white w-full">
        <p className="leading-[36px]">Bluechip Bulletin</p>
      </div>
    </div>
  );
}

function Container3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#dbeafe] text-[16px] w-full">
        <p className="leading-[26px]">Stay ahead of the curve with our monthly dose of high-conviction investment ideas, market volatility analysis, and sectoral deep-dives curated by our CIO office.</p>
      </div>
    </div>
  );
}

function Container2() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <Overlay />
      <Heading />
      <Container3 />
    </div>
  );
}

function Container5() {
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

function Button() {
  return (
    <div className="bg-white h-[64px] relative rounded-[24px] shrink-0 w-full" data-name="Button">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="content-stretch flex gap-[7.99px] items-center justify-center px-[24px] py-[12px] relative size-full">
          <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.34px_0_0] rounded-[24px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
          <Container5 />
          <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] from-[#1e40af] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[transparent] text-center to-[#f97316] w-[128px]">
            <p className="leading-[24px]">Download Copy</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Container4() {
  return (
    <div className="content-stretch flex flex-col h-[64px] items-start relative shrink-0 w-full" data-name="Container">
      <Button />
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col gap-[20px] items-start relative shrink-0 w-full" data-name="Container">
      <Container2 />
      <Container4 />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-center text-white w-full">
        <p className="leading-[20px]">View Previous Editions</p>
      </div>
    </div>
  );
}

function SectionBluechipBulletinBanner() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex flex-col h-[419px] items-start left-[calc(50%+0.5px)] overflow-clip pb-[178px] pt-[32px] px-[32px] rounded-[16px] shadow-[0px_20px_25px_-5px_rgba(31,101,214,0.2),0px_8px_10px_-6px_rgba(31,101,214,0.2)] top-[74px] w-[361px]" style={{ backgroundImage: "linear-gradient(114.952deg, rgb(16, 92, 171) 0%, rgb(30, 27, 75) 100%)" }} data-name="Section - Bluechip Bulletin Banner">
      <Container />
      <Container1 />
    </div>
  );
}

function Heading1() {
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

function Container7() {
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

function Input() {
  return (
    <div className="absolute bg-white left-0 right-[-0.56px] rounded-[20.883px] top-[22.62px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip p-[14.792px] relative rounded-[inherit] size-full">
        <Container7 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.87px] border-solid inset-0 pointer-events-none rounded-[20.883px]" />
    </div>
  );
}

function Container6() {
  return (
    <div className="h-[69.61px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[17.403px] justify-center leading-[0] left-[3.48px] not-italic text-[#334155] text-[12.182px] top-[8.27px] w-[58.081px]">
        <p className="leading-[17.403px]">Full Name</p>
      </div>
      <Input />
    </div>
  );
}

function Container10() {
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

function Input1() {
  return (
    <div className="absolute bg-white left-[0.4px] right-[-13.32px] rounded-[20.883px] top-[22.45px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip p-[14.792px] relative rounded-[inherit] size-full">
        <Container10 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.87px] border-solid inset-0 pointer-events-none rounded-[20.883px]" />
    </div>
  );
}

function Container9() {
  return (
    <div className="col-1 h-[69.61px] justify-self-stretch relative row-1 shrink-0" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[17.403px] justify-center leading-[0] left-[3.48px] not-italic text-[#334155] text-[12.182px] top-[8.27px] w-[90.224px]">
        <p className="leading-[17.403px]">Mobile Number</p>
      </div>
      <Input1 />
    </div>
  );
}

function Container12() {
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

function Input2() {
  return (
    <div className="absolute bg-white left-0 right-[0.22px] rounded-[20.883px] top-[22.62px]" data-name="Input">
      <div className="content-stretch flex items-start justify-center overflow-clip p-[14.792px] relative rounded-[inherit] size-full">
        <Container12 />
      </div>
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.87px] border-solid inset-0 pointer-events-none rounded-[20.883px]" />
    </div>
  );
}

function Container11() {
  return (
    <div className="col-2 h-[69.61px] justify-self-stretch relative row-1 shrink-0" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[18px] justify-center leading-[0] left-[3.8px] not-italic text-[#334155] text-[12.182px] top-[8.39px] w-[37px]">
        <p className="leading-[17.403px]">City</p>
      </div>
      <Input2 />
    </div>
  );
}

function Container8() {
  return (
    <div className="gap-x-[17.402597427368164px] gap-y-[17.402597427368164px] grid grid-cols-[repeat(2,minmax(0,1fr))] grid-rows-[_69.61px] relative shrink-0 w-full" data-name="Container">
      <Container9 />
      <Container11 />
    </div>
  );
}

function Svg1() {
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
          <Svg1 />
        </div>
      </div>
    </div>
  );
}

function Container14() {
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
      <Container14 />
    </div>
  );
}

function Container13() {
  return (
    <div className="h-[69.61px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[18px] justify-center leading-[0] left-[3.4px] not-italic text-[#334155] text-[12.182px] top-[8.43px] w-[124px]">
        <p className="leading-[17.403px]">Investment Interest</p>
      </div>
      <Options />
    </div>
  );
}

function Button1() {
  return (
    <div className="bg-[#1e40af] content-stretch flex items-center justify-center py-[13.922px] relative rounded-[20.883px] shrink-0 w-full" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_-0.56px_0.12px_0] rounded-[20.883px] shadow-[0px_8.701px_13.052px_-2.61px_rgba(31,101,214,0.3),0px_3.481px_5.221px_-3.481px_rgba(31,101,214,0.3)]" data-name="Button:shadow" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[21px] justify-center leading-[0] not-italic relative shrink-0 text-[13.922px] text-center text-white w-[133px]">
        <p className="leading-[20.883px]">Request Callback</p>
      </div>
    </div>
  );
}

function Form() {
  return (
    <div className="relative shrink-0 w-full" data-name="Form">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[17.403px] items-start pb-[6.961px] relative size-full">
        <Container6 />
        <Container8 />
        <Container13 />
        <Button1 />
      </div>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-white relative rounded-[13.922px] shrink-0 w-full" data-name="Background+Border">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-[0.87px] border-solid inset-0 pointer-events-none rounded-[13.922px]" />
      <div className="content-stretch flex flex-col gap-[20.883px] items-start p-[28.714px] relative size-full">
        <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.44px_-0.61px_0] rounded-[13.922px] shadow-[0px_21.753px_43.506px_-10.442px_rgba(226,232,240,0.5)]" data-name="Overlay+Shadow" />
        <Heading1 />
        <Form />
      </div>
    </div>
  );
}

function RightColumnFormCard() {
  return (
    <div className="absolute content-stretch flex flex-col h-[419px] items-start left-[74px] right-[845px] top-[74px]" data-name="Right Column: Form Card">
      <div className="absolute bg-[rgba(31,101,214,0.05)] blur-[27.844px] right-[-20.44px] rounded-[8700.429px] size-[111.377px] top-[-20.88px]" data-name="Decorative background element" />
      <div className="absolute bg-[rgba(31,101,214,0.1)] blur-[27.844px] bottom-[-21.65px] left-[-20.88px] rounded-[8700.429px] size-[111.377px]" data-name="Overlay+Blur" />
      <BackgroundBorder />
    </div>
  );
}

function Container16() {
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

function Heading2() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[90.25px]">
        <p className="leading-[20px]">Market News</p>
      </div>
    </div>
  );
}

function Container15() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container16 />
        <Heading2 />
      </div>
    </div>
  );
}

function Container18() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10px] w-[23.36px]">
        <p className="leading-[15px]">MAR</p>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[16.86px]">
        <p className="leading-[16px]">15</p>
      </div>
    </div>
  );
}

function Background() {
  return (
    <div className="bg-[#f1f5f9] relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container18 />
        <Container19 />
      </div>
    </div>
  );
}

function Overlay1() {
  return (
    <div className="absolute bg-[rgba(31,101,214,0.1)] content-stretch flex items-start left-0 px-[6px] py-px rounded-[12px] top-[-1px]" data-name="Overlay">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f65d6] text-[8px] uppercase w-[34.64px]">
        <p className="leading-[12px]">Launch</p>
      </div>
    </div>
  );
}

function Container20() {
  return (
    <div className="h-[40px] relative shrink-0 w-[168px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Overlay1 />
        <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[11px] top-[24px] w-[168.13px]">
          <p className="leading-[16px]">Multi-Asset Fund NFO opens</p>
        </div>
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex gap-[16px] h-[52px] items-center pb-[13px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#f8fafc] border-b border-solid inset-0 pointer-events-none" />
      <Background />
      <Container20 />
    </div>
  );
}

function Container22() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10px] w-[23.36px]">
        <p className="leading-[15px]">MAR</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[17.72px]">
        <p className="leading-[16px]">14</p>
      </div>
    </div>
  );
}

function Background1() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <Container22 />
      <Container23 />
    </div>
  );
}

function Overlay2() {
  return (
    <div className="absolute bg-[rgba(31,101,214,0.1)] content-stretch flex items-start left-0 px-[6px] py-px rounded-[12px] top-[-1px]" data-name="Overlay">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f65d6] text-[8px] uppercase w-[32.44px]">
        <p className="leading-[12px]">Update</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[40px] relative shrink-0 w-[168px]" data-name="Container">
      <Overlay2 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[11px] top-[24px] w-[168.16px]">
        <p className="leading-[16px]">Tax planning guide FY 24-25</p>
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[4px] relative shrink-0 w-full" data-name="Container">
      <Background1 />
      <Container24 />
    </div>
  );
}

function Container26() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10px] w-[23.36px]">
        <p className="leading-[15px]">MAR</p>
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[18px]">
        <p className="leading-[16px]">12</p>
      </div>
    </div>
  );
}

function Background2() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <Container26 />
      <Container27 />
    </div>
  );
}

function Overlay3() {
  return (
    <div className="absolute bg-[rgba(31,101,214,0.1)] content-stretch flex items-start left-0 px-[6px] py-px rounded-[12px] top-[-1px]" data-name="Overlay">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f65d6] text-[8px] uppercase w-[35px]">
        <p className="leading-[12px]">Launch</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="h-full relative shrink-0 w-[168.16px]" data-name="Container">
      <Overlay3 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[27px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[11px] top-[29.5px] w-[239px]">
        <p className="leading-[16px]">Kotak Multi-Asset Active FoF NFO opens for subscription</p>
      </div>
    </div>
  );
}

function Container25() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[4px] relative shrink-0 w-full" data-name="Container">
      <Background2 />
      <div className="flex flex-row items-center self-stretch">
        <Container28 />
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10px] w-[23.36px]">
        <p className="leading-[15px]">MAR</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[22px]">
        <p className="leading-[16px]">10</p>
      </div>
    </div>
  );
}

function Background3() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <Container30 />
      <Container31 />
    </div>
  );
}

function Overlay4() {
  return (
    <div className="absolute bg-[rgba(31,101,214,0.1)] content-stretch flex items-start left-0 px-[6px] py-px rounded-[12px] top-[-1px]" data-name="Overlay">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f65d6] text-[8px] uppercase w-[42px]">
        <p className="leading-[12px]">analysis</p>
      </div>
    </div>
  );
}

function Container32() {
  return (
    <div className="h-[40px] relative shrink-0 w-[168px]" data-name="Container">
      <Overlay4 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[28px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[11px] top-[30px] w-[247px]">
        <p className="leading-[16px]">Strait of Hormuz: Impact of energy shocks on Indian markets</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[4px] relative shrink-0 w-full" data-name="Container">
      <Background3 />
      <Container32 />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[10px] w-[23.36px]">
        <p className="leading-[15px]">MAR</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[22px]">
        <p className="leading-[16px]">09</p>
      </div>
    </div>
  );
}

function Background4() {
  return (
    <div className="bg-[#f1f5f9] content-stretch flex flex-col items-center justify-center relative rounded-[12px] shrink-0 size-[48px]" data-name="Background">
      <Container34 />
      <Container35 />
    </div>
  );
}

function Overlay5() {
  return (
    <div className="absolute bg-[rgba(31,101,214,0.1)] content-stretch flex items-start left-0 px-[6px] py-px rounded-[12px] top-[-1px]" data-name="Overlay">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:ExtraBold',sans-serif] h-[12px] justify-center leading-[0] not-italic relative shrink-0 text-[#1f65d6] text-[8px] uppercase w-[34px]">
        <p className="leading-[12px]">Update</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="h-[40px] relative shrink-0 w-[168px]" data-name="Container">
      <Overlay5 />
      <div className="-translate-y-1/2 absolute flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[24px] justify-center leading-[0] left-0 not-italic text-[#0f172a] text-[11px] top-[28px] w-[245px]">
        <p className="leading-[16px]">{`New STT rates for F&O: Calculating your transaction costs`}</p>
      </div>
    </div>
  );
}

function Container33() {
  return (
    <div className="content-stretch flex gap-[16px] items-center pb-[4px] relative shrink-0 w-full" data-name="Container">
      <Background4 />
      <Container36 />
    </div>
  );
}

function Container17() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start relative size-full">
        <HorizontalBorder />
        <Container21 />
        <Container25 />
        <Container29 />
        <Container33 />
      </div>
    </div>
  );
}

function MarketNews() {
  return (
    <div className="absolute bg-white content-stretch flex flex-col gap-[16px] h-[419px] items-start left-[846px] p-[25px] right-[75px] rounded-[24px] top-[74px]" data-name="Market News">
      <div aria-hidden="true" className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[24px]" />
      <Container15 />
      <Container17 />
    </div>
  );
}

export default function Component() {
  return (
    <div className="relative size-full" style={{ backgroundImage: "linear-gradient(-5.09747e-06deg, rgba(225, 237, 255, 0.5) 0%, rgba(255, 255, 255, 0.5) 100%), linear-gradient(90deg, rgb(255, 255, 255) 0%, rgb(255, 255, 255) 100%)" }} data-name="16">
      <SectionBluechipBulletinBanner />
      <RightColumnFormCard />
      <MarketNews />
    </div>
  );
}
