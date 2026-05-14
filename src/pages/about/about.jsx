import { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import { scrollToTopIfSameRoute } from '../../utils/scrollSameRoute.js'
import './about.scss'

const META = {
    title: 'About Veltrixair — Industries Built for the Kingdom | Saudi Arabia',
    description:
        "Veltrixair is a Riyadh-headquartered tri-vertical GCC enterprise — Industries, IT Products & Services, and Data Privacy Advisory. The Industries BU operates as in-Kingdom partner of crane OEMs across overhead, gantry, jib and self-standing structures, aligned with Vision 2030.",
}

export default function AboutPage() {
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
        <div className="about-page" ref={rootRef}>
            <Helmet>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
            </Helmet>

            <section className="subhero">
                <div className="container">
                    <nav className="breadcrumb">
                        <Link to="/">Home</Link>
                        <span className="sep">/</span>
                        <span className="current">About Veltrixair</span>
                    </nav>
                    <div className="subhero-inner">
                        <div>
                            <span className="eyebrow">About / Industries BU</span>
                            <h1>Built for the Kingdom, <em>engineered for the long term</em>.</h1>
                            <p className="lede">
                                Veltrixair is a Riyadh-headquartered tri-vertical GCC enterprise — Industries, IT Products & Services, and Data Privacy Advisory — operating across Saudi Arabia, the wider GCC, and India. The Industries BU is our oldest and most operationally mature vertical: an in-Kingdom partner of leading global crane OEMs, delivering installation, dismantling, inspection and 24/7 breakdown response across the industrial corridors that power Vision 2030.
                            </p>
                        </div>
                        <aside className="subhero-meta">
                            <div className="subhero-meta-item"><span className="k">Headquarters</span><span className="v">Riyadh, KSA</span></div>
                            <div className="subhero-meta-item"><span className="k">Operations</span><span className="v">KSA · GCC · India</span></div>
                            <div className="subhero-meta-item"><span className="k">Verticals</span><span className="v">Cranes · IT · Privacy</span></div>
                            <div className="subhero-meta-item"><span className="k">Founding Team</span><span className="v">14+ confirmed</span></div>
                            <div className="subhero-meta-item"><span className="k">Currency</span><span className="v">SAR-Denominated</span></div>
                            <div className="subhero-meta-item"><span className="k">Compliance</span><span className="v">SASO · PDPL · ISO</span></div>
                        </aside>
                    </div>
                </div>
            </section>


            <section className="glance" style={{ background: 'var(--paper)' }}>
                <div className="container">
                    <div className="section-head reveal" style={{ marginBottom: "40px" }}>
                        <div>
                            <span className="eyebrow">Company At a Glance</span>
                            <h2 style={{ fontSize: "clamp(28px,3.6vw,48px)" }}>Four numbers. <em>What sit beneath the work.</em></h2>
                        </div>
                        <p>
                            The numbers below describe the operational reality of Veltrixair Industries BU — not aspirations, not future plans. The Riyadh hub, the response zones, the OEM-credentialed engineer pool and the certificate retention period are what allow us to honour the SLAs and warranties published across the service line pages.
                        </p>
                    </div>

                    <div className="glance-grid reveal">
                        <div className="glance-card">
                            <div className="glance-tag">In-Kingdom</div>
                            <div className="glance-figure">2<small> hubs</small></div>
                            <h4>Riyadh + Jubail</h4>
                            <p>Primary inventory hub in Riyadh, satellite stock in Jubail — positioned for the major industrial corridors.</p>
                        </div>
                        <div className="glance-card">
                            <div className="glance-tag">Response</div>
                            <div className="glance-figure">{'< '}4<small>hr</small></div>
                            <h4>Major-Corridor SLA</h4>
                            <p>Sub-4-hour breakdown response in Riyadh, Jeddah, Dammam, Khobar, Jubail, Yanbu, Mecca and Medina.</p>
                        </div>
                        <div className="glance-card">
                            <div className="glance-tag">Coverage</div>
                            <div className="glance-figure">365<small> days</small></div>
                            <h4>Continuous Roster</h4>
                            <p>Manned hotline through Eid, Ramadan, Hajj week and public holidays — no calendar gaps.</p>
                        </div>
                        <div className="glance-card">
                            <div className="glance-tag">Compliance</div>
                            <div className="glance-figure">10<small>+ yr</small></div>
                            <h4>Certificate Retention</h4>
                            <p>Inspection certificates and asset records retained beyond the statutory minimum — full lifecycle traceability.</p>
                        </div>
                    </div>
                </div>
            </section>


            <section className="story" style={{ background: 'var(--paper)' }}>
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Founding Rationale</span>
                            <h2 style={{ fontSize: "clamp(28px,3.6vw,48px)" }}>Why Veltrixair <em>exists</em>.</h2>
                        </div>
                        <p>
                            Saudi Arabia's industrial transformation under Vision 2030 created a structural gap in the Kingdom's crane services market — and that gap is what Veltrixair was founded to close.
                        </p>
                    </div>

                    <div className="story-grid reveal">
                        <div className="story-text">
                            <h3>The gap was <em>operational, not commercial</em>.</h3>
                            <p>
                                The Kingdom's crane sector wasn't short on equipment manufacturers — Demag, Konecranes, Stahl, ABUS and the others have long supplied KSA's industrial backbone. What it was short on was operationally mature in-Kingdom delivery: independent inspection authority preserved between maintenance and inspection contracts, parts hubs that held actual stock rather than catalogue listings, mobile workshops that could honour sub-4-hour response SLAs in major corridors, and engineering teams resident in the Kingdom rather than mobilized from Europe on multi-week visa cycles.
                            </p>
                            <p>
                                The cost of that gap landed on the operators — production losses while parts cleared customs, inspections deferred because the inspector couldn't return after Eid, AMC contracts that became reactive maintenance the moment something broke. Veltrixair was founded by GCC-experienced operators who'd lived through that gap from the buyer's side, and built the company to operate the way they'd always wanted their suppliers to operate.
                            </p>
                            <p>
                                The Industries BU launched first because the operational discipline required to honour an industrial SLA in Saudi Arabia is the foundation everything else builds on. The IT Products & Services and Data Privacy Advisory verticals followed — but the cranes came first, and they remain the operational core of the enterprise.
                            </p>
                        </div>
                        <div className="story-illus">
                            <svg viewBox="0 0 500 400" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                                <defs>
                                    <linearGradient id="ksa-sky" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="0%" stopColor="#13355A" />
                                        <stop offset="100%" stopColor="#031224" />
                                    </linearGradient>
                                    <pattern id="grid-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                                        <path d="M 40 0 L 0 0 0 40" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                                    </pattern>
                                </defs>
                                <rect width="500" height="400" fill="url(#ksa-sky)" />
                                <rect width="500" height="400" fill="url(#grid-pattern)" />

                                <line x1="0" y1="280" x2="500" y2="280" stroke="rgba(232,93,4,0.3)" strokeWidth="0.5" strokeDasharray="3 4" />


                                <g stroke="rgba(232,93,4,0.5)" strokeWidth="0.8" fill="none">
                                    <rect x="40" y="220" width="14" height="60" />
                                    <rect x="62" y="180" width="20" height="100" />
                                    <line x1="72" y1="180" x2="72" y2="160" />
                                    <circle cx="72" cy="158" r="3" />
                                    <rect x="92" y="240" width="12" height="40" />
                                </g>

                                <g stroke="rgba(232,93,4,0.85)" strokeWidth="1.2" fill="none">
                                    <line x1="160" y1="280" x2="160" y2="120" />
                                    <line x1="340" y1="280" x2="340" y2="120" />
                                    <line x1="160" y1="120" x2="340" y2="120" />
                                    <line x1="160" y1="135" x2="340" y2="135" strokeWidth="0.6" opacity="0.6" />

                                    <rect x="240" y="115" width="20" height="14" />

                                    <line x1="250" y1="129" x2="250" y2="200" />

                                    <rect x="244" y="200" width="12" height="8" />
                                    <path d="M250 208 L246 218 L250 220 L254 218 Z" fill="rgba(232,93,4,0.85)" />

                                    <line x1="160" y1="120" x2="180" y2="160" strokeWidth="0.5" opacity="0.5" />
                                    <line x1="340" y1="120" x2="320" y2="160" strokeWidth="0.5" opacity="0.5" />
                                    <line x1="160" y1="160" x2="180" y2="120" strokeWidth="0.5" opacity="0.5" />
                                    <line x1="340" y1="160" x2="320" y2="120" strokeWidth="0.5" opacity="0.5" />
                                </g>

                                <g stroke="rgba(232,93,4,0.4)" strokeWidth="0.8" fill="none">
                                    <rect x="380" y="200" width="10" height="80" />
                                    <rect x="395" y="210" width="8" height="70" />
                                    <rect x="410" y="180" width="14" height="100" />
                                    <rect x="430" y="220" width="20" height="60" />
                                    <rect x="455" y="240" width="14" height="40" />
                                </g>

                                <line x1="0" y1="280" x2="500" y2="280" stroke="rgba(232,93,4,0.5)" strokeWidth="1.2" />

                                <g fill="rgba(10,37,64,0.7)">
                                    <rect x="0" y="280" width="500" height="120" />
                                </g>
                                <g stroke="rgba(232,93,4,0.3)" strokeWidth="0.5" fill="none">
                                    <line x1="40" y1="320" x2="460" y2="320" />
                                    <line x1="40" y1="340" x2="460" y2="340" />
                                </g>

                                <g transform="translate(440,60)">
                                    <circle r="18" stroke="rgba(232,93,4,0.5)" strokeWidth="0.8" fill="none" />
                                    <text x="0" y="-22" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontFamily="monospace" fontSize="9">KSA</text>
                                    <line x1="0" y1="-12" x2="0" y2="12" stroke="rgba(232,93,4,0.7)" strokeWidth="1" />
                                    <line x1="-12" y1="0" x2="12" y2="0" stroke="rgba(232,93,4,0.4)" strokeWidth="0.6" />
                                </g>

                                <text x="250" y="380" textAnchor="middle" fill="rgba(255,255,255,0.35)" fontFamily="monospace" fontSize="9" letterSpacing="2">RIYADH · 24.7136°N, 46.6753°E</text>
                            </svg>
                        </div>
                    </div>
                </div>
            </section>


            <section className="verticals" style={{ background: 'var(--paper)' }}>
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Three Verticals</span>
                            <h2 style={{ fontSize: "clamp(28px,3.6vw,48px)" }}>One enterprise. <em>Three operating disciplines.</em></h2>
                        </div>
                        <p>
                            Veltrixair operates across three business units, each with its own operational scope and leadership structure. The verticals share a back office, brand, and governance framework — but the engineering disciplines, regulatory regimes and procurement cycles are distinct. The Industries BU is the focus of this site; the other two are introduced below for context.
                        </p>
                    </div>

                    <div className="verticals-grid reveal">

                        <div className="vertical-card active">
                            <div className="vertical-tag">Vertical 01</div>
                            <svg className="vertical-icon" viewBox="0 0 56 56" fill="none">
                                <path d="M6 12H50M10 12V40M46 12V40M10 40H46" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M2 46H54" stroke="currentColor" strokeWidth="1.6" />
                                <rect x="22" y="12" width="12" height="8" stroke="currentColor" strokeWidth="1.6" />
                                <line x1="28" y1="20" x2="28" y2="34" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M24 34H32M28 38L24 42M28 38L32 42" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                            <h3>Industries BU</h3>
                            <p>
                                In-Kingdom partner of crane OEMs across overhead, gantry, jib and self-standing structures. Nine service lines covering the full asset lifecycle — installation through emergency response.
                            </p>
                            <div className="vertical-services">
                                <strong>Service Lines</strong>
                                01 Installation · 02 Self-Standing · 03 Dismantling · 04 Removal · 05 Inspections · 06 24/7 Response
                            </div>
                            <Link
                                to="/#services"
                                className="vertical-link"
                                onClick={() => scrollToTopIfSameRoute('/#services', location)}
                            >
                                Explore the six service lines →
                            </Link>
                        </div>


                        <div className="vertical-card">
                            <div className="vertical-tag">Vertical 02</div>
                            <svg className="vertical-icon" viewBox="0 0 56 56" fill="none">
                                <rect x="6" y="10" width="44" height="32" stroke="currentColor" strokeWidth="1.6" />
                                <line x1="6" y1="40" x2="50" y2="40" stroke="currentColor" strokeWidth="1.4" />
                                <line x1="20" y1="42" x2="36" y2="42" stroke="currentColor" strokeWidth="1.4" />
                                <line x1="14" y1="48" x2="42" y2="48" stroke="currentColor" strokeWidth="1.6" />
                                <line x1="14" y1="20" x2="42" y2="20" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                <line x1="14" y1="26" x2="34" y2="26" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                <line x1="14" y1="32" x2="38" y2="32" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                                <circle cx="44" cy="16" r="2" fill="currentColor" />
                            </svg>
                            <h3>IT Products & Services</h3>
                            <p>
                                Eight service lines covering software development, cloud, infrastructure, cybersecurity, managed services, DevOps, digital marketing and ERP — delivered across KSA and India.
                            </p>
                            <div className="vertical-services">
                                <strong>Service Lines</strong>
                                Software Development · Network &amp; Infrastructure · Cloud Storage &amp; Migration · Cybersecurity &amp; Compliance · Managed IT · DevOps · Digital Marketing · ERP Modules
                            </div>
                        </div>


                        <div className="vertical-card">
                            <div className="vertical-tag">Vertical 03</div>
                            <svg className="vertical-icon" viewBox="0 0 56 56" fill="none">
                                <path d="M28 6L48 12V26C48 38 38 46 28 50C18 46 8 38 8 26V12L28 6Z" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M20 26L26 32L38 18" stroke="currentColor" strokeWidth="2" />
                            </svg>
                            <h3>Data Privacy Advisory</h3>
                            <p>
                                PDPL, DPDP Act 2023, UAE Child Digital Safety and GDPR advisory — DPO services, privacy programmes, regulatory engagement, breach response and cross-border transfer governance.
                            </p>
                            <div className="vertical-services">
                                <strong>Practice Areas</strong>
                                KSA PDPL Compliance · India DPDP Act · UAE Child Digital Safety · GDPR Cross-Border · DPO-as-a-Service · Privacy Impact Assessments · Regulatory Engagement
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="ksa">
                <div className="container">
                    <div className="section-head reveal ksa-head">
                        <div>
                            <span className="eyebrow">KSA Commitment</span>
                            <h2>Built <em>in the Kingdom</em>, for the Kingdom.</h2>
                        </div>
                        <p>
                            Saudi Arabia's industrial backbone — petrochemical, steel, cement, water, ports, defence, mega-projects — needs supplier ecosystems that operate to the rhythm of the Kingdom rather than to a remote European corporate calendar. Veltrixair's KSA commitment is structural, not promotional. Five pillars describe how it shows up in practice.
                        </p>
                    </div>

                    <div className="ksa-pillars reveal">
                        <div className="pillar">
                            <div className="pillar-num">i<small>Pillar 01</small></div>
                            <h4>In-Kingdom <em>resident</em> engineering</h4>
                            <p>Senior engineers and technicians resident in Saudi Arabia under valid Iqama — not mobilized from Europe on visa cycles. Annual and biennial inspection cycles delivered without surprises. Eid, Ramadan and Hajj weeks fully covered by on-call rotations.</p>
                        </div>
                        <div className="pillar">
                            <div className="pillar-num">ii<small>Pillar 02</small></div>
                            <h4>SAR-denominated <em>commerce</em></h4>
                            <p>All proposals, invoices and contracts denominated in Saudi Riyal. ZATCA-compliant invoicing including Fatoora Phase 2 e-invoicing where applicable. No FX-exposure passed onto the client through opaque conversion margins or shifting Euro pricing.</p>
                        </div>
                        <div className="pillar">
                            <div className="pillar-num">iii<small>Pillar 03</small></div>
                            <h4>SASO + GCC regulatory <em>literacy</em></h4>
                            <p>Inspection certificates conformant with SASO. Permit-to-work protocols aligned with HCIS and Civil Defence requirements. Aramco SAES, SABIC and Royal Commission site protocols built into our access workflows. The regulatory environment isn't an afterthought — it's the operating envelope.</p>
                        </div>
                        <div className="pillar">
                            <div className="pillar-num">iv<small>Pillar 04</small></div>
                            <h4>Vision 2030 <em>aligned</em></h4>
                            <p>Operations calibrated for the industrial corridors that anchor Vision 2030 — King Salman Energy Park, Jubail Industrial City, NEOM, the Eastern Province petrochemical complex, the Western Region port and logistics zones. We follow where the Kingdom's industrial map is heading, not where it was a decade ago.</p>
                        </div>
                        <div className="pillar">
                            <div className="pillar-num">v<small>Pillar 05</small></div>
                            <h4>Multilingual <em>workforce</em></h4>
                            <p>Engineering communication in English, Arabic, Hindi and Urdu — the four languages KSA's industrial workforce actually operates in. Operator interviews, technician handovers, safety briefings and HSE inductions delivered in the language the people on the ground speak.</p>
                        </div>
                        <div className="pillar">
                            <div className="pillar-num">vi<small>Pillar 06</small></div>
                            <h4>Long-term <em>presence</em></h4>
                            <p>Veltrixair is a permanent in-Kingdom enterprise — not a foreign contractor flown in for a single mega-project. AMCs are written to span multi-year cycles. Inspection records carry across years. The relationship outlasts the procurement that started it.</p>
                        </div>
                    </div>
                </div>
            </section>


            <section className="leadership" style={{ background: 'var(--paper)' }}>
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Leadership</span>
                            <h2 style={{ fontSize: "clamp(28px,3.6vw,48px)" }}>Founders, <em>and the team behind them</em>.</h2>
                        </div>
                        <p>
                            Veltrixair was founded by GCC-experienced operators with backgrounds spanning industrial engineering, financial governance, technology and regulatory advisory. The founding team is multi-disciplinary by design — a tri-vertical enterprise needs leadership that can credibly govern an industrial BU, a technology BU, and an advisory BU under a unified operating framework.
                        </p>
                    </div>

                    <div className="lead-grid reveal">
                        <div className="lead-card">
                            <div className="lead-monogram">TA</div>
                            <div className="lead-text">
                                <h4>Tarique Ahmad</h4>
                                <div className="role">Chairman &amp; CFO · VP Data Protection &amp; InfoSec Advisory</div>
                                <p>Sets the financial and governance architecture for the enterprise. As Chairman, anchors the long-horizon strategy across all three verticals; as CFO, owns capital allocation, financial controls and commercial governance. Concurrently leads the Data Protection &amp; InfoSec Advisory practice — the privacy vertical's senior-most engagement partner.</p>
                            </div>
                        </div>
                        <div className="lead-card">
                            <div className="lead-monogram">RA</div>
                            <div className="lead-text">
                                <h4>Rehan Afzal</h4>
                                <div className="role">Co-Chairman &amp; COO</div>
                                <p>Owns the day-to-day operational discipline across the three verticals. Translates governance frameworks into delivery — service-level adherence, programme management, procurement workflows, and the operating cadence that lets a Riyadh hub honour a sub-4-hour SLA in Yanbu without the overhead of a regional office.</p>
                            </div>
                        </div>
                    </div>

                    <div className="team-strip reveal">
                        <div className="team-cell">
                            <div className="team-cell-num">14<small>+</small></div>
                            <div className="team-cell-label">Confirmed founding team across C-Suite and Director-level</div>
                        </div>
                        <div className="team-cell">
                            <div className="team-cell-num">9</div>
                            <div className="team-cell-label">Industries service lines under direct leadership</div>
                        </div>
                        <div className="team-cell">
                            <div className="team-cell-num">3</div>
                            <div className="team-cell-label">Operating jurisdictions: KSA, GCC and India</div>
                        </div>
                        <div className="team-cell">
                            <div className="team-cell-num">4</div>
                            <div className="team-cell-label">Working languages: English, Arabic, Hindi, Urdu</div>
                        </div>
                    </div>


                    <div className="section-head reveal" style={{ marginTop: "40px" }}>
                        <div>
                            <span className="eyebrow">Operating Discipline</span>
                            <h2 style={{ fontSize: "clamp(24px,3vw,36px)" }}>The standards stack <em>under everything</em>.</h2>
                        </div>
                        <p>
                            Every engagement — Industries or otherwise — runs against a published standards stack. The codes below are the operational floor across the Industries BU; service-line pages document the additional standards that apply to specific scopes.
                        </p>
                    </div>

                    <div className="discipline-grid reveal">
                        <div className="disc">
                            <div className="disc-code">SASO</div>
                            <div className="disc-desc">Saudi Standards, Metrology and Quality Organization conformity — the regulatory floor for industrial work in the Kingdom.</div>
                        </div>
                        <div className="disc">
                            <div className="disc-code">FEM 9.755</div>
                            <div className="disc-desc">European federation of materials handling — measures for safe operation through scheduled inspection and maintenance.</div>
                        </div>
                        <div className="disc">
                            <div className="disc-code">ISO 9001</div>
                            <div className="disc-desc">Quality management — controls applied to procurement, delivery, documentation and continuous improvement.</div>
                        </div>
                        <div className="disc">
                            <div className="disc-code">ISO 9927</div>
                            <div className="disc-desc">Cranes — Inspections — international protocol for inspection scope, frequency and inspector qualification.</div>
                        </div>
                        <div className="disc">
                            <div className="disc-code">OSHA 1910.179</div>
                            <div className="disc-desc">US occupational safety standard for overhead and gantry cranes — adopted as supplementary safety baseline.</div>
                        </div>
                        <div className="disc">
                            <div className="disc-code">ASME B30</div>
                            <div className="disc-desc">American Society of Mechanical Engineers — standards for cranes, hooks and below-the-hook lifting devices.</div>
                        </div>
                        <div className="disc">
                            <div className="disc-code">ZATCA / FASAH</div>
                            <div className="disc-desc">Saudi Zakat, Tax and Customs Authority — Fatoora Phase 2 e-invoicing and FASAH customs broker integration.</div>
                        </div>
                        <div className="disc">
                            <div className="disc-code">PDPL</div>
                            <div className="disc-desc">Saudi Personal Data Protection Law — operational, contractual and incident records handled under PDPL-compliant retention.</div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="sectors" style={{ background: 'var(--paper)' }}>
                <div className="container">
                    <div className="section-head reveal sectors-head">
                        <div>
                            <span className="eyebrow">Industries Served</span>
                            <h2 style={{ fontSize: "clamp(28px,3.6vw,48px)" }}>The sectors that <em>anchor the Kingdom</em>.</h2>
                        </div>
                        <p>
                            Veltrixair Industries BU operates across the industrial sectors that form the spine of the Saudi economy. Each sector has its own crane fleet profile — duty class, environmental exposure, regulatory regime, criticality. The list below covers the eight sectors that generate the majority of our engagement volume.
                        </p>
                    </div>

                    <div className="sectors-grid reveal">
                        <div className="sector">
                            <svg className="sector-icon" viewBox="0 0 40 40" fill="none">
                                <rect x="6" y="14" width="28" height="22" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M14 14V8M26 14V8M10 22H30M14 28H26" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="20" cy="22" r="2" fill="currentColor" opacity="0.5" />
                            </svg>
                            <h5>Petrochemical &amp; Refining</h5>
                            <p>Process cranes in HCIS-regulated complexes — Jubail, Yanbu and the Eastern Province petrochem corridor.</p>
                        </div>
                        <div className="sector">
                            <svg className="sector-icon" viewBox="0 0 40 40" fill="none">
                                <path d="M6 14H34M10 14V32M30 14V32M6 32H34" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M14 22L20 18L26 22L26 28H14V22Z" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M14 8L20 4L26 8" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h5>Steel &amp; Metals</h5>
                            <p>Hot-metal and process cranes in the Hadeed and SABIC steel facilities — heavy-duty cycle, FEM 5m class.</p>
                        </div>
                        <div className="sector">
                            <svg className="sector-icon" viewBox="0 0 40 40" fill="none">
                                <path d="M8 36V18L20 8L32 18V36" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M8 36H32M14 36V26H26V36" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="20" cy="20" r="2" fill="currentColor" opacity="0.5" />
                            </svg>
                            <h5>Cement &amp; Building Materials</h5>
                            <p>Dust-environment overhead cranes for plant maintenance and clinker handling — corrosive-atmosphere operation.</p>
                        </div>
                        <div className="sector">
                            <svg className="sector-icon" viewBox="0 0 40 40" fill="none">
                                <path d="M20 4L32 12V24C32 30 27 34 20 36C13 34 8 30 8 24V12L20 4Z" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M14 18L20 22L26 18M14 24L20 28L26 24" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h5>Power Generation</h5>
                            <p>Maintenance cranes across thermal, gas and renewable power facilities — Saudi Electricity Company portfolio.</p>
                        </div>
                        <div className="sector">
                            <svg className="sector-icon" viewBox="0 0 40 40" fill="none">
                                <path d="M8 24C8 24 12 18 20 18C28 18 32 24 32 24" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M8 30C8 30 12 26 20 26C28 26 32 30 32 30" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M8 36H32" stroke="currentColor" strokeWidth="1.6" />
                                <rect x="14" y="8" width="12" height="12" stroke="currentColor" strokeWidth="1.4" />
                                <line x1="20" y1="8" x2="20" y2="3" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h5>Water &amp; Desalination</h5>
                            <p>Membrane handling and pump-house cranes in MED, MSF and SWRO desalination plants — coastal corrosive duty.</p>
                        </div>
                        <div className="sector">
                            <svg className="sector-icon" viewBox="0 0 40 40" fill="none">
                                <rect x="4" y="14" width="32" height="20" stroke="currentColor" strokeWidth="1.6" />
                                <line x1="4" y1="22" x2="36" y2="22" stroke="currentColor" strokeWidth="1.4" />
                                <rect x="8" y="26" width="6" height="6" fill="currentColor" opacity="0.4" />
                                <rect x="16" y="26" width="6" height="6" stroke="currentColor" strokeWidth="1" />
                                <rect x="24" y="26" width="6" height="6" stroke="currentColor" strokeWidth="1" />
                                <line x1="20" y1="14" x2="20" y2="6" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M16 8L20 6L24 8" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h5>Ports &amp; Logistics</h5>
                            <p>Container yard and warehousing cranes across King Abdulaziz, King Fahd and Jeddah Islamic ports — high duty cycle.</p>
                        </div>
                        <div className="sector">
                            <svg className="sector-icon" viewBox="0 0 40 40" fill="none">
                                <rect x="6" y="20" width="28" height="14" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M6 20L20 8L34 20" stroke="currentColor" strokeWidth="1.6" />
                                <line x1="14" y1="34" x2="14" y2="26" stroke="currentColor" strokeWidth="1.2" />
                                <line x1="26" y1="34" x2="26" y2="26" stroke="currentColor" strokeWidth="1.2" />
                                <rect x="18" y="26" width="4" height="8" fill="currentColor" opacity="0.4" />
                            </svg>
                            <h5>Manufacturing &amp; Workshop</h5>
                            <p>Light and medium duty cranes across automotive, light engineering and industrial workshops — FEM 1Bm to 3m class.</p>
                        </div>
                        <div className="sector">
                            <svg className="sector-icon" viewBox="0 0 40 40" fill="none">
                                <path d="M6 30H34M10 30V14L20 8L30 14V30" stroke="currentColor" strokeWidth="1.6" />
                                <rect x="14" y="18" width="12" height="12" stroke="currentColor" strokeWidth="1.4" />
                                <line x1="6" y1="36" x2="34" y2="36" stroke="currentColor" strokeWidth="1.4" />
                                <line x1="14" y1="14" x2="26" y2="14" stroke="currentColor" strokeWidth="1" opacity="0.6" />
                            </svg>
                            <h5>Mega-Projects &amp; Construction</h5>
                            <p>NEOM, Qiddiya, Red Sea Project, AMAALA, Diriyah Gate — strategic-site coverage with project-resident crew.</p>
                        </div>
                    </div>
                </div>
            </section>


            <section className="timeline">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Operational Trajectory</span>
                            <h2 style={{ fontSize: "clamp(28px,3.6vw,48px)" }}>From <em>founding</em> to operational maturity.</h2>
                        </div>
                        <p>
                            Veltrixair Industries BU has scaled deliberately rather than aggressively — each phase calibrated to operational readiness rather than commercial appetite. The trajectory below captures the milestones that define where the BU is today and where it's going.
                        </p>
                    </div>

                    <div className="timeline-list reveal">
                        <div className="timeline-item">
                            <div className="timeline-year">FOUNDING — Phase 0</div>
                            <h4>Tri-vertical enterprise <em>established in Riyadh</em></h4>
                            <p>Veltrixair incorporated as a tri-vertical GCC enterprise headquartered in Riyadh, with a 14-member founding team spanning C-Suite and Director-level roles. Industries identified as the foundational operating BU — the discipline required to honour an industrial SLA in Saudi Arabia is the foundation everything else builds on.</p>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-year">PHASE 01 — Capability Foundation</div>
                            <h4>Riyadh hub, OEM channels, <em>governance frameworks</em></h4>
                            <p>Riyadh primary operations hub commissioned. Authorized OEM channels established with Demag, Konecranes, Stahl, ABUS, SWF, Bonfiglioli, SEW for mechanical components and ABB, Siemens, Allen-Bradley, Schneider for electrical. Governance frameworks for the six service lines built and signed off. Standards stack — SASO, FEM, ISO 9001, ISO 9927, OSHA, ASME — operationalized across delivery.</p>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-year">PHASE 02 — Coverage Expansion</div>
                            <h4>Jubail satellite, <em>major-corridor SLAs</em>, AMC programme</h4>
                            <p>Jubail satellite stock established for Eastern Province coverage. Sub-4-hour response SLA operationalized across Riyadh, Jeddah, Dammam, Khobar, Jubail, Yanbu, Mecca and Medina. Three-tier AMC programme — Foundation, Performance, Total Care — launched with first multi-year contracts. Mobile workshop fleet expanded to honour 24/7/365 hotline coverage.</p>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-year">CURRENT — Operational Maturity</div>
                            <h4>Nine service lines, <em>nationwide coverage</em>, strategic site engagements</h4>
                            <p>All six service lines operationally active. Nationwide KSA coverage with response-zone SLAs published per zone. Strategic site engagements at NEOM, Qiddiya, and HCIS-regulated petrochem complexes underway. Multi-year inspection records building in the lifecycle platform — every asset under Veltrixair management has continuous documented history.</p>
                        </div>
                        <div className="timeline-item">
                            <div className="timeline-year">FORWARD — Strategic Horizon</div>
                            <h4>Wider GCC, <em>specialist verticals</em>, lifecycle platform expansion</h4>
                            <p>Selective expansion into the wider GCC where existing client relationships extend across borders. Specialist vertical capabilities under evaluation — mega-project EPC, port and logistics cranes. Lifecycle platform investment continuing — multi-year asset records become the foundation for inspection analytics and operational risk reporting.</p>
                        </div>
                    </div>
                </div>
            </section>


            <section className="about-cta">
                <div className="container">
                    <span className="eyebrow">Engagement</span>
                    <h2 className="reveal">Ready to start <em>a structured engagement</em>?</h2>
                    <p className="reveal">
                        Whether it's a quote against a defined scope, a senior engineer on site to assess the asset before any commercial commitment, or a strategic conversation about a multi-year framework — Veltrixair's engagement workflow is structured to match how your procurement function actually operates.
                    </p>
                    <div className="cta-row reveal">
                        <Link to="/quote" className="btn-primary" onClick={() => scrollToTopIfSameRoute('/quote', location)}>
                            Request a Quote
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8" /></svg>
                        </Link>
                        <span className="btn-ghost link-disabled" aria-disabled="true" title="Coming soon">
                            Request a Site Visit
                        </span>
                    </div>
                </div>
            </section>


            <section className="related">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Continue Exploring</span>
                            <h2>The <em>most-explored</em> service lines.</h2>
                        </div>
                        <p>
                            From the About page, most visitors continue to installation, statutory inspection, or 24/7 emergency response — the engagements that anchor most multi-year client relationships.
                        </p>
                    </div>

                    <div className="related-grid reveal">
                        <Link
                            to="/services/crane-installation"
                            className="rel"
                            onClick={() => scrollToTopIfSameRoute('/services/crane-installation', location)}
                        >
                            <div className="rel-num">01 / Installation</div>
                            <h5>Crane Installation &amp; Commissioning</h5>
                            <p>Turnkey EOT, gantry, jib and process crane delivery — survey through SASO-aligned commissioning and handover.</p>
                        </Link>
                        <Link
                            to="/services/statutory-inspections"
                            className="rel"
                            onClick={() => scrollToTopIfSameRoute('/services/statutory-inspections', location)}
                        >
                            <div className="rel-num">05 / Inspections</div>
                            <h5>Statutory Inspections &amp; Load Testing</h5>
                            <p>Independent inspection authority, NDT and load testing — documentation packs ready for HSE and regulators.</p>
                        </Link>
                        <Link
                            to="/services/emergency-breakdown"
                            className="rel"
                            onClick={() => scrollToTopIfSameRoute('/services/emergency-breakdown', location)}
                        >
                            <div className="rel-num">06 / Emergency</div>
                            <h5>24/7 Breakdown Response</h5>
                            <p>Sub-4-hour response in major industrial corridors — manned hotline and mobile workshop fleet.</p>
                        </Link>
                    </div>
                </div>
            </section>

        </div>
    )
}
