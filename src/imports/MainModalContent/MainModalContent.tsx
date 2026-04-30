import svgPaths from "./svg-24gaptl8wo";

function Heading() {
  return (
    <div className="bg-white relative shrink-0 w-full" data-name="Heading 1">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Inter:Bold',sans-serif] font-bold from-[#1e40af] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-[transparent] text-center to-[#f97316] tracking-[1px] uppercase w-[266px]">
          <p className="leading-[28px]">Download Bulletin</p>
        </div>
      </div>
    </div>
  );
}

function ModalHeader() {
  return (
    <div className="content-stretch flex flex-col items-start pb-[25px] pt-[24px] relative shrink-0 w-full" data-name="Modal Header">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-b border-solid inset-0 pointer-events-none" />
      <Heading />
    </div>
  );
}

function Container() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Montserrat:Bold',sans-serif] h-[59px] justify-center leading-[0] not-italic relative shrink-0 text-[#0d3068] text-[0px] text-center w-full">
        <p className="text-[24px]">
          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[29.25px]">‘Bluechip Bulletin’</span>
          <span className="font-['Inter:Regular',sans-serif] font-normal leading-[29.25px] text-[#374151]">{` the most preferred `}</span>
          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[29.25px] text-[#374151]">Retail Customer Investment Newsletter</span>
          <span className="font-['Inter:Regular',sans-serif] font-normal leading-[29.25px] text-[#374151]">{` in India.`}</span>
        </p>
      </div>
    </div>
  );
}

function Container1() {
  return (
    <div className="content-stretch flex flex-col items-center relative shrink-0 w-full" data-name="Container">
      <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[40px] justify-center leading-[0] not-italic relative shrink-0 text-[#4b5563] text-[14px] text-center w-full">
        <p>
          <span className="font-['Inter:Regular',sans-serif] font-normal leading-[20px]">{`It is updated with latest information on various financial products and availed by more than `}</span>
          <span className="font-['Inter:Bold',sans-serif] font-bold leading-[20px] text-[#0d3068]">{`5 Lac Customers `}</span>
          <span className="font-['Inter:Regular',sans-serif] font-normal leading-[20px]">every month.</span>
        </p>
      </div>
    </div>
  );
}

function InformationContent() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-name="Information Content">
      <Container />
      <Container1 />
    </div>
  );
}

function PrimaryCta() {
  return (
    <div className="content-stretch flex items-start justify-center py-[24px] relative shrink-0 w-full" data-name="Primary CTA">
      <div className="bg-clip-text bg-gradient-to-r flex flex-col font-['Inter:Bold',sans-serif] font-bold from-[#1e40af] h-[28px] justify-center leading-[0] not-italic relative shrink-0 text-[18px] text-[transparent] text-center to-[#f97316] w-[312px]">
        <p className="leading-[28px]">Download Your Latest Copy below</p>
      </div>
    </div>
  );
}

function Heading1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Heading 3">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <div className="flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[16px] w-full">
          <p className="leading-[24px]">Bluechip Bulletin Archive</p>
        </div>
      </div>
    </div>
  );
}

function BackgroundHorizontalBorder() {
  return (
    <div className="bg-[#f3f4f6] relative shrink-0 w-full" data-name="Background+HorizontalBorder">
      <div aria-hidden="true" className="absolute border-[#e5e7eb] border-b border-solid inset-0 pointer-events-none" />
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start pb-[9px] pt-[8px] px-[16px] relative size-full">
        <Heading1 />
      </div>
    </div>
  );
}

function CharmDownload() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="charm:download">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="charm:download">
          <path d={svgPaths.pba5a858} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function ItemLink() {
  return (
    <div className="relative shrink-0 w-full" data-name="Item → Link">
      <div className="flex flex-row items-center size-full">
        <div className="content-stretch flex items-center justify-between px-[16px] py-[12px] relative size-full">
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[16px] w-[318px]">
            <p className="leading-[24px]">Bluechip Bulletin - 16th to 31st Mar’ 2026</p>
          </div>
          <CharmDownload />
        </div>
      </div>
    </div>
  );
}

function CharmDownload1() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="charm:download">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="charm:download">
          <path d={svgPaths.pba5a858} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Link() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[16px] py-[12px] relative size-full">
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[16px] w-[320px]">
            <p className="leading-[24px]">Bluechip Bulletin - 1st to 15th Mar’ 2026</p>
          </div>
          <CharmDownload1 />
        </div>
      </div>
    </div>
  );
}

function Item() {
  return (
    <div className="content-stretch flex flex-col items-start pt-px relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-solid border-t inset-0 pointer-events-none" />
      <Link />
    </div>
  );
}

function CharmDownload2() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="charm:download">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="charm:download">
          <path d={svgPaths.pba5a858} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Link1() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[16px] py-[12px] relative size-full">
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[16px] w-[321px]">
            <p className="leading-[24px]">Bluechip Bulletin - 16th to 28th Feb’ 2026</p>
          </div>
          <CharmDownload2 />
        </div>
      </div>
    </div>
  );
}

function Item1() {
  return (
    <div className="content-stretch flex flex-col items-start pt-px relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-solid border-t inset-0 pointer-events-none" />
      <Link1 />
    </div>
  );
}

function CharmDownload3() {
  return (
    <div className="relative shrink-0 size-[16px]" data-name="charm:download">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
        <g id="charm:download">
          <path d={svgPaths.pba5a858} id="Vector" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" />
        </g>
      </svg>
    </div>
  );
}

function Link2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Link">
      <div className="flex flex-row items-center size-full">
        <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex items-center justify-between px-[16px] py-[12px] relative size-full">
          <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[24px] justify-center leading-[0] not-italic relative shrink-0 text-[#374151] text-[16px] w-[308px]">
            <p className="leading-[24px]">Bluechip Bulletin - 1st to 15th Feb’ 2026</p>
          </div>
          <CharmDownload3 />
        </div>
      </div>
    </div>
  );
}

function Item2() {
  return (
    <div className="content-stretch flex flex-col items-start pt-px relative shrink-0 w-full" data-name="Item">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-solid border-t inset-0 pointer-events-none" />
      <Link2 />
    </div>
  );
}

function List() {
  return (
    <div className="relative shrink-0 w-full" data-name="List">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-start relative size-full">
        <ItemLink />
        <Item />
        <Item1 />
        <Item2 />
      </div>
    </div>
  );
}

function ArchiveSection() {
  return (
    <div className="relative rounded-[8px] shrink-0 w-full" data-name="Archive Section">
      <div className="content-stretch flex flex-col items-start p-px relative rounded-[inherit] w-full">
        <BackgroundHorizontalBorder />
        <List />
      </div>
      <div aria-hidden="true" className="absolute border border-[#e5e7eb] border-solid inset-0 pointer-events-none rounded-[8px]" />
    </div>
  );
}

function Container2() {
  return (
    <div className="relative shrink-0 w-full" data-name="Container">
      <div className="bg-clip-padding border-0 border-[transparent] border-solid content-stretch flex flex-col items-center relative size-full">
        <div className="flex flex-col font-['Inter:Regular',sans-serif] font-normal h-[16px] justify-center leading-[0] not-italic relative shrink-0 text-[#6b7280] text-[12px] text-center w-[370px]">
          <p className="leading-[16px]">For any queries, please contact your nearest Bluechip branch.</p>
        </div>
      </div>
    </div>
  );
}

function ModalFooter() {
  return (
    <div className="bg-[#f9fafb] relative shrink-0 w-full" data-name="Modal Footer">
      <div aria-hidden="true" className="absolute border-[#f3f4f6] border-solid border-t inset-0 pointer-events-none" />
      <div className="content-stretch flex flex-col items-start pb-[16px] pt-[17px] px-[32px] relative size-full">
        <Container2 />
      </div>
    </div>
  );
}

function Svg() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="SVG">
      <svg className="absolute block inset-0 size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="SVG">
          <path d="M6 18L18 6M6 6L18 18" id="Vector" stroke="var(--stroke-0, #9CA3AF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function CloseButton() {
  return (
    <div className="absolute content-stretch flex flex-col items-start right-[16px] top-[16px]" data-name="Close Button">
      <Svg />
    </div>
  );
}

export default function MainModalContent() {
  return (
    <div className="bg-white content-stretch flex flex-col items-center overflow-clip px-[24px] relative rounded-[12px] shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)] w-full" data-name="Main Modal Content">
      <ModalHeader />
      <InformationContent />
      <PrimaryCta />
      <ArchiveSection />
      <ModalFooter />
    </div>
  );
}
