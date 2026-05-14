import { useEffect, useMemo, useRef, useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import "../about/about.scss";
import "./careers.scss";

const META = {
    title: "Careers — Veltrixair Industries BU | Saudi Arabia",
    description:
        "Engineering careers at Veltrixair Industries BU — Iqama-resident technician, engineer and director-level positions across KSA industrial corridors. Saudization-compliant, multilingual workforce.",
};

const ROLE_FILTERS = [
    { id: "all", label: "All Roles" },
    { id: "engineering", label: "Engineering" },
    { id: "amc", label: "Inspections" },
    { id: "commercial", label: "Commercial" },
    { id: "graduate", label: "GET / Graduate" },
];

const ROLES = [
    {
        track: "engineering",
        title: (
            <>
                Senior Installation <em>Engineer</em>
            </>
        ),
        svc: "VTX-CRN-01 · Installation & Commissioning",
        pills: [
            { cls: "engineering", text: "Engineering" },
            { text: "Riyadh" },
            { text: "Iqama-resident" },
            { text: "5+ yrs" },
        ],
    },
    {
        track: "engineering",
        title: (
            <>
                Structural Engineer — <em>Self-Standing Structures</em>
            </>
        ),
        svc: "VTX-CRN-02 · Self-Standing Installation",
        pills: [
            { cls: "engineering", text: "Engineering" },
            { text: "Jubail" },
            { text: "Iqama-resident" },
            { text: "6+ yrs" },
        ],
    },
    {
        track: "amc",
        title: (
            <>
                Statutory Inspector — <em>Independent Authority</em>
            </>
        ),
        svc: "VTX-CRN-06 · Inspections & Load Testing",
        pills: [
            { cls: "amc", text: "Inspections" },
            { text: "Multi-site" },
            { text: "Iqama-resident" },
            { text: "ISO 9927" },
        ],
    },
    {
        track: "amc",
        title: (
            <>
                NDT Level II <em>Technician</em>
            </>
        ),
        svc: "VTX-CRN-06 · Inspection Support",
        pills: [
            { cls: "amc", text: "Inspections" },
            { text: "Jubail" },
            { text: "Iqama-resident" },
            { text: "3+ yrs" },
        ],
    },
    {
        track: "engineering",
        title: (
            <>
                Mobile Workshop <em>Crew Leader</em>
            </>
        ),
        svc: "VTX-CRN-09 · 24/7 Breakdown Response",
        pills: [
            { cls: "engineering", text: "Response" },
            { text: "Eastern Province" },
            { text: "On-call" },
            { text: "4+ yrs" },
        ],
    },
    {
        track: "engineering",
        title: (
            <>
                Hotline <em>Triage Technician</em>
            </>
        ),
        svc: "VTX-CRN-09 · Emergency Response",
        pills: [
            { cls: "engineering", text: "Response" },
            { text: "Riyadh" },
            { text: "Shift roster" },
            { text: "2+ yrs" },
        ],
    },
    {
        track: "commercial",
        title: (
            <>
                BU Sales <em>Executive</em>
            </>
        ),
        svc: "Industries BU — Commercial",
        pills: [
            { cls: "commercial", text: "Commercial" },
            { text: "Riyadh" },
            { text: "Iqama-resident" },
            { text: "4+ yrs" },
        ],
    },
    {
        track: "commercial",
        title: (
            <>
                HSE & <em>Compliance Coordinator</em>
            </>
        ),
        svc: "BU Governance — HSE Discipline",
        pills: [
            { cls: "commercial", text: "HSE" },
            { text: "Multi-site" },
            { text: "Iqama-resident" },
            { text: "5+ yrs" },
        ],
    },
    {
        track: "graduate",
        title: (
            <>
                Graduate Engineering Trainee — <em>2026 Cohort</em>
            </>
        ),
        svc: "GET Programme · 18-month structured pathway",
        pills: [
            { cls: "graduate", text: "GET" },
            { text: "Riyadh" },
            { text: "Saudi Nationals" },
            { text: "Fresh graduate" },
        ],
    },
];

export default function CareersPage() {
    const rootRef = useRef(null);
    const location = useLocation();
    const [roleFilter, setRoleFilter] = useState("all");
    const [submitted, setSubmitted] = useState(false);
    const [referenceId, setReferenceId] = useState("VTX-HR-2026-XXXX");

    const visibleRoles = useMemo(() => {
        if (roleFilter === "all") return ROLES;
        return ROLES.filter((r) => r.track === roleFilter);
    }, [roleFilter]);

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

    useEffect(() => {
        const raw = location.hash.replace(/^#/, "");
        if (raw !== "apply") return;
        const el = document.getElementById("apply");
        if (!el) return;
        const frame = requestAnimationFrame(() => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return () => cancelAnimationFrame(frame);
    }, [location.hash, location.pathname]);

    const onSubmit = (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        if (!form.checkValidity()) {
            const firstInvalid = form.querySelector(":invalid");
            if (firstInvalid) {
                firstInvalid.scrollIntoView({ behavior: "smooth", block: "center" });
                firstInvalid.focus();
            }
            return;
        }
        const year = new Date().getFullYear();
        const random = Math.floor(1000 + Math.random() * 9000);
        setReferenceId(`VTX-HR-${year}-${random}`);
        setSubmitted(true);
        setTimeout(() => {
            document.getElementById("thank-you")?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
    };

    return (
        <div className="careers-page" ref={rootRef}>
            <Helmet>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
            </Helmet>

            <section className="subhero">
                <div className="container">
                    <nav className="breadcrumb">
                        <Link to="/">Home</Link>
                        <span className="sep">/</span>
                        <Link to="/about">About Veltrixair</Link>
                        <span className="sep">/</span>
                        <span className="current">Careers — Industries BU</span>
                    </nav>
                    <div className="subhero-inner">
                        <div>
                            <span className="eyebrow">Careers / Industries BU</span>
                            <h1>
                                Engineer the work <em>that engineers the Kingdom</em>.
                            </h1>
                            <p className="lede">
                                Veltrixair Industries BU is hiring engineers, technicians and BU leadership across
                                Saudi Arabia — Iqama-resident positions across the Riyadh and Jubail hubs, with field
                                deployments to industrial corridors from Yanbu to Dammam. Below: who we hire, what the
                                role tracks look like, current openings, and how to apply.
                            </p>
                        </div>
                        <aside className="subhero-meta">
                            <div className="subhero-meta-item">
                                <span className="k">Hub Locations</span>
                                <span className="v">Riyadh + Jubail</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Field Coverage</span>
                                <span className="v">Nationwide KSA</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Saudization</span>
                                <span className="v">Nitaqat Compliant</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Working Languages</span>
                                <span className="v">EN · AR · HI · UR</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Currency</span>
                                <span className="v">SAR — Tax-free</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Compliance</span>
                                <span className="v">SASO · OSHA · ISO 9927</span>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="careers-why" style={{ background: "var(--paper)" }}>
                <div className="container">
                    <div className="section-head reveal" style={{ marginBottom: 40 }}>
                        <div>
                            <span className="eyebrow">Why Veltrixair</span>
                            <h2>
                                Four reasons. <em>Why this is real engineering work.</em>
                            </h2>
                        </div>
                        <p>
                            Industrial crane work in Saudi Arabia isn&apos;t theoretical. The cranes lift petrochemical
                            reactors at Jubail. They handle hot metal at the Hadeed steel mill. They load containers at
                            King Abdulaziz Port. The four reasons below describe what makes Veltrixair a place where
                            engineers do consequential work — not just process tickets.
                        </p>
                    </div>

                    <div className="careers-why-grid reveal">
                        <div className="careers-why-card">
                            <svg className="careers-why-icon" viewBox="0 0 38 38" fill="none" aria-hidden>
                                <path d="M4 12H34M8 12V28M30 12V28M8 28H30" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M2 32H36" stroke="currentColor" strokeWidth="1.6" />
                                <rect x="14" y="12" width="10" height="6" stroke="currentColor" strokeWidth="1.4" />
                                <line x1="19" y1="18" x2="19" y2="24" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <div className="careers-why-tag">Reason 01</div>
                            <h4>Real industrial scope</h4>
                            <p>
                                Process cranes at SABIC and Aramco facilities. Self-standing portals at NEOM. The work is
                                consequential and the assets are world-class.
                            </p>
                        </div>
                        <div className="careers-why-card">
                            <svg className="careers-why-icon" viewBox="0 0 38 38" fill="none" aria-hidden>
                                <circle cx="19" cy="19" r="13" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M13 19L17 23L25 15" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                            <div className="careers-why-tag">Reason 02</div>
                            <h4>OEM-credentialed training</h4>
                            <p>
                                Authorized training pathways with Demag, Konecranes, Stahl and the major drive
                                ecosystems. CPD is mandated, not optional.
                            </p>
                        </div>
                        <div className="careers-why-card">
                            <svg className="careers-why-icon" viewBox="0 0 38 38" fill="none" aria-hidden>
                                <rect x="6" y="10" width="26" height="22" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M6 16H32" stroke="currentColor" strokeWidth="1.4" />
                                <text
                                    x="19"
                                    y="26"
                                    textAnchor="middle"
                                    fontFamily="serif"
                                    fontStyle="italic"
                                    fontSize="9"
                                    fill="currentColor"
                                >
                                    SAR
                                </text>
                            </svg>
                            <div className="careers-why-tag">Reason 03</div>
                            <h4>SAR — tax-free salary</h4>
                            <p>
                                Competitive SAR-denominated compensation, tax-free under KSA personal income regulations,
                                with end-of-service gratuity per Saudi Labour Law.
                            </p>
                        </div>
                        <div className="careers-why-card">
                            <svg className="careers-why-icon" viewBox="0 0 38 38" fill="none" aria-hidden>
                                <path
                                    d="M19 4L31 10V18C31 24 26 28 19 30C12 28 7 24 7 18V10L19 4Z"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                />
                                <path d="M13 18L17 22L25 14" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                            <div className="careers-why-tag">Reason 04</div>
                            <h4>Iqama + family sponsorship</h4>
                            <p>
                                Iqama-resident positions with family sponsorship support for senior engineering roles.
                                Visa, accreditation and relocation support handled.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="tracks" style={{ background: "var(--paper)" }}>
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Career Tracks</span>
                            <h2>
                                Four tracks. <em>Engineering, Inspections, Operations, Commercial.</em>
                            </h2>
                        </div>
                        <p>
                            The Industries BU is structured around four career tracks, each with its own
                            progression ladder, technical specialism and senior leadership ceiling. Lateral moves
                            across tracks happen at senior levels — engineering leads who move into commercial roles, inspection
                            leads who move into BU leadership. The four tracks below describe the entry points.
                        </p>
                    </div>

                    <div className="tracks-grid reveal">
                        <div className="track-card featured">
                            <div className="track-tag">Track 01 / Engineering</div>
                            <svg className="track-icon" viewBox="0 0 48 48" fill="none" aria-hidden>
                                <path d="M6 16H42M10 16V36M38 16V36M10 36H38" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M2 40H46" stroke="currentColor" strokeWidth="1.6" />
                                <rect x="20" y="16" width="8" height="6" stroke="currentColor" strokeWidth="1.4" />
                                <line x1="24" y1="22" x2="24" y2="32" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M22 32L20 36M26 32L28 36" stroke="currentColor" strokeWidth="1.4" />
                                <path
                                    d="M14 12L18 8M30 12L34 8"
                                    stroke="currentColor"
                                    strokeWidth="1"
                                    opacity="0.5"
                                />
                            </svg>
                            <h3>
                                Installation &amp; <em>Field Engineering</em>
                            </h3>
                            <p className="track-desc">
                                Installation engineers, dismantling engineers, structural designers, civil-mechanical
                                interface engineers. The track covers VTX-CRN-01, 02, 03 and 04 — the project-engineering
                                scope of the BU. Field-deployed across major industrial corridors.
                            </p>
                            <div className="track-meta">
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Service Lines</span>
                                    <span className="track-meta-value">VTX-CRN-01, 02, 03, 04</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Senior Ceiling</span>
                                    <span className="track-meta-value">Sr. Engineering Lead</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Entry Point</span>
                                    <span className="track-meta-value">Engineer / GET</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Travel</span>
                                    <span className="track-meta-value">Field-deployed</span>
                                </div>
                            </div>
                        </div>

                        <div className="track-card featured">
                            <div className="track-tag">Track 02 / Inspections</div>
                            <svg className="track-icon" viewBox="0 0 48 48" fill="none" aria-hidden>
                                <rect x="8" y="14" width="32" height="26" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M8 22H40" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M14 30L18 34L26 26" stroke="currentColor" strokeWidth="1.6" />
                                <circle cx="34" cy="30" r="3" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M14 18H18" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h3>
                                Statutory Inspections &amp; <em>Independent Authority</em>
                            </h3>
                            <p className="track-desc">
                                Statutory inspectors, NDT technicians, ISO 9927 thorough examination engineers. The track
                                covers VTX-CRN-06 — independent inspection authority preserved.
                            </p>
                            <div className="track-meta">
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Service Lines</span>
                                    <span className="track-meta-value">VTX-CRN-06</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Senior Ceiling</span>
                                    <span className="track-meta-value">Sr. Inspection Lead</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Entry Point</span>
                                    <span className="track-meta-value">Inspector / Engineer</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Travel</span>
                                    <span className="track-meta-value">Site-rotational</span>
                                </div>
                            </div>
                        </div>

                        <div className="track-card">
                            <div className="track-tag">Track 03 / Emergency Response</div>
                            <svg className="track-icon" viewBox="0 0 48 48" fill="none" aria-hidden>
                                <rect x="8" y="14" width="32" height="22" stroke="currentColor" strokeWidth="1.6" />
                                <rect x="14" y="8" width="20" height="6" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M14 22H34M14 28H26" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
                                <circle cx="32" cy="30" r="3" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M30 30L32 32L34 28" stroke="currentColor" strokeWidth="1.4" />
                            </svg>
                            <h3>
                                Mobile Workshop &amp; <em>Emergency Response</em>
                            </h3>
                            <p className="track-desc">
                                Mobile workshop crew leaders, emergency response engineers, hotline triage technicians.
                                The track covers VTX-CRN-09 — the 24/7 operational backbone. On-call rotations for response
                                roles.
                            </p>
                            <div className="track-meta">
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Service Lines</span>
                                    <span className="track-meta-value">VTX-CRN-09</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Senior Ceiling</span>
                                    <span className="track-meta-value">Hub / Response Manager</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Entry Point</span>
                                    <span className="track-meta-value">Technician / Engineer</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Travel</span>
                                    <span className="track-meta-value">On-call rotation</span>
                                </div>
                            </div>
                        </div>

                        <div className="track-card">
                            <div className="track-tag">Track 04 / Commercial &amp; Governance</div>
                            <svg className="track-icon" viewBox="0 0 48 48" fill="none" aria-hidden>
                                <rect x="8" y="8" width="32" height="32" stroke="currentColor" strokeWidth="1.6" />
                                <line x1="8" y1="16" x2="40" y2="16" stroke="currentColor" strokeWidth="1.4" />
                                <path
                                    d="M14 22L18 22M14 26L24 26M14 30L20 30"
                                    stroke="currentColor"
                                    strokeWidth="1.4"
                                    opacity="0.6"
                                />
                                <circle cx="14" cy="12" r="0.8" fill="currentColor" />
                                <path d="M28 26L32 30L38 22" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                            <h3>
                                BU Sales, Programmes &amp; <em>Governance</em>
                            </h3>
                            <p className="track-desc">
                                BU sales executives, programme managers, BRD authors, HSE coordinators, governance leads,
                                sub-division specialists. The track covers the commercial and governance disciplines that
                                sit alongside the engineering work — running the work that keeps engineers free to
                                engineer.
                            </p>
                            <div className="track-meta">
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Domain</span>
                                    <span className="track-meta-value">Sales · PMO · Governance</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Senior Ceiling</span>
                                    <span className="track-meta-value">BU Director-level</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Entry Point</span>
                                    <span className="track-meta-value">Executive / Coordinator</span>
                                </div>
                                <div className="track-meta-item">
                                    <span className="track-meta-label">Travel</span>
                                    <span className="track-meta-value">Hub-based, occasional</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="roles" style={{ background: "var(--paper)" }}>
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Current Openings</span>
                            <h2>
                                Twelve open positions. <em>Across all four tracks.</em>
                            </h2>
                        </div>
                        <p>
                            Current openings across the Industries BU. Filter by track to narrow the list. Each role
                            links through to the application form below — submission generates a reference number routed
                            directly to the recruitment lead within 24 hours.
                        </p>
                    </div>

                    <div className="role-filters reveal" role="tablist">
                        {ROLE_FILTERS.map((f) => (
                            <button
                                key={f.id}
                                type="button"
                                className={`role-filter${roleFilter === f.id ? " active" : ""}`}
                                role="tab"
                                aria-selected={roleFilter === f.id}
                                onClick={() => setRoleFilter(f.id)}
                            >
                                {f.label}
                            </button>
                        ))}
                    </div>

                    <div className="role-list reveal">
                        {visibleRoles.map((role, i) => (
                            <a key={i} href="#apply" className="role-item" data-track={role.track}>
                                <div>
                                    <div className="role-title">{role.title}</div>
                                    <div className="role-svc">{role.svc}</div>
                                </div>
                                {role.pills.map((p, j) => (
                                    <span key={j} className={p.cls ? `role-pill ${p.cls}` : "role-pill"}>
                                        {p.text}
                                    </span>
                                ))}
                            </a>
                        ))}
                    </div>

                    <div className={`role-empty${visibleRoles.length === 0 ? " visible" : ""}`} id="role-empty">
                        No open positions match this filter currently. Submit a general application below — we keep
                        candidate profiles on file for 12 months.
                    </div>

                    <div className="roles-note reveal">
                        <h5>
                            Don&apos;t see <em>your role</em>?
                        </h5>
                        <p>
                            The list above shows currently advertised positions. Veltrixair maintains a candidate
                            pipeline for senior engineering, sub-division specialist and emerging-leader positions that
                            may not be publicly listed at any given time. Submit a general application below — your
                            profile is reviewed against current and forecast openings, and retained for 12 months under
                            PDPL-compliant retention. For board-level or sub-division leadership conversations, reach out
                            to <a href="mailto:careers@veltrixair.com">careers@veltrixair.com</a> directly.
                        </p>
                    </div>
                </div>
            </section>

            <section className="apply-section" style={{ background: "var(--paper)" }}>
                <div className="container">
                    <div className="section-head reveal apply-head">
                        <div>
                            <span className="eyebrow">Application Process</span>
                            <h2>
                                Five steps. <em>Submission to offer.</em>
                            </h2>
                        </div>
                        <p>
                            Veltrixair&apos;s recruitment workflow is structured rather than reactive. Each stage has a
                            documented SLA so candidates aren&apos;t left wondering. The application form below issues a
                            reference number — VTX-HR-YYYY-XXXX — that follows the application through every stage.
                        </p>
                    </div>

                    <div className="apply-grid reveal">
                        <div className="apply-step">
                            <div className="apply-num">i</div>
                            <div className="apply-tag">Step 01</div>
                            <h4>Application Submitted</h4>
                            <p>Auto-acknowledgment with reference number. CV routed to recruitment lead based on track + role specialism.</p>
                            <div className="apply-sla">&lt; 1 hour</div>
                        </div>
                        <div className="apply-step">
                            <div className="apply-num">ii</div>
                            <div className="apply-tag">Step 02</div>
                            <h4>CV Screening</h4>
                            <p>
                                Recruitment lead screens against role mandate. Shortlist confirmed and candidate notified —
                                successful or held-on-file.
                            </p>
                            <div className="apply-sla">&lt; 5 working days</div>
                        </div>
                        <div className="apply-step">
                            <div className="apply-num">iii</div>
                            <div className="apply-tag">Step 03</div>
                            <h4>Technical Interview</h4>
                            <p>
                                Technical interview with Senior Engineering Lead or hiring manager. Discipline-specific
                                questions, scenario walkthroughs.
                            </p>
                            <div className="apply-sla">Within 2 weeks</div>
                        </div>
                        <div className="apply-step">
                            <div className="apply-num">iv</div>
                            <div className="apply-tag">Step 04</div>
                            <h4>Final Interview</h4>
                            <p>Final interview with COO or BU Director. Cultural fit, governance alignment, mandate clarification.</p>
                            <div className="apply-sla">Within 3 weeks</div>
                        </div>
                        <div className="apply-step">
                            <div className="apply-num">v</div>
                            <div className="apply-tag">Step 05</div>
                            <h4>Offer &amp; Onboarding</h4>
                            <p>
                                Written offer issued — package, mandate, start date, sponsorship terms. Iqama and visa
                                workflow triggered on acceptance.
                            </p>
                            <div className="apply-sla">Within 4 weeks</div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="apply-form-section" id="apply">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Submit Application</span>
                            <h2>
                                Tell us about <em>your background</em>.
                            </h2>
                        </div>
                        <p>
                            The application form below takes 5-7 minutes. Required fields are marked. After submission,
                            you&apos;ll receive a reference number and confirmation email — attach your CV by replying to
                            that email.
                        </p>
                    </div>

                    <form className="apply-form reveal" id="apply-form" autoComplete="on" noValidate onSubmit={onSubmit}>
                        {!submitted && (
                        <div className="form-content" id="form-content">
                            <fieldset>
                                <legend>Section 01 / Position of Interest</legend>
                                <div className="form-row">
                                    <div className="field">
                                        <label className="field-label" htmlFor="role-track">
                                            Career Track<span className="required">*</span>
                                        </label>
                                        <select id="role-track" name="role_track" required defaultValue="">
                                            <option value="">— Select track —</option>
                                            <option value="engineering">
                                                Track 01 / Engineering — Installation &amp; Field
                                            </option>
                                            <option value="amc">Track 02 / Inspections</option>
                                            <option value="response">Track 03 / Emergency Response</option>
                                            <option value="commercial">Track 04 / Commercial &amp; Governance</option>
                                            <option value="graduate">GET — Graduate Engineering Trainee 2026</option>
                                            <option value="general">General application — keep on file</option>
                                        </select>
                                    </div>
                                    <div className="field">
                                        <label className="field-label" htmlFor="position">
                                            Specific Position
                                        </label>
                                        <input
                                            type="text"
                                            id="position"
                                            name="position"
                                            placeholder="e.g. Senior Installation Engineer"
                                        />
                                        <span className="field-help">Leave blank if applying generally to the track</span>
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="field">
                                        <label className="field-label" htmlFor="experience">
                                            Years of Relevant Experience<span className="required">*</span>
                                        </label>
                                        <select id="experience" name="experience" required defaultValue="">
                                            <option value="">— Select range —</option>
                                            <option value="graduate">Fresh graduate / GET applicant</option>
                                            <option value="0-2">0 — 2 years</option>
                                            <option value="3-5">3 — 5 years</option>
                                            <option value="6-10">6 — 10 years</option>
                                            <option value="10-15">10 — 15 years</option>
                                            <option value="15+">15+ years</option>
                                        </select>
                                    </div>
                                    <div className="field">
                                        <label className="field-label" htmlFor="availability">
                                            Availability to Start
                                        </label>
                                        <select id="availability" name="availability" defaultValue="">
                                            <option value="">— Optional —</option>
                                            <option value="immediate">Immediate</option>
                                            <option value="2-weeks">Within 2 weeks</option>
                                            <option value="1-month">Within 1 month</option>
                                            <option value="2-3-months">2 — 3 months (notice period)</option>
                                            <option value="flexible">Flexible</option>
                                        </select>
                                    </div>
                                </div>
                            </fieldset>

                            <fieldset>
                                <legend>Section 02 / Personal &amp; Contact</legend>
                                <div className="form-row">
                                    <div className="field">
                                        <label className="field-label" htmlFor="full-name">
                                            Full Name<span className="required">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="full-name"
                                            name="full_name"
                                            required
                                            placeholder="As on official documents"
                                        />
                                    </div>
                                    <div className="field">
                                        <label className="field-label" htmlFor="nationality">
                                            Nationality<span className="required">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="nationality"
                                            name="nationality"
                                            required
                                            placeholder="e.g. Saudi, Indian, Pakistani, Egyptian"
                                        />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="field">
                                        <label className="field-label" htmlFor="email">
                                            Email<span className="required">*</span>
                                        </label>
                                        <input type="email" id="email" name="email" required placeholder="name@example.com" />
                                    </div>
                                    <div className="field">
                                        <label className="field-label" htmlFor="phone">
                                            Mobile (WhatsApp preferred)<span className="required">*</span>
                                        </label>
                                        <input type="tel" id="phone" name="phone" required placeholder="+966 5XXXX XXXXX" />
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="field">
                                        <label className="field-label" htmlFor="current-location">
                                            Current Location
                                        </label>
                                        <input type="text" id="current-location" name="current_location" placeholder="City, Country" />
                                    </div>
                                    <div className="field">
                                        <label className="field-label" htmlFor="iqama-status">
                                            KSA Residency Status
                                        </label>
                                        <select id="iqama-status" name="iqama_status" defaultValue="">
                                            <option value="">— Select status —</option>
                                            <option value="saudi-national">Saudi national</option>
                                            <option value="iqama-active">Iqama-active resident</option>
                                            <option value="iqama-transferable">Iqama-transferable</option>
                                            <option value="visit-visa">On visit visa</option>
                                            <option value="abroad">Abroad — willing to relocate</option>
                                            <option value="not-applicable">Not applicable</option>
                                        </select>
                                    </div>
                                </div>
                            </fieldset>

                            <fieldset>
                                <legend>Section 03 / Background &amp; Qualifications</legend>
                                <div className="form-row">
                                    <div className="field">
                                        <label className="field-label" htmlFor="qualification">
                                            Highest Qualification<span className="required">*</span>
                                        </label>
                                        <select id="qualification" name="qualification" required defaultValue="">
                                            <option value="">— Select —</option>
                                            <option value="diploma">Technical Diploma / ITI</option>
                                            <option value="bachelor">Bachelor&apos;s — Engineering</option>
                                            <option value="bachelor-other">Bachelor&apos;s — Other discipline</option>
                                            <option value="master">Master&apos;s — Engineering / MBA</option>
                                            <option value="phd">PhD</option>
                                            <option value="other">Other / Trade certification</option>
                                        </select>
                                    </div>
                                    <div className="field">
                                        <label className="field-label" htmlFor="languages">
                                            Working Languages<span className="required">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            id="languages"
                                            name="languages"
                                            required
                                            placeholder="e.g. English, Arabic, Hindi, Urdu"
                                        />
                                    </div>
                                </div>
                                <div className="form-row full">
                                    <div className="field">
                                        <label className="field-label" htmlFor="certifications">
                                            Relevant Certifications
                                        </label>
                                        <textarea
                                            id="certifications"
                                            name="certifications"
                                            placeholder="e.g. ISO 9927 Level II, NDT Level II (UT/MT/PT), OEM training (Demag/Konecranes/Stahl), OSHA 30, ASME crane operator, etc."
                                        />
                                    </div>
                                </div>
                                <div className="form-row full">
                                    <div className="field">
                                        <label className="field-label" htmlFor="background">
                                            Brief Background Summary<span className="required">*</span>
                                        </label>
                                        <textarea
                                            id="background"
                                            name="background"
                                            required
                                            placeholder="Brief summary of your professional background — most relevant projects, sectors worked in, OEM experience, KSA experience if any. Full CV to be sent by email after submission."
                                        />
                                    </div>
                                </div>
                            </fieldset>

                            <div className="consent-block">
                                <div className="consent-item">
                                    <input type="checkbox" id="consent-pdpl" name="consent_pdpl" required />
                                    <label htmlFor="consent-pdpl">
                                        <span className="required">*</span> I consent to Veltrixair processing the
                                        information submitted in this form for recruitment purposes, in accordance with
                                        the Saudi Personal Data Protection Law (PDPL). My profile may be retained for 12
                                        months for matching against current and future openings.
                                    </label>
                                </div>
                            </div>

                            <div className="form-submit">
                                <button type="submit" className="btn-submit">
                                    Submit Application
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                                        <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8" />
                                    </svg>
                                </button>
                                <span className="submit-meta">
                                    Reference number issued within 1 hour · CV screening within 5 working days
                                </span>
                            </div>
                        </div>
                        )}

                        <div className={`thank-you${submitted ? " visible" : ""}`} id="thank-you">
                            <div className="thank-you-icon">
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden>
                                    <path
                                        d="M8 16L14 22L24 12"
                                        stroke="currentColor"
                                        strokeWidth="2.4"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            </div>
                            <h3>
                                Application <em>received</em>.
                            </h3>
                            <p>
                                Your application has been routed to the recruitment lead for the selected track. A
                                confirmation email is on its way to your inbox.
                            </p>
                            <p>
                                Reply to that email with your CV attached and any supporting certifications. CV screening
                                completes within 5 working days; you&apos;ll hear back either way.
                            </p>
                            <div className="thank-you-id" id="reference-id">
                                {referenceId}
                            </div>
                        </div>
                    </form>
                </div>
            </section>

            <section className="related">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Continue Exploring</span>
                            <h2>
                                Related <em>company pages</em>.
                            </h2>
                        </div>
                        <p>
                            From the Careers page, candidates typically continue to the About page (for company context),
                            the Leadership page (for the structure they&apos;re applying into), or a specific service line
                            they want to specialize in.
                        </p>
                    </div>

                    <div className="related-grid reveal">
                        <Link to="/about" className="rel">
                            <div className="rel-num">About</div>
                            <h5>About Veltrixair</h5>
                            <p>
                                Founding rationale, tri-vertical structure, KSA commitment pillars, industries served,
                                operational trajectory.
                            </p>
                        </Link>
                        <div className="rel link-disabled" aria-disabled="true" title="Coming soon">
                            <div className="rel-num">Leadership</div>
                            <h5>Leadership Structure</h5>
                            <p>
                                Founders, C-Suite framework, Industries BU leadership layer, governance principles,
                                authority matrix.
                            </p>
                        </div>
                        <Link to="/#services" className="rel">
                            <div className="rel-num">Services</div>
                            <h5>Industries Service Portfolio</h5>
                            <p>The six active service lines that the role tracks map to — VTX-CRN-01 through VTX-CRN-04 and VTX-CRN-06, 09.</p>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}
