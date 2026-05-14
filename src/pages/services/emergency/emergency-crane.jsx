import { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link, useLocation } from 'react-router-dom'
import { scrollToTopIfSameRoute } from '../../../utils/scrollSameRoute.js'
import { homeSectionHrefForPathname } from '../../../constants/craneServiceHomeSections.js'
import './emergency-crane.scss'

const META = {
    title: '24/7 Breakdown Response — Veltrixair | Saudi Arabia',
    description:
        '24/7/365 emergency breakdown response for overhead, gantry, jib and self-standing cranes across the Kingdom of Saudi Arabia. Manned hotline, mobile workshop fleet, sub-4-hour response in major industrial corridors.',
}

export default function EmergencyCranePage() {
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

    const scrollOverview = () => scrollToTopIfSameRoute('/#services', location)
    const scrollThisServiceLine = () =>
        scrollToTopIfSameRoute(homeSectionHrefForPathname(location.pathname), location)

    return (
        <div className="emergency-crane-page" ref={rootRef}>
            <Helmet>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
            </Helmet>

            <section className="subhero">
                <div className="container">
                    <nav className="breadcrumb" aria-label="Breadcrumb">
                        <Link to="/">Home</Link>
                        <span className="sep">/</span>
                        <Link to="/#services" onClick={scrollOverview}>
                            Industries
                        </Link>
                        <span className="sep">/</span>
                        <Link to={homeSectionHrefForPathname(location.pathname)} onClick={scrollThisServiceLine}>
                            Service Lines
                        </Link>
                        <span className="sep">/</span>
                        <span className="current">24/7 Breakdown Response</span>
                    </nav>
                    <div className="subhero-inner">
                        <div>
                            <span className="eyebrow">VTX-CRN-09 / Service Detail</span>
                            <h1>
                                Breakdown response, <em>answered, mobilized, restored</em>.
                            </h1>
                            <p className="lede">
                                Veltrixair operates a 24/7/365 emergency response capability for overhead, gantry, jib
                                and self-standing cranes across the Kingdom — manned hotline, dispatched mobile
                                workshops, in-Kingdom parts hub and certified field engineers with provisional
                                commissioning authority. From the call at 3am to the crane back on production, the work
                                runs as one accountable scope without hand-offs.
                            </p>
                        </div>
                        <aside className="subhero-meta">
                            <div className="subhero-meta-item">
                                <span className="k">Service Code</span>
                                <span className="v">VTX-CRN-09</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">24/7 Hotline</span>
                                <span className="hotline-v">+966 598 872 426</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Response SLA</span>
                                <span className="v">
                                    {'<'} 4hr → {'<'} 24hr
                                </span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Coverage</span>
                                <span className="v">24/7/365 Nationwide</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Delivery Model</span>
                                <span className="v">Contract / Per-Callout</span>
                            </div>
                            <div className="subhero-meta-item">
                                <span className="k">Compliance</span>
                                <span className="v">SASO • OSHA • PTW</span>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="hotline-banner">
                <div className="container">
                    <div className="hotline-banner-label">Crane Down Right Now? Call</div>
                    <div className="hotline-banner-number">+966 598 872 426</div>
                    <div className="hotline-banner-meta">24/7/365 — Manned by Technicians, Not a Call Centre</div>
                </div>
            </section>

            <section className="zones">
                <div className="container">
                    <div className="section-head section-head--zones section-head--mb-40 reveal">
                        <div>
                            <span className="eyebrow">Response Zones</span>
                            <h2>
                                Four zones. <em>Honest SLAs.</em>
                            </h2>
                        </div>
                        <p>
                            KSA is a big country. Riyadh-to-Yanbu is 850km. Honest response-time SLAs depend on where the
                            breakdown happens — and on Veltrixair pre-positioning mobile workshop fleet against the actual
                            industrial geography. The four zones below describe the real coverage envelope, not
                            aspirational marketing.
                        </p>
                    </div>

                    <div className="zones-grid reveal">
                        <div className="zone">
                            <div className="zone-tag">Zone 01 / Major Corridors</div>
                            <h4>Industrial Heart of the Kingdom</h4>
                            <div className="zone-cities">
                                Riyadh · Jeddah · Mecca · Medina · Dammam · Khobar · Jubail · Yanbu — 24/7 mobile crew
                                positioning at primary hubs.
                            </div>
                            <div className="zone-sla">
                                <span className="zone-sla-figure">
                                    {'<'}4<small>hr</small>
                                </span>
                                <span className="zone-sla-label">
                                    Response<br />
                                    SLA
                                </span>
                            </div>
                        </div>
                        <div className="zone">
                            <div className="zone-tag">Zone 02 / Secondary Hubs</div>
                            <h4>Regional Industrial Centres</h4>
                            <div className="zone-cities">
                                Hofuf · Tabuk · Hail · Khamis Mushayt · Abha · Najran · Al-Kharj — on-call positioning with
                                mobilization from nearest hub.
                            </div>
                            <div className="zone-sla">
                                <span className="zone-sla-figure">
                                    {'<'}8<small>hr</small>
                                </span>
                                <span className="zone-sla-label">
                                    Response<br />
                                    SLA
                                </span>
                            </div>
                        </div>
                        <div className="zone">
                            <div className="zone-tag">Zone 03 / Provincial</div>
                            <h4>Nationwide Road Coverage</h4>
                            <div className="zone-cities">
                                All road-accessible KSA locations outside Zones 01 and 02 — mobilization from the nearest
                                stocked hub with route-based ETA.
                            </div>
                            <div className="zone-sla">
                                <span className="zone-sla-figure">
                                    {'<'}24<small>hr</small>
                                </span>
                                <span className="zone-sla-label">
                                    Response<br />
                                    SLA
                                </span>
                            </div>
                        </div>
                        <div className="zone">
                            <div className="zone-tag">Zone 04 / Strategic Sites</div>
                            <h4>Project-Resident Coverage</h4>
                            <div className="zone-cities">
                                NEOM · Aramco mega-projects · SABIC industrial cities · HCIS-regulated facilities —
                                dedicated crew positioning under contract.
                            </div>
                            <div className="zone-sla">
                                <span className="zone-sla-figure">Resident</span>
                                <span className="zone-sla-label">
                                    Project-<br />
                                    specific SLA
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="scope">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Response Scope</span>
                            <h2>
                                Twelve work-streams. <em>Hotline to incident report.</em>
                            </h2>
                        </div>
                        <p>
                            An emergency response is not a service call — it&apos;s a structured workflow that runs from
                            the first hotline ring to the closeout incident report. The scope below is what Veltrixair
                            delivers on every callout, whether the client holds a standing response agreement or a one-off emergency
                            engagement.
                        </p>
                    </div>

                    <div className="scope-grid reveal">
                        {[
                            {
                                num: '01',
                                title: 'Hotline triage & technical assessment',
                                body:
                                    "Call answered within 30 seconds by a triage technician — not a call centre. Symptoms captured, asset identified against the client's crane register, severity classified before the conversation ends.",
                            },
                            {
                                num: '02',
                                title: 'Severity classification & ETA confirmation',
                                body: 'Production-stop (P1) versus operational degradation (P2) versus advisory (P3) — drives mobilization priority. SLA-bounded ETA confirmed to the client during the triage call, not after.',
                            },
                            {
                                num: '03',
                                title: 'Mobile workshop dispatch',
                                body: 'Truck dispatched within 30 minutes of triage close — pre-loaded with diagnostic equipment, hand tools, hot-work kit, rigging tackle and the 200 most-commonly-failing critical spares.',
                            },
                            {
                                num: '04',
                                title: 'On-site diagnostic & root-cause',
                                body: 'Arrival, safety briefing with site, LOTO procedure activated, mechanical/electrical/control diagnostic — root cause identified before any mechanical intervention begins.',
                            },
                            {
                                num: '05',
                                title: 'First-time fix from truck inventory',
                                body: 'Where the failed component is on the truck — brake coil, contactor, encoder, sensor, fuse — fix completed in the same visit. First-time fix rate runs at 78% across the fleet.',
                            },
                            {
                                num: '06',
                                title: 'Hot-work permit & LOTO compliance',
                                body: 'Where the repair requires welding, cutting, or grinding — hot work permit raised, LOTO procedure documented, fire watch assigned, and KSA Civil Defence requirements observed.',
                            },
                            {
                                num: '07',
                                title: 'Provisional commissioning to safe envelope',
                                body: 'Where permanent repair requires special-order parts: certified field engineer can provisionally commission the crane to a safe operating envelope with documented capacity restrictions.',
                            },
                            {
                                num: '08',
                                title: 'Critical-spare order escalation',
                                body: 'Where the failed component is not on the truck — order placed against the Riyadh hub during the response visit, with same-day re-dispatch where stock is confirmed available.',
                            },
                            {
                                num: '09',
                                title: 'Permanent repair scheduling',
                                body: 'For provisional fixes: permanent repair scheduled within the SLA-defined window, with the same engineer where continuity matters — not a fresh crew that has to re-learn the asset.',
                            },
                            {
                                num: '10',
                                title: 'Incident report & photographic record',
                                body:
                                    "Structured incident report — symptom, diagnosis, root cause, action taken, parts replaced, residual risk — with photographic record retained in the client's asset history for future inspection cycles.",
                            },
                            {
                                num: '11',
                                title: 'Insurance & regulatory notification support',
                                body: 'For incidents where insurance claims, SASO inspector notification, or HCIS reporting may apply — Veltrixair provides the technical evidence pack and supports the formal submission process.',
                            },
                            {
                                num: '12',
                                title: 'Post-incident review & failure analysis',
                                body: 'For recurring or significant incidents: post-incident review with the operator and maintenance team, failure analysis where root cause is non-obvious, and recommendations for inspection cadence or capital replacement planning.',
                            },
                        ].map((item) => (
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
                            <span className="eyebrow">Failure Modes</span>
                            <h2>
                                Six failure modes. <em>All covered, all stocked-for.</em>
                            </h2>
                        </div>
                        <p>
                            Crane breakdowns cluster into six failure modes that account for the overwhelming majority of
                            emergency callouts. Veltrixair&apos;s mobile workshops carry stocked inventory and diagnostic
                            capability calibrated to all six — so the truck arrives knowing what to look for and equipped
                            to fix it.
                        </p>
                    </div>

                    <div className="types-grid reveal">
                        <div className="type type-2">
                            <div className="type-tag">Mode 01 / Mechanical</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="1.6" />
                                <circle cx="32" cy="32" r="6" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M32 18V14M32 50V46M18 32H14M50 32H46" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M22 22L19 19M42 22L45 19M22 42L19 45M42 42L45 45" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M48 14L52 10M52 10L56 14M52 10V18" stroke="currentColor" strokeWidth="1.6" opacity="0.6" />
                            </svg>
                            <h3>Mechanical Failure</h3>
                            <p>
                                Gearbox seizure, brake failure, hoist motor failure, drum bearing collapse, coupling shear —
                                the high-impact mechanical failure modes that force a production stop.
                            </p>
                            <ul>
                                <li>Brake / coupling failure</li>
                                <li>Gearbox seizure</li>
                                <li>Bearing collapse</li>
                            </ul>
                        </div>
                        <div className="type type-2">
                            <div className="type-tag">Mode 02 / Electrical</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path
                                    d="M28 6L18 32H30L24 56L42 28H30L36 6H28Z"
                                    stroke="currentColor"
                                    strokeWidth="1.8"
                                    strokeLinejoin="round"
                                />
                                <path d="M50 14L54 10M50 22L56 22M50 30L54 34" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
                                <path d="M14 14L10 10M8 22L14 22M14 30L10 34" stroke="currentColor" strokeWidth="1.4" opacity="0.55" />
                            </svg>
                            <h3>Electrical Fault</h3>
                            <p>
                                Drive trip, control panel fault, cable damage, busbar fault, contactor failure, blown fuses —
                                the electrical failures that strand a working crane mid-operation.
                            </p>
                            <ul>
                                <li>VFD / drive trip</li>
                                <li>Control panel fault</li>
                                <li>Cable / busbar damage</li>
                            </ul>
                        </div>
                        <div className="type type-2">
                            <div className="type-tag">Mode 03 / Structural</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M8 14H56M12 14V50M52 14V50M12 50H52" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M2 56H62" stroke="currentColor" strokeWidth="1.6" />
                                <path
                                    d="M16 22L20 32L24 24L30 36L36 28L42 38L48 30"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <h3>Structural Damage</h3>
                            <p>
                                Collision damage, overload event, fatigue crack, weld failure, deformation — structural
                                events that require engineering assessment before continued operation.
                            </p>
                            <ul>
                                <li>Collision / overload</li>
                                <li>Fatigue / weld crack</li>
                                <li>Deformation events</li>
                            </ul>
                        </div>
                        <div className="type type-2">
                            <div className="type-tag">Mode 04 / Control</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <rect x="14" y="14" width="36" height="36" stroke="currentColor" strokeWidth="1.6" />
                                <rect x="22" y="22" width="20" height="20" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M14 22H8M14 32H8M14 42H8" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M50 22H56M50 32H56M50 42H56" stroke="currentColor" strokeWidth="1.4" />
                                <path d="M22 14V8M32 14V8M42 14V8" stroke="currentColor" strokeWidth="1.4" />
                                <circle cx="32" cy="32" r="3" fill="currentColor" />
                                <path d="M44 12L48 8M44 8L48 12" stroke="currentColor" strokeWidth="2" opacity="0.7" />
                            </svg>
                            <h3>Control System Failure</h3>
                            <p>
                                PLC fault, HMI freeze, encoder failure, communication network drop, software corruption —
                                the digital failures that disable an otherwise-functional machine.
                            </p>
                            <ul>
                                <li>PLC / HMI fault</li>
                                <li>Encoder / sensor drop</li>
                                <li>Network / comms loss</li>
                            </ul>
                        </div>
                        <div className="type type-2">
                            <div className="type-tag">Mode 05 / Rope & Hook</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M32 6V20" stroke="currentColor" strokeWidth="2" />
                                <path
                                    d="M32 20C32 20 28 22 28 26C28 30 32 32 32 32C32 32 36 30 36 26C36 22 32 20 32 20Z"
                                    stroke="currentColor"
                                    strokeWidth="1.6"
                                />
                                <path d="M32 32V44C32 50 26 54 22 50C18 46 22 40 28 40H32" stroke="currentColor" strokeWidth="2" />
                                <path d="M44 16L52 8M48 8H52V12" stroke="currentColor" strokeWidth="2" opacity="0.7" />
                            </svg>
                            <h3>
                                Wire Rope &<br />
                                Hook Damage
                            </h3>
                            <p>
                                Broken-wire emergency per ISO 4309, hook deformation, sheave damage, drum groove wear —
                                discard-criteria events that take a crane out of service immediately.
                            </p>
                            <ul>
                                <li>Broken-wire (ISO 4309)</li>
                                <li>Hook deformation</li>
                                <li>Sheave / drum damage</li>
                            </ul>
                        </div>
                        <div className="type type-2">
                            <div className="type-tag">Mode 06 / Operator</div>
                            <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                                <path d="M32 8L52 50H12L32 8Z" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M32 22V36" stroke="currentColor" strokeWidth="2.2" />
                                <circle cx="32" cy="42" r="1.8" fill="currentColor" />
                                <rect x="14" y="54" width="36" height="6" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
                                <circle cx="22" cy="57" r="1" fill="currentColor" />
                                <circle cx="42" cy="57" r="1" fill="currentColor" />
                            </svg>
                            <h3>Operator-Caused Incidents</h3>
                            <p>
                                Overload trip, two-block event, runaway hoist, limit-switch override — events triggered by
                                operating envelope violations rather than equipment failure.
                            </p>
                            <ul>
                                <li>Overload protection trip</li>
                                <li>Two-block / limit event</li>
                                <li>Operating-envelope breach</li>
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
                                Five disciplined phases. <em>Hotline to closeout.</em>
                            </h2>
                        </div>
                        <p>
                            Every emergency response runs through the same five-phase methodology — the same protocol
                            whether the call is the first one we&apos;ve taken from this client or the hundredth.
                            Structured response is what makes the SLA achievable.
                        </p>
                    </div>

                    <div className="phase-list reveal">
                        <div className="phase">
                            <div className="phase-num">
                                i<small>Phase 01</small>
                            </div>
                            <h3>Hotline Receipt & Triage</h3>
                            <ul>
                                <li>Call answered within 30 seconds by a triage technician on the duty roster</li>
                                <li>Asset identified against the client&apos;s crane register and history</li>
                                <li>
                                    Symptom captured, severity classified — P1 production-stop / P2 degradation / P3
                                    advisory
                                </li>
                                <li>Response zone confirmed and SLA-bounded ETA quoted before call ends</li>
                                <li>Triage notes written into the dispatch ticket for the inbound crew</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                ii<small>Phase 02</small>
                            </div>
                            <h3>Mobilization & Travel</h3>
                            <ul>
                                <li>Mobile workshop dispatched within 30 minutes of triage close</li>
                                <li>Truck pre-loaded — diagnostic kit, hand tools, hot-work gear, common spares</li>
                                <li>Spare picker check against suspected fault — additional parts pulled from hub if needed</li>
                                <li>Route confirmed, ETA tracked, client informed at mobilization and 50% point</li>
                                <li>For Zones 03/04: hub-handover protocol if travel exceeds single-driver limits</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                iii<small>Phase 03</small>
                            </div>
                            <h3>On-Site Diagnostic</h3>
                            <ul>
                                <li>Site arrival, safety briefing with operator and maintenance team</li>
                                <li>LOTO procedure activated — energy isolation verified before mechanical access</li>
                                <li>Mechanical, electrical and control system diagnostic per the suspected fault</li>
                                <li>Root-cause identified — symptom may not equal cause, particularly with control faults</li>
                                <li>Fix path agreed with client: first-time fix, provisional commissioning, or escalation</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                iv<small>Phase 04</small>
                            </div>
                            <h3>Repair / Provisional Commissioning</h3>
                            <ul>
                                <li>
                                    For first-time fix: repair completed using truck inventory, function tested before
                                    handover
                                </li>
                                <li>
                                    For provisional commissioning: safe operating envelope defined, capacity restriction
                                    documented
                                </li>
                                <li>For special-order escalation: parts ordered from Riyadh hub during the visit</li>
                                <li>Hot-work permit, LOTO closure, and HSE walkdown before crane returns to operation</li>
                                <li>Operator briefed on any temporary operating restrictions before site demobilization</li>
                            </ul>
                        </div>
                        <div className="phase">
                            <div className="phase-num">
                                v<small>Phase 05</small>
                            </div>
                            <h3>Closeout & Permanent Resolution</h3>
                            <ul>
                                <li>Structured incident report — symptom, diagnosis, root cause, action, residual risk</li>
                                <li>Photographic record retained in the client&apos;s asset history</li>
                                <li>For provisional fixes: permanent repair scheduled within SLA-defined window</li>
                                <li>Insurance, SASO or HCIS notification support where applicable</li>
                                <li>
                                    Post-incident review for recurring or significant events with operator and maintenance
                                    team
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>

            <section className="compliance-strip">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Standards & Compliance</span>
                            <h2>
                                Emergency work, <em>same standards as planned work</em>.
                            </h2>
                        </div>
                        <p>
                            The pressure of an emergency response doesn&apos;t relax the regulatory standards that govern
                            crane work. Every Veltrixair callout is delivered against the same standards stack as our
                            planned engineering — LOTO, hot-work permits, PTW protocols, and SASO conformity, regardless of
                            what time the call came in.
                        </p>
                    </div>

                    <div className="compliance-grid reveal">
                        {[
                            ['SASO', 'Saudi Standards, Metrology and Quality Organization conformity package — applicable to emergency repair work and provisional commissioning documentation.'],
                            ['OSHA 1910.179', 'US occupational safety standard for overhead and gantry cranes — repair work, post-repair inspection and operational verification.'],
                            ['OSHA 1910.147', 'Lockout/Tagout — control of hazardous energy during emergency repair, with documented LOTO and verification before mechanical access.'],
                            ['HSE / Civil Defence', 'KSA-specific permit-to-work, hot-work permits and exclusion zone management — observed at every callout regardless of urgency.'],
                            ['FEM 9.755', 'European federation of materials handling — measures for safe operation, applied to provisional commissioning envelope determination.'],
                            ['ASME B30.2', 'American national standard for overhead and gantry cranes — inspection requirements following structural events, post-repair verification.'],
                            ['ISO 9001', 'Quality management — incident reporting, root-cause documentation, and continuous improvement applied to recurring failure modes.'],
                            ['PDPL', 'KSA Personal Data Protection Law — incident records, photographic evidence and operator interviews handled under PDPL-compliant retention.'],
                        ].map(([code, desc]) => (
                            <div className="std" key={code}>
                                <div className="std-code">{code}</div>
                                <div className="std-desc">{desc}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className="diff diff--tight-bottom">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Why Veltrixair</span>
                            <h2>
                                The response partner that <em>actually answers</em>.
                            </h2>
                        </div>
                        <p>
                            24/7 response is one of those claims that everyone makes and few honour. Voicemail-after-hours.
                            Foreign call centres. Engineers an hour and a half away from any actual crane. Veltrixair operates
                            the response capability the way our clients expect to find it — manned hotline, mobile workshop
                            fleet, in-Kingdom parts, and engineers with the authority to actually fix the problem.
                        </p>
                    </div>

                    <div className="diff-grid reveal">
                        <div className="diff-card">
                            <div className="diff-num">01 / 24/7/365 Manned Hotline</div>
                            <h4>Real on-call rotation, not voicemail</h4>
                            <p>
                                The hotline is answered within 30 seconds by a triage technician on duty roster — not a call
                                centre, not voicemail, not &quot;leave a message and we&apos;ll call back.&quot; Coverage is
                                continuous through Eid, Ramadan night-shifts, Hajj week, public holidays. The call at 3am
                                gets the same response as the call at 10am.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">02 / Stocked Mobile Workshop Fleet</div>
                            <h4>Trucks loaded, not engineers empty-handed</h4>
                            <p>
                                Every mobile workshop is pre-loaded with diagnostic equipment, hand tools, hot-work kit,
                                rigging tackle and the 200 most-commonly-failing critical spares. First-time fix rate runs
                                at 78% across the fleet against an industry baseline closer to 60%. Most calls don&apos;t need
                                a second visit.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">03 / In-Kingdom Parts Escalation</div>
                            <h4>Riyadh hub backs the truck where the truck doesn&apos;t carry it</h4>
                            <p>
                                Where the failed component isn&apos;t on the truck, the Riyadh hub stocks it. Same-day
                                re-dispatch from the hub when stock is confirmed, expedited OEM-direct order where it isn&apos;t.
                                The 6-10 week European import cycle that defines KSA breakdown pain doesn&apos;t apply to clients
                                with Veltrixair coverage.
                            </p>
                        </div>
                        <div className="diff-card">
                            <div className="diff-num">04 / Provisional Commissioning Authority</div>
                            <h4>Certified engineers with authority to safely return to service</h4>
                            <p>
                                Where a permanent repair requires special-order parts, our certified field engineers have
                                the authority to provisionally commission the crane to a safe operating envelope with
                                documented capacity restrictions. Production resumes in hours, not days, while the
                                permanent fix is engineered.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="kpis">
                <div className="container">
                    <div className="section-head section-head--mb-32 reveal">
                        <div>
                            <span className="eyebrow">Response Performance</span>
                            <h2>
                                Four <em>contractual KPIs</em>.
                            </h2>
                        </div>
                        <p>
                            Emergency response is measured at the call, the truck, the diagnosis and the fix. Veltrixair
                            commits to four hard KPIs that travel into standing response agreements as schedule appendices —
                            measured monthly, reported quarterly, contractually binding.
                        </p>
                    </div>
                    <div className="kpis-grid reveal">
                        <div className="kpi">
                            <div className="kpi-tag">KPI 01</div>
                            <div className="kpi-figure">
                                78<small>%</small>
                            </div>
                            <h5>First-Time Fix Rate</h5>
                            <p>
                                Calls resolved during the first response visit — the operational measure of stocked-truck
                                inventory and diagnostic capability working together.
                            </p>
                        </div>
                        <div className="kpi">
                            <div className="kpi-tag">KPI 02</div>
                            <div className="kpi-figure">
                                99.2<small>%</small>
                            </div>
                            <h5>SLA Adherence</h5>
                            <p>
                                Calls completed within the contractual response SLA — measured against the zone-specific
                                commitment for each callout, reported with breach-cause analysis.
                            </p>
                        </div>
                        <div className="kpi">
                            <div className="kpi-tag">KPI 03</div>
                            <div className="kpi-figure">
                                28<small>min</small>
                            </div>
                            <h5>Mean Mobilization Time</h5>
                            <p>
                                From hotline triage close to truck departure — the operational measure of how fast the response
                                capability actually moves once the call is taken.
                            </p>
                        </div>
                        <div className="kpi">
                            <div className="kpi-tag">KPI 04</div>
                            <div className="kpi-figure">
                                365<small>days</small>
                            </div>
                            <h5>Annual Roster Coverage</h5>
                            <p>
                                Continuous 24/7 staffed roster, holiday-inclusive — Eid, Ramadan, Hajj week, public holidays
                                all covered. The roster is the thing that makes everything else possible.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta-block emergency" id="contact">
                <div className="container">
                    <span className="eyebrow">Emergency Engagement</span>
                    <h2 className="reveal">
                        Crane down? <em>The truck is already moving.</em>
                    </h2>

                    <div className="hotline-display reveal">
                        <div className="hotline-display-label">24/7 Emergency Hotline</div>
                        <div className="hotline-display-number">+966 598 872 426</div>
                        <div className="hotline-display-meta">
                            Manned by triage technicians · Answered within 30 seconds · 365 days/year
                        </div>
                    </div>

                    <p className="reveal" style={{ marginTop: 0 }}>
                        For non-emergency engagement — to discuss adding 24/7 response coverage to an existing agreement, to scope a
                        fleet-wide response programme, or to pre-position dedicated crew for a strategic project site —
                        email below and we&apos;ll respond same business day.
                    </p>
                    <div className="cta-row reveal">
                        <a href="mailto:cranes@veltrixair.com" className="btn-primary">
                            Email Callout Request
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                                <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8" />
                            </svg>
                        </a>
                        <Link
                            to="/quote"
                            className="btn-ghost"
                            onClick={() => scrollToTopIfSameRoute('/quote', location)}
                        >
                            Request Response Coverage
                        </Link>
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
                            Emergency response sits alongside installation, inspection and dismantling work — the same
                            engineering standards apply before the asset returns to service. The most common adjacent
                            services are below.
                        </p>
                    </div>

                    <div className="related-grid reveal">
                        <Link
                            to="/services/statutory-inspections"
                            className="rel"
                            onClick={() => scrollToTopIfSameRoute('/services/statutory-inspections', location)}
                        >
                            <div className="rel-num">05 / Inspections</div>
                            <h5>Statutory Inspections & Load Testing</h5>
                            <p>
                                Significant incidents trigger post-incident inspection — Veltrixair issues the SASO-conformant
                                certificate following emergency repair.
                            </p>
                        </Link>
                        <Link
                            to="/services/crane-installation"
                            className="rel"
                            onClick={() => scrollToTopIfSameRoute('/services/crane-installation', location)}
                        >
                            <div className="rel-num">01 / Installation</div>
                            <h5>Crane Installation & Commissioning</h5>
                            <p>
                                When an emergency concludes in replacement rather than repair — turnkey installation and
                                commissioning closes the loop on the asset register.
                            </p>
                        </Link>
                        <Link
                            to="/services/crane-dismantling"
                            className="rel"
                            onClick={() => scrollToTopIfSameRoute('/services/crane-dismantling', location)}
                        >
                            <div className="rel-num">03 / Dismantling</div>
                            <h5>Crane Dismantling & Decommissioning</h5>
                            <p>
                                End-of-life assets or unsafe structures — controlled dismantling with lift-plan engineering
                                before clearance or replacement.
                            </p>
                        </Link>
                        <Link
                            to="/services/site-clearance-structure-removal"
                            className="rel"
                            onClick={() =>
                                scrollToTopIfSameRoute('/services/site-clearance-structure-removal', location)
                            }
                        >
                            <div className="rel-num">04 / Removal</div>
                            <h5>Site Clearance & Structure Removal</h5>
                            <p>
                                After emergency stabilisation — removal of compromised runway steel, gantry frames and
                                ancillary steelwork to restore a safe site envelope.
                            </p>
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    )
}
