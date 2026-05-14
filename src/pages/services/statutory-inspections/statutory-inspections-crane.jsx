import { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import { scrollToTopIfSameRoute } from '../../../utils/scrollSameRoute.js'
import { homeSectionHref, homeSectionHrefForPathname } from '../../../constants/craneServiceHomeSections.js'
import periodicStatutoryImage from '../../../assets/statutory-inspections/periodic-statutory.png'
import thoroughExaminationImage from '../../../assets/statutory-inspections/through-examination.png'
import staticDynamicLoadImage from '../../../assets/statutory-inspections/static-dynamic-load.png'
import './statutory-inspections-crane.scss'

const META = {
    title: 'Statutory Inspections & Load Testing — Veltrixair | Saudi Arabia',
    description:
        'Independent statutory inspection and load testing for overhead, gantry, jib and self-standing cranes across the Kingdom of Saudi Arabia. SASO, ISO 9927, OSHA and ASME conformity.',
}

export default function StatutoryInspectionsCranePage() {
    const rootRef = useRef(null)
    const location = useLocation()

    useEffect(() => {
        const root = rootRef.current
        if (!root) return
        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((e) => {
                    if (e.isIntersecting) {
                        e.target.classList.add('in')
                        io.unobserve(e.target)
                    }
                })
            },
            { threshold: 0.12, rootMargin: '0px 0px -80px 0px' }
        )
        root.querySelectorAll('.reveal').forEach((el) => io.observe(el))
        return () => io.disconnect()
    }, [])

    return (
        <div className="statutory-inspections-crane-page" ref={rootRef}>
            <Helmet>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
            </Helmet>

            <section className="subhero">
                <div className="container">
                    <nav className="breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link>
                        <span className="sep">/</span>
                        <Link to="/#services" onClick={() => scrollToTopIfSameRoute('/#services', location)}>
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
                        <span className="current">Statutory Inspections & Load Testing</span>
                    </nav>
                    <div className="subhero-inner">
                        <div>
                            <span className="eyebrow">VTX-CRN-06 / Service Detail</span>
                            <h1>
                                Statutory inspection, <em>cleared to operate</em>.
                            </h1>
                            <p className="lede">
                                Veltrixair operates as an independent inspection authority for overhead,
                                gantry, jib and self-standing cranes across the Kingdom — issuing
                                SASO-conformant statutory certificates, ISO 9927 thorough examinations,
                                and 125% SWL load test reports. The certificate is the deliverable,
                                and the certificate is what keeps the crane operational under KSA regulation.
                            </p>
                        </div>
                        <aside className="subhero-meta">
                            <div className="subhero-meta-item">
                                <span className="k">Service Code</span>
                                <span className="v">VTX-CRN-06</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Inspection Cycles</span>
                                <span className="v">Annual / Biennial</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Per-Asset Duration</span>
                                <span className="v">4 — 24 Hours</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Delivery Model</span>
                                <span className="v">Per-Asset / Fleet</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Coverage</span>
                                <span className="v">Nationwide KSA</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Compliance</span>
                                <span className="v">SASO • ISO 9927 • OSHA</span>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="cycles">
                <div className="container">
                    <div className="section-head section-head--cycles reveal">
                        <div>
                            <span className="eyebrow">Your Inspection Calendar</span>
                            <h2>
                                Four cycles. <em>Veltrixair delivers two.</em>
                            </h2>
                        </div>
                        <p>
                            KSA regulation imposes a four-tier inspection calendar on every overhead crane.
                            Two cycles sit with the operator and their trained personnel. The other two —
                            periodic statutory inspection and thorough examination — must be delivered by an
                            independent inspection authority. That&apos;s what Veltrixair does.
                        </p>
                    </div>

                    <div className="cycles-grid reveal">
                        <div className="cycle">
                            <svg className="cycle-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                                <circle cx="21" cy="21" r="14" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M21 13V21L26 24" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M21 7V11M21 31V35M7 21H11M31 21H35" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <div className="cycle-tag">Cycle 01 / Daily</div>
                            <h4>Pre-Use Inspection</h4>
                            <p>
                                Operator-level visual check before each shift. Hook, controls, limit switches,
                                brakes — verified and logged.
                            </p>
                            <div className="cycle-meta">
                                <span className="cadence">Per shift</span>
                                <span className="delivered-by">Operator</span>
                            </div>
                        </div>
                        <div className="cycle">
                            <svg className="cycle-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                                <rect x="6" y="10" width="30" height="26" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M6 16H36M14 6V14M28 6V14" stroke="currentColor" strokeWidth="1.6" />
                                <circle cx="14" cy="24" r="1.4" fill="currentColor" />
                                <circle cx="21" cy="24" r="1.4" fill="currentColor" />
                                <circle cx="28" cy="24" r="1.4" fill="currentColor" />
                                <path d="M14 30H21M28 30L26 28L24 30" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <div className="cycle-tag">Cycle 02 / Frequent</div>
                            <h4>Monthly Frequent Inspection</h4>
                            <p>
                                Hands-on verification by trained maintenance personnel — wire rope, brakes,
                                hooks, electrical.
                            </p>
                            <div className="cycle-meta">
                                <span className="cadence">Monthly</span>
                                <span className="delivered-by">Maintenance Team</span>
                            </div>
                        </div>
                        <div className="cycle delivered">
                            <svg className="cycle-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                                <rect x="6" y="10" width="30" height="26" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M6 16H36M14 6V14M28 6V14" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M13 26L18 30L29 20" stroke="currentColor" strokeWidth="2" />
                            </svg>
                            <div className="cycle-tag">Cycle 03 / Periodic</div>
                            <h4>Annual Statutory Inspection</h4>
                            <p>
                                SASO-conformant statutory inspection by independent inspector. Certificate issued
                                for the regulatory cycle.
                            </p>
                            <div className="cycle-meta">
                                <span className="cadence">Annual</span>
                                <span className="delivered-by">★ Veltrixair</span>
                            </div>
                        </div>
                        <div className="cycle delivered">
                            <svg className="cycle-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                                <circle cx="18" cy="18" r="9" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M25 25L35 35" stroke="currentColor" strokeWidth="2" />
                                <path d="M14 18H22M18 14V22" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                            <div className="cycle-tag">Cycle 04 / Thorough</div>
                            <h4>Thorough Examination</h4>
                            <p>
                                Deep-inspection per ISO 9927 with NDT, electrical insulation testing, and full
                                structural review.
                            </p>
                            <div className="cycle-meta">
                                <span className="cadence">Biennial</span>
                                <span className="delivered-by">★ Veltrixair</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="scope">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Scope of Work</span>
                            <h2>
                                Twelve checks. <em>One certificate.</em>
                            </h2>
                        </div>
                        <p>
                            Every Veltrixair inspection executes the same structured task list — calibrated to the
                            crane&apos;s OEM specification, duty class and operating environment. The package below
                            is the standard inclusion across periodic statutory inspections, biennial thorough
                            examinations, and standalone load testing engagements.
                        </p>
                    </div>

                    <div className="scope-grid reveal">
                        {[{
                            num: '01',
                            title: 'Visual & dimensional structural examination',
                            body: 'Bridge girders, end carriages, runway beams, support columns and bracing — visual inspection plus dimensional verification of critical wear surfaces against OEM tolerance.',
                        }, {
                            num: '02',
                            title: 'Welded connection inspection',
                            body: 'Visual examination of all critical welds with NDT (magnetic particle or ultrasonic) on identified high-stress locations — calibrated to ISO 9927 and AWS D1.1 weld inspection criteria.',
                        }, {
                            num: '03',
                            title: 'Hook NDT — magnetic particle & dimensional',
                            body: 'Magnetic particle inspection of hook throat and shank, dimensional verification against OEM-stated discard limits, and serial-number verification against asset register.',
                        }, {
                            num: '04',
                            title: 'Wire rope inspection per ISO 4309',
                            body: 'Length-by-length inspection for broken wires, wear, corrosion, kinks and birdcaging — with discard determination per ISO 4309 criteria and remaining-life estimate where applicable.',
                        }, {
                            num: '05',
                            title: 'Brake system inspection & testing',
                            body: 'Hoist, bridge and trolley brake inspection — pad thickness, drum/disc condition, hydraulic system integrity, and operational testing under no-load and load conditions.',
                        }, {
                            num: '06',
                            title: 'Limit switch & safety device verification',
                            body: 'Upper hoist, lower hoist, end-of-travel, anti-collision and overload protection — each switch verified for correct trip-point and safe-state response.',
                        }, {
                            num: '07',
                            title: 'Electrical insulation & continuity testing',
                            body: 'Megger insulation resistance test on motor windings and control circuits, earth continuity verification, and panel inspection for thermal degradation or arc damage.',
                        }, {
                            num: '08',
                            title: 'No-load functional testing',
                            body: 'All motions exercised through full travel — hoisting, bridge, trolley, slewing where applicable — with brake response, limit switch trip and motor current behaviour observed.',
                        }, {
                            num: '09',
                            title: 'Static load test at 100% SWL',
                            body: 'Calibrated test weight applied at rated capacity, suspended for prescribed dwell time, with structural deflection measured and brake holding verified.',
                        }, {
                            num: '10',
                            title: 'Static & dynamic test at 125% SWL',
                            body: 'Overload test at 125% of safe working load — static dwell followed by full-motion dynamic test where required by ISO 9927 or commissioning protocol.',
                        }, {
                            num: '11',
                            title: 'Overload protection device verification',
                            body: 'Load-limiter calibration check at OEM-stated trip threshold, with pre-trip warning and trip-point response verified — calibration certificate retained for the asset record.',
                        }, {
                            num: '12',
                            title: 'Documentation review & certificate issue',
                            body: 'Asset register reconciliation, capacity-plate verification, prior inspection report comparison, defect register update, and SASO-conformant certificate issued under inspector signature.',
                        }].map((item) => (
                            <div className="scope-item" key={item.num}>
                                <div className="scope-num">{item.num}</div>
                                <div className="scope-text">
                                    <h4>{item.title}</h4>
                                    <p>{item.body}</p>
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
                            <span className="eyebrow">Inspection Categories</span>
                            <h2>
                                Six engagements. <em>One inspection authority.</em>
                            </h2>
                        </div>
                        <p>
                            Statutory inspection is one engagement type — but inspection authority extends across the
                            full asset lifecycle, from commissioning load tests on a brand-new crane to forensic
                            post-incident examinations and pre-purchase due diligence on used equipment.
                        </p>
                    </div>

                    <div className="types-grid reveal">
                        <div className="type">
                            <img className="type-bg-image" src={periodicStatutoryImage} alt="" aria-hidden="true" />
                            <div className="type-tag">Cat 01 / Periodic Statutory</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <rect x="10" y="14" width="44" height="42" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M10 24H54M22 8V20M42 8V20" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M20 38L28 44L42 30" stroke="currentColor" strokeWidth="2.2" />
                            </svg>
                            <h3>Periodic Statutory Inspection</h3>
                            <p>
                                Annual SASO-conformant statutory inspection — the regulatory floor required for every
                                operational crane in the Kingdom. Certificate valid for the 12-month cycle.
                            </p>
                            <ul>
                                <li>Annual cadence</li>
                                <li>SASO-conformant</li>
                                <li>Certificate-deliverable</li>
                            </ul>
                        </div>
                        <div className="type">
                            <img className="type-bg-image" src={thoroughExaminationImage} alt="" aria-hidden="true" />
                            <div className="type-tag">Cat 02 / Thorough</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <circle cx="26" cy="26" r="14" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M36 36L52 52" stroke="currentColor" strokeWidth="2.2" />
                                <path d="M20 26H32M26 20V32" stroke="currentColor" strokeWidth="1.6" />
                                <circle cx="26" cy="26" r="6" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
                            </svg>
                            <h3>Thorough Examination</h3>
                            <p>
                                Biennial deep-inspection per ISO 9927 — adds NDT of welds, electrical insulation
                                testing, hook MPI and detailed structural review beyond annual statutory scope.
                            </p>
                            <ul>
                                <li>ISO 9927 deep-inspection</li>
                                <li>NDT + electrical testing</li>
                                <li>Biennial cadence</li>
                            </ul>
                        </div>
                        <div className="type">
                            <img className="type-bg-image" src={staticDynamicLoadImage} alt="" aria-hidden="true" />
                            <div className="type-tag">Cat 03 / Load Testing</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M8 20H56M16 20V12H48V20" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M32 20V32" stroke="currentColor" strokeWidth="2" />
                                <rect x="20" y="32" width="24" height="20" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M32 38V46M28 42H36" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M14 56H50" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                            <h3>Static & Dynamic Load Testing</h3>
                            <p>
                                100% and 125% SWL load tests — for commissioning, post-modification verification,
                                capacity recertification, or independent confirmation following structural repair.
                            </p>
                            <ul>
                                <li>100% / 125% SWL test</li>
                                <li>Calibrated weight fleet</li>
                                <li>Deflection measurement</li>
                            </ul>
                        </div>
                        {/* <div className="type type-2">
                            <div className="type-tag">Cat 04 / Post-Incident</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M32 8L56 50H8L32 8Z" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M32 22V36" stroke="currentColor" strokeWidth="2.2" />
                                <circle cx="32" cy="42" r="1.8" fill="currentColor" />
                                <path d="M14 56L50 56" stroke="currentColor" strokeWidth="1.4" opacity="0.5" strokeDasharray="3 2" />
                            </svg>
                            <h3>Post-Incident Inspection</h3>
                            <p>
                                Forensic inspection following overload, collision, fire, fatigue failure or witnessed
                                structural distress — engineering report with root-cause analysis and remediation pathway.
                            </p>
                            <ul>
                                <li>Forensic-grade report</li>
                                <li>Root-cause analysis</li>
                                <li>Remediation pathway</li>
                            </ul>
                        </div> */}
                        {/* <div className="type type-2">
                            <div className="type-tag">Cat 05 / Pre-Purchase</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <circle cx="22" cy="22" r="12" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M30 30L42 42" stroke="currentColor" strokeWidth="1.8" />
                                <rect x="36" y="36" width="20" height="20" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M40 42H52M40 46H52M40 50H48" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
                                <path d="M16 22H28" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M22 16V28" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h3>Pre-Purchase / Acquisition</h3>
                            <p>
                                Independent due-diligence inspection on used equipment before acquisition — condition
                                rating, residual life estimate, defect schedule and SAR-denominated remediation cost.
                            </p>
                            <ul>
                                <li>Condition rating</li>
                                <li>Residual life estimate</li>
                                <li>Cost-to-comply quote</li>
                            </ul>
                        </div> */}
                        {/* <div className="type type-2">
                            <div className="type-tag">Cat 06 / Pre-Insurance</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M32 6L52 14V30C52 42 42 52 32 56C22 52 12 42 12 30V14L32 6Z" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M22 30L28 36L42 22" stroke="currentColor" strokeWidth="2.2" />
                            </svg>
                            <h3>Pre-Insurance / Pre-Sale</h3>
                            <p>
                                Inspection report for insurance underwriting renewal, asset transfer between facilities,
                                or pre-sale condition declaration — formatted for insurer or buyer assurance review.
                            </p>
                            <ul>
                                <li>Insurer-format report</li>
                                <li>Asset-transfer ready</li>
                                <li>Independent attestation</li>
                            </ul>
                        </div> */}
                    </div>
                </div>
            </section>

            <section className="method">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Methodology</span>
                            <h2>
                                Five disciplined phases. <em>Documentation to certificate.</em>
                            </h2>
                        </div>
                        <p>
                            Veltrixair runs every inspection through the same structured five-phase protocol. The work
                            is documented at each step, the certificate is signed by a named inspector, and every
                            finding is logged in a defect register that carries forward to the next inspection cycle.
                        </p>
                    </div>

                    <div className="phase-list reveal">
                        {[
                            {
                                roman: 'i',
                                phase: 'Phase 01',
                                title: 'Pre-Inspection Documentation Review',
                                items: [
                                    'OEM specification, capacity plate verification, asset register reconciliation',
                                    'Prior inspection reports reviewed for trend and recurring findings',
                                    'Modification history checked — any structural alterations require recertification',
                                    'Defect register from prior cycle reviewed for closeout status',
                                    'Operational log reviewed for incidents, overloads or unusual events',
                                ],
                            },
                            {
                                roman: 'ii',
                                phase: 'Phase 02',
                                title: 'Visual & Dimensional Examination',
                                items: [
                                    'Structural inspection — girders, runway, columns, bracing, hook',
                                    'NDT on critical welds and hook (MPI, ultrasonic where required)',
                                    'Wire rope inspection per ISO 4309 with discard determination',
                                    'Electrical panel inspection, motor visual check, cable tray review',
                                    'Capacity plate and warning markings verified for legibility and accuracy',
                                ],
                            },
                            {
                                roman: 'iii',
                                phase: 'Phase 03',
                                title: 'Functional Testing — No-Load',
                                items: [
                                    'All motions exercised through full travel — observation of motor current',
                                    'Brake response verified under no-load deceleration',
                                    'Limit switches tripped and reset behaviour confirmed',
                                    'Anti-collision and safety devices tested where fitted',
                                    'Insulation resistance and earth continuity test results recorded',
                                ],
                            },
                            {
                                roman: 'iv',
                                phase: 'Phase 04',
                                title: 'Load Testing — 100% / 125% SWL',
                                items: [
                                    'Calibrated test weights mobilised, rigging verified before lift',
                                    'Static test at 100% SWL with dwell time per ISO 9927 protocol',
                                    'Static + dynamic test at 125% SWL where required by cycle or commissioning',
                                    'Structural deflection measured at no-load, 100% and 125% conditions',
                                    'Overload protection device trip-point verified at calibration threshold',
                                ],
                            },
                            {
                                roman: 'v',
                                phase: 'Phase 05',
                                title: 'Reporting, Certification & Defect Register',
                                items: [
                                    'Test report drafted with all measurements, observations and photographic record',
                                    'Defect register updated — severity classified as immediate / corrective / monitoring',
                                    'SASO-conformant inspection certificate issued under inspector signature',
                                    'NDT and load-test reports compiled into the certificate pack',
                                    'Asset record updated in Veltrixair lifecycle platform for next-cycle reference',
                                ],
                            },
                        ].map((p) => (
                            <div className="phase" key={p.phase}>
                                <div className="phase-num">
                                    {p.roman}
                                    <small>{p.phase}</small>
                                </div>
                                <h3>{p.title}</h3>
                                <ul>
                                    {p.items.map((li) => (
                                        <li key={li}>{li}</li>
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
                                Inspected to <em>international standard</em>, certified to KSA regulation.
                            </h2>
                        </div>
                        <p>
                            Statutory inspection sits at the intersection of KSA regulation and international engineering
                            standard. Every Veltrixair inspection is delivered, documented and certified against the
                            standards stack below — with reports and calibration records retained for the full statutory
                            record-keeping period.
                        </p>
                    </div>

                    <div className="compliance-grid reveal">
                        {[
                            { code: 'SASO', desc: 'Saudi Standards, Metrology and Quality Organization conformity package — primary regulatory framework for inspection certification in the Kingdom.' },
                            { code: 'ISO 9927-1', desc: 'Cranes — Inspections — Part 1: General. International protocol for inspection scope, frequency, and inspector qualification.' },
                            { code: 'ISO 4309', desc: 'Wire ropes for cranes — care and maintenance, inspection and discard. Governs broken-wire counting, wear and discard criteria.' },
                            { code: 'OSHA 1910.179', desc: 'US occupational safety standard for overhead and gantry cranes — frequent and periodic inspection requirements.' },
                            { code: 'ASME B30.2', desc: 'American national standard for overhead and gantry cranes — periodic structural inspection and load testing protocols.' },
                            { code: 'FEM 9.755', desc: 'European federation of materials handling — measures for safe operation through scheduled inspection and maintenance.' },
                            { code: 'AWS D1.1', desc: 'American Welding Society structural welding code — applied to NDT inspection of critical welded connections.' },
                            { code: 'HCIS', desc: 'High Commission for Industrial Security — applied where inspections are conducted at HCIS-regulated petrochemical, refinery or Aramco facilities.' },
                        ].map((s) => (
                            <div className="std" key={s.code}>
                                <div className="std-code">{s.code}</div>
                                <div className="std-desc">{s.desc}</div>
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
                                The <em>independent</em> inspector that doesn&apos;t keep you waiting.
                            </h2>
                        </div>
                        <p>
                            Inspection authority depends on independence — the inspector cannot also be the maintenance
                            contractor on the same asset. Veltrixair preserves that regulatory firewall by fielding a
                            dedicated inspector pool, calibrated test fleet and credential register that stand
                            independent of our maintenance and installation operations.
                        </p>
                    </div>

                    <div className="diff-grid reveal">
                        <div className="diff-card">
                            <div className="diff-num">01 / Independent Inspection Authority</div>
                            <h4>Regulatory firewall preserved between maintenance and inspection</h4>
                            <p>
                                Veltrixair can be the maintenance contractor for crane A and the independent inspector
                                for crane B at the same site — but never both for the same asset. The inspector pool is
                                operationally separate, with its own credentials, escalation chain and reporting line.
                                The regulator&apos;s expectation of independence is upheld.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">02 / In-Kingdom Inspector Pool</div>
                            <h4>Saudi-based inspectors, no foreign mobilization delays</h4>
                            <p>
                                Our inspector pool is resident in the Kingdom — no exit / re-entry visa cycles,
                                no foreign-mobilization timeline slippage, no cancelled inspections because the assigned
                                inspector couldn&apos;t return on schedule. Annual and biennial cycles delivered without surprises.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">03 / Calibrated Test Weight Fleet</div>
                            <h4>Owned and calibrated, not rented at short notice</h4>
                            <p>
                                Veltrixair owns its calibrated test weight fleet (1 tonne to 250 tonne sets) with current
                                calibration certificates traceable to SASO-recognised metrology authority — not rented from
                                third parties whose certificates may be expired or lost in transit on inspection day.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">04 / Defect Register Continuity</div>
                            <h4>Multi-year inspection trend data per asset</h4>
                            <p>
                                Inspection records carry across years, attached to each crane in our lifecycle platform.
                                Multi-year trend data informs the next inspection plan — recurring findings get escalated,
                                closed-out defects are verified, and the asset&apos;s inspection history travels with the asset across ownership changes.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="deliverable">
                <div className="container">
                    <div className="section-head section-head--deliverable reveal">
                        <div>
                            <span className="eyebrow">What You Get</span>
                            <h2>
                                The <em>certificate pack</em>.
                            </h2>
                        </div>
                        <p>
                            An inspection produces paper. Specifically, four pieces of paper that together prove the crane
                            is cleared to operate, document what was tested, and create the audit trail that survives
                            regulatory scrutiny years later. Every Veltrixair inspection delivers all four.
                        </p>
                    </div>
                    <div className="deliv-grid reveal">
                        <div className="deliv">
                            <svg className="deliv-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                                <path d="M10 4V40H34V14L24 4H10Z" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M24 4V14H34" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M14 22H30M14 26H30M14 30H24" stroke="currentColor" strokeWidth="1.2" opacity="0.55" />
                                <circle cx="32" cy="36" r="5" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M30 36L32 38L35 35" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <div className="deliv-tag">Pack 01</div>
                            <h5>Inspection Certificate</h5>
                            <p>
                                SASO-conformant certificate signed by named inspector with credential reference. Valid for
                                the regulated cycle period — the document the regulator and the insurer require.
                            </p>
                        </div>
                        <div className="deliv">
                            <svg className="deliv-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                                <rect x="6" y="6" width="32" height="32" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M14 14H30M14 20H30M14 26H30M14 32H22" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="34" cy="32" r="2" fill="currentColor" opacity="0.4" />
                                <circle cx="34" cy="26" r="2" stroke="currentColor" strokeWidth="1.2" />
                                <circle cx="34" cy="20" r="2" stroke="currentColor" strokeWidth="1.2" />
                                <circle cx="34" cy="14" r="2" stroke="currentColor" strokeWidth="1.2" />
                            </svg>
                            <div className="deliv-tag">Pack 02</div>
                            <h5>Defect Register</h5>
                            <p>
                                Itemised list of findings classified as immediate / corrective / monitoring. Each defect
                                numbered, photographed and tracked to closeout in the next cycle&apos;s inspection.
                            </p>
                        </div>
                        <div className="deliv">
                            <svg className="deliv-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                                <circle cx="16" cy="20" r="10" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M23 27L36 40" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M11 16H21M16 13V19" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M28 8L34 14M30 6L36 12" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
                            </svg>
                            <div className="deliv-tag">Pack 03</div>
                            <h5>NDT Reports</h5>
                            <p>
                                Hook MPI report, structural NDT findings, and wire-rope inspection records with technician
                                credentials referenced — the technical evidence behind the certificate.
                            </p>
                        </div>
                        <div className="deliv">
                            <svg className="deliv-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                                <rect x="6" y="14" width="32" height="22" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M14 14L18 8H26L30 14" stroke="currentColor" strokeWidth="1.6" />
                                <circle cx="22" cy="24" r="6" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="22" cy="24" r="2" fill="currentColor" />
                                <circle cx="32" cy="18" r="1.4" fill="currentColor" />
                            </svg>
                            <div className="deliv-tag">Pack 04</div>
                            <h5>Photo Dossier</h5>
                            <p>
                                Time-stamped, GPS-tagged photographic record of the inspection — archived in the Veltrixair
                                PDPL-compliant digital store, accessible to the asset owner across the asset&apos;s life.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-block" id="contact">
                <div className="container">
                    <span className="eyebrow">Engagement</span>
                    <h2 className="reveal">
                        Need a crane <em>certified to operate</em>?
                    </h2>
                    <p className="reveal">
                        Whether it&apos;s an annual statutory inspection on a single Riyadh workshop crane, a fleet-wide
                        biennial thorough examination programme across a Jubail petrochemical complex, or a 125% SWL load test
                        for a new commissioning — share your scope and we&apos;ll be on site within five working days, with a
                        SAR-denominated proposal to follow.
                    </p>
                    <div className="cta-row reveal">
                        <Link to="/quote" className="btn-primary" onClick={() => scrollToTopIfSameRoute('/quote', location)}>
                            Request a Quote
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                                <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8" />
                            </svg>
                        </Link>
                        <a href="mailto:cranes@veltrixair.com?subject=Site%20visit%20-%20Crane%20inspection" className="btn-ghost">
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
                            Inspection rarely sits alone — it pairs naturally with new installation commissioning, with
                            dismantling when assets fail end-of-life criteria, and with emergency response when urgent
                            rectification is required. The most common adjacent services are below.
                        </p>
                    </div>

                    <div className="related-grid reveal">
                        <Link
                            className="rel"
                            to={homeSectionHref('installation')}
                            onClick={() =>
                                scrollToTopIfSameRoute(homeSectionHref('installation'), location)
                            }
                        >
                            <div className="rel-num">01 / Installation</div>
                            <h5>Crane Installation & Commissioning</h5>
                            <p>
                                Commissioning load tests at 100% and 125% SWL form the inspection foundation for a new
                                crane&apos;s certification cycle.
                            </p>
                        </Link>
                        <Link
                            className="rel"
                            to={homeSectionHref('dismantling')}
                            onClick={() =>
                                scrollToTopIfSameRoute(homeSectionHref('dismantling'), location)
                            }
                        >
                            <div className="rel-num">03 / Dismantling</div>
                            <h5>Crane Dismantling & Decommissioning</h5>
                            <p>
                                When inspection condemns an asset — controlled dismantling, energy isolation and documented
                                closeout before replacement or clearance.
                            </p>
                        </Link>
                        <Link
                            className="rel"
                            to={homeSectionHref('siteClearance')}
                            onClick={() =>
                                scrollToTopIfSameRoute(homeSectionHref('siteClearance'), location)
                            }
                        >
                            <div className="rel-num">04 / Removal</div>
                            <h5>Site Clearance & Structure Removal</h5>
                            <p>
                                Structural remediation after failed examinations — runway and gantry steelwork removed to
                                restore a certifiable envelope.
                            </p>
                        </Link>
                        <Link
                            className="rel"
                            to={homeSectionHref('emergency')}
                            onClick={() =>
                                scrollToTopIfSameRoute(homeSectionHref('emergency'), location)
                            }
                        >
                            <div className="rel-num">06 / Emergency</div>
                            <h5>24/7 Breakdown Response</h5>
                            <p>
                                For inspection-failure consequences requiring urgent rectification — emergency response
                                with same-day inspector mobilization.
                            </p>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
