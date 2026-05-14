import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useLocation } from "react-router-dom";
import { scrollToTopIfSameRoute } from "../../../utils/scrollSameRoute.js";
import { homeSectionHref, homeSectionHrefForPathname } from "../../../constants/craneServiceHomeSections.js";
import "./structure-removal.scss";

const META = {
  title: "Site Clearance & Structure Removal — Veltrixair | Saudi Arabia",
  description:
    "Site clearance and crane structure removal across the Kingdom of Saudi Arabia. Heavy steel cutting, foundation breakout, hazmat-aware demolition and full site restoration to specification.",
};

const siteVisitMailto =
  "mailto:cranes@veltrixair.com?subject=Schedule%20a%20Site%20Visit%20%E2%80%94%20Structure%20Removal";

export default function StructureRemovalPage() {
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
    <div className="structure-removal-page" ref={rootRef}>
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
            <Link
              to="/#services"
              onClick={() => scrollToTopIfSameRoute("/#services", location)}
            >
              Industries
            </Link>
            <span className="sep">/</span>
            <Link
              to={homeSectionHrefForPathname(location.pathname)}
              onClick={() =>
                scrollToTopIfSameRoute(homeSectionHrefForPathname(location.pathname), location)
              }
            >
              Service Lines
            </Link>
            <span className="sep">/</span>
            <span className="current">Site Clearance & Structure Removal</span>
          </nav>
          <div className="subhero-inner">
            <div>
              <span className="eyebrow">VTX-CRN-04 / Service Detail</span>
              <h1>
                Heavy structures out, <em>site reset to specification</em>.
              </h1>
              <p className="lede">
                Veltrixair clears industrial sites of legacy crane structures, foundations, embedded steelwork and supporting infrastructure — with full hazmat handling,
                scrap-stream documentation, and surface restoration to client specification. From the steel out to the surface back, the scope is delivered as a single
                accountable contract that doesn&apos;t end at the gate.
              </p>
            </div>
            <aside className="subhero-meta">
              <div className="subhero-meta-item">
                <span className="k">Service Code</span>
                <span className="v">VTX-CRN-04</span>
              </div>
              <div className="subhero-meta-item">
                <span className="k">Scope Range</span>
                <span className="v">Single → Plant-Wide</span>
              </div>
              <div className="subhero-meta-item">
                <span className="k">Typical Timeline</span>
                <span className="v">1 — 12 Weeks</span>
              </div>
              <div className="subhero-meta-item">
                <span className="k">Delivery Model</span>
                <span className="v">Project / Lump Sum</span>
              </div>
              <div className="subhero-meta-item">
                <span className="k">Coverage</span>
                <span className="v">Nationwide KSA</span>
              </div>
              <div className="subhero-meta-item">
                <span className="k">Compliance</span>
                <span className="v">SASO • OSHA • Civil Defence</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="scope-breakdown">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Removal Scope</span>
              <h2>
                Four categories. <em>One accountable scope.</em>
              </h2>
            </div>
            <p>
              Site clearance is more than steel. A complete removal scope spans the crane structure, the civil and concrete work supporting it, the auxiliary equipment that
              operated it, and the surface restoration that hands the site back. Veltrixair owns all four categories under a single project director — no scope-gap hand-offs.
            </p>
          </div>

          <div className="breakdown-strip reveal">
            <div className="breakdown-card">
              <svg className="breakdown-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                <path d="M4 10H38M8 10V38M34 10V38M8 38H34M14 18H28M14 26H28" stroke="currentColor" strokeWidth="1.6" />
                <line x1="14" y1="14" x2="14" y2="34" stroke="currentColor" strokeWidth="1" opacity="0.5" strokeDasharray="2 2" />
                <line x1="28" y1="14" x2="28" y2="34" stroke="currentColor" strokeWidth="1" opacity="0.5" strokeDasharray="2 2" />
              </svg>
              <div className="breakdown-tag">Category 01</div>
              <h4>Crane Steel</h4>
              <p>Runway beams, gantry frames, support columns, bracing, tie-backs and access platforms.</p>
            </div>
            <div className="breakdown-card">
              <svg className="breakdown-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                <path d="M4 32H38M8 32V20H34V32" stroke="currentColor" strokeWidth="1.6" />
                <path d="M14 20V14H18V20M24 20V14H28V20" stroke="currentColor" strokeWidth="1.4" />
                <path d="M10 24H32M10 28H32" stroke="currentColor" strokeWidth="1" opacity="0.5" />
                <path d="M4 36H38" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 2" />
              </svg>
              <div className="breakdown-tag">Category 02</div>
              <h4>Foundations</h4>
              <p>Reinforced concrete pads, pile caps, anchor bolts, embedment plates and rebar extraction.</p>
            </div>
            <div className="breakdown-card">
              <svg className="breakdown-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                <rect x="6" y="14" width="14" height="14" stroke="currentColor" strokeWidth="1.6" />
                <path d="M20 21H30" stroke="currentColor" strokeWidth="1.4" />
                <path d="M28 18L32 21L28 24" stroke="currentColor" strokeWidth="1.4" />
                <path d="M32 14V28M36 16V26" stroke="currentColor" strokeWidth="1.4" />
                <path d="M9 18H17M9 22H17M9 26H13" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
              </svg>
              <div className="breakdown-tag">Category 03</div>
              <h4>Auxiliaries</h4>
              <p>Cable trays, festoon systems, control panels, conductor bars, switchgear and conduits.</p>
            </div>
            <div className="breakdown-card">
              <svg className="breakdown-icon" viewBox="0 0 42 42" fill="none" aria-hidden>
                <path d="M4 30H38" stroke="currentColor" strokeWidth="2" />
                <path d="M4 30L8 34L4 30L8 26" stroke="currentColor" strokeWidth="0.8" opacity="0.4" />
                <path d="M14 30V36M22 30V36M30 30V36" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
                <path d="M10 22L14 18L18 22L22 18L26 22L30 18L34 22" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
                <path d="M6 14H36" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" opacity="0.4" />
              </svg>
              <div className="breakdown-tag">Category 04</div>
              <h4>Surface & Civil</h4>
              <p>Floor patching, drainage restoration, paving, line-marking and final handover finish.</p>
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
                What&apos;s <em>included</em> in a Veltrixair clearance.
              </h2>
            </div>
            <p>
              Removal is delivered as a single EPC scope — survey to handover, steel to surface, manifest to certificate. The package below is the standard inclusion for
              stand-alone clearance projects and for clearance scopes that follow directly on from a Veltrixair dismantling engagement.
            </p>
          </div>

          <div className="scope-grid reveal">
            {[
              {
                num: "01",
                title: "Pre-removal site survey & utility mapping",
                body: "Topographic survey, GPR scanning of underground services, identification of buried utilities (power, water, gas), and mapping of what stays versus what comes out.",
              },
              {
                num: "02",
                title: "Hazmat survey & containment plan",
                body: "Lead-based paint testing, asbestos register review, contaminated soil identification, and containment plan design for any regulated material before it's disturbed.",
              },
              {
                num: "03",
                title: "Method statement & permitting",
                body: "RAMS submission, hot work permits, demolition permits, oversize-load route permits, waste manifests and notification to Civil Defence where major operations require formal alert.",
              },
              {
                num: "04",
                title: "Heavy structural cutting strategy",
                body: "Selection of cutting method per structure: oxy-fuel torch, plasma, mechanical shear, hydraulic cropping or controlled drop — calibrated to thickness, alloy and adjacent-asset proximity.",
              },
              {
                num: "05",
                title: "Steel sectioning & cropping",
                body: "Cutting structural members into transportable lengths per heavy-haul route limits, with cut-pattern engineered to preserve scrap value and minimise re-handling on site.",
              },
              {
                num: "06",
                title: "Mobile crane support for heavy lifts",
                body: "Sectioned beams and columns lowered with mobile crane support — never dropped onto the deck, never impact-damaged, always laid down per the engineered sequence.",
              },
              {
                num: "07",
                title: "Concrete demolition & foundation breakout",
                body: "Pneumatic breaking, hydro-demolition or mechanical pulverisation per spec — controlled excavation around embedded reinforcement, dust suppression, and noise management.",
              },
              {
                num: "08",
                title: "Anchor bolt extraction & embedment removal",
                body: "Anchor bolts cut flush or extracted, embedment plates removed, and surface rendered to client-specified finish — typically flush concrete with no protruding hardware.",
              },
              {
                num: "09",
                title: "Cable, panel & auxiliary stripping",
                body: "Controlled de-energization, cable tray and festoon system removal, control panel and switchgear takeout, conduit clearance — with electrical isolation verified before work proceeds.",
              },
              {
                num: "10",
                title: "Scrap classification & weighbridge documentation",
                body: "Steel sorted by alloy class (carbon, alloy, stainless, copper-bearing components), weighbridge tickets retained, certified scrap-yard delivery and rebate / credit reconciliation against contract.",
              },
              {
                num: "11",
                title: "Oversize-load transport & route permits",
                body: "Heavy-haul logistics, road permits coordinated with Saudi authorities, escort coordination where required, and delivery to designated scrap processor or storage facility.",
              },
              {
                num: "12",
                title: "Final site restoration & handover",
                body: "Surface levelling, concrete patching, paving repair, drainage flow check, line-marking restoration, photographic record of as-handed-back state, and signed-off handover certificate.",
              },
            ].map((row) => (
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
              <span className="eyebrow">Engagement Scenarios</span>
              <h2>
                Six clearance <em>profiles</em>.
              </h2>
            </div>
            <p>
              The size, complexity and adjacency of a clearance project drives how it is planned. Veltrixair has executed across the full range — from a single workshop crane structure to
              multi-crane plant decommissioning during live operations on Saudi Aramco-tier sites.
            </p>
          </div>

          <div className="types-grid reveal">
            <div className="type">
              <div className="type-tag">Profile 01 / Single Structure</div>
              <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <path d="M8 14H56M12 14V50M52 14V50M12 50H52" stroke="currentColor" strokeWidth="1.6" />
                <path d="M2 56H62" stroke="currentColor" strokeWidth="1.6" />
                <path d="M20 22H44M20 30H44M20 38H44" stroke="currentColor" strokeWidth="1" opacity="0.5" strokeDasharray="2 2" />
                <path d="M52 14L58 8M52 22L58 16M58 8L60 6" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
              </svg>
              <h3>Single-Structure Removal</h3>
              <p>One crane and its supporting steel and foundation — contained scope, single mobilization, typically completed within 1-3 weeks depending on tonnage.</p>
              <ul>
                <li>Single mobilization</li>
                <li>1 — 3 week window</li>
                <li>Contained footprint</li>
              </ul>
            </div>

            <div className="type">
              <div className="type-tag">Profile 02 / Multi-Crane Plant</div>
              <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <rect x="6" y="20" width="16" height="14" stroke="currentColor" strokeWidth="1.6" />
                <rect x="24" y="20" width="16" height="14" stroke="currentColor" strokeWidth="1.6" />
                <rect x="42" y="20" width="16" height="14" stroke="currentColor" strokeWidth="1.6" />
                <path d="M2 50H62" stroke="currentColor" strokeWidth="1.6" />
                <path d="M14 34V50M32 34V50M50 34V50" stroke="currentColor" strokeWidth="1.4" />
                <path d="M6 16H22M24 16H40M42 16H58" stroke="currentColor" strokeWidth="1.4" />
                <path d="M6 16V20M22 16V20M24 16V20M40 16V20M42 16V20M58 16V20" stroke="currentColor" strokeWidth="1.4" />
              </svg>
              <h3>Multi-Crane Plant Decommissioning</h3>
              <p>Coordinated programme across multiple cranes and supporting structures within a single facility — often phased to coordinate with adjacent civil and demolition contractors.</p>
              <ul>
                <li>Phased multi-crane scope</li>
                <li>Coordinated programme</li>
                <li>Civil demolition interface</li>
              </ul>
            </div>

            <div className="type">
              <div className="type-tag">Profile 03 / Legacy Facility</div>
              <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <path d="M6 50H58M10 50V18H38V50" stroke="currentColor" strokeWidth="1.6" />
                <path d="M14 24H34M14 30H34M14 36H34M14 42H22M26 42H34" stroke="currentColor" strokeWidth="1.2" opacity="0.55" strokeDasharray="2 2" />
                <path d="M40 32V50H56V32" stroke="currentColor" strokeWidth="1.6" />
                <path d="M40 32L48 24L56 32" stroke="currentColor" strokeWidth="1.6" />
                <path d="M44 38H52M44 42H52M44 46H48" stroke="currentColor" strokeWidth="1.2" opacity="0.4" />
              </svg>
              <h3>Legacy Facility Clearance</h3>
              <p>Disused or orphaned crane infrastructure in old industrial sites — often with incomplete documentation, requiring more conservative survey and engineering before work can start.</p>
              <ul>
                <li>Incomplete documentation</li>
                <li>Conservative engineering</li>
                <li>Vision 2030 redev sites</li>
              </ul>
            </div>

            {/* <div className="type">
              <div className="type-tag">Profile 04 / Live Operations</div>
              <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <circle cx="32" cy="32" r="22" stroke="currentColor" strokeWidth="1.6" />
                <path d="M32 18V32L42 38" stroke="currentColor" strokeWidth="1.6" />
                <path d="M14 32L18 36M50 32L46 36M32 50V46M32 14V18" stroke="currentColor" strokeWidth="1.4" />
                <path d="M22 22L26 26M42 42L38 38" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
              </svg>
              <h3>Phased Removal — Live Operations</h3>
              <p>Removal during plant uptime with adjacent equipment operating — minute-by-minute coordination with operations, isolated work envelopes, frequent permit cycles.</p>
              <ul>
                <li>Adjacent live equipment</li>
                <li>Isolated work windows</li>
                <li>Operations interface</li>
              </ul>
            </div> */}

            {/* <div className="type">
              <div className="type-tag">Profile 05 / Hazmat-Restricted</div>
              <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <path d="M32 8L56 50H8L32 8Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M32 22V36" stroke="currentColor" strokeWidth="2" />
                <circle cx="32" cy="42" r="1.6" fill="currentColor" />
                <path d="M16 56H48" stroke="currentColor" strokeWidth="1" strokeDasharray="3 2" opacity="0.5" />
              </svg>
              <h3>Hazmat-Restricted Removal</h3>
              <p>Sites with PCB-bearing transformers, asbestos brake linings, lead-based paint or contaminated soils — work proceeds under regulated containment with manifested disposal.</p>
              <ul>
                <li>Containment-led method</li>
                <li>Regulated disposal</li>
                <li>Specialist PPE / decon</li>
              </ul>
            </div> */}

            {/* <div className="type">
              <div className="type-tag">Profile 06 / Marine</div>
              <svg className="type-illus" viewBox="0 0 64 64" fill="none" aria-hidden>
                <path d="M4 44C4 44 12 40 16 44C20 48 28 48 32 44C36 40 44 40 48 44C52 48 60 48 60 44" stroke="currentColor" strokeWidth="1.6" />
                <path d="M4 52C4 52 12 48 16 52C20 56 28 56 32 52C36 48 44 48 48 52C52 56 60 56 60 52" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
                <path d="M14 16H50M18 16V40M46 16V40M18 40H46" stroke="currentColor" strokeWidth="1.6" />
                <path d="M28 22H36M28 28H36M28 34H36" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
              </svg>
              <h3>
                Marine /<br /> Coastal Sites
              </h3>
              <p>Yanbu, Jubail and Jeddah coastal facilities — corrosion-aged steel, salt-contaminated debris, and tide-coordinated site access add complexity to removal.</p>
              <ul>
                <li>Corrosion-aged steel</li>
                <li>Salt-contaminated waste</li>
                <li>Tidal access windows</li>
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
                Five disciplined phases. <em>Survey to surface, manifest to certificate.</em>
              </h2>
            </div>
            <p>
              Veltrixair sequences every clearance project through the same five-phase methodology — from pre-removal survey to handover certificate. The work is gated, witnessed and documented at each
              transition, with hazmat and waste-stream traceability woven through every phase.
            </p>
          </div>

          <div className="phase-list reveal">
            <div className="phase">
              <div className="phase-num">
                i
                <small>Phase 01</small>
              </div>
              <h3>Site Survey & Utility Mapping</h3>
              <ul>
                <li>Topographic and structural survey of the existing condition</li>
                <li>GPR scanning to identify buried utilities and underground services</li>
                <li>Hazmat sampling — paint, brake linings, transformer oils, contaminated concrete</li>
                <li>Adjacency review — operating equipment, occupied buildings, public roadways</li>
                <li>Approval gate: scope-of-removal map signed off before method statement work</li>
              </ul>
            </div>
            <div className="phase">
              <div className="phase-num">
                ii
                <small>Phase 02</small>
              </div>
              <h3>Method Statement & Permitting</h3>
              <ul>
                <li>RAMS authored against client and Civil Defence permit requirements</li>
                <li>Hot work permits, demolition permits, hazmat handling licences obtained</li>
                <li>Oversize-load route permits coordinated with Saudi authorities</li>
                <li>Waste manifest design — every kg accounted for from cut to scrap yard</li>
                <li>Approval gate: full permit pack signed off before mobilization to site</li>
              </ul>
            </div>
            <div className="phase">
              <div className="phase-num">
                iii
                <small>Phase 03</small>
              </div>
              <h3>Mobilization & Hazard Containment</h3>
              <ul>
                <li>Cutting equipment, mobile cranes and waste skips mobilised to site</li>
                <li>Exclusion zones, fire watch, fume extraction and dust suppression deployed</li>
                <li>Hazmat enclosures erected where regulated material will be disturbed</li>
                <li>Toolbox briefings, PTW activation, daily HSE walkdown protocol initiated</li>
                <li>Adjacency interface confirmed with operations before any cutting starts</li>
              </ul>
            </div>
            <div className="phase">
              <div className="phase-num">
                iv
                <small>Phase 04</small>
              </div>
              <h3>Sequenced Removal & Demolition</h3>
              <ul>
                <li>Steel sectioning and cropping per the engineered cut plan</li>
                <li>Mobile-crane-supported lower of every section — no controlled drops without engineering</li>
                <li>Concrete foundation breakout, anchor bolt extraction, embedment plate removal</li>
                <li>Auxiliary equipment stripping with electrical isolation verified at each step</li>
                <li>Daily weighbridge ticketing and waste manifest reconciliation</li>
              </ul>
            </div>
            <div className="phase">
              <div className="phase-num">
                v
                <small>Phase 05</small>
              </div>
              <h3>Site Restoration & Closeout</h3>
              <ul>
                <li>Surface restoration, concrete patching, paving and line-marking to specification</li>
                <li>Drainage flow verification, settlement check, photographic record of finished state</li>
                <li>Final waste manifest reconciliation, scrap-rebate accounting, regulatory close-out</li>
                <li>Handover certificate signed by client representative and Veltrixair project director</li>
                <li>PDPL-compliant digital archive of full project record retained for client access</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="compliance-section">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Standards & Compliance</span>
              <h2>
                Cleared to <em>international demolition standard</em>, regulated to KSA waste law.
              </h2>
            </div>
            <p>
              Site clearance sits across construction, demolition, hot-work and waste-management regulation. Every Veltrixair project is engineered, executed and closed out against the standards stack below
              — with permits and manifests retained for the full statutory record-keeping period.
            </p>
          </div>

          <div className="compliance-grid reveal">
            {[
              { code: "SASO", desc: "Saudi Standards, Metrology and Quality Organization conformity package — covering site clearance and structural removal documentation." },
              { code: "OSHA 1910.252", desc: "US occupational safety standard for welding, cutting and brazing — hot work governance, fire watch, and ventilation requirements." },
              { code: "OSHA 1926 Subpart T", desc: "Demolition standard — engineering survey, equipment removal, walls and floors, and fall protection during demolition operations." },
              { code: "SBC", desc: "Saudi Building Code demolition provisions — host-structure interface, adjacent-property protection, and concrete demolition methods." },
              { code: "HSE / Civil Defence", desc: "KSA-specific permit-to-work, hot work permits, exclusion zone management and major-operation notifications." },
              { code: "Saudi Maaten", desc: "Construction and demolition waste regulations — waste-stream classification, manifested disposal and certified processor handover." },
              { code: "ISO 14001", desc: "Environmental management system — hazmat identification, regulated disposal manifests, waste-stream documentation and impact assessment." },
              { code: "ISO 45001", desc: "Occupational health and safety management — hot work, working at height, hazmat exposure, and contractor coordination protocols." },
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
                The clearance partner that <em>doesn&apos;t end at the gate</em>.
              </h2>
            </div>
            <p>
              Most contractors clear the steel and leave. The waste manifest is &quot;your problem.&quot; The drainage isn&apos;t checked. The surface isn&apos;t restored. We treat clearance as a closeout discipline — the
              site is ready for next-phase work the day we hand back, and the documentation pack stands up to regulatory audit years later.
            </p>
          </div>

          <div className="diff-grid reveal">
            <div className="diff-card">
              <div className="diff-num">01 / Continuous-from-Dismantling Scope</div>
              <h4>One project director from first bolt to handover certificate</h4>
              <p>
                When clearance follows directly on from a Veltrixair dismantling engagement, there is no re-mobilization, no scope-gap hand-off, and no &quot;the previous contractor said it was their
                problem.&quot; Same project director, same lift director, same engineered sequence — extended into the clearance phase.
              </p>
            </div>
            <div className="diff-card">
              <div className="diff-num">02 / In-House Heavy Cutting Capability</div>
              <h4>Torch, plasma, mechanical shear and hydro-demolition</h4>
              <p>
                Heavy steel cutting (oxy-fuel and propane-oxygen torch, plasma cutting, mechanical shear, hydraulic cropping) and concrete demolition (pneumatic breaking, hydro-demolition, controlled
                pulverisation) are delivered with our own equipment and crews — not sub-contracted to third-party demolition firms.
              </p>
            </div>
            <div className="diff-card">
              <div className="diff-num">03 / KSA Waste-Stream Authority</div>
              <h4>Saudi Maaten compliance, weighbridge to certified processor</h4>
              <p>
                Every kilogram of removed material is accounted for from the cut to the scrap yard — alloy classification, weighbridge tickets, certified processor delivery, and rebate-credit reconciliation
                against contract. The waste manifest survives a regulatory audit five years later.
              </p>
            </div>
            <div className="diff-card">
              <div className="diff-num">04 / Live-Site Coordination Discipline</div>
              <h4>Cutting steel adjacent to operating production lines</h4>
              <p>
                Removing crane structures alongside live equipment requires meticulous interface management — isolated work envelopes, frequent permit cycles, hot work coordination with operations control
                rooms. We&apos;ve executed phased clearance in plants where production never paused.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="outcomes">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Site Handover</span>
              <h2>
                Four <em>restoration outcomes</em>.
              </h2>
            </div>
            <p>
              &quot;Cleared&quot; is not the same as &quot;ready.&quot; A removed structure leaves a footprint — and the question for any procurement decision is what state that footprint is in when the contractor leaves.
              Veltrixair hands back four specific deliverables on every project.
            </p>
          </div>
          <div className="outcomes-grid reveal">
            <div className="outcome">
              <svg className="outcome-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                <path d="M4 32H40" stroke="currentColor" strokeWidth="2" />
                <path d="M8 28H36M8 24H36" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
                <path d="M14 36V40M22 36V40M30 36V40" stroke="currentColor" strokeWidth="1.2" opacity="0.5" />
                <path d="M14 18V22M22 14V22M30 18V22" stroke="currentColor" strokeWidth="1.4" strokeDasharray="2 2" opacity="0.7" />
              </svg>
              <div className="outcome-tag">Outcome 01</div>
              <h5>Surface Restored</h5>
              <p>Concrete patched, paving repaired, line-marking restored — flush to specification with no protrusions, no trip hazards and no anchor remnants.</p>
            </div>
            <div className="outcome">
              <svg className="outcome-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                <path d="M22 6V14M22 14C22 14 14 18 14 26C14 32 18 36 22 36C26 36 30 32 30 26C30 18 22 14 22 14Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M18 26C18 26 20 30 22 30C24 30 26 28 26 26" stroke="currentColor" strokeWidth="1.4" opacity="0.6" />
              </svg>
              <div className="outcome-tag">Outcome 02</div>
              <h5>Drainage Verified</h5>
              <p>Site drainage paths cleared and verified for flow — no ponding, no blocked grates, no contaminated runoff. Drainage check witnessed and photographed.</p>
            </div>
            <div className="outcome">
              <svg className="outcome-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                <path d="M10 6V38H34V14L26 6H10Z" stroke="currentColor" strokeWidth="1.6" />
                <path d="M26 6V14H34" stroke="currentColor" strokeWidth="1.4" />
                <path d="M14 20H30M14 26H30M14 32H24" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
              </svg>
              <div className="outcome-tag">Outcome 03</div>
              <h5>Documentation Pack</h5>
              <p>Waste manifests, scrap weight tickets, photographic record, hazmat disposal certificates and regulatory closeout — assembled as a single PDPL-compliant digital pack.</p>
            </div>
            <div className="outcome">
              <svg className="outcome-icon" viewBox="0 0 44 44" fill="none" aria-hidden>
                <circle cx="22" cy="22" r="14" stroke="currentColor" strokeWidth="1.6" />
                <path d="M16 22L20 26L28 18" stroke="currentColor" strokeWidth="2" />
              </svg>
              <div className="outcome-tag">Outcome 04</div>
              <h5>Handover Certified</h5>
              <p>Signed-off site state with regulatory closeout, ready for next-phase work — whether that&apos;s new crane installation, building modification, or full site redevelopment.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-block" id="contact">
        <div className="container">
          <span className="eyebrow">Engagement</span>
          <h2 className="reveal">
            Need to <em>clear the site</em>, not just the steel?
          </h2>
          <p className="reveal">
            Whether it&apos;s a single-crane structure removal in a Riyadh manufacturing facility, a multi-crane plant decommissioning at Jubail, or a full legacy facility clearance for a Vision 2030 redevelopment
            — share your scope and we&apos;ll be on site within five working days for a no-obligation engineering assessment, with a SAR-denominated proposal to follow.
          </p>
          <div className="cta-row reveal">
            <Link
              to="/quote"
              className="btn-primary"
              onClick={() => scrollToTopIfSameRoute("/quote", location)}
            >
              Request a Quote
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
                <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8" />
              </svg>
            </Link>
            <a href={siteVisitMailto} className="btn-ghost">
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
            <p>Site clearance rarely sits alone — it most commonly follows on from a dismantling engagement, or precedes new installation work on a redeveloped site. The most common adjacent services are below.</p>
          </div>

          <div className="related-grid reveal">
            <Link to="/services/crane-dismantling" className="rel" onClick={() => scrollToTopIfSameRoute("/services/crane-dismantling", location)}>
              <div className="rel-num">03 / Dismantling</div>
              <h5>Crane Dismantling & Decommissioning</h5>
              <p>The natural prior step — controlled teardown of the crane and equipment before structural clearance begins.</p>
            </Link>
            <Link to="/services/crane-installation" className="rel" onClick={() => scrollToTopIfSameRoute("/services/crane-installation", location)}>
              <div className="rel-num">01 / Installation</div>
              <h5>Crane Installation & Commissioning</h5>
              <p>The natural next step on redevelopment sites — new EOT, gantry, jib or process crane installation following clearance.</p>
            </Link>
            <Link to="/services/self-standing" className="rel" onClick={() => scrollToTopIfSameRoute("/services/self-standing", location)}>
              <div className="rel-num">02 / Self-Standing</div>
              <h5>Self-Standing Structure Installation</h5>
              <p>The alternative to building-mounted replacement — free-standing structures erected on a cleared site footprint.</p>
            </Link>
            <Link
              to="/services/statutory-inspections"
              className="rel"
              onClick={() => scrollToTopIfSameRoute("/services/statutory-inspections", location)}
            >
              <div className="rel-num">05 / Inspections</div>
              <h5>Statutory Inspections & Load Testing</h5>
              <p>Before major removal or re-certification — independent inspection and load testing aligned to SASO and FEM requirements.</p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
