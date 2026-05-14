import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { scrollToTopIfSameRoute } from "../../utils/scrollSameRoute.js";
import { craneServiceSectionId } from "../../constants/craneServiceHomeSections.js";
import CoverageNetworkMap from "../../components/CoverageNetworkMap.jsx";
import { Helmet } from "react-helmet-async";
import craneInstallationImage from "../../assets/home/cran-installation.png";
import selfStandingImage from "../../assets/home/self-standing-structure.png";
import craneDismantlingImage from "../../assets/home/crane-dismantal.png";
import siteClearanceImage from "../../assets/home/site-clearaince.png";
import statutoryInspectionsImage from "../../assets/home/statutory-inspections.png";
import emergencyBreakdownImage from "../../assets/home/24x7-breakdown.png";
import oilGasPetrochemicalImage from "../../assets/home/oil-gas-petrochemical.png";
import constructionInfrastructureImage from "../../assets/home/construction-infrastructure.png";
import steelHeavyManufacturingImage from "../../assets/home/Steel-Heavy-Manufacturing.png";
import logisticsPortsImage from "../../assets/home/Logistics-Ports.png";
import cementAggregatesImage from "../../assets/home/Cement-Aggregates.png";
import powerUtilitiesImage from "../../assets/home/Power-Utilities.png";
import miningMineralsImage from "../../assets/home/Mining-Minerals.png";
import defenceAerospaceImage from "../../assets/home/Defence-Aerospace.png";
import mapSidePhoto from "../../assets/home/map-side-photo.png";
import constructionSolutionVideo from "../../assets/home/construction-solution.mp4";
import constructionSolutionPoster from "../../assets/home/construction-solution-poster.png";
import "./home.scss";

export default function Home() {
    const gantryRef = useRef(null);
    const pageRef = useRef(null);
    const serviceVideoRef = useRef(null);
    const [isServiceVideoMuted, setIsServiceVideoMuted] = useState(true);
    const location = useLocation();

    useEffect(() => {
        const raw = location.hash.replace(/^#/, "");
        if (!raw) return;
        const el = document.getElementById(raw);
        if (!el) return;
        const frame = requestAnimationFrame(() => {
            el.scrollIntoView({ behavior: "smooth", block: "start" });
        });
        return () => cancelAnimationFrame(frame);
    }, [location.hash, location.pathname]);

    useEffect(() => {
        const root = pageRef.current;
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
        const el = gantryRef.current;
        if (!el) return;
        const onMove = (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 12;
            const y = (e.clientY / window.innerHeight - 0.5) * 8;
            el.style.transform = "translate(" + x + "px, " + y + "px)";
        };
        document.addEventListener("mousemove", onMove);
        return () => document.removeEventListener("mousemove", onMove);
    }, []);

    return (
        <div className="home-page" ref={pageRef}>
            <Helmet>
                <title>
                    Veltrixair — Crane Installation & Industrial Lifting Services | Saudi Arabia
                </title>
                <meta
                    name="description"
                    content="OEM-backed overhead crane installation, statutory inspection, dismantling and emergency response across the Kingdom of Saudi Arabia. Aligned with Vision 2030."
                />
            </Helmet>

            <section className="hero">
                <div className="hero-grid-bg"></div>

                <svg ref={gantryRef} className="hero-gantry" viewBox="0 0 800 600" fill="none" preserveAspectRatio="xMidYMid slice">
                    <g stroke="#E85D04" strokeWidth="0.6" opacity="0.9">

                        <line x1="100" y1="120" x2="780" y2="120" />
                        <line x1="100" y1="140" x2="780" y2="140" />

                        <path d="M120 120 L180 140 M180 120 L240 140 M240 120 L300 140 M300 120 L360 140 M360 120 L420 140 M420 120 L480 140 M480 120 L540 140 M540 120 L600 140 M600 120 L660 140 M660 120 L720 140" />

                        <line x1="140" y1="140" x2="140" y2="540" />
                        <line x1="170" y1="140" x2="170" y2="540" />
                        <path d="M140 200 L170 240 M170 200 L140 240 M140 280 L170 320 M170 280 L140 320 M140 360 L170 400 M170 360 L140 400 M140 440 L170 480 M170 440 L140 480" />

                        <line x1="660" y1="140" x2="660" y2="540" />
                        <line x1="690" y1="140" x2="690" y2="540" />
                        <path d="M660 200 L690 240 M690 200 L660 240 M660 280 L690 320 M690 280 L660 320 M660 360 L690 400 M690 360 L660 400 M660 440 L690 480 M690 440 L660 480" />

                        <rect x="380" y="105" width="80" height="20" fill="none" />
                        <line x1="420" y1="125" x2="420" y2="280" />

                        <circle cx="420" cy="290" r="10" fill="none" />
                        <path d="M414 290 Q420 305 426 290" />

                        <line x1="40" y1="540" x2="780" y2="540" opacity="0.5" />
                        <path d="M40 540 L60 555 M80 540 L100 555 M120 540 L140 555 M740 540 L760 555 M700 540 L720 555" opacity="0.4" />
                    </g>
                </svg>

                <div className="container hero-inner">
                    <div className="hero-content">
                        <span className="eyebrow">Industries / KSA Operations</span>
                        <h1>
                            Lifting the Kingdom.
                            <span className="accent">Engineered to last.</span>
                        </h1>
                        <p className="lede">
                            Veltrixair partners with leading global crane OEMs to deliver overhead, gantry and self-standing crane installation, dismantling, statutory inspection and emergency response across Saudi Arabia — engineered for the Kingdom's industrial backbone, aligned to Vision 2030.
                        </p>
                        <div className="hero-ctas">
                            <Link
                                to="/site-visit"
                                className="btn-primary"
                                onClick={() => scrollToTopIfSameRoute("/site-visit", location)}
                            >
                                Schedule a Site Assessment
                                <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8" /></svg>
                            </Link>
                            <a href="#services" className="btn-ghost">Explore Services</a>
                        </div>
                        <div className="hero-stats">
                            <div className="stat">
                                <div className="num">99.4<span>%</span></div>
                                <div className="lbl">Target Crane Uptime</div>
                            </div>
                            <div className="stat">
                                <div className="num">&lt;4<span>hr</span></div>
                                <div className="lbl">Emergency Response</div>
                            </div>
                            <div className="stat">
                                <div className="num">3<span>BUs</span></div>
                                <div className="lbl">Group Capabilities</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <div className="oem-bar">
                <div className="container oem-inner">
                    <div className="oem-label">
                        <strong>Authorised OEM Partner</strong>
                        Delivering installation, service and parts on behalf of leading global crane manufacturers
                    </div>
                    <div className="oem-track">
                        <span className="oem-pill">Global OEM Principal</span>
                        <span className="oem-pill">Engineered Crane Systems</span>
                        <span className="oem-pill">Process Cranes Division</span>
                        <span className="oem-pill">Field Engineering Authority</span>
                        <span className="oem-pill">Service Network — KSA</span>
                    </div>
                </div>
            </div>

            <section className="service-lines-video-block" aria-label="Veltrixair crane operations showcase">
                <div className="container">
                    <div className="service-lines-video reveal">
                        <video
                            ref={serviceVideoRef}
                            src={constructionSolutionVideo}
                            poster={constructionSolutionPoster}
                            autoPlay
                            loop
                            muted={isServiceVideoMuted}
                            playsInline
                            preload="metadata"
                        >
                            Your browser does not support the video tag.
                        </video>
                        <button
                            type="button"
                            className="service-video-audio-toggle"
                            onClick={() => {
                                setIsServiceVideoMuted((prev) => {
                                    const nextMuted = !prev;
                                    if (serviceVideoRef.current) {
                                        serviceVideoRef.current.muted = nextMuted;
                                    }
                                    return nextMuted;
                                });
                            }}
                            aria-pressed={!isServiceVideoMuted}
                            aria-label={isServiceVideoMuted ? "Unmute video" : "Mute video"}
                        >
                            {isServiceVideoMuted ? (
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M4 10V14H8L13 18V6L8 10H4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                                    <path d="M16 9L21 14M21 9L16 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                </svg>
                            ) : (
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                                    <path d="M4 10V14H8L13 18V6L8 10H4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                                    <path d="M16 9C17.3 10.2 18 11.4 18 12.5C18 13.6 17.3 14.8 16 16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                    <path d="M18.5 6.8C20.7 8.8 22 10.9 22 13C22 15.1 20.7 17.2 18.5 19.2" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>
            </section>

            <section className="services" id="services" style={{ background: "var(--paper)" }}>
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Service Lines</span>
                            <h2>The full crane <em>lifecycle</em>, under one accountable partner.</h2>
                        </div>
                        <p>
                            From greenfield installation and self-standing structures to controlled decommissioning and site clearance — Veltrixair owns every touchpoint of the crane lifecycle, backed by certified engineers and delivery discipline written for KSA operating conditions.
                        </p>
                    </div>

                    <div className="services-grid reveal">

                        <Link
                            id={craneServiceSectionId.installation}
                            className="svc"
                            to="/services/crane-installation"
                            onClick={() =>
                                scrollToTopIfSameRoute("/services/crane-installation", location)
                            }
                        >
                            <img
                                className="svc-bg-image"
                                src={craneInstallationImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="svc-num">01 / Installation</div>
                            <svg className="svc-icon" viewBox="0 0 56 56" fill="none">
                                <path d="M6 14H50M10 14V44M46 14V44M10 44H46M16 22H40M16 30H40M28 30V42" stroke="currentColor" strokeWidth="1.8" />
                                <circle cx="28" cy="42" r="3" stroke="currentColor" strokeWidth="1.8" />
                            </svg>
                            <h3>Crane Installation &<br />Commissioning</h3>
                            <p>
                                Turnkey installation of EOT, gantry, jib and process cranes. Site survey, runway alignment, electrification, load-testing and SASO-compliant commissioning — delivered to OEM specification.
                            </p>
                            <div className="svc-arrow">Learn more <span>→</span></div>
                        </Link>

                        <Link
                            id={craneServiceSectionId.selfStanding}
                            className="svc"
                            to="/services/self-standing"
                            onClick={() => scrollToTopIfSameRoute("/services/self-standing", location)}
                        >
                            <img
                                className="svc-bg-image"
                                src={selfStandingImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="svc-num">02 / Self-Standing</div>
                            <svg className="svc-icon" viewBox="0 0 56 56" fill="none">
                                <path d="M14 50V14L28 6L42 14V50" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M14 50H42M8 50H48" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M14 22H42M14 30H42M14 38H42" stroke="currentColor" strokeWidth="1.8" opacity="0.55" />
                                <path d="M28 14V6" stroke="currentColor" strokeWidth="1.8" />
                            </svg>
                            <h3>Self-Standing Structure<br />Installation</h3>
                            <p>
                                Erection of free-standing portal frames, towered jib cranes and stand-alone gantry systems — engineered for sites where building-mounted cranes aren't feasible or where structural independence is mandated.
                            </p>
                            <div className="svc-arrow">Learn more <span>→</span></div>
                        </Link>

                        <Link
                            id={craneServiceSectionId.dismantling}
                            className="svc"
                            to="/services/crane-dismantling"
                            onClick={() =>
                                scrollToTopIfSameRoute("/services/crane-dismantling", location)
                            }
                        >
                            <img
                                className="svc-bg-image"
                                src={craneDismantlingImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="svc-num">03 / Dismantling</div>
                            <svg className="svc-icon" viewBox="0 0 56 56" fill="none">
                                <path d="M8 14H38M10 14V42M36 14V30" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M10 42H36" stroke="currentColor" strokeWidth="1.8" strokeDasharray="3 3" />
                                <path d="M40 36L50 26M40 26L50 36" stroke="currentColor" strokeWidth="1.8" />
                                <circle cx="22" cy="42" r="2.5" stroke="currentColor" strokeWidth="1.6" />
                            </svg>
                            <h3>Crane Dismantling &<br />Decommissioning</h3>
                            <p>
                                Controlled dismantling of out-of-service or end-of-life cranes — including OEM disassembly procedures, lift-plan engineering, and certified rigger-supervised teardown across heavy industrial sites.
                            </p>
                            <div className="svc-arrow">Learn more <span>→</span></div>
                        </Link>

                        <Link
                            id={craneServiceSectionId.siteClearance}
                            className="svc"
                            to="/services/site-clearance-structure-removal"
                            onClick={() =>
                                scrollToTopIfSameRoute(
                                    "/services/site-clearance-structure-removal",
                                    location
                                )
                            }
                        >
                            <img
                                className="svc-bg-image"
                                src={siteClearanceImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="svc-num">04 / Removal</div>
                            <svg className="svc-icon" viewBox="0 0 56 56" fill="none">
                                <path d="M8 38H32V46H8V38Z" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M32 42H42L48 36V42H32" stroke="currentColor" strokeWidth="1.8" />
                                <circle cx="14" cy="48" r="3" stroke="currentColor" strokeWidth="1.6" />
                                <circle cx="40" cy="48" r="3" stroke="currentColor" strokeWidth="1.6" />
                                <path d="M12 32L20 14L28 32" stroke="currentColor" strokeWidth="1.6" opacity="0.55" />
                                <path d="M16 26H24" stroke="currentColor" strokeWidth="1.6" opacity="0.55" />
                            </svg>
                            <h3>Site Clearance &<br />Structure Removal</h3>
                            <p>
                                Removal of existing cranes, runway beams, gantry frames and associated steelwork — with transport coordination, scrap handling and complete site restoration to client specification.
                            </p>
                            <div className="svc-arrow">Learn more <span>→</span></div>
                        </Link>

                        <Link
                            id={craneServiceSectionId.inspections}
                            className="svc"
                            to="/services/statutory-inspections"
                            onClick={() =>
                                scrollToTopIfSameRoute("/services/statutory-inspections", location)
                            }
                        >
                            <img
                                className="svc-bg-image"
                                src={statutoryInspectionsImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="svc-num">05 / Inspection</div>
                            <svg className="svc-icon" viewBox="0 0 56 56" fill="none">
                                <circle cx="24" cy="24" r="14" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M34 34L46 46" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M18 24L23 29L31 19" stroke="currentColor" strokeWidth="1.8" />
                            </svg>
                            <h3>Statutory Inspections &<br />Load Testing</h3>
                            <p>
                                Third-party inspections, NDT, wire rope assessments and load testing as per SASO, OSHA and FEM standards. Documentation packs ready for HSE audit, insurance certification and regulatory filing.
                            </p>
                            <div className="svc-arrow">Learn more <span>→</span></div>
                        </Link>

                        <Link
                            id={craneServiceSectionId.emergency}
                            className="svc"
                            to="/services/emergency-breakdown"
                            onClick={() =>
                                scrollToTopIfSameRoute("/services/emergency-breakdown", location)
                            }
                        >
                            <img
                                className="svc-bg-image"
                                src={emergencyBreakdownImage}
                                alt=""
                                aria-hidden="true"
                            />
                            <div className="svc-num">06 / Emergency</div>
                            <svg className="svc-icon" viewBox="0 0 56 56" fill="none">
                                <path d="M28 6L52 48H4L28 6Z" stroke="currentColor" strokeWidth="1.8" />
                                <path d="M28 22V34" stroke="currentColor" strokeWidth="2.2" />
                                <circle cx="28" cy="40" r="1.5" fill="currentColor" />
                            </svg>
                            <h3>24/7 Breakdown<br />Response</h3>
                            <p>
                                Round-the-clock emergency callout with sub-4-hour response targets in major industrial corridors. Mobile service teams equipped for diagnostic, repair and provisional commissioning on-site.
                            </p>
                            <div className="svc-arrow">Learn more <span>→</span></div>
                        </Link>
                    </div>
                </div>
            </section>


            <section className="why" id="why">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Why Veltrixair</span>
                            <h2>OEM precision. <em>In-Kingdom</em> accountability.</h2>
                        </div>
                        <p>
                            We bridge the gap between global engineering excellence and on-the-ground Saudi reality. As an in-Kingdom partner of leading crane OEMs, we combine factory-grade technical authority with a service organization built for KSA operating conditions, regulations and timelines.
                        </p>
                    </div>

                    <div className="why-grid reveal">
                        <div className="why-card">
                            <div className="num">01</div>
                            <h3>Global OEM Engineering Authority</h3>
                            <p>
                                Every installation and field service intervention is delivered to OEM specification — with engineering escalation paths back to the principal manufacturer when complex remedial work is required.
                            </p>
                            <ul>
                                <li>OEM-trained service engineers</li>
                                <li>OEM-aligned component sourcing with traceability</li>
                                <li>Factory-backed warranty terms</li>
                            </ul>
                        </div>
                        <div className="why-card">
                            <div className="num">02</div>
                            <h3>Vision 2030–Aligned Operations</h3>
                            <p>
                                Veltrixair is structured for the Kingdom's industrial expansion — NEOM, Red Sea, Jubail Industrial City, Yanbu, Ras Al Khair — with local content, SASO registration and Saudization-compliant workforce planning.
                            </p>
                            <ul>
                                <li>SASO-registered service entity</li>
                                <li>Local content compliant</li>
                                <li>Saudization roadmap to NITAQAT-Green</li>
                            </ul>
                        </div>
                        <div className="why-card">
                            <div className="num">03</div>
                            <h3>Tri-Vertical Group Capability</h3>
                            <p>
                                Crane operations sit alongside our IT Products & Services and Data Privacy Advisory verticals — enabling integrated industrial digitization mandates: condition monitoring, IoT, predictive maintenance and PDPL-compliant data flows.
                            </p>
                            <ul>
                                <li>Crane + IT integration capability</li>
                                <li>IoT condition monitoring rollouts</li>
                                <li>PDPL-compliant industrial data</li>
                            </ul>
                        </div>
                        <div className="why-card">
                            <div className="num">04</div>
                            <h3>Lifecycle Service Discipline</h3>
                            <p>
                                We don't sell transactions — we sell uptime. Every engagement is structured as a lifecycle commitment with measurable KPIs: MTTR, availability percentage, mean time between failures, and cost per operating hour.
                            </p>
                            <ul>
                                <li>SLA-backed service contracts</li>
                                <li>KPI-reported quarterly reviews</li>
                                <li>Asset register & history digitized</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </section>


            <section id="industries" style={{ background: "var(--paper)" }}>
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Industries Served</span>
                            <h2>The sectors that <em>build</em> the Kingdom.</h2>
                        </div>
                        <p>
                            Our crane service portfolio is purpose-built for Saudi Arabia's heavy industry — from petrochemical complexes on the Eastern coast to giga-project construction in NEOM, from Jeddah ports to Riyadh manufacturing zones.
                        </p>
                    </div>

                    <div className="industries-grid reveal">
                        <div className="ind">
                            <img className="ind-bg-image" src={oilGasPetrochemicalImage} alt="" aria-hidden="true" />
                            <svg className="ind-icon" viewBox="0 0 36 36" fill="none"><path d="M6 30V12L18 6L30 12V30M12 30V18H24V30M16 24H20" stroke="currentColor" strokeWidth="1.6" /></svg>
                            <h4>Oil, Gas & Petrochemical</h4>
                            <p>Saudi Aramco-tier refinery and petrochemical maintenance regimes</p>
                        </div>
                        <div className="ind">
                            <img className="ind-bg-image" src={constructionInfrastructureImage} alt="" aria-hidden="true" />
                            <svg className="ind-icon" viewBox="0 0 36 36" fill="none"><path d="M4 32V14L18 4L32 14V32M4 32H32M14 32V20H22V32M10 18V14M26 18V14" stroke="currentColor" strokeWidth="1.6" /></svg>
                            <h4>Construction & Infrastructure</h4>
                            <p>Giga-projects, Vision 2030 builds, contractor yards & precast</p>
                        </div>
                        <div className="ind">
                            <img className="ind-bg-image" src={steelHeavyManufacturingImage} alt="" aria-hidden="true" />
                            <svg className="ind-icon" viewBox="0 0 36 36" fill="none"><path d="M4 30H32M8 30V18H14V30M22 30V14H28V30M14 30V22H22V30M8 18L11 12L14 18M22 14L25 8L28 14" stroke="currentColor" strokeWidth="1.6" /></svg>
                            <h4>Steel & Heavy Manufacturing</h4>
                            <p>Hadeed, Sabic affiliates, ferrous & non-ferrous fabrication</p>
                        </div>
                        <div className="ind">
                            <img className="ind-bg-image" src={logisticsPortsImage} alt="" aria-hidden="true" />
                            <svg className="ind-icon" viewBox="0 0 36 36" fill="none"><path d="M4 26V12H22V26M22 18H32V26H4M8 30V26M28 30V26" stroke="currentColor" strokeWidth="1.6" /><circle cx="11" cy="30" r="2" stroke="currentColor" strokeWidth="1.6" /><circle cx="25" cy="30" r="2" stroke="currentColor" strokeWidth="1.6" /></svg>
                            <h4>Logistics & Ports</h4>
                            <p>Jeddah Islamic Port, King Abdulaziz Port, dry ports & 3PL hubs</p>
                        </div>
                        <div className="ind">
                            <img className="ind-bg-image" src={cementAggregatesImage} alt="" aria-hidden="true" />
                            <svg className="ind-icon" viewBox="0 0 36 36" fill="none"><path d="M6 30L12 8H24L30 30M10 30H26M14 18H22M16 12H20" stroke="currentColor" strokeWidth="1.6" /></svg>
                            <h4>Cement & Aggregates</h4>
                            <p>Yamama, Saudi Cement, Eastern Cement and aggregate operations</p>
                        </div>
                        <div className="ind">
                            <img className="ind-bg-image" src={powerUtilitiesImage} alt="" aria-hidden="true" />
                            <svg className="ind-icon" viewBox="0 0 36 36" fill="none"><path d="M6 30V14L18 4L30 14V30M14 30V20M22 30V20M14 24H22M18 4V12" stroke="currentColor" strokeWidth="1.6" /></svg>
                            <h4>Power & Utilities</h4>
                            <p>SEC generation plants, desalination and renewable assets</p>
                        </div>
                        <div className="ind">
                            <img className="ind-bg-image" src={miningMineralsImage} alt="" aria-hidden="true" />
                            <svg className="ind-icon" viewBox="0 0 36 36" fill="none"><path d="M4 30H32M8 30V14H28V30M16 30V22H20V30M12 18H16M20 18H24" stroke="currentColor" strokeWidth="1.6" /></svg>
                            <h4>Mining & Minerals</h4>
                            <p>Ma'aden assets, phosphate, gold and aluminum operations</p>
                        </div>
                        <div className="ind">
                            <img className="ind-bg-image" src={defenceAerospaceImage} alt="" aria-hidden="true" />
                            <svg className="ind-icon" viewBox="0 0 36 36" fill="none"><path d="M4 30H32M8 30V12L18 6L28 12V30M14 18H22M14 24H22" stroke="currentColor" strokeWidth="1.6" /></svg>
                            <h4>Defence & Aerospace</h4>
                            <p>SAMI ecosystem, MRO facilities and qualified-vendor programs</p>
                        </div>
                    </div>
                </div>
            </section>


            <section className="process" style={{ background: "var(--paper)" }}>
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Engagement Methodology</span>
                            <h2>A disciplined path from <em>survey</em> to lifecycle service.</h2>
                        </div>
                        <p>
                            Every Veltrixair crane engagement follows a five-stage methodology — engineered for accountability, audit traceability and continuous performance measurement against contracted KPIs.
                        </p>
                    </div>

                    <div className="process-track reveal">
                        <div className="step">
                            <div className="step-num">i</div>
                            <h4>Site Survey & Assessment</h4>
                            <p>Walk-through, structural review, load profile capture and SASO/HSE constraint mapping.</p>
                        </div>
                        <div className="step">
                            <div className="step-num">ii</div>
                            <h4>Engineering & Specification</h4>
                            <p>OEM-stamped specification, capacity sizing, electrification design and bill of materials.</p>
                        </div>
                        <div className="step">
                            <div className="step-num">iii</div>
                            <h4>Installation & Commissioning</h4>
                            <p>Mobilization, runway alignment, mechanical & electrical install, load testing and certification.</p>
                        </div>
                        <div className="step">
                            <div className="step-num">iv</div>
                            <h4>Operator Training & Handover</h4>
                            <p>Operator and maintainer training, manual handover and digital asset register activation.</p>
                        </div>
                        <div className="step">
                            <div className="step-num">v</div>
                            <h4>Lifecycle Service Contract</h4>
                            <p>SLA-backed AMC, scheduled inspections, condition monitoring and quarterly KPI reviews.</p>
                        </div>
                    </div>
                </div>
            </section>


            <section className="coverage" id="coverage">
                <div className="container">
                    <div className="section-head reveal">
                        <div>
                            <span className="eyebrow">Coverage Network</span>
                            <h2>Service hubs across <em>the Kingdom</em>.</h2>
                        </div>
                        <p>
                            A nationwide presence anchored to Saudi Arabia's industrial geography — with primary operations from Riyadh and rapid-deployment teams positioned across the Eastern Province, Western corridor, and Vision 2030 giga-project zones.
                        </p>
                    </div>

                    <div className="coverage-grid reveal">
                        <div className="map-wrap">
                            <CoverageNetworkMap />
                        </div>

                        <div className="coverage-side-image">
                            <img src={mapSidePhoto} alt="Veltrixair Saudi Arabia service coverage operations" />
                        </div>
                    </div>
                </div>
            </section>


            <section className="standards" id="standards">
                <div className="container">
                    <div className="standards-inner reveal">
                        <div>
                            <span className="eyebrow">Standards & Compliance</span>
                            <h3>Engineered to <em>international standard</em>.<br />Operated to <em>Saudi regulation</em>.</h3>
                        </div>
                        <div>
                            <p className="standards-intro">
                                Every Veltrixair installation and inspection task is executed and documented against the Kingdom's regulatory framework and internationally recognised crane and lifting equipment standards.
                            </p>
                            <div className="standards-list">
                                <span className="std-chip">SASO</span>
                                <span className="std-chip">FEM 9.511 / 9.661</span>
                                <span className="std-chip">OSHA 1910.179</span>
                                <span className="std-chip">ISO 4309</span>
                                <span className="std-chip">ISO 9927</span>
                                <span className="std-chip">ASME B30</span>
                                <span className="std-chip">CMAA 70 / 74</span>
                                <span className="std-chip">IEC 60204-32</span>
                                <span className="std-chip">Saudi Building Code</span>
                                <span className="std-chip">PDPL-compliant data</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>


            <section className="cta-block" id="contact">
                <div className="container">
                    <span className="eyebrow">Engagement</span>
                    <h2 className="reveal">Talk to us about your next <em>installation</em><br />or service contract.</h2>
                    <p className="reveal">
                        Whether you're commissioning a new gantry crane at NEOM, restructuring an AMC for a Jubail petrochemical complex, or modernising legacy hoists at a Riyadh manufacturing facility — we'll be on site within five working days for a no-obligation assessment.
                    </p>
                    <div className="cta-row reveal">
                        <Link
                            to="/site-visit"
                            className="btn-primary"
                            onClick={() => scrollToTopIfSameRoute("/site-visit", location)}
                        >
                            Request Site Assessment
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8" /></svg>
                        </Link>
                        <a href="tel:+966598872426" className="btn-ghost">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M2 3C2 2.5 2.4 2 3 2H4.5C4.9 2 5.3 2.3 5.4 2.7L6 5C6.1 5.4 5.9 5.7 5.6 6L4.5 6.7C5.3 8.5 6.5 9.7 8.3 10.5L9 9.4C9.3 9.1 9.6 8.9 10 9L12.3 9.6C12.7 9.7 13 10.1 13 10.5V12C13 12.6 12.5 13 12 13H11C5.5 13 1 8.5 1 3" stroke="currentColor" strokeWidth="1.5" /></svg>
                            Call our 24/7 desk
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
}
