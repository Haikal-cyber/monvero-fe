const NAV_LINKS = ['Capabilities', 'Industries', 'Approach', 'Case Studies']

const PROBLEMS = [
  ['01', 'Fragmented operations', 'Every handover between teams loses time, data, and accountability.'],
  ['02', 'Limited visibility', 'Shipments and exceptions surface only when it’s too late to act.'],
  ['03', 'Disconnected systems', 'TMS, WMS, ERP, and spreadsheets that never quite agree.'],
  ['04', 'Manual workflows', 'Repetitive administration that slows work and invites error.'],
  ['05', 'Scaling constraints', 'Processes that only hold up at today’s volume.'],
  ['06', 'No actionable insight', 'Data exists everywhere but rarely becomes a decision.'],
]

const PLAN_STEPS = [
  ['Reassign 2 trucks from Cikarang DC', 'Saves 4.5h'],
  ['Notify Surabaya warehouse of new ETA', 'Auto'],
  ['Hold dock 3 for priority unload', 'WMS'],
]

const SYSTEMS = [
  ['SAP S/4HANA', 'ERP', 'Synced 2 min ago'],
  ['Monvero WMS', 'Warehouse', 'Synced live'],
  ['Fleet TMS', 'Transport', 'Synced live'],
  ['Carrier APIs', '12 carriers', 'Synced 5 min ago'],
  ['Customs Portal', 'INSW', 'Synced 14 min ago'],
]

const FORECAST_BARS = [
  ['W1', 'h-[76px]', false],
  ['W2', 'h-[90px]', false],
  ['W3', 'h-[84px]', false],
  ['W4', 'h-[110px]', false],
  ['W5', 'h-[104px]', false],
  ['W6', 'h-[134px]', false],
  ['W7', 'h-[158px]', true],
  ['W8', 'h-[124px]', false],
]

const PILLARS = [
  ['Advisory', 'Business & technology consulting', 'Transformation strategy, process analysis, and technology roadmaps.'],
  ['Systems', 'Enterprise systems & integration', 'TMS, WMS, ERP, custom software, and API integration.'],
  ['Products', 'Software & SaaS', 'Proprietary platforms built for logistics operations.'],
  ['Intelligence', 'AI & automation', 'AI workflows, analytics, and predictive operations.'],
]

const STATS = [
  ['38%', 'less manual processing time', 'National 3PL, 14 warehouses'],
  ['99.2%', 'order accuracy after TMS–ERP integration', 'Regional retail distributor'],
  ['3.1×', 'faster freight quoting', 'Freight forwarder, Jakarta'],
  ['120+', 'operational workflows automated', 'Across active client programs'],
]

const APPROACH = [
  ['01', 'Understand', 'Map operations, systems, and bottlenecks first.'],
  ['02', 'Design', 'Solutions shaped around your operational reality.'],
  ['03', 'Integrate', 'Systems, data, and workflows connected end to end.'],
  ['04', 'Optimize', 'Measure outcomes and remove remaining friction.'],
  ['05', 'Evolve', 'Technology that grows as your network grows.'],
]

const CASES = [
  [
    'https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=1200&q=80',
    '3PL · Warehousing',
    'One operating picture across 14 warehouses',
    '−38% processing time',
  ],
  [
    'https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&w=1200&q=80',
    'Distribution',
    'Automated order-to-delivery orchestration',
    '99.2% order accuracy',
  ],
  [
    'https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1200&q=80',
    'Freight Forwarding',
    'Predictive fleet & capacity planning',
    '3.1× faster quoting',
  ],
]

const FOOTER_COLS = [
  ['Capabilities', ['Advisory', 'Systems', 'Products', 'Intelligence']],
  ['Company', ['About', 'Approach', 'Case Studies', 'Careers']],
  ['Contact', ['hello@monvero.co', '+62 21 5050 2200', 'Jakarta, Indonesia']],
]

function LogoMark({ size = 26 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" fill="none" aria-hidden="true">
      <path
        d="M5 24 L5 7 L15 17 L25 7 L25 24"
        stroke="#262626"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="5" cy="24" r="3" fill="#a3e635" stroke="#262626" strokeWidth="1.5" />
      <circle cx="15" cy="17" r="3" fill="#262626" />
      <circle cx="25" cy="24" r="3" fill="#a3e635" stroke="#262626" strokeWidth="1.5" />
    </svg>
  )
}

function PillTag({ children }) {
  return (
    <div className="w-fit rounded-full border border-ink px-3 py-1">
      <span className="text-caption font-medium uppercase tracking-[0.08em] text-ink">{children}</span>
    </div>
  )
}

function StatusPill({ children }) {
  return (
    <div className="flex w-fit items-center gap-1.5 rounded-full border border-mint-edge bg-mint-wash px-2.5 py-1">
      <span className="h-1.5 w-1.5 rounded-full bg-mint-edge" />
      <span className="text-xs font-medium text-ink">{children}</span>
    </div>
  )
}

function PrimaryButton({ children, className = '' }) {
  return (
    <a
      href="#contact"
      className={`inline-flex items-center rounded-[4px] border border-ink bg-lime-sprint px-[18px] py-2.5 text-body-sm font-medium text-ink shadow-hard ${className}`}
    >
      {children}
    </a>
  )
}

function OutlineButton({ children }) {
  return (
    <a
      href="#approach"
      className="inline-flex items-center rounded-[4px] border border-ink bg-paper-white px-4 py-2.5 text-body-sm font-medium text-ink"
    >
      {children}
    </a>
  )
}

function ItalicWord({ children }) {
  return <em className="font-fraunces font-medium not-italic italic">{children}</em>
}

function Nav() {
  return (
    <header className="flex h-[67px] w-full items-center justify-center bg-paper-white">
      <div className="flex h-full w-full max-w-[1200px] items-center justify-between px-6">
        <a href="#" className="flex items-center gap-2.5">
          <LogoMark />
          <span className="text-lg font-semibold tracking-[0.12em] text-ink">MONVERO</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((item) => (
            <a key={item} href={`#${item.toLowerCase().replace(' ', '-')}`} className="text-body-sm font-medium text-ink">
              {item}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-5">
          <a href="#contact" className="hidden text-body-sm font-medium text-ink sm:block">
            Contact
          </a>
          <PrimaryButton className="!px-3.5 !py-1.5">Book a consultation</PrimaryButton>
        </div>
      </div>
    </header>
  )
}

function TopoWatermark() {
  return (
    <div className="pointer-events-none absolute left-0 top-0 h-[700px] w-[1440px] opacity-[0.09]" aria-hidden="true">
      <svg width="1440" height="700" viewBox="0 0 1440 700" fill="none">
        <g stroke="#262626" strokeWidth="1" fill="none">
          <path d="M1209 180 L1203 191 L1195 199 L1187 208 L1177 215 L1164 218 L1150 218 L1137 216 L1124 213 L1112 208 L1103 200 L1097 191 L1092 180 L1091 168 L1098 158 L1111 151 L1125 148 L1138 146 L1150 144 L1163 144 L1176 147 L1188 152 L1200 159 L1208 168Z" />
          <path d="M1279 180 L1266 203 L1250 223 L1232 241 L1210 257 L1181 264 L1150 263 L1122 258 L1094 252 L1067 241 L1047 224 L1033 203 L1023 180 L1020 154 L1035 131 L1063 116 L1095 110 L1123 106 L1150 101 L1179 101 L1207 107 L1234 118 L1260 133 L1278 155Z" />
          <path d="M1350 180 L1330 216 L1304 246 L1277 274 L1243 299 L1197 310 L1150 308 L1106 301 L1063 292 L1022 275 L991 248 L970 216 L954 180 L950 140 L972 104 L1016 81 L1065 71 L1108 65 L1150 58 L1194 57 L1238 67 L1280 83 L1320 107 L1348 141Z" />
          <path d="M1421 180 L1394 228 L1358 269 L1322 308 L1275 341 L1214 356 L1150 354 L1091 344 L1032 331 L977 308 L935 272 L906 228 L884 180 L879 126 L909 77 L969 46 L1036 33 L1094 24 L1150 15 L1210 14 L1269 27 L1326 49 L1380 81 L1418 127Z" />
          <path d="M1491 180 L1457 241 L1413 292 L1367 341 L1308 383 L1230 402 L1150 399 L1075 387 L1001 371 L932 341 L879 296 L843 241 L815 180 L808 112 L846 50 L922 11 L1006 -5 L1079 -16 L1150 -28 L1226 -29 L1300 -13 L1372 15 L1441 56 L1488 113Z" />
          <path d="M1562 180 L1521 254 L1467 315 L1412 374 L1341 425 L1247 449 L1150 444 L1060 430 L971 410 L887 375 L823 320 L779 254 L746 180 L738 98 L783 23 L875 -24 L976 -43 L1064 -57 L1150 -71 L1241 -72 L1332 -53 L1418 -19 L1501 30 L1558 99Z" />
          <path d="M1633 180 L1584 266 L1521 339 L1457 408 L1373 467 L1264 495 L1150 490 L1044 472 L940 450 L842 408 L767 344 L716 266 L676 180 L667 84 L720 -4 L827 -59 L946 -82 L1050 -97 L1150 -114 L1257 -115 L1363 -93 L1464 -53 L1561 4 L1628 85Z" />
          <path d="M1703 180 L1648 279 L1575 362 L1502 441 L1406 509 L1280 541 L1150 535 L1029 515 L909 489 L797 442 L711 368 L652 279 L607 180 L596 70 L657 -31 L780 -94 L916 -120 L1035 -138 L1150 -157 L1273 -159 L1394 -133 L1510 -87 L1621 -21 L1697 71Z" />
          <path d="M220 560 L217 567 L212 574 L205 579 L198 583 L190 588 L180 592 L169 591 L159 587 L151 581 L144 576 L138 568 L137 560 L141 552 L146 546 L153 540 L161 536 L171 534 L180 533 L190 532 L202 531 L213 535 L220 543 L221 552Z" />
          <path d="M282 560 L275 579 L262 595 L244 607 L226 619 L206 632 L180 640 L152 638 L128 627 L107 614 L88 599 L73 581 L71 560 L81 540 L95 524 L111 509 L132 499 L156 495 L180 492 L206 488 L236 488 L265 497 L281 517 L284 539Z" />
          <path d="M343 560 L332 590 L311 616 L283 636 L254 655 L222 675 L180 689 L135 686 L96 668 L63 646 L32 623 L8 594 L5 560 L20 528 L43 502 L70 478 L104 462 L142 455 L180 451 L222 445 L271 444 L316 459 L342 491 L347 527Z" />
          <path d="M405 560 L390 602 L360 637 L321 665 L282 690 L237 718 L180 737 L117 733 L64 709 L19 679 L-24 647 L-57 607 L-61 560 L-40 516 L-8 479 L28 448 L75 425 L128 415 L180 410 L237 402 L305 400 L368 421 L403 465 L411 514Z" />
        </g>
      </svg>
    </div>
  )
}

function OperationsThreadCard() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-ink bg-paper-white shadow-hard">
      <div className="flex items-center justify-between border-b border-rule px-[18px] py-3.5">
        <div className="flex flex-col gap-0.5">
          <span className="text-[15px] font-semibold text-ink">Operations Thread</span>
          <span className="text-xs text-muted-gray">Jakarta Hub · Today, 09:42</span>
        </div>
        <StatusPill>All systems operational</StatusPill>
      </div>
      <div className="flex flex-col gap-3.5 bg-cream px-[18px] py-[18px]">
        <div className="flex gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-ink">
            <span className="text-[10px] font-semibold text-paper-white">TMS</span>
          </div>
          <div className="flex flex-1 flex-col gap-1 rounded-lg border border-rule bg-paper-white px-3 py-2.5">
            <span className="text-[13px] font-semibold text-ink">SHP-2041 delayed at Tg. Priok</span>
            <span className="text-[13px] leading-[1.45] text-muted">
              Vessel berth slot moved +6h. 3 downstream deliveries to Surabaya at risk.
            </span>
          </div>
        </div>
        <div className="flex gap-2.5">
          <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-ink bg-lime-sprint">
            <span className="text-[11px] font-bold text-ink">M</span>
          </div>
          <div className="flex flex-1 flex-col gap-2 rounded-lg border border-ink bg-paper-white px-3 py-2.5">
            <span className="text-[13px] font-semibold text-ink">Suggested re-plan</span>
            {PLAN_STEPS.map(([step, meta]) => (
              <div key={step} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="h-3.5 w-3.5 rounded-[3px] border border-ink bg-lime-sprint" />
                  <span className="text-[13px] text-ink">{step}</span>
                </div>
                <span className="text-[11px] font-medium uppercase tracking-[0.08em] text-muted-gray">{meta}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="grid grid-cols-3 border-t border-rule">
        {[
          ['96.4%', 'On-time delivery'],
          ['1,284', 'Active shipments'],
          ['14', 'Warehouses live'],
        ].map(([num, label], i) => (
          <div key={label} className={`flex flex-col gap-0.5 px-[18px] py-3 ${i < 2 ? 'border-r border-rule' : ''}`}>
            <span className="text-xl font-semibold tracking-[-0.02em] text-ink">{num}</span>
            <span className="text-xs text-muted-gray">{label}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="relative flex w-full justify-center overflow-hidden bg-paper-white pb-[72px] pt-16">
      <div
        className="pointer-events-none absolute -top-40 right-[-80px] h-[760px] w-[760px] rounded-full"
        style={{ background: 'radial-gradient(circle, rgba(163,230,53,0.38) 0%, transparent 62%)' }}
        aria-hidden="true"
      />
      <TopoWatermark />
      <div className="relative flex w-full max-w-[1200px] flex-col items-center gap-10 px-6 lg:flex-row lg:gap-14">
        <div className="flex w-full max-w-[580px] shrink-0 flex-col gap-6">
          <PillTag>Logistics &amp; Supply Chain Technology Partner</PillTag>
          <h1 className="text-[42px] font-semibold leading-[1.1] tracking-[-0.02em] text-black-ink md:text-display">
            Technology that <ItalicWord>actually</ItalicWord> moves business forward.
          </h1>
          <p className="max-w-[520px] text-body leading-body text-muted">
            We help logistics and supply chain businesses connect their operations, systems, and data — so every
            shipment, warehouse, and decision moves in step.
          </p>
          <div className="flex items-center gap-3 pt-2">
            <PrimaryButton>Explore our capabilities</PrimaryButton>
            <OutlineButton>See how we work</OutlineButton>
          </div>
        </div>
        <OperationsThreadCard />
      </div>
    </section>
  )
}

function ProblemStatement() {
  return (
    <section className="flex w-full justify-center border-y border-rule bg-cream py-20">
      <div className="flex w-full max-w-[1200px] flex-col gap-12 px-6">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex max-w-[680px] flex-col gap-4">
            <PillTag>Challenges we solve</PillTag>
            <h2 className="text-heading-lg font-semibold leading-heading-lg tracking-heading-lg text-ink">
              Logistics doesn’t lack effort. It lacks <ItalicWord>connection</ItalicWord>.
            </h2>
          </div>
          <p className="max-w-[380px] text-body leading-body text-muted">
            Six frictions we see in almost every operation — and remove first.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {PROBLEMS.map(([num, title, desc]) => (
            <div key={num} className="flex flex-col gap-2 border-t border-ink pt-4">
              <span className="text-caption font-medium tracking-[0.08em] text-muted-gray">{num}</span>
              <span className="text-subheading font-semibold tracking-[-0.01em] text-ink">{title}</span>
              <span className="text-body-sm leading-[1.5] text-muted">{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function IntegrationMapCard() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-ink bg-paper-white shadow-hard">
      <div className="flex items-center justify-between border-b border-rule px-[18px] py-3.5">
        <span className="text-[15px] font-semibold text-ink">Integration Map</span>
        <span className="text-xs text-muted-gray">5 systems · 2.1M events today</span>
      </div>
      <div className="flex flex-col bg-cream">
        {SYSTEMS.map(([name, type, sync]) => (
          <div key={name} className="flex items-center justify-between gap-4 border-b border-rule px-[18px] py-[13px] last:border-b-0">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-ink bg-lime-sprint" />
              <span className="text-sm font-medium text-ink">{name}</span>
              <span className="hidden rounded-full border border-ink px-2 py-0.5 sm:block">
                <span className="text-[11px] font-medium uppercase tracking-[0.06em] text-ink">{type}</span>
              </span>
            </div>
            <span className="whitespace-nowrap text-[13px] text-muted-gray">{sync}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function ForecastCard() {
  return (
    <div className="flex flex-1 flex-col overflow-hidden rounded-lg border border-ink bg-paper-white shadow-hard">
      <div className="flex items-center justify-between border-b border-rule px-[18px] py-3.5">
        <span className="text-[15px] font-semibold text-ink">Inbound Volume Forecast</span>
        <span className="text-xs text-muted-gray">Next 8 weeks · pallets</span>
      </div>
      <div className="flex items-end justify-between gap-3.5 bg-cream px-6 pb-3 pt-6">
        {FORECAST_BARS.map(([week, height, isPeak]) => (
          <div key={week} className="flex flex-1 flex-col items-center gap-2">
            <div
              className={`w-full rounded-t-[4px] border border-ink ${height} ${isPeak ? 'bg-lime-sprint' : 'bg-paper-white'}`}
            />
            <span className={`text-xs ${isPeak ? 'font-semibold text-ink' : 'text-muted-gray'}`}>{week}</span>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-2.5 border-t border-rule px-[18px] py-3.5">
        <span className="h-2 w-2 shrink-0 rounded-full border border-ink bg-lime-sprint" />
        <span className="text-[13px] text-ink">
          Peak expected in W7 (+42%). Recommend opening overflow bay at Cikarang DC.
        </span>
      </div>
    </div>
  )
}

function CapabilityFeatures() {
  return (
    <section id="capabilities" className="flex w-full justify-center bg-paper-white py-20">
      <div className="flex w-full max-w-[1200px] flex-col gap-20 px-6">
        <div className="flex flex-col items-center gap-4 text-center">
          <PillTag>Our capabilities</PillTag>
          <h2 className="max-w-[760px] text-heading-lg font-semibold leading-heading-lg tracking-heading-lg text-ink">
            One partner for <ItalicWord>every</ItalicWord> layer of your operation.
          </h2>
          <p className="max-w-[600px] text-body leading-body text-muted">
            From strategy to systems to intelligent automation — designed around how your business actually runs.
          </p>
        </div>

        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-20">
          <div className="flex w-full max-w-[460px] shrink-0 flex-col gap-4">
            <span className="text-caption font-medium uppercase tracking-[0.08em] text-muted-gray">Monvero Systems</span>
            <h3 className="text-heading font-semibold leading-heading tracking-heading text-ink">
              Every system, finally speaking the same language.
            </h3>
            <p className="text-body leading-body text-muted">
              TMS, WMS, ERP, and custom enterprise software — implemented and integrated through APIs so data flows once
              and stays consistent.
            </p>
            <a href="#contact" className="pt-1 text-body-sm font-medium text-ink underline underline-offset-4">
              Explore enterprise systems →
            </a>
          </div>
          <IntegrationMapCard />
        </div>

        <div className="flex flex-col items-center gap-10 lg:flex-row lg:gap-20">
          <ForecastCard />
          <div className="flex w-full max-w-[460px] shrink-0 flex-col gap-4">
            <span className="text-caption font-medium uppercase tracking-[0.08em] text-muted-gray">
              Monvero Intelligence
            </span>
            <h3 className="text-heading font-semibold leading-heading tracking-heading text-ink">
              Insight that shows up before the problem does.
            </h3>
            <p className="text-body leading-body text-muted">
              Data intelligence, predictive insights, and operational automation that turn scattered signals into clear
              next steps.
            </p>
            <a href="#contact" className="pt-1 text-body-sm font-medium text-ink underline underline-offset-4">
              Explore intelligent automation →
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PILLARS.map(([name, tagline, desc]) => (
            <div key={name} className="flex flex-col gap-2.5 rounded-lg border border-rule bg-cream p-6">
              <span className="text-caption font-medium uppercase tracking-[0.08em] text-muted-gray">Monvero</span>
              <span className="text-heading-sm font-semibold leading-heading-sm tracking-heading-sm text-ink">{name}</span>
              <span className="text-sm font-medium text-ink">{tagline}</span>
              <span className="text-sm leading-[1.5] text-muted">{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function StatsBand() {
  return (
    <section className="flex w-full justify-center border-y border-rule bg-cream py-20">
      <div className="flex w-full max-w-[1200px] flex-col gap-8 px-6">
        <h2 className="text-heading font-semibold leading-heading tracking-heading text-ink">
          Outcomes, <ItalicWord>measured</ItalicWord>.
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STATS.map(([num, desc, source]) => (
            <div key={num} className="flex flex-col gap-2.5 rounded-lg border border-rule bg-cream p-7">
              <span className="text-heading-lg font-semibold leading-none tracking-heading-lg text-ink">{num}</span>
              <span className="text-body leading-[1.45] text-muted">{desc}</span>
              <span className="pt-1.5 text-caption text-muted-gray">{source}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ApproachTimeline() {
  return (
    <section id="approach" className="flex w-full justify-center bg-paper-white py-20">
      <div className="flex w-full max-w-[1200px] flex-col gap-12 px-6">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="flex flex-col gap-4">
            <PillTag>Our approach</PillTag>
            <h2 className="text-heading-lg font-semibold leading-heading-lg tracking-heading-lg text-ink">
              Five steps. No guesswork.
            </h2>
          </div>
          <p className="max-w-[380px] text-body leading-body text-muted">
            We start from your business problem — never from a feature list.
          </p>
        </div>
        <div className="grid grid-cols-1 overflow-hidden rounded-lg border border-ink sm:grid-cols-3 lg:grid-cols-5">
          {APPROACH.map(([num, title, desc], i) => (
            <div
              key={num}
              className={`flex flex-col gap-2.5 border-ink p-6 max-lg:border-b max-lg:last:border-b-0 lg:border-r lg:border-b-0 lg:last:border-r-0 ${
                i === 0 ? 'bg-lime-sprint' : 'bg-paper-white'
              }`}
            >
              <span className={`text-caption font-medium tracking-[0.08em] ${i === 0 ? 'text-ink' : 'text-muted-gray'}`}>
                {num}
              </span>
              <span className="text-subheading font-semibold text-ink">{title}</span>
              <span className={`text-sm leading-[1.5] ${i === 0 ? 'text-ink' : 'text-muted'}`}>{desc}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Testimonial() {
  return (
    <section className="flex w-full justify-center border-y border-rule bg-cream py-20">
      <div className="flex w-full max-w-[1200px] flex-col items-start gap-10 px-6 lg:flex-row lg:items-end lg:gap-20">
        <blockquote className="flex-1 text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] text-ink md:text-[40px]">
          “Monvero didn’t sell us software. They understood our operation — and made <ItalicWord>every</ItalicWord>{' '}
          system work as one.”
        </blockquote>
        <div className="flex w-[260px] shrink-0 items-center gap-3.5">
          <div className="h-12 w-12 shrink-0 overflow-hidden rounded-full border border-ink">
            <img
              src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
              alt="Dewi Ramadhani"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-body-sm font-medium text-ink">Dewi Ramadhani</span>
            <span className="text-caption text-muted-gray">COO, Nusantara Freight</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function CaseStudies() {
  return (
    <section id="case-studies" className="flex w-full justify-center bg-paper-white py-20">
      <div className="flex w-full max-w-[1200px] flex-col gap-10 px-6">
        <div className="flex items-end justify-between">
          <h2 className="text-heading-lg font-semibold leading-heading-lg tracking-heading-lg text-ink">Case studies</h2>
          <OutlineButton>View all case studies</OutlineButton>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {CASES.map(([img, tag, title, outcome]) => (
            <article
              key={title}
              className="flex flex-col overflow-hidden rounded-lg border border-ink bg-paper-white shadow-hard"
            >
              <div className="h-[180px] w-full overflow-hidden border-b border-ink">
                <img src={img} alt={title} className="h-full w-full object-cover grayscale" loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <PillTag>{tag}</PillTag>
                <h3 className="text-subheading font-semibold leading-[1.3] text-ink">{title}</h3>
                <div className="mt-auto flex items-center justify-between border-t border-rule pt-3.5">
                  <span className="text-body-sm font-semibold text-ink">{outcome}</span>
                  <a href="#" className="text-sm font-medium text-ink underline underline-offset-4">
                    Read case
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ClosingCta() {
  return (
    <section id="contact" className="flex w-full justify-center bg-paper-white pb-20">
      <div className="flex w-full max-w-[1200px] flex-col items-start justify-between gap-10 border border-ink bg-depth px-8 py-14 shadow-hard md:px-14 lg:flex-row lg:items-center mx-6">
        <div className="flex max-w-[640px] flex-col gap-4">
          <h2 className="text-heading-lg font-semibold leading-heading-lg tracking-heading-lg text-paper-white">
            Let’s move your business <ItalicWord>forward</ItalicWord>.
          </h2>
          <p className="text-body leading-body text-rule">
            Tell us where your operations hurt. We’ll map what connected, intelligent logistics looks like for you.
          </p>
        </div>
        <div className="flex flex-col items-start gap-3.5 lg:items-end">
          <a
            href="mailto:hello@monvero.co"
            className="inline-flex items-center rounded-[4px] border border-paper-white bg-lime-sprint px-[22px] py-3 text-body font-medium text-ink shadow-hard-inverse"
          >
            Book a consultation
          </a>
          <span className="text-caption text-rule">or email hello@monvero.co</span>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="flex w-full justify-center border-t border-rule bg-cream pb-10 pt-16">
      <div className="flex w-full max-w-[1200px] flex-col gap-12 px-6">
        <div className="flex flex-col gap-10 md:flex-row md:gap-20">
          <div className="flex w-full max-w-[360px] shrink-0 flex-col gap-3.5">
            <div className="flex items-center gap-2.5">
              <LogoMark size={22} />
              <span className="text-body-sm font-semibold tracking-[0.12em] text-ink">MONVERO</span>
            </div>
            <p className="text-body-sm leading-[1.5] text-muted">Technology that moves business forward.</p>
          </div>
          {FOOTER_COLS.map(([heading, links]) => (
            <div key={heading} className="flex flex-1 flex-col gap-3">
              <span className="text-caption font-medium uppercase tracking-[0.08em] text-muted-gray">{heading}</span>
              {links.map((link) => (
                <a key={link} href="#" className="text-[15px] text-ink">
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>
        <div className="flex flex-col items-start justify-between gap-4 border-t border-rule pt-5 sm:flex-row sm:items-center">
          <span className="text-caption text-muted-gray">© 2025 Monvero. All rights reserved.</span>
          <span className="text-caption font-medium uppercase tracking-[0.08em] text-muted-gray">
            Momentum · Versatility · Orchestration
          </span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div className="min-h-screen bg-paper-white">
      <Nav />
      <main>
        <Hero />
        <ProblemStatement />
        <CapabilityFeatures />
        <StatsBand />
        <ApproachTimeline />
        <Testimonial />
        <CaseStudies />
        <ClosingCta />
      </main>
      <Footer />
    </div>
  )
}
