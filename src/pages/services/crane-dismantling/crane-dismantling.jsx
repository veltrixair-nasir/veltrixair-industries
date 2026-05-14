import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { scrollToTopIfSameRoute } from "../../../utils/scrollSameRoute.js";
import { homeSectionHref, homeSectionHrefForPathname } from "../../../constants/craneServiceHomeSections.js";
import "./crane-dismantling.scss";

const META = {
    title: "Crane Dismantling & Decommissioning — Veltrixair | Saudi Arabia",
    description:
        "Controlled crane dismantling and decommissioning across the Kingdom of Saudi Arabia. Reverse-sequenced lift planning, hazmat-aware disassembly, regulatory closeout and asset disposition advisory.",
};

const MAIL_VISIT =
    "mailto:cranes@veltrixair.com?subject=Veltrixair%20%E2%80%94%20Site%20Visit%20(Dismantling)";

const META_ITEMS = [
    { k: "Service Code", v: "VTX-CRN-03" },
    { k: "Capacity Range", v: "1 — 500 Tonnes" },
    { k: "Typical Timeline", v: "1 — 8 Weeks" },
    { k: "Delivery Model", v: "Project / Lump Sum" },
    { k: "Coverage", v: "Nationwide KSA" },
    { k: "Compliance", v: "SASO • OSHA • LOTO • HSE" },
];

const RISK_CARDS = [
    {
        tag: "Risk 01",
        title: "Structural Collapse",
        body: "Aged or corroded structure may have lost design capacity — conservative engineering is mandatory.",
        icon: (
            <svg className="risk-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                <path d="M6 38H36M10 38V14L21 8L32 14V38" stroke="currentColor" strokeWidth="1.6" />
                <path
                    d="M14 24L21 16L28 24"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeDasharray="2 2"
                />
                <path d="M21 16V32" stroke="currentColor" strokeWidth="1.6" />
                <path d="M19 32L23 32" stroke="currentColor" strokeWidth="1.6" />
            </svg>
        ),
    },
    {
        tag: "Risk 02",
        title: "Personnel Safety",
        body: "Working at height with deteriorated equipment, in often live operational environments adjacent to production.",
        icon: (
            <svg className="risk-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                <path
                    d="M21 6C21 6 11 9 11 18V26C11 32 16 36 21 36C26 36 31 32 31 26V18C31 9 21 6 21 6Z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                />
                <path d="M16 22L20 26L28 18" stroke="currentColor" strokeWidth="1.6" />
            </svg>
        ),
    },
    {
        tag: "Risk 03",
        title: "Environmental Hazards",
        body: "Legacy cranes may contain PCBs, asbestos brake linings, hydraulic fluids and lead-based paints requiring regulated handling.",
        icon: (
            <svg className="risk-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                <path d="M21 6L36 32H6L21 6Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M21 16V24" stroke="currentColor" strokeWidth="2" />
                <circle cx="21" cy="28" r="1.4" fill="currentColor" />
            </svg>
        ),
    },
    {
        tag: "Risk 04",
        title: "Business Continuity",
        body: "Dismantling is often executed during plant turnarounds with surrounding production active — minute-by-minute coordination matters.",
        icon: (
            <svg className="risk-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                <circle cx="21" cy="21" r="14" stroke="currentColor" strokeWidth="1.6" />
                <path d="M21 11V21L28 25" stroke="currentColor" strokeWidth="1.6" />
                <path d="M6 21H10M32 21H36" stroke="currentColor" strokeWidth="1.4" />
            </svg>
        ),
    },
];

const SCOPE_ITEMS = [
    {
        num: "01",
        title: "Pre-dismantling assessment & condition survey",
        body: "Walk-down with photographic record, structural condition assessment, OEM documentation review (where available), and identification of out-of-design modifications or repairs.",
    },
    {
        num: "02",
        title: "Hazmat identification & handling plan",
        body: "Inspection for PCB-containing transformers, asbestos brake linings, lead-based paints, hydraulic and gear oils — with a regulated disposal plan and waste manifest design before work begins.",
    },
    {
        num: "03",
        title: "Reverse-sequence lift plan engineering",
        body: "Detailed lift study working backwards from current installed state — component weight verification, mobile crane sizing, rigging gear selection and exclusion zone mapping.",
    },
    {
        num: "04",
        title: "Energy isolation & lockout/tagout",
        body: "Full electrical de-energization, mechanical brake isolation, hydraulic pressure release and OSHA 1910.147-compliant LOTO procedure with documented lock register and verification testing.",
    },
    {
        num: "05",
        title: "Component weight verification",
        body: "On-site weighing of critical components where original spec is unavailable or suspect — load cells, calibrated rigging, and conservative weight assumptions documented in the lift plan.",
    },
    {
        num: "06",
        title: "Rigging design for unknown-condition equipment",
        body: "Rigging gear sized with conservative safety factors above SWL standard, certified slings, shackles and spreader bars, with rigging plan reviewed by certified Lift Director before each pick.",
    },
    {
        num: "07",
        title: "Electrical de-energization & cable removal",
        body: "Power feed disconnection at upstream isolator, conductor bar or festoon system removal, cable salvage where feasible, and earthing continuity verification before mechanical work proceeds.",
    },
    {
        num: "08",
        title: "Sequenced mechanical disassembly",
        body: "Reverse-installation sequence — hook block, hoist, trolley, bridge girders, end carriages and runway beams — each picked, lowered and laid down per the engineered sequence.",
    },
    {
        num: "09",
        title: "Component transport & laydown",
        body: "Site logistics including laydown yard preparation, internal transport, road permits for oversize loads, and delivery to designated storage, scrap yard, or refurbishment partner.",
    },
    {
        num: "10",
        title: "Structure removal (where in scope)",
        body: "Runway beams, columns, gantry frames and supporting steel — removed and transported per the same engineered sequence. Hand-off to Site Clearance scope where the work continues.",
    },
    {
        num: "11",
        title: "Site restoration & foundation breakout",
        body: "Foundation breakout to client specification, embedment plate removal, anchor bolt cropping, surface restoration, and HSE-compliant waste removal — leaving the site ready for new work.",
    },
    {
        num: "12",
        title: "Documentation, regulatory closeout & disposition",
        body: "End-of-life certification, asset register removal from facility records, hazmat disposal manifests, regulatory body notifications (where required), and asset disposition handover.",
    },
];

const SCENARIOS = [
    {
        tag: "Scenario 01 / End-of-Life",
        title: "End-of-Life Equipment",
        body: "Crane has reached or exceeded its design service life — typically 20-30 years for industrial duty-class cranes — and economic refurbishment is no longer viable.",
        bullets: ["Design life expired", "Refurbishment uneconomical", "Insurance / HSE driven"],
        illus: (
            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.6" />
                <path d="M32 14V32L44 38" stroke="currentColor" strokeWidth="1.8" />
                <path
                    d="M22 50V54M42 50V54M14 42H18M46 42H50"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    opacity="0.6"
                />
            </svg>
        ),
    },
    {
        tag: "Scenario 02 / Capacity Upgrade",
        title: "Capacity Upgrade Replacement",
        body: "Production demand has outgrown the existing crane — replacement with a higher-capacity unit requires the original to come down before the new one can go up.",
        bullets: ["Production scaling", "New product line", "Process intensification"],
        illus: (
            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <path d="M14 50H50M14 50V32L24 22H40L50 32V50" stroke="currentColor" strokeWidth="1.6" />
                <path d="M22 14L32 4L42 14" stroke="currentColor" strokeWidth="2" />
                <path d="M32 4V22" stroke="currentColor" strokeWidth="2" />
            </svg>
        ),
    },
    {
        tag: "Scenario 03 / Relocation",
        title: "Plant Relocation",
        body: "Equipment is to be moved to another site — either within KSA or for export — and must be carefully dismantled, crated, transported and reinstalled.",
        bullets: ["Inter-site transfer", "Plant consolidation", "Asset sale / export"],
        illus: (
            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <rect x="8" y="14" width="22" height="18" stroke="currentColor" strokeWidth="1.6" />
                <path d="M30 22L46 22M44 18L48 22L44 26" stroke="currentColor" strokeWidth="1.6" />
                <rect x="40" y="36" width="22" height="18" stroke="currentColor" strokeWidth="1.6" />
                <path d="M14 22V18M16 22V18M22 22V18M24 22V18" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
                <path d="M46 44V40M48 44V40M54 44V40M56 44V40" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
            </svg>
        ),
    },
    {
        tag: "Scenario 04 / Damage",
        title: "Damage / Structural Failure",
        body: "Post-incident removal following overload, collision, fire, or fatigue failure — typically time-critical, often regulated, and always documented for insurance and root-cause review.",
        bullets: ["Insurance / forensic", "Time-critical execution", "Root-cause documentation"],
        illus: (
            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <path d="M6 50H58M14 50V20H38V50" stroke="currentColor" strokeWidth="1.6" />
                <path
                    d="M14 20L20 30L26 22L32 32L38 26"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                />
                <path
                    d="M44 14L50 26L56 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinejoin="round"
                    opacity="0.6"
                />
                <path d="M22 38H30" stroke="currentColor" strokeWidth="1.4" />
            </svg>
        ),
    },
    {
        tag: "Scenario 05 / Plant Closure",
        title: "Full Plant Decommissioning",
        body: "Entire facility shutting down — dismantling forms part of a broader site decommissioning programme, often with multiple cranes, supporting steel and ancillary equipment.",
        bullets: ["Multi-crane scope", "Coordinated programme", "Integrated with civil works"],
        illus: (
            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <path d="M8 54H56M12 54V14H52V54" stroke="currentColor" strokeWidth="1.6" />
                <path
                    d="M18 22H26V30H18V22M30 22H38V30H30V22M42 22H50V30H42V22"
                    stroke="currentColor"
                    strokeWidth="1.4"
                />
                <path
                    d="M18 36H26V44H18V36M30 36H38V44H30V36M42 36H50V44H42V36"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    opacity="0.5"
                />
                <path d="M14 14L50 14" stroke="currentColor" strokeWidth="2" strokeDasharray="4 2" />
            </svg>
        ),
    },
    {
        tag: "Scenario 06 / Replacement",
        title: "Technology Replacement",
        body: "Existing crane being replaced by a current-generation equivalent — typically driven by control system obsolescence, parts availability, or new compliance requirements.",
        bullets: ["Obsolete control systems", "Parts EOL from OEM", "New compliance regime"],
        illus: (
            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <path d="M14 50H50V20H30L24 14H14V50Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M22 30H42M22 36H42M22 42H42" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
                <path d="M50 14L60 14L60 24" stroke="currentColor" strokeWidth="1.4" />
                <path d="M52 22L60 14" stroke="currentColor" strokeWidth="1.4" />
            </svg>
        ),
    },
];

const PHASES = [
    {
        num: "i",
        phaseLabel: "Phase 01",
        title: "Pre-Dismantling Assessment",
        items: [
            "Walk-down with photographic and video record of as-found condition",
            "Structural condition survey, weld and fastener inspection",
            "OEM documentation review and field verification of installed configuration",
            "Hazmat identification (PCBs, asbestos, oils, lead-based paints)",
            "Operating environment review — adjacent live equipment, exclusion footprint",
        ],
    },
    {
        num: "ii",
        phaseLabel: "Phase 02",
        title: "Engineering & Lift Planning",
        items: [
            "Reverse-sequence lift study working from current installed state backwards",
            "Component weight verification — on-site weighing where original spec is suspect",
            "Mobile crane sizing with conservative SWL margin above calculated loads",
            "Rigging design, exclusion zone mapping and HSE risk assessment",
            "Method statement, lift plan and PTW submitted to client / regulator for approval",
        ],
    },
    {
        num: "iii",
        phaseLabel: "Phase 03",
        title: "Mobilization & Energy Isolation",
        items: [
            "Mobile crane and rigging gear mobilised to site, exclusion zone established",
            "Toolbox briefing, lift plan re-confirmation, PTW activation",
            "OSHA 1910.147 LOTO procedure with documented lock register",
            "Mechanical brake isolation, hydraulic pressure release, fluid drainage",
            "De-energization verification with calibrated test instruments before mechanical work",
        ],
    },
    {
        num: "iv",
        phaseLabel: "Phase 04",
        title: "Sequenced Dismantling",
        items: [
            "Reverse-installation sequence: hook block → trolley → bridge → end carriages → runway",
            "Each pick witnessed by certified Lift Director with go/no-go authority",
            "Component lay-down per the engineered sequence — no improvised hand-offs",
            "Hazmat components segregated for regulated disposal at point of removal",
            "Daily HSE walkround and progress report against the lift plan",
        ],
    },
    {
        num: "v",
        phaseLabel: "Phase 05",
        title: "Site Restoration & Closeout",
        items: [
            "Foundation breakout to specification, anchor bolt cropping, plate removal",
            "Surface restoration, waste removal and final HSE site walkdown",
            "Asset disposition execution — resale, scrap, salvage or storage transfer",
            "Documentation pack: end-of-life cert, hazmat manifests, regulatory notifications",
            "Asset register update and PDPL-compliant digital archive of project records",
        ],
    },
];

const COMPLIANCE = [
    {
        code: "SASO",
        desc: "Saudi Standards, Metrology and Quality Organization conformity package — covering equipment removal and end-of-life documentation.",
    },
    {
        code: "OSHA 1910.179",
        desc: "US occupational safety standard for overhead and gantry cranes — dismantling sequence and inspection during removal.",
    },
    {
        code: "OSHA 1910.147",
        desc: "Lockout/Tagout — control of hazardous energy during dismantling, with documented lock register and verification testing.",
    },
    {
        code: "ASME B30.5",
        desc: "Mobile and locomotive cranes — governs the mobile cranes used to support dismantling lifts.",
    },
    {
        code: "FEM 9.511",
        desc: "European federation of materials handling — component-handling load assumptions during disassembly.",
    },
    {
        code: "IEC 60204-32",
        desc: "International electrotechnical safety standard — electrical isolation and de-energization verification before mechanical work.",
    },
    {
        code: "HSE / Civil Defence",
        desc: "KSA-specific permit-to-work, exclusion zone management, and notification requirements for major dismantling operations.",
    },
    {
        code: "ISO 14001",
        desc: "Environmental management — hazmat identification, regulated disposal manifests and waste-stream documentation.",
    },
];

const DIFF_CARDS = [
    {
        num: "01 / Installer's Perspective",
        title: "We know how cranes go together because we install them",
        body: "Reverse-engineering an installation we delivered ourselves is informed dismantling. Reverse-engineering someone else's installation begins with systematic uncovering of unknowns — a different planning regime, but informed by the same design literacy.",
    },
    {
        num: "02 / Engineering for Unknowns",
        title: "Conservative planning where as-built diverges from as-found",
        body: "Aged cranes have unknowns: corroded components, undocumented modifications, lost weight specs. We engineer for the unknown with on-site weight verification, conservative rigging margins, and progressive disclosure as the structure opens up.",
    },
    {
        num: "03 / Hazmat-Aware Disassembly",
        title: "Regulated handling of legacy materials, manifested end-to-end",
        body: "Pre-2000 cranes often carry asbestos brake linings, PCB-bearing transformers and lead-based paints. We identify, segregate, manifest and dispose under regulated handling — not as a client deliverable left to figure out later.",
    },
    {
        num: "04 / Asset Disposition Advisory",
        title: "Resale, scrap, salvage or storage — we advise and execute",
        body: "What happens to the equipment after dismantling is often the most overlooked question. We advise across resale (refurbished crane market), scrap (commodity steel recovery), component salvage (motor and gearbox harvest) or storage-for-relocation — and execute the chosen path.",
    },
];

const DISPOSITION = [
    {
        tag: "Path 01",
        title: "Resale",
        body: "Refurbished crane market — equipment with remaining service life sold to secondary buyers within KSA or for export.",
        icon: (
            <svg className="disp-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                <path d="M6 38H38M10 38V18L22 10L34 18V38" stroke="currentColor" strokeWidth="1.6" />
                <path d="M16 38V26H28V38" stroke="currentColor" strokeWidth="1.4" />
                <circle cx="22" cy="22" r="3" stroke="currentColor" strokeWidth="1.4" />
            </svg>
        ),
    },
    {
        tag: "Path 02",
        title: "Scrap Recovery",
        body: "Commodity steel recovery — structural members, runway beams and end-of-life components transferred to certified scrap processors.",
        icon: (
            <svg className="disp-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                <path d="M8 14H36L34 36H10L8 14Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M14 14V8H30V14" stroke="currentColor" strokeWidth="1.4" />
                <path d="M16 22V30M22 22V30M28 22V30" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
            </svg>
        ),
    },
    {
        tag: "Path 03",
        title: "Component Salvage",
        body: "Motors, gearboxes, brakes and electrical drives harvested for client fleet recovery — extending the service life of similar fleet equipment.",
        icon: (
            <svg className="disp-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                <circle cx="22" cy="22" r="14" stroke="currentColor" strokeWidth="1.6" />
                <path d="M22 14V22L28 26" stroke="currentColor" strokeWidth="1.6" />
                <path d="M14 14L18 18M30 14L26 18M14 30L18 26M30 30L26 26" stroke="currentColor" strokeWidth="1.4" />
            </svg>
        ),
    },
    {
        tag: "Path 04",
        title: "Storage / Relocation",
        body: "Crated and stored for re-installation at a future site — bolted modular cranes and self-standing structures particularly suited to this path.",
        icon: (
            <svg className="disp-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                <rect x="8" y="14" width="28" height="22" stroke="currentColor" strokeWidth="1.6" />
                <path d="M8 22H36" stroke="currentColor" strokeWidth="1.4" />
                <path d="M14 22V14M22 22V14M30 22V14" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
                <path d="M14 30H22M14 30V36M22 30V36" stroke="currentColor" strokeWidth="1.4" />
            </svg>
        ),
    },
];

const RELATED = [
    {
        to: homeSectionHref("installation"),
        title: "Crane Installation & Commissioning",
        sub: "01 / Installation",
        body: "The replacement scope after dismantling — turnkey installation of a new EOT, gantry, jib or process crane.",
    },
    {
        to: homeSectionHref("selfStanding"),
        title: "Self-Standing Structure Installation",
        sub: "02 / Self-Standing",
        body: "When the replacement requires a new free-standing structure — civil + steel + crane integration delivered together.",
    },
    {
        to: homeSectionHref("siteClearance"),
        title: "Site Clearance & Structure Removal",
        sub: "04 / Removal",
        body: "The natural next step after dismantling — runway beams, gantry frames and steelwork removed with site restoration.",
    },
    {
        to: homeSectionHref("inspections"),
        title: "Statutory Inspections & Load Testing",
        sub: "05 / Inspections",
        body: "Post-dismantling or interim fleet positions — independent inspection, NDT and load testing with SASO-aligned certification records.",
    },
];

const arrowIcon = (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
        <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8" />
    </svg>
);

export default function CraneDismantlingPage() {
    const rootRef = useRef(null);
    const location = useLocation();

    useEffect(() => {
        const root = rootRef.current;
        if (!root) return;
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add("in");
                        io.unobserve(e.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
        );
        root.querySelectorAll(".reveal").forEach((el) => io.observe(el));
        return () => io.disconnect();
    }, []);

    return (
        <div className="crane-dismantling-page" ref={rootRef}>
            <Helmet>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
            </Helmet>

            <section className="subhero">
                <div className="container">
                    <nav className="breadcrumb" aria-label="Breadcrumb">
                        <Link to="/" onClick={() => scrollToTopIfSameRoute("/", location)}>
                            Home
                        </Link>
                        <span className="sep">/</span>
                        <Link to="/#services" onClick={() => scrollToTopIfSameRoute("/#services", location)}>
                            Industries
                        </Link>
                        <span className="sep">/</span>
                        <Link
                            to={homeSectionHrefForPathname(location.pathname)}
                            onClick={() =>
                                scrollToTopIfSameRoute(
                                    homeSectionHrefForPathname(location.pathname),
                                    location,
                                )
                            }
                        >
                            Service Lines
                        </Link>
                        <span className="sep">/</span>
                        <span className="current">Dismantling & Decommissioning</span>
                    </nav>
                    <div className="subhero-inner">
                        <div>
                            <span className="eyebrow">VTX-CRN-03 / Service Detail</span>
                            <h1>
                                Controlled dismantling, <em>engineered in reverse</em>.
                            </h1>
                            <p className="lede">
                                Veltrixair takes cranes apart with the same engineering discipline we apply to installation —
                                reverse-sequenced lift planning, hazmat-aware disassembly, certified rigger supervision and full
                                regulatory closeout. From a 5-tonne workshop EOT at end-of-life to a 200-tonne process crane during
                                plant relocation, the work is delivered as a single accountable scope across mechanical, electrical
                                and HSE disciplines.
                            </p>
                        </div>
                        <aside className="subhero-meta">
                            {META_ITEMS.map((row) => (
                                <div key={row.k} className="subhero-meta-item">
                                    <span className="k">{row.k}</span>
                                    <span className="v">{row.v}</span>
                                </div>
                            ))}
                        </aside>
                    </div>
                </div>
            </section>

            <section className="risk">
                <div className="container">
                    <div className="section-head section-head--risk section-head--risk-title reveal">
                        <div>
                            <span className="eyebrow">Risk-Led Engineering</span>
                            <h2>
                                Dismantling is <em>risk management</em>, before it is mechanical work.
                            </h2>
                        </div>
                        <p>
                            Aged equipment behaves differently from new. Corrosion, fatigue, undocumented modifications and missing
                            maintenance records mean the as-installed design no longer reflects the as-found condition. Veltrixair
                            plans every dismantling project around four risk categories before the first bolt is touched.
                        </p>
                    </div>

                    <div className="risk-strip reveal">
                        {RISK_CARDS.map((r) => (
                            <div key={r.tag} className="risk-card">
                                {r.icon}
                                <div className="risk-tag">{r.tag}</div>
                                <h4>{r.title}</h4>
                                <p>{r.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="scope">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Scope of Work</span>
                            <h2>
                                What&apos;s <em>included</em> in a Veltrixair dismantling.
                            </h2>
                        </div>
                        <p>
                            Dismantling is delivered as a single accountable project — not as a fragmented sub-contract where the
                            rigger leaves before the electrical isolation is closed out, or where hazmat handling becomes the
                            client&apos;s problem. The scope below is the standard inclusion for end-of-life, replacement and
                            relocation projects.
                        </p>
                    </div>

                    <div className="scope-grid reveal">
                        {SCOPE_ITEMS.map((s) => (
                            <div key={s.num} className="scope-item">
                                <div className="scope-num">{s.num}</div>
                                <div className="scope-text">
                                    <h4>{s.title}</h4>
                                    <p>{s.body}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="types">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Engagement Scenarios</span>
                            <h2>
                                Six reasons cranes <em>come down</em>.
                            </h2>
                        </div>
                        <p>
                            The commercial driver behind a dismantling project shapes how the work is planned, sequenced and delivered.
                            Veltrixair handles the full range — from straightforward end-of-life takedowns to complex multi-crane
                            replacements during live plant operations.
                        </p>
                    </div>

                    <div className="types-grid reveal">
                        {SCENARIOS.map((s) => (
                            <div key={s.tag} className="type type-2">
                                <div className="type-tag">{s.tag}</div>
                                {s.illus}
                                <h3>{s.title}</h3>
                                <p>{s.body}</p>
                                <ul>
                                    {s.bullets.map((b) => (
                                        <li key={b}>{b}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="method">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Methodology</span>
                            <h2>
                                Five disciplined phases. <em>Reverse-engineered, never improvised.</em>
                            </h2>
                        </div>
                        <p>
                            Veltrixair runs every dismantling project through the same five-phase methodology. The work is gated,
                            witnessed and documented at each transition — the next phase doesn&apos;t start until the previous phase
                            is signed off and the lift plan is re-confirmed.
                        </p>
                    </div>

                    <div className="phase-list reveal">
                        {PHASES.map((ph) => (
                            <div key={ph.phaseLabel} className="phase">
                                <div className="phase-num">
                                    {ph.num}
                                    <small>{ph.phaseLabel}</small>
                                </div>
                                <h3>{ph.title}</h3>
                                <ul>
                                    {ph.items.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="compliance">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Standards & Compliance</span>
                            <h2>
                                Dismantled to the same <em>international standard</em> as it was installed.
                            </h2>
                        </div>
                        <p>
                            Decommissioning is regulated work. Every Veltrixair dismantling project is delivered, documented and closed
                            out against the standards stack below — the same disciplines that govern installation, applied in reverse.
                        </p>
                    </div>

                    <div className="compliance-grid reveal">
                        {COMPLIANCE.map((c) => (
                            <div key={c.code} className="std">
                                <div className="std-code">{c.code}</div>
                                <div className="std-desc">{c.desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="diff">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Why Veltrixair</span>
                            <h2>
                                The <em>installer&apos;s perspective</em> applied in reverse.
                            </h2>
                        </div>
                        <p>
                            Most contractors who dismantle cranes don&apos;t install them. We do both. That single fact reshapes how
                            we approach a dismantling project — we know what&apos;s underneath the covers, where the unexpected forces
                            live, and which sequences create which secondary risks.
                        </p>
                    </div>

                    <div className="diff-grid reveal">
                        {DIFF_CARDS.map((d) => (
                            <div key={d.num} className="diff-card">
                                <div className="diff-num">{d.num}</div>
                                <h4>{d.title}</h4>
                                <p>{d.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="disposition">
                <div className="container">
                    <div className="section-head section-head--disposition reveal">
                        <div>
                            <span className="eyebrow">Post-Dismantling</span>
                            <h2>
                                Four <em>asset disposition</em> paths.
                            </h2>
                        </div>
                        <p>
                            Dismantling answers &quot;how does it come down?&quot; — disposition answers &quot;where does it go
                            next?&quot; Veltrixair handles all four common paths, with the recommendation driven by equipment age,
                            condition, market value and client preference.
                        </p>
                    </div>
                    <div className="disp-options reveal">
                        {DISPOSITION.map((d) => (
                            <div key={d.tag} className="disp">
                                {d.icon}
                                <div className="disp-tag">{d.tag}</div>
                                <h5>{d.title}</h5>
                                <p>{d.body}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="cta-block" id="contact">
                <div className="container">
                    <span className="eyebrow">Engagement</span>
                    <h2 className="reveal">
                        Need to bring a crane <em>safely down</em>?
                    </h2>
                    <p className="reveal">
                        Whether it&apos;s an end-of-life EOT in a Riyadh manufacturing line, a damaged process crane awaiting
                        forensic removal, or a multi-crane scope across an Eastern Province plant decommissioning — share your scope
                        and we&apos;ll be on site within five working days for a no-obligation assessment, with a SAR-denominated
                        proposal to follow.
                    </p>
                    <div className="cta-row reveal">
                        <Link to="/quote" className="btn-primary" onClick={() => scrollToTopIfSameRoute("/quote", location)}>
                            Request a Quote
                            {arrowIcon}
                        </Link>
                        <a href={MAIL_VISIT} className="btn-ghost">
                            Schedule a Site Visit
                        </a>
                    </div>
                </div>
            </section>

            <section className="related">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Continue Exploring</span>
                            <h2>
                                Related <em>service lines</em>.
                            </h2>
                        </div>
                        <p>
                            Dismantling rarely sits alone — it&apos;s typically the first step of a replacement, relocation or full
                            plant decommissioning programme. The most common adjacent services are below.
                        </p>
                    </div>

                    <div className="related-grid reveal">
                        {RELATED.map((r) => (
                            <Link
                                key={r.sub}
                                to={r.to}
                                className="rel"
                                onClick={() => scrollToTopIfSameRoute(r.to, location)}
                            >
                                <div className="rel-num">{r.sub}</div>
                                <h5>{r.title}</h5>
                                <p>{r.body}</p>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
