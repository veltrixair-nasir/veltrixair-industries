import { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import { scrollToTopIfSameRoute } from '../../../utils/scrollSameRoute.js'
import { homeSectionHrefForPathname } from '../../../constants/craneServiceHomeSections.js'
import electricOverheadTravellingImage from '../../../assets/crane-installation/electric-overhead-travelling.png'
import gantrySemiImage from '../../../assets/crane-installation/gantry-semi.png'
import jibCraneImage from '../../../assets/crane-installation/jib-crane.png'
import selfStandingCraneImage from '../../../assets/crane-installation/self-standing-crane.png'
import processHeavyDutyImage from '../../../assets/crane-installation/process-heavy-duty.png'
import specialtyApplicationImage from '../../../assets/crane-installation/specialty-application-specific.png'
import './crane-installation.scss'

const META = {
    title: 'Crane Installation & Commissioning — Veltrixair | Saudi Arabia',
    description:
        'Turnkey crane installation and SASO-certified commissioning across the Kingdom of Saudi Arabia. EOT, gantry, jib, self-standing and process cranes — engineered to OEM specification.',
}

const SCOPE_ITEMS = [
    {
        num: '01',
        title: 'Pre-installation site survey',
        body: 'Walk-through assessment, structural review of host building or foundation pad, runway alignment baseline, environmental constraint mapping (heat, dust, marine air).',
    },
    {
        num: '02',
        title: 'Foundation & host structure verification',
        body: 'Concrete strength test review, embedment plate inspection, building column-to-runway tolerance check, structural load path validation against OEM specification.',
    },
    {
        num: '03',
        title: 'Lift plan engineering & rigging design',
        body: 'Detailed lift study, mobile crane sizing, rigging gear selection, exclusion zone mapping, and submission of method statement and risk assessment for client/HSE approval.',
    },
    {
        num: '04',
        title: 'Runway beam alignment & laser surveying',
        body: 'Precision laser-surveyed runway alignment to FEM 9.511 tolerance — typically ±2 mm on span and ±1 mm on rail-to-rail elevation across full runway length.',
    },
    {
        num: '05',
        title: 'Mechanical assembly',
        body: 'End carriage to bridge girder assembly, trolley installation, hoist mounting, wire rope reeving, hook block fitment, and torque verification on all critical fasteners.',
    },
    {
        num: '06',
        title: 'Electrification & control system',
        body: 'Power feed termination, conductor bar or festoon system, control panel installation, pendant or radio remote configuration, VFD parameter setup, and PLC-based safety interlocks.',
    },
    {
        num: '07',
        title: 'Safety device verification',
        body: 'Limit switch testing (hoist up/down, long travel, cross travel), overload protection calibration, anti-collision system, slack rope detection, and emergency stop chain validation.',
    },
    {
        num: '08',
        title: 'Static & dynamic load testing',
        body: 'No-load functional test, 100% SWL static test, 125% SWL static test (OSHA/SASO standard), and dynamic operational test under simulated duty cycle — all witnessed and certified.',
    },
    {
        num: '09',
        title: 'SASO certification & documentation',
        body: 'Complete commissioning dossier including OEM sign-off, third-party inspection certificate, load test certificate, electrical compliance certificate and SASO conformity package.',
    },
    {
        num: '10',
        title: 'Operator & maintainer training',
        body: 'Two-day operator training (controls, daily checks, emergency procedures) and one-day maintainer briefing (lubrication schedule, fault diagnosis, OEM service portal access).',
    },
    {
        num: '11',
        title: 'Digital asset register handover',
        body: "Asset registered in Veltrixair's lifecycle platform with serial numbers, OEM warranty terms, service intervals, spare parts catalogue and PDPL-compliant digital records.",
    },
    {
        num: '12',
        title: 'Warranty activation & lifecycle handoff',
        body: "OEM warranty registration, first scheduled inspection window coordinated, and documented handover to your operations and inspection programme.",
    },
]

const COMPLIANCE_ITEMS = [
    {
        code: 'SASO',
        desc: 'Saudi Standards, Metrology and Quality Organization conformity package — mandatory for all crane installations operating in the Kingdom.',
    },
    {
        code: 'FEM 9.511 / 9.661',
        desc: 'European Federation of Materials Handling — mechanism design classification and safe load limit standards.',
    },
    {
        code: 'OSHA 1910.179',
        desc: 'US occupational safety standard for overhead and gantry cranes — referenced for testing protocols and safety device requirements.',
    },
    {
        code: 'ASME B30',
        desc: 'B30.2 (overhead/gantry), B30.17 (top-running single girder) and B30.18 (stacker cranes) — design and inspection standards.',
    },
    {
        code: 'CMAA 70 / 74',
        desc: 'Crane Manufacturers Association of America specification 70 (multiple girder) and 74 (single girder).',
    },
    {
        code: 'IEC 60204-32',
        desc: 'International electrotechnical safety standard for hoisting machine electrical equipment and installation.',
    },
    {
        code: 'ISO 4309',
        desc: 'Wire rope inspection and discard criteria — applied during installation rope termination and first-use checks.',
    },
    {
        code: 'Saudi Building Code',
        desc: 'SBC structural and electrical provisions where the crane interfaces with the host building or foundation system.',
    },
]

const arrowIcon = (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
        <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8" />
    </svg>
)

export default function CraneInstallationPage() {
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
        <div className="crane-installation-page" ref={rootRef}>
            <Helmet>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
            </Helmet>

            <section className="subhero">
                <div className="container">
                    <nav className="breadcrumb" aria-label="Breadcrumb">
                        <Link
                            to="/"
                            onClick={() => scrollToTopIfSameRoute('/', location)}
                        >
                            Home
                        </Link>
                        <span className="sep">/</span>
                        <Link
                            to="/#services"
                            onClick={() => scrollToTopIfSameRoute('/#services', location)}
                        >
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
                        <span className="current">Installation & Commissioning</span>
                    </nav>
                    <div className="subhero-inner">
                        <div>
                            <span className="eyebrow">VTX-CRN-01 / Service Detail</span>
                            <h1>
                                Crane Installation, <em>engineered for the Kingdom</em>.
                            </h1>
                            <p className="lede">
                                Veltrixair delivers turnkey installation and SASO-certified commissioning of overhead, gantry, jib,
                                self-standing and process cranes across Saudi Arabia — backed by OEM engineering authority and
                                executed to FEM, OSHA and ASME standard. From foundation review to first lift, one accountable
                                partner owns the scope.
                            </p>
                        </div>
                        <aside className="subhero-meta">
                            <div className="subhero-meta-item">
                                <span className="k">Service Code</span>
                                <span className="v">VTX-CRN-01</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Capacity Range</span>
                                <span className="v">1 — 500 Tonnes</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Typical Timeline</span>
                                <span className="v">4 — 16 Weeks</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Delivery Model</span>
                                <span className="v">EPC / Turnkey</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Coverage</span>
                                <span className="v">Nationwide KSA</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Compliance</span>
                                <span className="v">SASO • FEM • OSHA • ASME</span>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="scope">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Scope of Work</span>
                            <h2>
                                What&apos;s <em>included</em> in a Veltrixair installation.
                            </h2>
                        </div>
                        <p>
                            Every Veltrixair installation engagement is delivered as a single accountable scope — no hand-offs, no scope
                            gaps, no &quot;we don&apos;t do that part&quot;. The package below is the standard inclusion across all crane types
                            and capacity classes, calibrated to KSA regulatory and OEM requirements.
                        </p>
                    </div>

                    <div className="scope-grid reveal">
                        {SCOPE_ITEMS.map((row) => (
                            <div className="scope-item" key={row.num}>
                                <div className="scope-num">{row.num}</div>
                                <div className="scope-text">
                                    <h4>{row.title}</h4>
                                    <p>{row.body}</p>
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
                            <span className="eyebrow">Crane Types</span>
                            <h2>
                                Every crane class. <em>One installation partner.</em>
                            </h2>
                        </div>
                        <p>
                            From a 1-tonne wall-mounted jib in a workshop to a 500-tonne process crane in a steel mill, Veltrixair
                            installs across the full crane spectrum operating in Saudi Arabia. Capacity, configuration and operating
                            environment are matched to OEM-specified design — never reverse-engineered on site.
                        </p>
                    </div>

                    <div className="types-grid reveal">
                        <div className="type">
                            <img
                                className="type-bg-image"
                                src={electricOverheadTravellingImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="type-tag">Type 01 / EOT</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path
                                    d="M6 14H58M10 14V18M54 14V18M10 18H54M22 18V44M42 18V44M22 30H42M30 30V40"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                />
                                <circle cx="30" cy="42" r="3" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M14 50V58M50 50V58" stroke="currentColor" strokeWidth="1.6" />
                                <circle cx="14" cy="58" r="2.5" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="50" cy="58" r="2.5" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h3>Electric Overhead Travelling (EOT)</h3>
                            <p>
                                The workhorse of industrial lifting — single or double-girder configurations with capacities from 1 to
                                500 tonnes, top-running or underhung.
                            </p>
                            <ul>
                                <li>Single-girder up to 25T</li>
                                <li>Double-girder up to 500T</li>
                                <li>Top-running and underhung</li>
                            </ul>
                        </div>
                        <div className="type">
                            <img
                                className="type-bg-image"
                                src={gantrySemiImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="type-tag">Type 02 / Gantry</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path
                                    d="M6 12H58M10 12V52M54 12V52M22 16V40M42 16V40M22 28H42M32 28V36"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                />
                                <path d="M6 52H58M14 52V58M50 52V58" stroke="currentColor" strokeWidth="1.6" />
                                <circle cx="14" cy="58" r="2.5" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="50" cy="58" r="2.5" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h3>
                                Gantry &amp;
                                <br />
                                Semi-Gantry
                            </h3>
                            <p>
                                Self-supporting structures running on rails or wheels — ideal for outdoor yards, ports, prefab plants
                                and sites without overhead steel.
                            </p>
                            <ul>
                                <li>Full gantry &amp; portal frame</li>
                                <li>Semi-gantry (half-on-runway)</li>
                                <li>Rail-mounted or rubber-tyred</li>
                            </ul>
                        </div>
                        <div className="type">
                            <img
                                className="type-bg-image"
                                src={jibCraneImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="type-tag">Type 03 / Jib</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M14 6V58" stroke="currentColor" strokeWidth="2" />
                                <path d="M14 14H54" stroke="currentColor" strokeWidth="1.6" />
                                <path
                                    d="M14 14L46 22M14 22L40 22"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    opacity="0.6"
                                />
                                <path d="M40 14V22" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M40 22V32" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="40" cy="34" r="2" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M8 58H22" stroke="currentColor" strokeWidth="2" />
                            </svg>
                            <h3>
                                Jib Cranes — Wall &amp;
                                <br />
                                Free-Standing
                            </h3>
                            <p>
                                Compact, localised lifting for workstations, machine tending and fabrication cells. Wall-mounted,
                                free-standing column or articulated arm.
                            </p>
                            <ul>
                                <li>Wall-mounted jib (up to 5T)</li>
                                <li>Free-standing column (up to 10T)</li>
                                <li>Articulating / boom-knuckle</li>
                            </ul>
                        </div>
                        <div className="type">
                            <img
                                className="type-bg-image"
                                src={selfStandingCraneImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="type-tag">Type 04 / Self-Standing</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M16 58V18L32 8L48 18V58" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M8 58H56" stroke="currentColor" strokeWidth="1.8" />
                                <path
                                    d="M16 24H48M16 32H48M16 40H48M16 48H48"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    opacity="0.5"
                                />
                                <path d="M32 18V8" stroke="currentColor" strokeWidth="1.6" />
                                <circle cx="32" cy="44" r="2" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h3>Self-Standing Crane Structures</h3>
                            <p>
                                Free-standing steel framework with integrated crane — engineered for sites where building-mounted
                                cranes aren&apos;t feasible, or where structural independence is mandated.
                            </p>
                            <ul>
                                <li>Independent steel frame</li>
                                <li>Integrated runway design</li>
                                <li>Foundation-only interface</li>
                            </ul>
                        </div>
                        <div className="type">
                            <img
                                className="type-bg-image"
                                src={processHeavyDutyImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="type-tag">Type 05 / Process</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M6 16H58M10 16V20M54 16V20M10 20H54" stroke="currentColor" strokeWidth="2" />
                                <rect x="22" y="20" width="20" height="14" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M28 34V46M36 34V46" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M24 46H40L36 56H28L24 46Z" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M14 16V8M50 16V8" stroke="currentColor" strokeWidth="1.6" opacity="0.6" />
                            </svg>
                            <h3>
                                Process &amp;
                                <br />
                                Heavy-Duty Cranes
                            </h3>
                            <p>
                                High-cycle, high-temperature cranes for steel mills, foundries and hot metal handling — built to FEM
                                1Bm/2m duty class with continuous-rated motors and reinforced reeving.
                            </p>
                            <ul>
                                <li>Ladle / charging cranes</li>
                                <li>Coil &amp; slab handling</li>
                                <li>Foundry duty FEM 4M / 5M</li>
                            </ul>
                        </div>
                        <div className="type">
                            <img
                                className="type-bg-image"
                                src={specialtyApplicationImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="type-tag">Type 06 / Specialty</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M32 12V32L46 38" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M22 22L42 42M22 42L42 22" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
                            </svg>
                            <h3>
                                Specialty &amp;
                                <br />
                                Application-Specific
                            </h3>
                            <p>
                                Magnet cranes, grab cranes, stacker cranes, automated stowage cranes and other application-specific
                                configurations — engineered against the exact duty cycle.
                            </p>
                            <ul>
                                <li>Magnet &amp; grab cranes</li>
                                <li>Stacker / ASRS cranes</li>
                                <li>Custom-engineered duty</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="method">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Installation Methodology</span>
                            <h2>
                                Five disciplined phases. <em>Zero scope drift.</em>
                            </h2>
                        </div>
                        <p>
                            Every Veltrixair installation runs through the same five-phase methodology — defined gates, witnessed checkpoints,
                            and full documentation at each transition. Phase progression is gated, not assumed: the next phase
                            doesn&apos;t start until the previous phase is signed off.
                        </p>
                    </div>

                    <div className="phase-list reveal">
                        <div className="phase">
                            <div className="phase-num">
                                i
                                <small>Phase 01</small>
                            </div>
                            <h3>Mobilization &amp; Site Setup</h3>
                            <ul>
                                <li>Equipment, rigging gear and crane components mobilised to site</li>
                                <li>Exclusion zone established with HSE-compliant barricading</li>
                                <li>Toolbox briefing, lift plan re-confirmation and PTW activation</li>
                                <li>Storage area, laydown yard and mobile crane staging defined</li>
                                <li>Pre-installation photographic record of host structure baseline</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                ii
                                <small>Phase 02</small>
                            </div>
                            <h3>Mechanical Assembly</h3>
                            <ul>
                                <li>Runway beam alignment to FEM 9.511 tolerance with laser survey</li>
                                <li>End carriage and bridge girder assembly with torque-witnessed bolting</li>
                                <li>Trolley installation, hoist mounting and wire rope reeving</li>
                                <li>Hook block assembly and overhaul ball fitment</li>
                                <li>Mechanical alignment witness sign-off before electrification</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                iii
                                <small>Phase 03</small>
                            </div>
                            <h3>Electrification &amp; Controls</h3>
                            <ul>
                                <li>Main power feed termination at disconnect switch and isolator</li>
                                <li>Conductor bar or festoon cable system installation along runway</li>
                                <li>Control panel mounting, VFD configuration and PLC parameter setup</li>
                                <li>Pendant station or radio remote pairing and signal-loss testing</li>
                                <li>Earthing continuity and insulation resistance testing per IEC 60204-32</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                iv
                                <small>Phase 04</small>
                            </div>
                            <h3>Testing &amp; Verification</h3>
                            <ul>
                                <li>No-load functional test of all motions and safety devices</li>
                                <li>100% SWL static test held for the duration mandated by SASO</li>
                                <li>125% SWL static overload test with deflection measurement</li>
                                <li>Dynamic test under simulated full duty cycle</li>
                                <li>NDT and visual inspection of welds, structural connections and rope terminations</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                v
                                <small>Phase 05</small>
                            </div>
                            <h3>Commissioning &amp; Handover</h3>
                            <ul>
                                <li>Operator and maintainer training delivered with attendance records</li>
                                <li>Asset registered in Veltrixair lifecycle platform with full traceability</li>
                                <li>OEM warranty activation and registration with principal manufacturer</li>
                                <li>Commissioning dossier handover including all certificates and test records</li>
                                <li>First statutory inspection window coordinated (if elected)</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="compliance-section">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Standards &amp; Compliance</span>
                            <h2>
                                Built to <em>international standard</em>, certified to Saudi regulation.
                            </h2>
                        </div>
                        <p>
                            Every Veltrixair installation is delivered, tested and documented against the applicable framework below.
                            Compliance is not an afterthought — it&apos;s engineered into the work plan from the first site survey.
                        </p>
                    </div>

                    <div className="compliance-grid reveal">
                        {COMPLIANCE_ITEMS.map((item) => (
                            <div className="std" key={item.code}>
                                <div className="std-code">{item.code}</div>
                                <div className="std-desc">{item.desc}</div>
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
                                The installation partner of <em>OEM record</em> in Saudi Arabia.
                            </h2>
                        </div>
                        <p>
                            Crane installation is a single-shot proposition — there&apos;s no second chance to get the foundation right,
                            the alignment within tolerance or the electrification properly grounded. We bring four specific advantages
                            to the work that matter on day one and across the asset&apos;s full service life.
                        </p>
                    </div>

                    <div className="diff-grid reveal">
                        <div className="diff-card">
                            <div className="diff-num">01 / OEM Authority</div>
                            <h4>Engineering escalation directly to the principal OEM</h4>
                            <p>
                                Every installation is delivered to OEM specification, with engineering escalation paths back to the
                                principal manufacturer for any specification clarification or remedial design call. Our installations
                                carry factory-backed warranty terms — not &quot;installer warranty&quot; terms.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">02 / In-Kingdom Delivery</div>
                            <h4>Saudi-registered entity, Saudi-based engineering team</h4>
                            <p>
                                SASO-registered service entity with KSA-based commissioning engineers, KSA-stocked spare parts, and
                                Saudization-compliant workforce. No fly-in / fly-out commissioning teams, no extended lead times for
                                parts, no language gaps with operations.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">03 / Single Accountable Scope</div>
                            <h4>EPC-style turnkey — one signature, one warranty, one phone call</h4>
                            <p>
                                From foundation review to first lift, Veltrixair owns the full installation scope — no sub-contractor
                                hand-offs, no scope-gap finger-pointing. SAR-denominated milestone billing and a single point of
                                accountability across mechanical, electrical, software and certification.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">04 / Lifecycle-Ready Handover</div>
                            <h4>The installation is the start of the relationship, not the end</h4>
                            <p>
                                Every commissioned crane is registered in Veltrixair&apos;s lifecycle platform with PDPL-compliant digital
                                records, OEM warranty terms, scheduled inspection intervals, and alignment to your in-service compliance programme.
                                Day one of installation is day one of asset visibility.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-block" id="contact">
                <div className="container">
                    <span className="eyebrow">Engagement</span>
                    <h2 className="reveal">
                        Ready to commission your <em>next crane installation</em>?
                    </h2>
                    <p className="reveal">
                        Whether it&apos;s a single 5-tonne EOT for a Riyadh manufacturing line or a 250-tonne process crane for a Jubail
                        steel mill — share your scope and we&apos;ll be on site within five working days for a no-obligation engineering
                        assessment, with a SAR-denominated commercial proposal to follow.
                    </p>
                    <div className="cta-row reveal">
                        <Link to="/quote" className="btn-primary" onClick={() => scrollToTopIfSameRoute('/quote', location)}>
                            Request a Quote
                            {arrowIcon}
                        </Link>
                        <a href="mailto:cranes@veltrixair.com" className="btn-ghost">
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
                            Crane installation is one of six service lines in the Veltrixair Industries portfolio. The lifecycle
                            continues — from self-standing structure work through inspection and eventual decommissioning.
                        </p>
                    </div>

                    <div className="related-grid reveal">
                        <Link
                            className="rel"
                            to="/services/self-standing"
                            onClick={() => scrollToTopIfSameRoute("/services/self-standing", location)}
                        >
                            <div className="rel-num">02 / Self-Standing</div>
                            <h5>Self-Standing Structure Installation</h5>
                            <p>Free-standing portal frames and stand-alone gantry systems for sites without overhead structural support.</p>
                        </Link>
                        <Link
                            className="rel"
                            to="/services/crane-dismantling"
                            onClick={() => scrollToTopIfSameRoute("/services/crane-dismantling", location)}
                        >
                            <div className="rel-num">03 / Dismantling</div>
                            <h5>Crane Dismantling &amp; Decommissioning</h5>
                            <p>Controlled teardown of out-of-service or end-of-life cranes with OEM disassembly procedures.</p>
                        </Link>
                        <Link
                            className="rel"
                            to="/services/statutory-inspections"
                            onClick={() => scrollToTopIfSameRoute("/services/statutory-inspections", location)}
                        >
                            <div className="rel-num">05 / Inspections</div>
                            <h5>Statutory Inspections &amp; Load Testing</h5>
                            <p>Third-party inspections, NDT and load testing — documentation aligned to SASO, OSHA and FEM requirements.</p>
                        </Link>
                        <Link
                            className="rel"
                            to="/services/emergency-breakdown"
                            onClick={() => scrollToTopIfSameRoute("/services/emergency-breakdown", location)}
                        >
                            <div className="rel-num">06 / Emergency</div>
                            <h5>24/7 Breakdown Response</h5>
                            <p>Round-the-clock callout with sub-4-hour targets in major corridors — manned hotline and mobile workshop crews.</p>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
