import svgPaths from "./svg-kq372kvoix";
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
      <div className="absolute bg-[#0f172a] h-[2px] left-[633px] rounded-[8px] top-[55px] w-[49px]" />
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
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[55px]" data-name="Link">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#94a3b8] text-[12px] tracking-[0.6px] uppercase w-[55px]">
        <p className="leading-[16px]">Equity</p>
      </div>
    </div>
  );
}

function Container11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Public_Sans:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] relative shrink-0 text-[#0f172a] text-[12px] tracking-[0.6px] uppercase w-[121px]">
        <p className="leading-[16px]">Equity summary</p>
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
    <div className="absolute content-stretch flex flex-col items-start left-[79px] right-[80px] top-[258px]" data-name="Heading 1">
      <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] from-[#1e40af] h-[40px] justify-center leading-[0] not-italic relative shrink-0 text-[36px] text-[transparent] to-[#f97316] w-[289px]">
        <p className="leading-[40px]">Equity</p>
      </div>
    </div>
  );
}

function Link3() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative" data-name="Link">
      <div aria-hidden="true" className="absolute border-[#1e40af] border-b-2 border-solid inset-0 pointer-events-none" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] w-[110.55px]">
        <p className="leading-[20px]">Equity summary</p>
      </div>
    </div>
  );
}

function LinkMargin() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pr-[32px] relative self-stretch shrink-0" data-name="Link:margin">
      <Link3 />
    </div>
  );
}

function Link4() {
  return (
    <div className="bg-white relative self-stretch shrink-0" data-name="Link">
      <div className="content-stretch flex flex-col items-start pb-[8px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[14px] w-[94.66px]">
          <p className="leading-[20px]">Price Analysis</p>
        </div>
      </div>
    </div>
  );
}

function Link5() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[14px] w-[110.55px]">
        <p className="leading-[20px]">Volume Analysis</p>
      </div>
    </div>
  );
}

function LinkMargin1() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pl-[32px] relative self-stretch shrink-0" data-name="Link:margin">
      <Link5 />
    </div>
  );
}

function Link6() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col items-start min-h-px relative" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#64748b] text-[14px] w-[96.92px]">
        <p className="leading-[20px]">Index Analysis</p>
      </div>
    </div>
  );
}

function LinkMargin2() {
  return (
    <div className="content-stretch flex flex-col items-start justify-center pl-[32px] relative self-stretch shrink-0" data-name="Link:margin">
      <Link6 />
    </div>
  );
}

function Container12() {
  return (
    <div className="absolute content-stretch flex h-[28px] items-start left-[80px] top-[334px]" data-name="Container">
      <LinkMargin />
      <Link4 />
      <LinkMargin1 />
      <LinkMargin2 />
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e3a8a] text-[14px] w-[111.09px]">
          <p className="leading-[20px]">Gainers | Losers</p>
        </div>
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="SVG">
          <path d="M5.4 7.2L9 10.8L12.6 7.2" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.35" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill() {
  return (
    <div className="absolute content-stretch flex flex-col h-[26px] items-start justify-center left-0 overflow-clip pl-[51px] pr-[9px] py-[4px] top-0 w-[78px]" data-name="image fill">
      <Svg />
    </div>
  );
}

function Container13() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[13px] overflow-clip top-1/2" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black w-[23.95px]">
        <p className="leading-[16px]">NSE</p>
      </div>
    </div>
  );
}

function Options() {
  return (
    <div className="bg-white h-[26px] relative rounded-[4px] shrink-0 w-[78px]" data-name="Options">
      <div aria-hidden="true" className="absolute border border-[#bfdbfe] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <ImageFill />
        <Container13 />
      </div>
    </div>
  );
}

function OverlayHorizontalBorder() {
  return (
    <div className="bg-[rgba(239,246,255,0.3)] relative shrink-0 w-full" data-name="Overlay+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#eff6ff] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[17px] pt-[16px] px-[16px] relative size-full">
          <Heading1 />
          <Options />
        </div>
      </div>
    </div>
  );
}

function Cell() {
  return (
    <div className="relative shrink-0 w-[203.92px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] pt-px px-px relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-[135px]">
          <p className="leading-[16px]">Company</p>
        </div>
      </div>
    </div>
  );
}

function Cell1() {
  return (
    <div className="relative shrink-0 w-[90.8px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[8px] pt-px px-px relative size-full">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-right w-[21.48px]">
          <p className="leading-[16px]">LTP</p>
        </div>
      </div>
    </div>
  );
}

function Cell2() {
  return (
    <div className="relative shrink-0 w-[65.94px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[8px] pt-px px-px relative size-full">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-right w-[36.13px]">
          <p className="leading-[16px]">Chg%</p>
        </div>
      </div>
    </div>
  );
}

function HeaderRow() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pb-px relative shrink-0 w-full" data-name="Header → Row">
      <div aria-hidden="true" className="absolute border-[#eff6ff] border-b border-solid inset-0 pointer-events-none" />
      <Cell />
      <Cell1 />
      <Cell2 />
    </div>
  );
}

function Data() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[13px] pt-[12px] px-px relative shrink-0 w-[203.92px]" data-name="Data">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black w-[142px]">
        <p className="leading-[16px]">Ultratech Cement</p>
      </div>
    </div>
  );
}

function Data1() {
  return (
    <div className="content-stretch flex flex-col items-end pb-[13px] pt-[12px] px-px relative shrink-0 w-[90.8px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black text-right w-[53.36px]">
        <p className="leading-[16px]">11,099.00</p>
      </div>
    </div>
  );
}

function Data2() {
  return (
    <div className="content-stretch flex flex-col items-end pb-[13px] pt-[12px] px-px relative shrink-0 w-[65.94px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[38.06px]">
        <p className="leading-[16px]">4.55%</p>
      </div>
    </div>
  );
}

function Row() {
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
    <div className="relative shrink-0 w-[203.92px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[13px] pt-[12px] px-px relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black w-[122.33px]">
          <p className="leading-[16px]">{`Mahindra & Mahindra`}</p>
        </div>
      </div>
    </div>
  );
}

function Data4() {
  return (
    <div className="relative shrink-0 w-[90.8px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[13px] pt-[12px] px-px relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black text-right w-[47.19px]">
          <p className="leading-[16px]">3,036.10</p>
        </div>
      </div>
    </div>
  );
}

function Data5() {
  return (
    <div className="relative shrink-0 w-[65.94px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[13px] pt-[12px] px-px relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[38.19px]">
          <p className="leading-[16px]">3.58%</p>
        </div>
      </div>
    </div>
  );
}

function Row1() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#eff6ff] border-solid border-t inset-0 pointer-events-none" />
      <Data3 />
      <Data4 />
      <Data5 />
    </div>
  );
}

function Data6() {
  return (
    <div className="relative shrink-0 w-[203.92px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-px py-[12px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black w-[29.92px]">
          <p className="leading-[16px]">Trent</p>
        </div>
      </div>
    </div>
  );
}

function Data7() {
  return (
    <div className="relative shrink-0 w-[90.8px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end px-px py-[12px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black text-right w-[46.91px]">
          <p className="leading-[16px]">3,596.10</p>
        </div>
      </div>
    </div>
  );
}

function Data8() {
  return (
    <div className="relative shrink-0 w-[65.94px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end px-px py-[12px] relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[32.34px]">
          <p className="leading-[16px]">3.11%</p>
        </div>
      </div>
    </div>
  );
}

function Row2() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#eff6ff] border-solid border-t inset-0 pointer-events-none" />
      <Data6 />
      <Data7 />
      <Data8 />
    </div>
  );
}

function Body() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-1px] pb-px relative shrink-0 w-full" data-name="Body">
      <Row />
      <Row1 />
      <Row2 />
    </div>
  );
}

function Table() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="Table">
      <HeaderRow />
      <Body />
    </div>
  );
}

function Link7() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#2563eb] text-[12px] text-center w-[104px]">
        <p className="leading-[16px]">MORE GAINERS</p>
      </div>
    </div>
  );
}

function Container14() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <Table />
        <Link7 />
      </div>
    </div>
  );
}

function TopMovers() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-[380px]" data-name="Top Movers">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[39px] pt-px px-px relative rounded-[inherit] size-full">
        <OverlayHorizontalBorder />
        <Container14 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#eff6ff] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_4px_20px_0px_rgba(0,50,150,0.05)]" />
    </div>
  );
}

function Heading2() {
  return (
    <div className="relative shrink-0" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e3a8a] text-[14px] w-[102.25px]">
          <p className="leading-[20px]">Volume | Value</p>
        </div>
      </div>
    </div>
  );
}

function Svg1() {
  return (
    <div className="relative shrink-0 size-[18px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
        <g id="SVG">
          <path d="M5.4 7.2L9 10.8L12.6 7.2" id="Vector" stroke="var(--stroke-0, #6B7280)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.35" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill1() {
  return (
    <div className="absolute content-stretch flex flex-col h-[26px] items-start justify-center left-0 overflow-clip pl-[51px] pr-[9px] py-[4px] top-0 w-[78px]" data-name="image fill">
      <Svg1 />
    </div>
  );
}

function Container15() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[13px] overflow-clip top-1/2" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black w-[23.95px]">
        <p className="leading-[16px]">NSE</p>
      </div>
    </div>
  );
}

function Options1() {
  return (
    <div className="bg-white h-[26px] relative rounded-[4px] shrink-0 w-[78px]" data-name="Options">
      <div aria-hidden="true" className="absolute border border-[#bfdbfe] border-solid inset-0 pointer-events-none rounded-[4px]" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <ImageFill1 />
        <Container15 />
      </div>
    </div>
  );
}

function OverlayHorizontalBorder1() {
  return (
    <div className="bg-[rgba(239,246,255,0.3)] relative shrink-0 w-full" data-name="Overlay+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#eff6ff] border-b border-solid inset-0 pointer-events-none" />
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between pb-[17px] pt-[16px] px-[16px] relative size-full">
          <Heading2 />
          <Options1 />
        </div>
      </div>
    </div>
  );
}

function Cell3() {
  return (
    <div className="relative shrink-0 w-[161.36px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[8px] pt-px px-px relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] w-[87px]">
          <p className="leading-[16px]">Company</p>
        </div>
      </div>
    </div>
  );
}

function Cell4() {
  return (
    <div className="relative shrink-0 w-[102.16px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[8px] pt-px px-px relative size-full">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-right w-[21.48px]">
          <p className="leading-[16px]">LTP</p>
        </div>
      </div>
    </div>
  );
}

function Cell5() {
  return (
    <div className="relative shrink-0 w-[97.16px]" data-name="Cell">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[8px] pt-px px-px relative size-full">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[12px] text-right w-[36.13px]">
          <p className="leading-[16px]">Chg%</p>
        </div>
      </div>
    </div>
  );
}

function HeaderRow1() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pb-px relative shrink-0 w-full" data-name="Header → Row">
      <div aria-hidden="true" className="absolute border-[#eff6ff] border-b border-solid inset-0 pointer-events-none" />
      <Cell3 />
      <Cell4 />
      <Cell5 />
    </div>
  );
}

function Data9() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[13px] pt-[12px] px-px relative shrink-0 w-[161.36px]" data-name="Data">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black w-[63px]">
        <p className="leading-[16px]">Eternal</p>
      </div>
    </div>
  );
}

function Data10() {
  return (
    <div className="content-stretch flex flex-col items-end pb-[13px] pt-[12px] px-px relative shrink-0 w-[102.16px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black text-right w-[40.44px]">
        <p className="leading-[16px]">222.04</p>
      </div>
    </div>
  );
}

function Data11() {
  return (
    <div className="content-stretch flex flex-col items-end pb-[13px] pt-[12px] px-px relative shrink-0 w-[97.16px]" data-name="Data">
      <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[38.27px]">
        <p className="leading-[16px]">2.95%</p>
      </div>
    </div>
  );
}

function Row3() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] relative shrink-0 w-full" data-name="Row">
      <Data9 />
      <Data10 />
      <Data11 />
    </div>
  );
}

function Data12() {
  return (
    <div className="relative shrink-0 w-[161.36px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[13px] pt-[12px] px-px relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black w-[65.3px]">
          <p className="leading-[16px]">HDFC Bank</p>
        </div>
      </div>
    </div>
  );
}

function Data13() {
  return (
    <div className="relative shrink-0 w-[102.16px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[13px] pt-[12px] px-px relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black text-right w-[40.61px]">
          <p className="leading-[16px]">840.60</p>
        </div>
      </div>
    </div>
  );
}

function Data14() {
  return (
    <div className="relative shrink-0 w-[97.16px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end pb-[13px] pt-[12px] px-px relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[38.41px]">
          <p className="leading-[16px]">2.89%</p>
        </div>
      </div>
    </div>
  );
}

function Row4() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#eff6ff] border-solid border-t inset-0 pointer-events-none" />
      <Data12 />
      <Data13 />
      <Data14 />
    </div>
  );
}

function Data15() {
  return (
    <div className="relative shrink-0 w-[161.36px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start px-px py-[12px] relative size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black w-[19.55px]">
          <p className="leading-[16px]">ITC</p>
        </div>
      </div>
    </div>
  );
}

function Data16() {
  return (
    <div className="relative shrink-0 w-[102.16px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end px-px py-[12px] relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[12px] text-black text-right w-[40.03px]">
          <p className="leading-[16px]">308.25</p>
        </div>
      </div>
    </div>
  );
}

function Data17() {
  return (
    <div className="relative shrink-0 w-[97.16px]" data-name="Data">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-end px-px py-[12px] relative size-full">
        <div className="flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[38.52px]">
          <p className="leading-[16px]">2.26%</p>
        </div>
      </div>
    </div>
  );
}

function Row5() {
  return (
    <div className="content-stretch flex items-start justify-center mb-[-1px] pt-px relative shrink-0 w-full" data-name="Row">
      <div aria-hidden="true" className="absolute border-[#eff6ff] border-solid border-t inset-0 pointer-events-none" />
      <Data15 />
      <Data16 />
      <Data17 />
    </div>
  );
}

function Body1() {
  return (
    <div className="content-stretch flex flex-col items-start mb-[-1px] pb-px relative shrink-0 w-full" data-name="Body">
      <Row3 />
      <Row4 />
      <Row5 />
    </div>
  );
}

function Table1() {
  return (
    <div className="content-stretch flex flex-col items-start pb-px relative shrink-0 w-full" data-name="Table">
      <HeaderRow1 />
      <Body1 />
    </div>
  );
}

function Link8() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:SemiBold',sans-serif] h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#2563eb] text-[12px] text-center w-[109.36px]">
        <p className="leading-[16px]">MORE BY VOLUME</p>
      </div>
    </div>
  );
}

function Container16() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start p-[16px] relative size-full">
        <Table1 />
        <Link8 />
      </div>
    </div>
  );
}

function VolumeMovers() {
  return (
    <div className="bg-white relative rounded-[12px] shrink-0 w-[380px]" data-name="Volume Movers">
      <div className="content-stretch flex flex-col items-start overflow-clip pb-[39px] pt-px px-px relative rounded-[inherit] size-full">
        <OverlayHorizontalBorder1 />
        <Container16 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#eff6ff] border-solid inset-0 pointer-events-none rounded-[12px] shadow-[0px_4px_20px_0px_rgba(0,50,150,0.05)]" />
    </div>
  );
}

function Heading3() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-white w-full">
        <p className="leading-[28px]">Smart Quotes</p>
      </div>
    </div>
  );
}

function Heading3Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[16px] relative shrink-0 w-full" data-name="Heading 3:margin">
      <Heading3 />
    </div>
  );
}

function Container18() {
  return (
    <div className="flex-[1_0_0] min-w-px relative" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start overflow-clip relative rounded-[inherit] size-full">
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-[rgba(255,255,255,0.6)] w-full">
          <p className="leading-[normal]">Enter Company Name</p>
        </div>
      </div>
    </div>
  );
}

function Input() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-start justify-center px-[17px] py-[15px] relative size-full">
          <Container18 />
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Svg2() {
  return (
    <div className="absolute left-[215.66px] size-[24px] top-[13px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d="M7.2 9.6L12 14.4L16.8 9.6" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.8" />
        </g>
      </svg>
    </div>
  );
}

function ImageFill2() {
  return (
    <div className="absolute h-[50px] left-0 top-0 w-[251px]" data-name="image fill">
      <div className="flex flex-col justify-center overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start justify-center pl-[313.66px] pr-[9px] py-[13px] relative size-full">
          <Svg2 />
        </div>
      </div>
    </div>
  );
}

function Container19() {
  return (
    <div className="-translate-y-1/2 absolute content-stretch flex flex-col items-start left-[17px] overflow-clip right-[17.34px] top-1/2" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white w-[52px]">
        <p className="leading-[24px]">Equity</p>
      </div>
    </div>
  );
}

function Options2() {
  return (
    <div className="bg-[rgba(255,255,255,0.1)] h-[50px] relative rounded-[8px] shrink-0 w-full" data-name="Options">
      <div aria-hidden="true" className="absolute border border-[rgba(255,255,255,0.2)] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <ImageFill2 />
      <Container19 />
    </div>
  );
}

function Button() {
  return (
    <div className="bg-white content-stretch flex items-center justify-center py-[12px] relative rounded-[8px] shrink-0 w-full" data-name="Button">
      <div className="absolute bg-[rgba(255,255,255,0)] inset-[0_0.34px_0_0] rounded-[8px] shadow-[0px_10px_15px_-3px_rgba(0,0,0,0.1),0px_4px_6px_-4px_rgba(0,0,0,0.1)]" data-name="Button:shadow" />
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#1e3a8a] text-[16px] text-center w-[62.86px]">
        <p className="leading-[24px]">SUBMIT</p>
      </div>
    </div>
  );
}

function Container17() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start relative shrink-0 w-full" data-name="Container">
      <Input />
      <Options2 />
      <Button />
    </div>
  );
}

function Container20() {
  return <div className="h-[15px] shrink-0 w-full" data-name="Container" />;
}

function Margin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[24px] relative shrink-0 w-full" data-name="Margin">
      <Container20 />
    </div>
  );
}

function SearchTool() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center p-[24px] relative rounded-[12px] shadow-[0px_4px_20px_0px_rgba(0,50,150,0.05)] shrink-0 w-[299px]" style={{ backgroundImage: "linear-gradient(117.438deg, rgb(16, 92, 171) 0%, rgb(30, 27, 75) 100%)" }} data-name="Search Tool">
      <Heading3Margin />
      <Container17 />
      <Margin />
    </div>
  );
}

function InsightsSection() {
  return (
    <div className="-translate-x-1/2 absolute content-stretch flex gap-[24px] items-center justify-center left-[calc(50%-6.5px)] top-[1307px]" data-name="InsightsSection">
      <TopMovers />
      <VolumeMovers />
      <SearchTool />
    </div>
  );
}

function Heading4() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-[91.42px]">
        <p className="leading-[28px]">NIFTY 50</p>
      </div>
    </div>
  );
}

function Container24() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[32px] justify-center leading-[0] left-0 not-italic text-[#94a3b8] text-[12px] top-[16px] w-[123.14px]">
        <p className="leading-[normal]">As On 16-MAR-2026</p>
      </div>
    </div>
  );
}

function Container23() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[91.42px]" data-name="Container">
      <Heading4 />
      <Container24 />
    </div>
  );
}

function Container26() {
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

function Container25() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Container26 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[14px] w-[104.42px]">
        <p className="leading-[20px]">102.30 (0.44%)</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-[129px]">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[24px] w-[176px]">
        <p className="leading-[32px]">23,454.05</p>
      </div>
      <Container25 />
    </div>
  );
}

function Container22() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container23 />
        <Frame3 />
      </div>
    </div>
  );
}

function Container27() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[34px]">
        <p className="leading-[15px]">23,500</p>
      </div>
    </div>
  );
}

function Container28() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[34px]">
        <p className="leading-[15px]">23,450</p>
      </div>
    </div>
  );
}

function Container29() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[37px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[34.02px]">
        <p className="leading-[15px]">23,400</p>
      </div>
    </div>
  );
}

function Container30() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-full">
        <p className="leading-[15px]">23,350</p>
      </div>
    </div>
  );
}

function Container31() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-full">
        <p className="leading-[15px]">23,300</p>
      </div>
    </div>
  );
}

function YAxisLabels() {
  return (
    <div className="h-full relative shrink-0" data-name="Y-Axis Labels">
      <div className="content-stretch flex flex-col items-start justify-between pb-[24px] pr-[8px] relative size-full">
        <Container27 />
        <Container28 />
        <Container29 />
        <Container30 />
        <Container31 />
      </div>
    </div>
  );
}

function GridLines() {
  return (
    <div className="relative size-full" data-name="Grid Lines">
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

function Svg3() {
  return <div className="h-[215px] shrink-0 w-full" data-name="SVG" />;
}

function TooltipIndicator() {
  return <div className="absolute inset-[-16.32%_30.47%_70%_50.47%]" data-name="Tooltip Indicator" />;
}

function Container33() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="flex flex-col justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pt-[16px] px-[8px] relative size-full">
          <Svg3 />
          <TooltipIndicator />
        </div>
      </div>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute h-[169.234px] left-[5px] top-[42.77px] w-[436.542px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 436.884 169.234">
        <g id="Group 11">
          <path d={svgPaths.p24e4b880} fill="url(#paint0_linear_2_5260)" id="Vector 2" />
          <g id="Group 10">
            <path d={svgPaths.p2be83500} id="Vector 1" stroke="var(--stroke-0, #22C55E)" strokeWidth="1.74308" />
            <g id="Group 5">
              <circle cx="6" cy="163.234" fill="var(--fill-0, #22C55E)" id="Ellipse 13" r="3" />
              <circle cx="6" cy="163.234" id="Ellipse 14" r="5.56423" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.871542" />
            </g>
            <g id="Group 6">
              <circle cx="113.199" cy="135.772" fill="var(--fill-0, #22C55E)" id="Ellipse 13_2" r="3" />
              <circle cx="113.2" cy="135.772" id="Ellipse 14_2" r="5.56423" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.871542" />
            </g>
            <g id="Group 7">
              <circle cx="221.271" cy="94.8428" fill="var(--fill-0, #22C55E)" id="Ellipse 13_3" r="3" />
              <circle cx="221.271" cy="94.8428" id="Ellipse 14_3" r="5.56423" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.871542" />
            </g>
            <g id="Group 8">
              <circle cx="329.342" cy="49.9268" fill="var(--fill-0, #22C55E)" id="Ellipse 13_4" r="3" />
              <circle cx="329.342" cy="49.9268" id="Ellipse 14_4" r="5.56423" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.871542" />
            </g>
            <g id="Group 9">
              <circle cx="428.542" cy="6" fill="var(--fill-0, #22C55E)" id="Ellipse 13_5" r="3" />
              <circle cx="428.542" cy="6" id="Ellipse 14_5" r="5.56423" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.871542" />
            </g>
          </g>
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_5260" x1="437" x2="437" y1="163.216" y2="5.16211">
            <stop stopColor="white" />
            <stop offset="0.99927" stopColor="#BBFFD4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function BackgroundBorder() {
  return (
    <div className="bg-[#f8fafc] flex-[1_0_0] min-h-px relative rounded-[16px] w-full z-[2]" data-name="Background+Border">
      <div className="content-stretch flex flex-col items-start justify-center overflow-clip p-px relative rounded-[inherit] size-full">
        <div className="absolute flex inset-[1px_0_1px_-0.03px] items-center justify-center" style={{ containerType: "size" }}>
          <div className="-scale-x-100 flex-none h-[100cqh] w-[100cqw]">
            <GridLines />
          </div>
        </div>
        <Container33 />
        <Group />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container34() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[28px]">
        <p className="leading-[15px]">09:15</p>
      </div>
    </div>
  );
}

function Container35() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[30px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-full">
        <p className="leading-[15px]">10:30</p>
      </div>
    </div>
  );
}

function Container36() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[27px]">
        <p className="leading-[15px]">12:00</p>
      </div>
    </div>
  );
}

function Container37() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[28px]">
        <p className="leading-[15px]">13:30</p>
      </div>
    </div>
  );
}

function Container38() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[27px]">
        <p className="leading-[15px]">15:30</p>
      </div>
    </div>
  );
}

function XAxisLabels() {
  return (
    <div className="relative shrink-0 w-full" data-name="X-Axis Labels">
      <div className="content-stretch flex items-start justify-between pl-[8px] pr-[8.03px] relative size-full">
        <Container34 />
        <Container35 />
        <Container36 />
        <Container37 />
        <Container38 />
      </div>
    </div>
  );
}

function XAxisLabelsMargin() {
  return (
    <div className="content-stretch flex flex-col items-start pt-[8px] relative shrink-0 w-full z-[1]" data-name="X-Axis Labels:margin">
      <XAxisLabels />
    </div>
  );
}

function Container32() {
  return (
    <div className="content-stretch flex flex-[1_0_0] flex-col h-full isolate items-start min-w-px relative" data-name="Container">
      <BackgroundBorder />
      <XAxisLabelsMargin />
    </div>
  );
}

function EnhancedChartVisualization() {
  return (
    <div className="h-[256px] relative shrink-0 w-full" data-name="Enhanced Chart Visualization">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <YAxisLabels />
        <Container32 />
      </div>
    </div>
  );
}

function ChartArea() {
  return (
    <div className="relative self-stretch shrink-0 w-[544px]" data-name="Chart Area">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-r border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col gap-[24px] items-start pl-[24px] pr-[25px] py-[24px] relative size-full">
        <Container22 />
        <EnhancedChartVisualization />
      </div>
    </div>
  );
}

function Container21() {
  return (
    <div className="h-[392px] relative shrink-0 w-[546px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <ChartArea />
      </div>
    </div>
  );
}

function Container39() {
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

function Heading5() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container39 />
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[147px]">
          <p className="leading-[24px]">Other Key Indices</p>
        </div>
      </div>
    </div>
  );
}

function Container42() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[112px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-full">
        <p className="leading-[24px]">Bank Nifty</p>
      </div>
    </div>
  );
}

function Container44() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-[101px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[96px]">
        <p className="leading-[24px]">49,980.45</p>
      </div>
    </div>
  );
}

function Container45() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[94.38px]">
        <p className="leading-[16px]">+342.10 (0.69%)</p>
      </div>
    </div>
  );
}

function Container43() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container44 />
      <Container45 />
    </div>
  );
}

function Container41() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] pr-[11.99px] py-[12px] relative size-full">
          <Container42 />
          <Container43 />
        </div>
      </div>
    </div>
  );
}

function Container47() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-[76px]">
        <p className="leading-[24px]">Nifty IT</p>
      </div>
    </div>
  );
}

function Container49() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[91px]">
        <p className="leading-[24px]">34,512.90</p>
      </div>
    </div>
  );
}

function Container50() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#e11d48] text-[12px] text-right w-[91.02px]">
        <p className="leading-[16px]">-12.30 (-0.04%)</p>
      </div>
    </div>
  );
}

function Container48() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[91.02px]" data-name="Container">
      <Container49 />
      <Container50 />
    </div>
  );
}

function Container46() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[12px] relative size-full">
          <Container47 />
          <Container48 />
        </div>
      </div>
    </div>
  );
}

function Container52() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-[119px]">
        <p className="leading-[24px]">Nifty Next 50</p>
      </div>
    </div>
  );
}

function Container54() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[95px]">
        <p className="leading-[24px]">67,112.25</p>
      </div>
    </div>
  );
}

function Container55() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[95.13px]">
        <p className="leading-[16px]">+156.40 (0.23%)</p>
      </div>
    </div>
  );
}

function Container53() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[95.13px]" data-name="Container">
      <Container54 />
      <Container55 />
    </div>
  );
}

function Container51() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] pr-[11.99px] py-[12px] relative size-full">
          <Container52 />
          <Container53 />
        </div>
      </div>
    </div>
  );
}

function Container57() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-[113px]">
        <p className="leading-[24px]">Nifty Next 50</p>
      </div>
    </div>
  );
}

function Container59() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[95px]">
        <p className="leading-[24px]">67,112.25</p>
      </div>
    </div>
  );
}

function Container60() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[95.13px]">
        <p className="leading-[16px]">+156.40 (0.23%)</p>
      </div>
    </div>
  );
}

function Container58() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[95.13px]" data-name="Container">
      <Container59 />
      <Container60 />
    </div>
  );
}

function Container56() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] pr-[11.99px] py-[12px] relative size-full">
          <Container57 />
          <Container58 />
        </div>
      </div>
    </div>
  );
}

function Container40() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container41 />
        <Container46 />
        <Container51 />
        <Container56 />
      </div>
    </div>
  );
}

function OtherKeyIndices() {
  return (
    <div className="relative rounded-br-[24px] rounded-tr-[24px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-[546px]" data-name="Other Key Indices">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start p-[24px] relative size-full">
        <Heading5 />
        <Container40 />
      </div>
    </div>
  );
}

function Container62() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">ADVANCES</p>
      </div>
    </div>
  );
}

function Container63() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[76.621px]">
        <p className="leading-[25.559px]">1808</p>
      </div>
    </div>
  );
}

function Container61() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container62 />
        <Container63 />
      </div>
    </div>
  );
}

function IndexItem() {
  return (
    <div className="bg-white flex-[1_0_0] h-[61.158px] min-w-px relative rounded-[21.907px]" data-name="Index Item 1">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container61 />
        </div>
      </div>
    </div>
  );
}

function Container65() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">Unchange</p>
      </div>
    </div>
  );
}

function Container66() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[76.621px]">
        <p className="leading-[25.559px]">339</p>
      </div>
    </div>
  );
}

function Container64() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container65 />
        <Container66 />
      </div>
    </div>
  );
}

function IndexItem2() {
  return (
    <div className="bg-white flex-[1_0_0] h-[61.158px] min-w-px relative rounded-[21.907px]" data-name="Index Item 3">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container64 />
        </div>
      </div>
    </div>
  );
}

function Container68() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">High</p>
      </div>
    </div>
  );
}

function Container69() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[83.065px]">
        <p className="leading-[25.559px]">22955.25</p>
      </div>
    </div>
  );
}

function Container67() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container68 />
        <Container69 />
      </div>
    </div>
  );
}

function IndexItem4() {
  return (
    <div className="bg-white flex-[1_0_0] h-[61.158px] min-w-px relative rounded-[21.907px]" data-name="Index Item 5">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container67 />
        </div>
      </div>
    </div>
  );
}

function Container71() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">Declines</p>
      </div>
    </div>
  );
}

function Container72() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[76.621px]">
        <p className="leading-[25.559px]">2378</p>
      </div>
    </div>
  );
}

function Container70() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container71 />
        <Container72 />
      </div>
    </div>
  );
}

function IndexItem1() {
  return (
    <div className="bg-white flex-[1_0_0] h-[61.158px] min-w-px relative rounded-[21.907px]" data-name="Index Item 2">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container70 />
        </div>
      </div>
    </div>
  );
}

function Container74() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">High</p>
      </div>
    </div>
  );
}

function Container75() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[83.065px]">
        <p className="leading-[25.559px]">23284.65</p>
      </div>
    </div>
  );
}

function Container73() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container74 />
        <Container75 />
      </div>
    </div>
  );
}

function IndexItem3() {
  return (
    <div className="bg-white flex-[1_0_0] h-[61.158px] min-w-px relative rounded-[21.907px]" data-name="Index Item 4">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container73 />
        </div>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="bg-[#f7faff] relative shrink-0 w-[544px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start px-[24px] py-[12px] relative size-full">
        <IndexItem />
        <IndexItem2 />
        <IndexItem4 />
        <IndexItem1 />
        <IndexItem3 />
      </div>
    </div>
  );
}

function MainSpotlightCard() {
  return (
    <div className="bg-white h-[839px] relative rounded-[24px] shrink-0 w-[547px]" data-name="Main Spotlight Card">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container21 />
        <OtherKeyIndices />
        <Frame4 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_40px_0px_rgba(31,101,214,0.24)]" />
    </div>
  );
}

function MarketSnapshotContainer() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col h-[847px] items-start left-[calc(50%-286.5px)] top-[calc(50%-325px)] w-[547px]" data-name="Market Snapshot Container">
      <MainSpotlightCard />
    </div>
  );
}

function Heading6() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[20px] w-[91.42px]">
        <p className="leading-[28px]">NIFTY 50</p>
      </div>
    </div>
  );
}

function Container79() {
  return (
    <div className="h-[32px] relative shrink-0 w-full" data-name="Container">
      <div className="-translate-y-1/2 absolute flex flex-col font-['Inter:Semi_Bold',sans-serif] font-semibold h-[32px] justify-center leading-[0] left-0 not-italic text-[#94a3b8] text-[12px] top-[16px] w-[123.14px]">
        <p className="leading-[normal]">As On 16-MAR-2026</p>
      </div>
    </div>
  );
}

function Container78() {
  return (
    <div className="content-stretch flex flex-col gap-[4px] items-start relative shrink-0 w-[91.42px]" data-name="Container">
      <Heading6 />
      <Container79 />
    </div>
  );
}

function Container81() {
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

function Container80() {
  return (
    <div className="content-stretch flex items-center relative shrink-0" data-name="Container">
      <Container81 />
      <div className="flex flex-col font-['Inter:Medium',sans-serif] font-medium h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[14px] w-[104.42px]">
        <p className="leading-[20px]">102.30 (0.44%)</p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start justify-center relative shrink-0 w-[129px]">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[32px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[24px] w-[176px]">
        <p className="leading-[32px]">23,454.05</p>
      </div>
      <Container80 />
    </div>
  );
}

function Container77() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start justify-between relative size-full">
        <Container78 />
        <Frame5 />
      </div>
    </div>
  );
}

function Container82() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[34px]">
        <p className="leading-[15px]">23,500</p>
      </div>
    </div>
  );
}

function Container83() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[34px]">
        <p className="leading-[15px]">23,450</p>
      </div>
    </div>
  );
}

function Container84() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[37px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[34.02px]">
        <p className="leading-[15px]">23,400</p>
      </div>
    </div>
  );
}

function Container85() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-full">
        <p className="leading-[15px]">23,350</p>
      </div>
    </div>
  );
}

function Container86() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-full">
        <p className="leading-[15px]">23,300</p>
      </div>
    </div>
  );
}

function YAxisLabels1() {
  return (
    <div className="h-full relative shrink-0" data-name="Y-Axis Labels">
      <div className="content-stretch flex flex-col items-start justify-between pb-[24px] pr-[8px] relative size-full">
        <Container82 />
        <Container83 />
        <Container84 />
        <Container85 />
        <Container86 />
      </div>
    </div>
  );
}

function GridLines1() {
  return (
    <div className="absolute inset-[1px_1.03px_1px_1px]" data-name="Grid Lines">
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

function Group1() {
  return (
    <div className="h-[169.234px] relative shrink-0 w-[436.542px]">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 436.884 169.234">
        <g id="Group 12">
          <path d={svgPaths.p24e4b880} fill="url(#paint0_linear_2_5240)" id="Vector 2" />
          <g id="Group 10">
            <path d={svgPaths.p2be83500} id="Vector 1" stroke="var(--stroke-0, #22C55E)" strokeWidth="1.74308" />
            <g id="Group 5">
              <circle cx="6" cy="163.234" fill="var(--fill-0, #22C55E)" id="Ellipse 13" r="3" />
              <circle cx="6" cy="163.234" id="Ellipse 14" r="5.56423" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.871542" />
            </g>
            <g id="Group 6">
              <circle cx="113.199" cy="135.772" fill="var(--fill-0, #22C55E)" id="Ellipse 13_2" r="3" />
              <circle cx="113.2" cy="135.772" id="Ellipse 14_2" r="5.56423" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.871542" />
            </g>
            <g id="Group 7">
              <circle cx="221.271" cy="94.8428" fill="var(--fill-0, #22C55E)" id="Ellipse 13_3" r="3" />
              <circle cx="221.271" cy="94.8428" id="Ellipse 14_3" r="5.56423" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.871542" />
            </g>
            <g id="Group 8">
              <circle cx="329.342" cy="49.9268" fill="var(--fill-0, #22C55E)" id="Ellipse 13_4" r="3" />
              <circle cx="329.342" cy="49.9268" id="Ellipse 14_4" r="5.56423" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.871542" />
            </g>
            <g id="Group 9">
              <circle cx="428.542" cy="6" fill="var(--fill-0, #22C55E)" id="Ellipse 13_5" r="3" />
              <circle cx="428.542" cy="6" id="Ellipse 14_5" r="5.56423" stroke="var(--stroke-0, #D7F5E2)" strokeWidth="0.871542" />
            </g>
          </g>
        </g>
        <defs>
          <linearGradient gradientUnits="userSpaceOnUse" id="paint0_linear_2_5240" x1="437" x2="437" y1="163.216" y2="5.16211">
            <stop stopColor="white" />
            <stop offset="0.99927" stopColor="#BBFFD4" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

function TooltipIndicator1() {
  return <div className="absolute inset-[-16.32%_30.47%_70%_50.47%]" data-name="Tooltip Indicator" />;
}

function Container88() {
  return (
    <div className="flex-[1_0_0] min-h-px relative w-full" data-name="Container">
      <div className="flex flex-col justify-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start justify-center pt-[16px] px-[8px] relative size-full">
          <Group1 />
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
        <Container88 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#f1f5f9] border-solid inset-0 pointer-events-none rounded-[16px]" />
    </div>
  );
}

function Container89() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[28px]">
        <p className="leading-[15px]">09:15</p>
      </div>
    </div>
  );
}

function Container90() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[30px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-full">
        <p className="leading-[15px]">10:30</p>
      </div>
    </div>
  );
}

function Container91() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[27px]">
        <p className="leading-[15px]">12:00</p>
      </div>
    </div>
  );
}

function Container92() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[28px]">
        <p className="leading-[15px]">13:30</p>
      </div>
    </div>
  );
}

function Container93() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[15px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10px] w-[27px]">
        <p className="leading-[15px]">15:30</p>
      </div>
    </div>
  );
}

function XAxisLabels1() {
  return (
    <div className="relative shrink-0 w-full" data-name="X-Axis Labels">
      <div className="content-stretch flex items-start justify-between pl-[8px] pr-[8.03px] relative size-full">
        <Container89 />
        <Container90 />
        <Container91 />
        <Container92 />
        <Container93 />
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

function Container87() {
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
        <Container87 />
      </div>
    </div>
  );
}

function ChartArea1() {
  return (
    <div className="relative self-stretch shrink-0 w-[544px]" data-name="Chart Area">
      <div aria-hidden="true" className="absolute border-[#f1f5f9] border-r border-solid inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col gap-[24px] items-start pl-[24px] pr-[25px] py-[24px] relative size-full">
        <Container77 />
        <EnhancedChartVisualization1 />
      </div>
    </div>
  );
}

function Container76() {
  return (
    <div className="h-[392px] relative shrink-0 w-[546px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <ChartArea1 />
      </div>
    </div>
  );
}

function Container94() {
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

function Heading7() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-center relative size-full">
        <Container94 />
        <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] w-[147px]">
          <p className="leading-[24px]">Other Key Indices</p>
        </div>
      </div>
    </div>
  );
}

function Container97() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[112px]" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-full">
        <p className="leading-[24px]">Bank Nifty</p>
      </div>
    </div>
  );
}

function Container99() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-[101px]" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[96px]">
        <p className="leading-[24px]">49,980.45</p>
      </div>
    </div>
  );
}

function Container100() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[94.38px]">
        <p className="leading-[16px]">+342.10 (0.69%)</p>
      </div>
    </div>
  );
}

function Container98() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <Container99 />
      <Container100 />
    </div>
  );
}

function Container96() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] pr-[11.99px] py-[12px] relative size-full">
          <Container97 />
          <Container98 />
        </div>
      </div>
    </div>
  );
}

function Container102() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-[76px]">
        <p className="leading-[24px]">Nifty IT</p>
      </div>
    </div>
  );
}

function Container104() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[91px]">
        <p className="leading-[24px]">34,512.90</p>
      </div>
    </div>
  );
}

function Container105() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#e11d48] text-[12px] text-right w-[91.02px]">
        <p className="leading-[16px]">-12.30 (-0.04%)</p>
      </div>
    </div>
  );
}

function Container103() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[91.02px]" data-name="Container">
      <Container104 />
      <Container105 />
    </div>
  );
}

function Container101() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between p-[12px] relative size-full">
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
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-[119px]">
        <p className="leading-[24px]">Nifty Next 50</p>
      </div>
    </div>
  );
}

function Container109() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[95px]">
        <p className="leading-[24px]">67,112.25</p>
      </div>
    </div>
  );
}

function Container110() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#059669] text-[12px] text-right w-[95.13px]">
        <p className="leading-[16px]">+156.40 (0.23%)</p>
      </div>
    </div>
  );
}

function Container108() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-[95.13px]" data-name="Container">
      <Container109 />
      <Container110 />
    </div>
  );
}

function Container106() {
  return (
    <div className="relative rounded-[16px] shrink-0 w-full" data-name="Container">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between pl-[12px] pr-[11.99px] py-[12px] relative size-full">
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
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Medium',sans-serif] h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#334155] text-[16px] w-[113px]">
        <p className="leading-[24px]">Nifty Next 50</p>
      </div>
    </div>
  );
}

function Container114() {
  return (
    <div className="content-stretch flex flex-col items-end relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[16px] text-right w-[95px]">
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

function Container95() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <Container96 />
        <Container101 />
        <Container106 />
        <Container111 />
      </div>
    </div>
  );
}

function OtherKeyIndices1() {
  return (
    <div className="relative rounded-br-[24px] rounded-tr-[24px] shadow-[0px_1px_2px_0px_rgba(0,0,0,0.05)] shrink-0 w-[546px]" data-name="Other Key Indices">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col gap-[16px] items-start p-[24px] relative size-full">
        <Heading7 />
        <Container95 />
      </div>
    </div>
  );
}

function Container117() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">ADVANCES</p>
      </div>
    </div>
  );
}

function Container118() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[76.621px]">
        <p className="leading-[25.559px]">1808</p>
      </div>
    </div>
  );
}

function Container116() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container117 />
        <Container118 />
      </div>
    </div>
  );
}

function IndexItem5() {
  return (
    <div className="bg-white flex-[1_0_0] h-[61.158px] min-w-px relative rounded-[21.907px]" data-name="Index Item 1">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container116 />
        </div>
      </div>
    </div>
  );
}

function Container120() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">Unchange</p>
      </div>
    </div>
  );
}

function Container121() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[76.621px]">
        <p className="leading-[25.559px]">339</p>
      </div>
    </div>
  );
}

function Container119() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container120 />
        <Container121 />
      </div>
    </div>
  );
}

function IndexItem6() {
  return (
    <div className="bg-white flex-[1_0_0] h-[61.158px] min-w-px relative rounded-[21.907px]" data-name="Index Item 3">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container119 />
        </div>
      </div>
    </div>
  );
}

function Container123() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">High</p>
      </div>
    </div>
  );
}

function Container124() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[83.065px]">
        <p className="leading-[25.559px]">22955.25</p>
      </div>
    </div>
  );
}

function Container122() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container123 />
        <Container124 />
      </div>
    </div>
  );
}

function IndexItem7() {
  return (
    <div className="bg-white flex-[1_0_0] h-[61.158px] min-w-px relative rounded-[21.907px]" data-name="Index Item 5">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container122 />
        </div>
      </div>
    </div>
  );
}

function Container126() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">Declines</p>
      </div>
    </div>
  );
}

function Container127() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[76.621px]">
        <p className="leading-[25.559px]">2378</p>
      </div>
    </div>
  );
}

function Container125() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container126 />
        <Container127 />
      </div>
    </div>
  );
}

function IndexItem8() {
  return (
    <div className="bg-white flex-[1_0_0] h-[61.158px] min-w-px relative rounded-[21.907px]" data-name="Index Item 2">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container125 />
        </div>
      </div>
    </div>
  );
}

function Container129() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[14.605px] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[10.954px] text-center tracking-[-0.5477px] uppercase w-[75.507px]">
        <p className="leading-[14.605px]">High</p>
      </div>
    </div>
  );
}

function Container130() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold h-[25.559px] justify-center leading-[0] not-italic relative shrink-0 text-[#0f172a] text-[14px] text-center w-[83.065px]">
        <p className="leading-[25.559px]">23284.65</p>
      </div>
    </div>
  );
}

function Container128() {
  return (
    <div className="relative shrink-0 w-[76.676px]" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center justify-center relative size-full">
        <Container129 />
        <Container130 />
      </div>
    </div>
  );
}

function IndexItem9() {
  return (
    <div className="bg-white flex-[1_0_0] h-[61.158px] min-w-px relative rounded-[21.907px]" data-name="Index Item 4">
      <div aria-hidden="true" className="absolute border-[#e2e8f0] border-[0.913px] border-solid inset-0 pointer-events-none rounded-[21.907px] shadow-[0px_4px_24px_0px_rgba(16,92,171,0.12)]" />
      <div className="flex flex-col items-center size-full">
        <div className="content-stretch flex flex-col items-center justify-between p-[11.867px] relative size-full">
          <Container128 />
        </div>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="bg-[#f7faff] relative shrink-0 w-[544px]">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[8px] items-start px-[24px] py-[12px] relative size-full">
        <IndexItem5 />
        <IndexItem6 />
        <IndexItem7 />
        <IndexItem8 />
        <IndexItem9 />
      </div>
    </div>
  );
}

function MainSpotlightCard1() {
  return (
    <div className="bg-white h-[839px] relative rounded-[24px] shrink-0 w-[547px]" data-name="Main Spotlight Card">
      <div className="content-stretch flex flex-col items-start overflow-clip p-px relative rounded-[inherit] size-full">
        <Container76 />
        <OtherKeyIndices1 />
        <Frame6 />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e2e8f0] border-solid inset-0 pointer-events-none rounded-[24px] shadow-[0px_1px_40px_0px_rgba(31,101,214,0.24)]" />
    </div>
  );
}

function MarketSnapshotContainer1() {
  return (
    <div className="-translate-x-1/2 -translate-y-1/2 absolute content-stretch flex flex-col h-[847px] items-start left-[calc(50%+279.5px)] top-[calc(50%-329px)] w-[547px]" data-name="Market Snapshot Container">
      <MainSpotlightCard1 />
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
      <Heading />
      <Container12 />
      <InsightsSection />
      <MarketSnapshotContainer />
      <MarketSnapshotContainer1 />
    </div>
  );
}

function Container134() {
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

function Container135() {
  return (
    <div className="content-stretch flex flex-col items-start max-w-[384px] relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#94a3b8] text-[16px] w-full">
        <p className="leading-[26px] mb-0">{`Bluechip Corporate Investment Centre Private Limited is one of India's largest and most respected financial product distributors.`}</p>
        <p className="leading-[26px]">Serving millions since 1989.</p>
      </div>
    </div>
  );
}

function Svg4() {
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

function Link9() {
  return (
    <div className="bg-[rgba(30,41,59,0.5)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Link">
      <Svg4 />
    </div>
  );
}

function Svg5() {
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

function Link10() {
  return (
    <div className="bg-[rgba(30,41,59,0.5)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Link">
      <Svg5 />
    </div>
  );
}

function Svg6() {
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

function Link11() {
  return (
    <div className="bg-[rgba(30,41,59,0.5)] content-stretch flex items-center justify-center relative rounded-[9999px] shrink-0 size-[40px]" data-name="Link">
      <Svg6 />
    </div>
  );
}

function Container136() {
  return (
    <div className="content-stretch flex gap-[16px] items-start pt-[8px] relative shrink-0 w-full" data-name="Container">
      <Link9 />
      <Link10 />
      <Link11 />
    </div>
  );
}

function Container133() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[373.33px]" data-name="Container">
      <Container134 />
      <Container135 />
      <Container136 />
    </div>
  );
}

function Heading8() {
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

function Container137() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[119px]" data-name="Container">
      <Heading8 />
      <List />
    </div>
  );
}

function Heading9() {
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

function Container138() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[119px]" data-name="Container">
      <Heading9 />
      <List1 />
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

function Container139() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[119px]" data-name="Container">
      <Heading10 />
      <List2 />
    </div>
  );
}

function Heading11() {
  return (
    <div className="content-stretch flex flex-col items-start relative shrink-0 w-full" data-name="Heading 3">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Bold',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[16px] text-white tracking-[0.4px] w-full">
        <p className="leading-[24px]">Contact Us</p>
      </div>
    </div>
  );
}

function Container141() {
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
      <Container141 />
    </div>
  );
}

function Container142() {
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

function Container143() {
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
      <Container142 />
      <Container143 />
    </div>
  );
}

function Container144() {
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

function Container145() {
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
      <Container144 />
      <Container145 />
    </div>
  );
}

function Container146() {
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
      <Container146 />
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

function Container147() {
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

function Container148() {
  return (
    <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[14px] w-full">
        <p className="leading-[normal]">Email Address</p>
      </div>
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-[#1e293b] flex-[1_0_0] min-w-px relative rounded-bl-[6px] rounded-tl-[6px] self-stretch" data-name="Input">
      <div className="overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex flex-col items-start pb-[14px] pt-[13px] px-[16px] relative size-full">
          <Container148 />
        </div>
      </div>
    </div>
  );
}

function Container149() {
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

function Button1() {
  return (
    <div className="bg-[#105cab] content-stretch flex flex-col h-[44px] items-center justify-center px-[16px] py-[8px] relative rounded-br-[6px] rounded-tr-[6px] shrink-0" data-name="Button">
      <Container149 />
    </div>
  );
}

function Form() {
  return (
    <div className="relative shrink-0 w-full" data-name="Form">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-start relative size-full">
        <Input1 />
        <Button1 />
      </div>
    </div>
  );
}

function HorizontalBorder() {
  return (
    <div className="content-stretch flex flex-col gap-[16px] items-start pt-[41px] relative shrink-0 w-full" data-name="HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#1e293b] border-solid border-t inset-0 pointer-events-none" />
      <Container147 />
      <Form />
    </div>
  );
}

function Container140() {
  return (
    <div className="content-stretch flex flex-col gap-[24px] items-start relative self-stretch shrink-0 w-[268px]" data-name="Container">
      <Heading11 />
      <List3 />
      <HorizontalBorder />
    </div>
  );
}

function Container132() {
  return (
    <div className="absolute content-stretch flex gap-[48px] h-[351px] items-start justify-center left-[32px] right-[32px] top-0" data-name="Container">
      <Container133 />
      <Container137 />
      <Container138 />
      <Container139 />
      <Container140 />
    </div>
  );
}

function Link12() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[92.58px]">
        <p className="leading-[20px]">Privacy Policy</p>
      </div>
    </div>
  );
}

function Link13() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[112.77px]">
        <p className="leading-[20px]">Terms of Service</p>
      </div>
    </div>
  );
}

function Link14() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[70px]" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[111px]">
        <p className="leading-[20px]">Disclaimer</p>
      </div>
    </div>
  );
}

function Link15() {
  return (
    <div className="content-stretch flex flex-col items-start relative self-stretch shrink-0 w-[97px]" data-name="Link">
      <div className="flex flex-col font-['Plus_Jakarta_Sans:Regular',sans-serif] h-[20px] justify-center leading-[0] not-italic relative shrink-0 text-[#cbd5e1] text-[14px] w-[71px]">
        <p className="leading-[20px]">Feedback</p>
      </div>
    </div>
  );
}

function Container150() {
  return (
    <div className="h-[20px] relative shrink-0" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex gap-[24px] items-start relative size-full">
        <Link12 />
        <Link13 />
        <Link14 />
        <Link15 />
      </div>
    </div>
  );
}

function Container151() {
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
      <Container150 />
      <Container151 />
    </div>
  );
}

function Container152() {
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
      <Container152 />
    </div>
  );
}

function Container131() {
  return (
    <div className="h-[532.25px] max-w-[1280px] relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid relative size-full">
        <Container132 />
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
      <Container131 />
    </div>
  );
}

function Container155() {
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

function Container156() {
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

function Container157() {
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
          <Container155 />
          <Container156 />
          <Container157 />
        </div>
      </div>
    </div>
  );
}

function Container158() {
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

function Container159() {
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

function Container160() {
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
          <Container158 />
          <Container159 />
          <Container160 />
        </div>
      </div>
    </div>
  );
}

function Container161() {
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

function Container162() {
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

function Container163() {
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
          <Container161 />
          <Container162 />
          <Container163 />
        </div>
      </div>
    </div>
  );
}

function Container164() {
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

function Container165() {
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

function Container166() {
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
          <Container164 />
          <Container165 />
          <Container166 />
        </div>
      </div>
    </div>
  );
}

function Container167() {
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

function Container168() {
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

function Container169() {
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
          <Container167 />
          <Container168 />
          <Container169 />
        </div>
      </div>
    </div>
  );
}

function Container170() {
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

function Container171() {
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

function Container172() {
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
          <Container170 />
          <Container171 />
          <Container172 />
        </div>
      </div>
    </div>
  );
}

function Container173() {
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

function Container174() {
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

function Container175() {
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
          <Container173 />
          <Container174 />
          <Container175 />
        </div>
      </div>
    </div>
  );
}

function Container176() {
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

function Container177() {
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

function Container178() {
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
          <Container176 />
          <Container177 />
          <Container178 />
        </div>
      </div>
    </div>
  );
}

function Container179() {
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

function Container180() {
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

function Container181() {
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
          <Container179 />
          <Container180 />
          <Container181 />
        </div>
      </div>
    </div>
  );
}

function Container182() {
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

function Container183() {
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

function Container184() {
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
          <Container182 />
          <Container183 />
          <Container184 />
        </div>
      </div>
    </div>
  );
}

function Container185() {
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

function Container186() {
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

function Container187() {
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
          <Container185 />
          <Container186 />
          <Container187 />
        </div>
      </div>
    </div>
  );
}

function Container188() {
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

function Container189() {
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

function Container190() {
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
          <Container188 />
          <Container189 />
          <Container190 />
        </div>
      </div>
    </div>
  );
}

function Container154() {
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

function Container153() {
  return (
    <div className="absolute content-stretch flex flex-col items-start left-0 overflow-clip px-[2px] py-[8px] right-0 top-[112px]" data-name="Container">
      <Container154 />
    </div>
  );
}

export default function Equity() {
  return (
    <div className="bg-white relative size-full" data-name="Equity">
      <Component />
      <Component1 />
      <Container153 />
    </div>
  );
}
