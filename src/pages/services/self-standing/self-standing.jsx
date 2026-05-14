import { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import { scrollToTopIfSameRoute } from '../../../utils/scrollSameRoute.js'
import { homeSectionHref, homeSectionHrefForPathname } from '../../../constants/craneServiceHomeSections.js'
import portalFrameGantryImage from '../../../assets/self-standing/portal-frame-gantry.png'
import aFrameImage from '../../../assets/self-standing/a-frame.png'
import hybridBuildingImage from '../../../assets/self-standing/hybrid-building.png'
import './self-standing.scss'

const META = {
    title: 'Self-Standing Structure Installation — Veltrixair | Saudi Arabia',
    description:
        'Free-standing crane structures designed, fabricated and erected across the Kingdom of Saudi Arabia. Civil + structural + mechanical, delivered to SBC, AISC and FEM standard.',
}

export default function SelfStandingPage() {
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
        <div className="self-standing-page" ref={rootRef}>
            <Helmet>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
            </Helmet>

            <section className="subhero">
                <div className="container">
                    <nav className="breadcrumb" aria-label="Breadcrumb">
                        <Link to="/" onClick={() => scrollToTopIfSameRoute('/', location)}>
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
                        <span className="current">Self-Standing Structure Installation</span>
                    </nav>
                    <div className="subhero-inner">
                        <div>
                            <span className="eyebrow">VTX-CRN-02 / Service Detail</span>
                            <h1>
                                Free-standing crane structures, <em>built from the ground up</em>.
                            </h1>
                            <p className="lede">
                                Veltrixair designs, fabricates and erects free-standing crane structures across the Kingdom — independent steel frameworks engineered to host EOT, gantry, jib and process cranes where building-mounted installation isn&apos;t feasible or where structural independence is mandated. From geotechnical investigation to first lift, civil and mechanical disciplines delivered under one accountable partner.
                            </p>
                        </div>
                        <aside className="subhero-meta">
                            <div className="subhero-meta-item">
                                <span className="k">Service Code</span>
                                <span className="v">VTX-CRN-02</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Capacity Range</span>
                                <span className="v">1 — 200 Tonnes</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Typical Timeline</span>
                                <span className="v">8 — 24 Weeks</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Delivery Model</span>
                                <span className="v">EPC — Civil + Mech</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Coverage</span>
                                <span className="v">Nationwide KSA</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Compliance</span>
                                <span className="v">SASO • SBC • AISC • ASCE 7</span>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="disciplines">
                <div className="container">
                    <div className="section-head reveal" style={{ marginBottom: '40px' }}>
                        <div>
                            <span className="eyebrow">Integrated Engineering</span>
                            <h2 style={{ fontSize: 'clamp(28px,3.6vw,48px)' }}>
                                Four disciplines, <em>one delivery team</em>.
                            </h2>
                        </div>
                        <p>
                            A self-standing crane structure isn&apos;t just a &quot;crane on legs&quot; — it&apos;s a fully engineered building system in its own right. Veltrixair delivers all four required disciplines as integrated scope, not as fragmented sub-contracts.
                        </p>
                    </div>

                    <div className="disc-strip reveal">
                        <div className="disc">
                            <svg className="disc-icon" viewBox="0 0 40 40" fill="none" aria-hidden>
                                <path
                                    d="M4 36H36M8 36V20L20 12L32 20V36M14 28H26M14 22H26M20 12V6"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                />
                            </svg>
                            <div className="disc-tag">Discipline 01</div>
                            <h4>Geotechnical &amp; Civil</h4>
                            <p>Soil investigation, foundation design, concrete works, anchor bolt embedment.</p>
                        </div>
                        <div className="disc">
                            <svg className="disc-icon" viewBox="0 0 40 40" fill="none" aria-hidden>
                                <path
                                    d="M6 6V34H34M10 28L18 20L24 26L34 14M28 14H34V20"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                />
                            </svg>
                            <div className="disc-tag">Discipline 02</div>
                            <h4>Structural Analysis</h4>
                            <p>FEA modelling, wind/seismic loads per ASCE 7, deflection per FEM 9.511.</p>
                        </div>
                        <div className="disc">
                            <svg className="disc-icon" viewBox="0 0 40 40" fill="none" aria-hidden>
                                <rect x="6" y="6" width="28" height="28" stroke="currentColor" strokeWidth="1.6" />
                                <path
                                    d="M6 14H34M14 6V34M14 14L20 20M20 14L26 20M14 22L20 28M20 22L26 28"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    opacity="0.7"
                                />
                            </svg>
                            <div className="disc-tag">Discipline 03</div>
                            <h4>Steel Fabrication &amp; Coating</h4>
                            <p>AWS D1.1 welding, ASTM A572/A992 sections, KSA-tuned coating systems.</p>
                        </div>
                        <div className="disc">
                            <svg className="disc-icon" viewBox="0 0 40 40" fill="none" aria-hidden>
                                <path
                                    d="M4 14H36M8 14V32M32 14V32M8 32H32M14 22H26M20 22V30"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                />
                                <circle cx="20" cy="30" r="2" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <div className="disc-tag">Discipline 04</div>
                            <h4>Crane Integration</h4>
                            <p>Runway alignment, electrification, OEM commissioning to FEM tolerance.</p>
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
                                What&apos;s <em>included</em> in a self-standing structure delivery.
                            </h2>
                        </div>
                        <p>
                            Self-standing structure work is delivered as a single EPC scope spanning civil, structural and mechanical disciplines. The package below is the standard inclusion, calibrated to KSA Building Code, AISC steel design standards, and OEM crane integration requirements.
                        </p>
                    </div>

                    <div className="scope-grid reveal">
                        {[
                            {
                                n: '01',
                                title: 'Geotechnical investigation & soil report',
                                body: 'Bore logs, soil bearing capacity tests, groundwater table assessment and soil classification per Saudi Building Code SBC 303 — sized to the proposed footprint and load envelope.',
                            },
                            {
                                n: '02',
                                title: 'Foundation engineering & detailing',
                                body: 'Reinforced concrete pad foundation, pile foundation if soil dictates, anchor bolt embedment design, baseplate sizing per AISC 360, and grout pocket detailing.',
                            },
                            {
                                n: '03',
                                title: 'Structural steel design & FEA',
                                body: 'Full structural model in STAAD.Pro or SAP2000, deflection limits per FEM 9.511, redundancy analysis, P-delta effects and stability checks against AISC 360-22.',
                            },
                            {
                                n: '04',
                                title: 'Wind & seismic load analysis',
                                body: 'Site-specific wind speed per ASCE 7 with KSA regional adjustments (Riyadh, Jeddah, Eastern Province), seismic zone assessment, and importance-factor selection per occupancy.',
                            },
                            {
                                n: '05',
                                title: 'Steel fabrication & QA coordination',
                                body: 'Workshop coordination, weld procedure approval per AWS D1.1, material certifications for ASTM A572 / A992 sections, and CWI inspection of all fabricated members before shipment.',
                            },
                            {
                                n: '06',
                                title: 'Coating & corrosion protection',
                                body: "Surface preparation to Sa 2½, zinc-rich primer, intermediate coat and polyurethane top coat — tuned for KSA's coastal, desert and industrial atmospheres with 20+ year design life.",
                            },
                            {
                                n: '07',
                                title: 'Foundation construction supervision',
                                body: 'Excavation, rebar placement, concrete pour with witness, anchor bolt template installation, and 28-day strength verification before steel erection commences.',
                            },
                            {
                                n: '08',
                                title: 'Steel erection & alignment',
                                body: 'Column erection, baseplate grouting, runway beam alignment to FEM 9.511 tolerance, bolted and welded connections per design drawings, and plumb verification across all columns.',
                            },
                            {
                                n: '09',
                                title: 'Bracing & secondary steelwork',
                                body: 'X-bracing, knee braces or K-bracing per design, gusset plates, runway tie-backs, and access platforms / walkways for inspection and maintenance access.',
                            },
                            {
                                n: '10',
                                title: 'Crane integration onto structure',
                                body: 'EOT, gantry or jib crane installation onto the new framework, runway-to-crane interface verification, electrification routing, and integrated commissioning.',
                            },
                            {
                                n: '11',
                                title: 'Combined load testing',
                                body: 'Foundation settlement check under load, structural deflection measurement at 100% and 125% SWL, and crane operational testing per Phase 4 of standard installation methodology.',
                            },
                            {
                                n: '12',
                                title: 'Documentation & as-built handover',
                                body: 'As-built drawings, structural calculations dossier, weld inspection certificates, anchor bolt torque records, coating thickness reports, and OEM warranty registration.',
                            },
                        ].map((item) => (
                            <div className="scope-item" key={item.n}>
                                <div className="scope-num">{item.n}</div>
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
                            <span className="eyebrow">Structure Types</span>
                            <h2>
                                Six configurations. <em>Engineered to fit your site.</em>
                            </h2>
                        </div>
                        <p>
                            Self-standing structures come in many shapes — driven by the footprint available, the lift envelope required, the operating environment, and whether the structure needs to be permanent or relocatable. We build all six configurations below to KSA Building Code and AISC 360 standards.
                        </p>
                    </div>

                    <div className="types-grid reveal">
                        <div className="type">
                            <img className="type-bg-image" src={portalFrameGantryImage} alt="" aria-hidden="true" />
                            <div className="type-tag">Type 01 / Portal Frame</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M8 58V14M56 58V14M8 14H56" stroke="currentColor" strokeWidth="2" />
                                <path
                                    d="M8 14L20 26M56 14L44 26M20 26H44"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    opacity="0.6"
                                />
                                <path d="M2 58H62" stroke="currentColor" strokeWidth="1.6" />
                                <rect x="22" y="14" width="20" height="6" stroke="currentColor" strokeWidth="1.4" fill="none" />
                                <line x1="32" y1="20" x2="32" y2="34" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="32" cy="36" r="2" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h3>Portal Frame Gantry</h3>
                            <p>
                                Two-column self-standing gantry with overhead beam and integrated crane runway. The most common configuration for outdoor laydown yards and prefab plants.
                            </p>
                            <ul>
                                <li>Span up to 35m</li>
                                <li>Capacity to 100T</li>
                                <li>Permanent foundation</li>
                            </ul>
                        </div>
                        <div className="type">
                            <img className="type-bg-image" src={aFrameImage} alt="" aria-hidden="true" />
                            <div className="type-tag">Type 02 / A-Frame</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M4 58L20 14L32 22L44 14L60 58" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M20 14H44" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M14 38H50" stroke="currentColor" strokeWidth="1.4" />
                                <path
                                    d="M20 14L24 38M44 14L40 38"
                                    stroke="currentColor"
                                    strokeWidth="1.2"
                                    opacity="0.5"
                                />
                                <line x1="32" y1="22" x2="32" y2="36" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="32" cy="38" r="2" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h3>
                                A-Frame /<br />
                                Trestle Structure
                            </h3>
                            <p>
                                Triangulated structural form with inherent lateral stability — economical for medium spans and ideal where wind loads dominate the design envelope.
                            </p>
                            <ul>
                                <li>Span 8 — 25m</li>
                                <li>Capacity to 50T</li>
                                <li>High lateral stiffness</li>
                            </ul>
                        </div>
                        {/* <div className="type">
                            <div className="type-tag">Type 03 / Tower</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M22 58V8H30V58" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M22 58H30" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M30 14H56" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M30 14L52 22M30 22H50" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
                                <line x1="48" y1="14" x2="48" y2="32" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="48" cy="34" r="2" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M14 58H38" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M22 28H30M22 38H30M22 48H30" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
                            </svg>
                            <h3>
                                Independent Tower
                                <br />
                                with Jib Boom
                            </h3>
                            <p>
                                Single-column self-standing tower carrying a jib crane — used where floor space is constrained and the lift envelope is fixed in plan.
                            </p>
                            <ul>
                                <li>Reach to 12m</li>
                                <li>Capacity to 20T</li>
                                <li>Slewing or fixed jib</li>
                            </ul>
                        </div> */}
                        {/* <div className="type">
                            <div className="type-tag">Type 04 / Skeleton</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M6 58V18M58 58V18M6 18H58" stroke="currentColor" strokeWidth="1.8" />
                                <path
                                    d="M14 18V58M22 18V58M30 18V58M38 18V58M46 18V58M54 18V58"
                                    stroke="currentColor"
                                    strokeWidth="0.8"
                                    opacity="0.4"
                                />
                                <path
                                    d="M6 28H58M6 38H58M6 48H58"
                                    stroke="currentColor"
                                    strokeWidth="0.8"
                                    opacity="0.4"
                                />
                                <path d="M2 58H62" stroke="currentColor" strokeWidth="1.6" />
                                <rect x="24" y="18" width="16" height="6" stroke="currentColor" strokeWidth="1.4" />
                                <line x1="32" y1="24" x2="32" y2="38" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="32" cy="40" r="2" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h3>
                                Open-Air
                                <br />
                                Skeleton Frame
                            </h3>
                            <p>
                                Outdoor framework with optional canopy for sun and dust protection — suitable for marine yards, pipe storage and exposed industrial sites in Eastern Province / Yanbu.
                            </p>
                            <ul>
                                <li>Modular bay design</li>
                                <li>Canopy optional</li>
                                <li>Marine-grade coating</li>
                            </ul>
                        </div> */}
                        {/* <div className="type">
                            <div className="type-tag">Type 05 / Modular</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <rect x="8" y="14" width="22" height="20" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 2" />
                                <rect x="34" y="14" width="22" height="20" stroke="currentColor" strokeWidth="1.6" strokeDasharray="2 2" />
                                <path d="M8 34V58M30 34V58M34 34V58M56 34V58" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M2 58H62" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M8 24H30M34 24H56" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="20" cy="48" r="2" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="44" cy="48" r="2" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M30 14V8M34 14V8" stroke="currentColor" strokeWidth="1.2" opacity="0.7" />
                            </svg>
                            <h3>
                                Modular Bolted
                                <br />
                                (Relocatable)
                            </h3>
                            <p>
                                Designed for assembly, dismantling and relocation — bolted connections, modular spans, and reusable foundation interfaces. Ideal for phased construction or temporary plant.
                            </p>
                            <ul>
                                <li>Bolted-only connections</li>
                                <li>Reusable across sites</li>
                                <li>Crated for transport</li>
                            </ul>
                        </div> */}
                        <div className="type">
                            <img className="type-bg-image" src={hybridBuildingImage} alt="" aria-hidden="true" />
                            {/* <div className="type-tag">Type 06 / Hybrid</div> */}
                            <div className="type-tag">Type 03 / Hybrid</div>

                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M6 58V14H30V58" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M30 18H56V58" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M30 18V14" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M2 58H62" stroke="currentColor" strokeWidth="1.6" />
                                <rect x="6" y="18" width="24" height="6" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
                                <path d="M30 22H56" stroke="currentColor" strokeWidth="1.4" />
                                <line x1="42" y1="22" x2="42" y2="36" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="42" cy="38" r="2" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h3>
                                Hybrid
                                <br />
                                Building-Integrated
                            </h3>
                            <p>
                                Self-standing structure within an existing building — runway loads transferred to dedicated columns rather than the host structure. Used when the building shell is sound but unable to bear crane loads.
                            </p>
                            <ul>
                                <li>Inside existing building</li>
                                <li>Independent load path</li>
                                <li>No host building rework</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="method">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Methodology</span>
                            <h2>
                                Five sequenced phases. <em>Civil before steel, steel before crane.</em>
                            </h2>
                        </div>
                        <p>
                            Self-standing structure work doesn&apos;t tolerate parallel paths — concrete must cure before columns rise, columns must align before runways are bolted, runways must verify before cranes mount. Veltrixair sequences the work as five gated phases, each signed off before the next can start.
                        </p>
                    </div>

                    <div className="phase-list reveal">
                        <div className="phase">
                            <div className="phase-num">
                                i<small>Phase 01</small>
                            </div>
                            <h3>Site &amp; Foundation Engineering</h3>
                            <ul>
                                <li>Geotechnical investigation, soil bore logs, bearing capacity report</li>
                                <li>Wind &amp; seismic site classification per ASCE 7 with KSA region adjustment</li>
                                <li>Foundation design, anchor bolt detailing, baseplate sizing per AISC 360</li>
                                <li>Reinforcement drawings, BoQ, and SBC compliance package</li>
                                <li>Approval gate: foundation drawings signed off before excavation</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                ii<small>Phase 02</small>
                            </div>
                            <h3>Structural Steel Design &amp; Fabrication</h3>
                            <ul>
                                <li>Full FEA model (STAAD.Pro / SAP2000), deflection check per FEM 9.511</li>
                                <li>Connection detailing, weld procedure approval per AWS D1.1</li>
                                <li>Steel mill order — ASTM A572 / A992 sections with mill test certificates</li>
                                <li>Workshop fabrication with CWI inspection of all critical welds</li>
                                <li>Surface preparation Sa 2½ and three-coat protective system applied in shop</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                iii<small>Phase 03</small>
                            </div>
                            <h3>Foundation Construction</h3>
                            <ul>
                                <li>Excavation, formwork and rebar placement per approved drawings</li>
                                <li>Anchor bolt template installation with surveyor-witnessed positioning</li>
                                <li>Concrete pour with cube samples retained for 28-day strength testing</li>
                                <li>Foundation backfill, grout pocket forming, surface levelling</li>
                                <li>Approval gate: 28-day cube strength certified before column erection</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                iv<small>Phase 04</small>
                            </div>
                            <h3>Steel Erection &amp; Crane Integration</h3>
                            <ul>
                                <li>Column erection with mobile crane support, plumb verification at every stage</li>
                                <li>Baseplate non-shrink grouting and bolt torque to specification</li>
                                <li>Bracing, runway beam, secondary steel and access platforms installed</li>
                                <li>Runway alignment surveyed to FEM 9.511 tolerance (±2 mm span, ±1 mm rail)</li>
                                <li>Crane mounted onto runway and electrification routed through structure</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                v<small>Phase 05</small>
                            </div>
                            <h3>Combined Commissioning &amp; Handover</h3>
                            <ul>
                                <li>Foundation settlement check at no-load and full SWL conditions</li>
                                <li>100% and 125% SWL load tests with structural deflection measurement</li>
                                <li>Coating thickness audit and touch-up of erection-damaged areas</li>
                                <li>As-built drawings, structural calc dossier, weld and bolt records</li>
                                <li>OEM warranty activation and asset registered in Veltrixair lifecycle platform</li>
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
                                Civil engineered to <em>Saudi Building Code</em>. Steel to <em>AISC</em>.
                            </h2>
                        </div>
                        <p>
                            Self-standing structures sit at the intersection of civil, structural and mechanical regulation. Every Veltrixair project is engineered, fabricated, erected and certified against the full standards stack below.
                        </p>
                    </div>

                    <div className="compliance-grid reveal">
                        {[
                            { code: 'SASO', desc: 'Saudi Standards, Metrology and Quality Organization conformity package — mandatory for all crane-bearing structures in the Kingdom.' },
                            {
                                code: 'SBC 301 / 302 / 303',
                                desc: 'Saudi Building Code structural provisions, design loads, and soil/foundation engineering — primary regulatory framework.',
                            },
                            {
                                code: 'AISC 360-22',
                                desc: 'American Institute of Steel Construction specification for structural steel buildings — design, fabrication and erection.',
                            },
                            {
                                code: 'ASCE 7-22',
                                desc: 'American Society of Civil Engineers minimum design loads — wind, seismic, snow and load combination provisions.',
                            },
                            {
                                code: 'AWS D1.1',
                                desc: 'American Welding Society structural welding code — weld procedures, welder qualification and CWI inspection requirements.',
                            },
                            {
                                code: 'ASTM A572 / A992',
                                desc: 'Standard specifications for high-strength low-alloy structural steel — applied to columns, beams and bracing members.',
                            },
                            {
                                code: 'FEM 9.511',
                                desc: 'European federation of materials handling — crane mechanism design classification governing runway deflection limits.',
                            },
                            {
                                code: 'ISO 12944',
                                desc: 'Corrosion protection of steel structures by protective paint systems — KSA atmospheric environment classifications applied.',
                            },
                        ].map((row) => (
                            <div className="std" key={row.code}>
                                <div className="std-code">{row.code}</div>
                                <div className="std-desc">{row.desc}</div>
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
                                The integrated <em>civil + mechanical</em> partner for self-standing crane work.
                            </h2>
                        </div>
                        <p>
                            Most crane installation contractors stop at the runway flange. Most steel fabricators stop at the column baseplate. Self-standing structure work requires both disciplines — and a fragmented sub-contracting model creates exactly the scope gaps that lead to settlement issues, alignment failures and warranty disputes.
                        </p>
                    </div>

                    <div className="diff-grid reveal">
                        <div className="diff-card">
                            <div className="diff-num">01 / Integrated Disciplines</div>
                            <h4>Civil, structural and mechanical under one project director</h4>
                            <p>
                                Veltrixair owns the full scope from soil report to first lift — geotechnical, structural design, steel fabrication coordination, civil works supervision, steel erection, and crane integration. One project director, one BoQ, one warranty.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">02 / In-House Engineering</div>
                            <h4>STAAD.Pro and SAP2000 modelling capability</h4>
                            <p>
                                Structural design isn&apos;t outsourced. Our in-house engineering team produces the FEA model, runs the wind/seismic analysis, sizes the connections and stamps the calculations dossier — accountable for the design from day one.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">03 / Dual-Standard Authority</div>
                            <h4>SBC for the Kingdom, AISC for the steel</h4>
                            <p>
                                We design and certify against the Saudi Building Code for regulatory conformity AND against AISC 360 / ASCE 7 / AWS D1.1 for international steel-construction standard. Both frameworks documented in the calculations package.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">04 / Modular Design Capability</div>
                            <h4>Built-once or relocatable — your choice</h4>
                            <p>
                                For phased construction, temporary plants, or sites with future relocation needs, we design the structure with bolted modular connections from day one. The same crane-bearing structure can be dismantled, transported and re-erected at a new site.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-block" id="contact">
                <div className="container">
                    <span className="eyebrow">Engagement</span>
                    <h2 className="reveal">
                        Need to install a crane <em>where there&apos;s no building</em>?
                    </h2>
                    <p className="reveal">
                        Whether it&apos;s a 30-tonne portal frame for an outdoor pipe yard at Yanbu, a relocatable A-frame for a phased construction site at NEOM, or a hybrid structure inside an existing Riyadh facility — share your scope and we&apos;ll be on site within five working days for a no-obligation engineering assessment.
                    </p>
                    <div className="cta-row reveal">
                        <Link to="/quote" className="btn-primary" onClick={() => scrollToTopIfSameRoute('/quote', location)}>
                            Request a Quote
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                                <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8" />
                            </svg>
                        </Link>
                        <a href="mailto:cranes@veltrixair.com?subject=Site%20Visit%20%E2%80%94%20Self-Standing%20Structure" className="btn-ghost">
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
                            Self-standing structure work is one of six service lines in the Veltrixair Industries portfolio. The lifecycle continues — from new installation through operations and eventually decommissioning.
                        </p>
                    </div>

                    <div className="related-grid reveal">
                        <Link
                            to={homeSectionHref('installation')}
                            className="rel"
                            onClick={() =>
                                scrollToTopIfSameRoute(homeSectionHref('installation'), location)
                            }
                        >
                            <div className="rel-num">01 / Installation</div>
                            <h5>Crane Installation &amp; Commissioning</h5>
                            <p>Turnkey installation of EOT, gantry, jib and process cranes onto existing host structures.</p>
                        </Link>
                        <Link
                            to={homeSectionHref('dismantling')}
                            className="rel"
                            onClick={() =>
                                scrollToTopIfSameRoute(homeSectionHref('dismantling'), location)
                            }
                        >
                            <div className="rel-num">03 / Dismantling</div>
                            <h5>Crane Dismantling &amp; Decommissioning</h5>
                            <p>Controlled teardown of out-of-service cranes including OEM disassembly procedures.</p>
                        </Link>
                        <Link
                            to={homeSectionHref('siteClearance')}
                            className="rel"
                            onClick={() =>
                                scrollToTopIfSameRoute(homeSectionHref('siteClearance'), location)
                            }
                        >
                            <div className="rel-num">04 / Removal</div>
                            <h5>Site Clearance &amp; Structure Removal</h5>
                            <p>Removal of existing cranes, runway beams and gantry frames with full site restoration.</p>
                        </Link>
                        <Link
                            to={homeSectionHref('inspections')}
                            className="rel"
                            onClick={() =>
                                scrollToTopIfSameRoute(homeSectionHref('inspections'), location)
                            }
                        >
                            <div className="rel-num">05 / Inspections</div>
                            <h5>Statutory Inspections &amp; Load Testing</h5>
                            <p>Third-party inspections and load testing — SASO-aligned documentation for in-service compliance.</p>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
