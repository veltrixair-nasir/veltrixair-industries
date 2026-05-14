import { useEffect, useRef } from "react";
import { Helmet } from "react-helmet-async";
import "./news.scss";

const META = {
  title: "News & Insights — Veltrixair Industries BU | Saudi Arabia",
  description:
    "Veltrixair News & Insights — operational perspectives from working engineers, regulatory bulletins for KSA crane operators, sector analysis, and case studies. Quarterly cadence, no marketing fluff.",
};

export default function NewsPage() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
    );

    root.querySelectorAll(".reveal").forEach((el) => io.observe(el));

    const filterButtons = Array.from(root.querySelectorAll(".article-filter"));
    const articleCards = Array.from(root.querySelectorAll(".article-card"));
    const cleanupFilter = [];
    filterButtons.forEach((button) => {
      const onClick = () => {
        const target = button.getAttribute("data-filter");
        filterButtons.forEach((x) => x.classList.remove("active"));
        button.classList.add("active");
        articleCards.forEach((card) => {
          const category = card.getAttribute("data-category");
          card.style.display = target === "all" || category === target ? "" : "none";
        });
      };
      button.addEventListener("click", onClick);
      cleanupFilter.push(() => button.removeEventListener("click", onClick));
    });

    const form = root.querySelector("#newsletter-form");
    const thanks = root.querySelector("#newsletter-thanks");
    const onSubmit = (e) => {
      e.preventDefault();
      const email = root.querySelector("#newsletter-email")?.value || "";
      if (!email.includes("@")) return;
      form.style.display = "none";
      thanks?.classList.add("visible");
    };
    form?.addEventListener("submit", onSubmit);

    return () => {
      io.disconnect();
      cleanupFilter.forEach((fn) => fn());
      form?.removeEventListener("submit", onSubmit);
    };
  }, []);

  return (
    <div className="news-page" ref={rootRef}>
      <Helmet>
        <title>{META.title}</title>
        <meta name="description" content={META.description} />
      </Helmet>

      <section className="subhero">
        <div className="container">
          <nav className="breadcrumb">
            <a href="/">Home</a>
            <span className="sep">/</span>
            <span className="current">News & Insights</span>
          </nav>
          <div className="subhero-inner">
            <div>
              <span className="eyebrow">News & Insights / Industries BU</span>
              <h1>Operational perspectives, <em>not promotional content</em>.</h1>
              <p className="lede">
                The Veltrixair News & Insights desk publishes on a quarterly cadence — regulatory bulletins for KSA crane operators within 72 hours of issuance, technical articles authored by our BU engineers, sanitised case studies from real engagements, and sector analysis calibrated to Vision 2030 industrial corridors. No content marketing, no thought-leadership filler. If it isn't useful to a working maintenance manager or procurement director, it doesn't get published.
              </p>
            </div>
            <aside className="subhero-meta">
              <div className="subhero-meta-item"><span className="k">Publishing Cadence</span><span className="v">Quarterly</span></div>
              <div className="subhero-meta-item"><span className="k">Regulatory Bulletins</span><span className="v">Within 72 hours</span></div>
              <div className="subhero-meta-item"><span className="k">Authors</span><span className="v">BU Engineers</span></div>
              <div className="subhero-meta-item"><span className="k">Audience</span><span className="v">KSA Operators</span></div>
              <div className="subhero-meta-item"><span className="k">Newsletter</span><span className="v">4 emails/year max</span></div>
              <div className="subhero-meta-item"><span className="k">Resource Library</span><span className="v">PDF — open access</span></div>
            </aside>
          </div>
        </div>
      </section>

      <section className="featured">
        <div className="container">
          <div className="section-head reveal" style={{ marginBottom: "40px" }}>
            <div>
              <span className="eyebrow">Featured Article</span>
              <h2 style={{ fontSize: "clamp(25px,3.2vw,39px)" }}>This quarter's <em>most-read piece</em>.</h2>
            </div>
            <p>
              The Industries BU&apos;s most-read article this quarter, drawn from real engagement experience across KSA industrial sites. The piece below is authored by Rehan Afzal (Co-Chairman &amp; COO) and addresses how operators keep statutory inspection currency continuous across multi-crane fleets — without production surprises.
            </p>
          </div>
          <article className="featured-card reveal">
            <div className="featured-illus">
              <svg viewBox="-24 -24 648 528" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
                <defs>
                  <linearGradient id="ftr-bg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#13355A" />
                    <stop offset="100%" stopColor="#031224" />
                  </linearGradient>
                  <pattern id="ftr-grid" x="0" y="0" width="50" height="50" patternUnits="userSpaceOnUse">
                    <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />
                  </pattern>
                </defs>
                <rect x="-24" y="-24" width="648" height="528" fill="url(#ftr-bg)" />
                <rect x="-24" y="-24" width="648" height="528" fill="url(#ftr-grid)" />
                <line x1="60" y1="380" x2="540" y2="380" stroke="rgba(232,93,4,0.6)" strokeWidth="1.2" />
                <text x="60" y="410" fill="rgba(255,255,255,0.5)" fontFamily="monospace" fontSize="9">YEAR 0</text>
                <text x="180" y="410" fill="rgba(255,255,255,0.5)" fontFamily="monospace" fontSize="9">YEAR 5</text>
                <text x="300" y="410" fill="rgba(232,93,4,0.9)" fontFamily="monospace" fontSize="9" fontWeight="600">DECISION</text>
                <text x="420" y="410" fill="rgba(255,255,255,0.5)" fontFamily="monospace" fontSize="9">YEAR 15</text>
                <rect x="60" y="350" width="240" height="20" fill="rgba(123,179,240,0.15)" stroke="rgba(123,179,240,0.6)" strokeWidth="1" />
                <text x="180" y="364" textAnchor="middle" fill="rgba(123,179,240,0.9)" fontFamily="monospace" fontSize="9">ORIGINAL INSTALL</text>
                <path d="M300 360 Q 360 320 420 280 L 540 220" stroke="rgba(232,93,4,0.9)" strokeWidth="1.8" fill="none" strokeLinecap="round" />
                <circle cx="540" cy="220" r="5" fill="rgba(232,93,4,0.9)" />
                <text x="525" y="200" textAnchor="end" fill="rgba(232,93,4,0.95)" fontFamily="serif" fontStyle="italic" fontSize="14">Conditional</text>
                <text x="525" y="215" textAnchor="end" fill="rgba(232,93,4,0.7)" fontFamily="monospace" fontSize="9">remediation path</text>
                <path d="M300 360 Q 360 360 420 360 L 540 360" stroke="rgba(168,201,154,0.9)" strokeWidth="1.8" fill="none" strokeDasharray="4 3" strokeLinecap="round" />
                <circle cx="540" cy="360" r="5" fill="rgba(168,201,154,0.9)" />
                <text x="525" y="340" textAnchor="end" fill="rgba(168,201,154,0.95)" fontFamily="serif" fontStyle="italic" fontSize="14">Pass</text>
                <text x="525" y="355" textAnchor="end" fill="rgba(168,201,154,0.7)" fontFamily="monospace" fontSize="9">certificate issued</text>
                <line x1="300" y1="80" x2="300" y2="380" stroke="rgba(232,93,4,0.4)" strokeWidth="0.8" strokeDasharray="2 4" />
                <circle cx="300" cy="360" r="6" fill="none" stroke="rgba(232,93,4,1)" strokeWidth="1.5" />
                <circle cx="300" cy="360" r="2" fill="rgba(232,93,4,1)" />
                <text x="60" y="60" fill="rgba(255,255,255,0.35)" fontFamily="monospace" fontSize="9" letterSpacing="2">STATUTORY EXAMINATION — OUTCOMES</text>
                <line x1="60" y1="100" x2="540" y2="100" stroke="rgba(255,255,255,0.06)" strokeWidth="0.5" />
                <text x="60" y="125" fill="rgba(255,255,255,0.4)" fontFamily="serif" fontStyle="italic" fontSize="13">Pass, Conditional, or Fail?</text>
                <text x="60" y="148" fill="rgba(255,255,255,0.5)" fontFamily="sans-serif" fontSize="11">How findings map to</text>
                <text x="60" y="165" fill="rgba(255,255,255,0.5)" fontFamily="sans-serif" fontSize="11">SASO-aligned certificates</text>
                <g transform="translate(490,80)">
                  <circle r="20" stroke="rgba(232,93,4,0.5)" strokeWidth="0.8" fill="none" />
                  <text x="0" y="-26" textAnchor="middle" fill="rgba(255,255,255,0.5)" fontFamily="monospace" fontSize="8">VTX</text>
                  <text x="0" y="4" textAnchor="middle" fill="rgba(232,93,4,0.9)" fontFamily="serif" fontStyle="italic" fontSize="14">06</text>
                </g>
              </svg>
            </div>
            <div className="featured-content">
              <div className="featured-tag">VTX-CRN-06 / Inspection Practice</div>
              <div className="featured-meta">
                <span>Q1 2026</span><span className="dot" /><span>14 min read</span><span className="dot" /><span>Industry Analysis</span>
              </div>
              <h2>Keeping inspection currency continuous <em>across multi-crane fleets</em></h2>
              <p>
                Lapsed statutory examinations are one of the fastest ways to lose insurance cover and regulator confidence in KSA. This piece walks through the operating rhythm Veltrixair uses on large fleets — asset register discipline, staggered window planning, NDT batching, load-test sequencing, and how Conditional findings are closed without forcing unplanned shutdowns. With anonymised examples from petrochemical and steel corridors: what breaks the cadence, and the governance patterns that keep it intact.
              </p>
              <div className="featured-author">
                <div className="featured-author-mono">RA</div>
                <div className="featured-author-text">
                  <strong>Rehan Afzal</strong>
                  <span>Co-Chairman &amp; COO · Veltrixair</span>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>

      <section className="types">
        <div className="container">
          <div className="section-head types-head">
            <div>
              <span className="eyebrow">Content Categories</span>
              <h2 className="types-title">Four kinds of writing. <em>One editorial discipline.</em></h2>
            </div>
            <p className="types-intro">The desk publishes across four content categories, each with its own editorial standard and review process. Marketing copy is excluded by policy. The categories below describe what we do publish, and roughly how often.</p>
          </div>
          <div className="types-grid reveal">
            <div className="type-card"><svg className="type-icon" viewBox="0 0 36 36" fill="none"><path d="M18 4L30 10V18C30 24 24 28 18 30C12 28 6 24 6 18V10L18 4Z" stroke="currentColor" strokeWidth="1.6" /><path d="M12 18L16 22L24 14" stroke="currentColor" strokeWidth="1.6" /></svg><div className="type-tag">Category 01</div><h4>Regulatory Bulletins</h4><p>Plain-language summaries of SASO, HCIS, ZATCA, Civil Defence and PDPL changes that affect KSA crane operators.</p><div className="type-meta">8 published · last 12 months</div></div>
            <div className="type-card"><svg className="type-icon" viewBox="0 0 36 36" fill="none"><rect x="6" y="10" width="24" height="20" stroke="currentColor" strokeWidth="1.6" /><path d="M6 16H30" stroke="currentColor" strokeWidth="1.4" /><path d="M11 22L14 25L20 19" stroke="currentColor" strokeWidth="1.4" /><line x1="22" y1="22" x2="26" y2="22" stroke="currentColor" strokeWidth="1.4" /></svg><div className="type-tag">Category 02</div><h4>Technical Insights</h4><p>Engineering perspectives from BU specialists — inspection methodology, installation practice, post-incident analysis.</p><div className="type-meta">12 published · last 12 months</div></div>
            <div className="type-card"><svg className="type-icon" viewBox="0 0 36 36" fill="none"><rect x="6" y="6" width="24" height="24" stroke="currentColor" strokeWidth="1.6" /><path d="M11 14H25M11 18H25M11 22H21" stroke="currentColor" strokeWidth="1.4" /><circle cx="27" cy="22" r="2" fill="currentColor" /></svg><div className="type-tag">Category 03</div><h4>Sanitised Case Studies</h4><p>Real KSA engagement narratives, sanitised for client confidentiality — methodology, findings, outcome.</p><div className="type-meta">6 published · last 12 months</div></div>
            <div className="type-card"><svg className="type-icon" viewBox="0 0 36 36" fill="none"><rect x="6" y="14" width="6" height="16" stroke="currentColor" strokeWidth="1.6" /><rect x="15" y="8" width="6" height="22" stroke="currentColor" strokeWidth="1.6" /><rect x="24" y="18" width="6" height="12" stroke="currentColor" strokeWidth="1.6" /></svg><div className="type-tag">Category 04</div><h4>Industry Analysis</h4><p>Vision 2030 sector analysis — petrochemical, steel, mega-projects, port logistics, mining capacity.</p><div className="type-meta">5 published · last 12 months</div></div>
          </div>
        </div>
      </section>

      <section className="articles">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <span className="eyebrow">Recent Articles</span>
              <h2 style={{ fontSize: "clamp(25px,3.2vw,43px)" }}>Twelve articles. <em>Filter by category.</em></h2>
            </div>
            <p>Recent published articles from the desk. Filter by content category to narrow the view. Each piece is reviewed by the BU Governance Lead before publication; regulatory bulletins additionally clear with the VP — Data Protection &amp; InfoSec Advisory practice.</p>
          </div>
          <div className="article-filters reveal" role="tablist">
            <button className="article-filter active" data-filter="all" type="button">All Articles</button>
            <button className="article-filter" data-filter="regulatory" type="button">Regulatory</button>
            <button className="article-filter" data-filter="technical" type="button">Technical</button>
            <button className="article-filter" data-filter="case-study" type="button">Case Studies</button>
            <button className="article-filter" data-filter="industry" type="button">Industry Analysis</button>
            <button className="article-filter" data-filter="announcement" type="button">Announcements</button>
          </div>
          <div className="article-grid reveal">
            <a href="#" className="article-card" data-category="industry"><span className="article-cat industry">Industry Analysis</span><h3>Modernize or replace? The crane economics calculus <em>for KSA operators</em></h3><div className="article-meta"><div className="author-mono">RA</div><span>Q1 2026</span><span className="dot" /><span>14 min</span></div></a>
            <a href="#" className="article-card" data-category="regulatory"><span className="article-cat regulatory">Regulatory</span><h3>SASO Q3 2026 inspection certificate <em>format updates</em> — what changes for operators</h3><div className="article-meta"><div className="author-mono">VTX</div><span>Q3 2026</span><span className="dot" /><span>6 min</span></div></a>
            <a href="#" className="article-card" data-category="case-study"><span className="article-cat case-study">Case Study</span><h3>Hadeed Total Care AMC: <em>fleet uptime trajectory</em> across 18 months</h3><div className="article-meta"><div className="author-mono">VTX</div><span>Q1 2026</span><span className="dot" /><span>11 min</span></div></a>
            <a href="#" className="article-card" data-category="industry"><span className="article-cat industry">Industry Analysis</span><h3>NEOM industrial corridor <em>crane fleet outlook</em> — 2026 to 2030</h3><div className="article-meta"><div className="author-mono">VTX</div><span>Q4 2025</span><span className="dot" /><span>16 min</span></div></a>
            <a href="#" className="article-card" data-category="regulatory"><span className="article-cat regulatory">Regulatory</span><h3>ZATCA Fatoora Phase 2 e-invoicing — <em>what crane procurement teams need to know</em></h3><div className="article-meta"><div className="author-mono">TA</div><span>Q4 2025</span><span className="dot" /><span>9 min</span></div></a>
            <a href="#" className="article-card" data-category="technical"><span className="article-cat technical">Technical</span><h3>FEM duty class selection — <em>why M3 vs M5 matters more than spec sheets suggest</em></h3><div className="article-meta"><div className="author-mono">VTX</div><span>Q3 2025</span><span className="dot" /><span>13 min</span></div></a>
            <a href="#" className="article-card" data-category="technical"><span className="article-cat technical">Technical</span><h3>Brake-coil failure on a 1998 Demag DR10 hoist — <em>a forensic walkthrough</em></h3><div className="article-meta"><div className="author-mono">VTX</div><span>Q2 2025</span><span className="dot" /><span>10 min</span></div></a>
            <a href="#" className="article-card" data-category="announcement"><span className="article-cat announcement">Announcement</span><h3>Veltrixair Jubail satellite hub <em>now operational</em> — sub-4-hour Eastern Province SLA</h3><div className="article-meta"><div className="author-mono">VTX</div><span>Q2 2025</span><span className="dot" /><span>4 min</span></div></a>
            <a href="#" className="article-card" data-category="regulatory"><span className="article-cat regulatory">Regulatory</span><h3>HCIS 2026 site access protocol changes — <em>updated PTW workflows</em></h3><div className="article-meta"><div className="author-mono">VTX</div><span>Q1 2026</span><span className="dot" /><span>7 min</span></div></a>
            <a href="#" className="article-card" data-category="industry"><span className="article-cat industry">Industry Analysis</span><h3>Ma&apos;aden mining capacity expansion — <em>crane fleet implications</em> through 2028</h3><div className="article-meta"><div className="author-mono">VTX</div><span>Q4 2025</span><span className="dot" /><span>12 min</span></div></a>
            <a href="#" className="article-card" data-category="technical"><span className="article-cat technical">Technical</span><h3>ISO 4309 wire rope inspection — <em>discard criteria most inspectors miss</em></h3><div className="article-meta"><div className="author-mono">VTX</div><span>Q3 2025</span><span className="dot" /><span>8 min</span></div></a>
            <a href="#" className="article-card" data-category="case-study"><span className="article-cat case-study">Case Study</span><h3>Cement plant overhead crane VFD modernization — <em>ROI walkthrough at 24 months</em></h3><div className="article-meta"><div className="author-mono">VTX</div><span>Q4 2025</span><span className="dot" /><span>13 min</span></div></a>
          </div>
        </div>
      </section>

      <section className="regulatory-watch">
        <div className="container">
          <div className="section-head reveal reg-head">
            <div><span className="eyebrow">Regulatory Watch</span><h2>Five active <em>regulatory items</em>.</h2></div>
            <p>Tracked regulatory developments affecting KSA crane operators. Each item is monitored by the desk and updated as new information becomes available. Items marked High impact warrant operator attention now; Medium and Advisory items are tracked but not yet actionable.</p>
          </div>
          <div className="reg-list reveal">
            <div className="reg-row"><div className="reg-date">SASO Q3 2026</div><div className="reg-content"><h5>Inspection certificate <em>format harmonisation</em></h5><p>SASO consultation on harmonised inspection certificate format across overhead, gantry and mobile crane categories. Operators with multi-format certificate libraries will need transition planning. Veltrixair has submitted a consolidated industry response.</p></div><div className="reg-impact high">High Impact</div></div>
            <div className="reg-row"><div className="reg-date">ZATCA — Now Active</div><div className="reg-content"><h5>Fatoora Phase 2 <em>e-invoicing fully active</em></h5><p>ZATCA Fatoora Phase 2 e-invoicing fully active for all VAT-registered crane vendors. Operators receiving invoices should verify XML-format compliance and integration with their P2P workflow. Veltrixair invoicing is fully Phase 2 conformant.</p></div><div className="reg-impact high">High Impact</div></div>
            <div className="reg-row"><div className="reg-date">HCIS Q1 2026</div><div className="reg-content"><h5>Site access PTW workflow <em>updates for petrochemical complexes</em></h5><p>Updated HCIS Permit-to-Work workflow for petrochemical complexes effective Q1 2026 — pre-job hazard analysis additions, hot-work permit revalidation cycles, and confined-space entry checklist updates.</p></div><div className="reg-impact medium">Medium Impact</div></div>
            <div className="reg-row"><div className="reg-date">PDPL Q4 2025</div><div className="reg-content"><h5>Personal Data Protection Law — <em>operational implementation phase</em></h5><p>PDPL operational enforcement now in full effect. Crane operators handling employee, contractor or visitor personal data through CCTV, access systems or training records must align with PDPL retention and consent requirements. Veltrixair PDPL alignment is published.</p></div><div className="reg-impact medium">Medium Impact</div></div>
            <div className="reg-row"><div className="reg-date">Nitaqat Q4 2025</div><div className="reg-content"><h5>Saudization band <em>recalibration consultation</em></h5><p>Ministry of Human Resources and Social Development consultation on Saudization band thresholds for industrial services category. Final framework expected Q1 2026 — Veltrixair&apos;s GET programme is calibrated against current and forecast bands.</p></div><div className="reg-impact advisory">Advisory</div></div>
          </div>
        </div>
      </section>

      <section className="resources">
        <div className="container">
          <div className="section-head reveal">
            <div><span className="eyebrow">Open Resource Library</span><h2 style={{ fontSize: "clamp(25px,3.2vw,43px)" }}>Six downloadable references. <em>No email gate.</em></h2></div>
            <p>Procurement-grade references the desk maintains for KSA crane operators — checklists, frameworks, technical guides. All open access, no email gate, no marketing follow-up. Download, use, share. The PDFs and DOCX templates below are version-controlled and updated on the publishing cadence.</p>
          </div>
          <div className="resources-grid reveal">
            <a href="#" className="resource"><span className="resource-format">PDF · 8 PAGES</span><svg className="resource-icon" viewBox="0 0 36 36" fill="none"><rect x="6" y="6" width="24" height="24" stroke="currentColor" strokeWidth="1.6" /><line x1="11" y1="14" x2="25" y2="14" stroke="currentColor" strokeWidth="1.4" /><line x1="11" y1="18" x2="25" y2="18" stroke="currentColor" strokeWidth="1.4" /><line x1="11" y1="22" x2="20" y2="22" stroke="currentColor" strokeWidth="1.4" /><path d="M11 26L14 28L18 24" stroke="currentColor" strokeWidth="1.4" /></svg><h4>Pre-AMC Fleet Survey Checklist</h4><p>Field-ready checklist for crane operators preparing for an AMC procurement — asset register completeness, condition baseline, documentation gaps, hazmat assessment.</p><div className="resource-meta">v2.1 · Published Q1 2026</div></a>
            <a href="#" className="resource"><span className="resource-format">PDF · 12 PAGES</span><svg className="resource-icon" viewBox="0 0 36 36" fill="none"><rect x="6" y="6" width="24" height="24" stroke="currentColor" strokeWidth="1.6" /><line x1="11" y1="11" x2="25" y2="11" stroke="currentColor" strokeWidth="1.4" /><path d="M11 18L15 22L25 12" stroke="currentColor" strokeWidth="1.6" /><line x1="11" y1="26" x2="25" y2="26" stroke="currentColor" strokeWidth="1.4" /></svg><h4>Modernize-vs-Replace Decision Framework</h4><p>The economic framework Veltrixair uses for modernize-vs-replace evaluations — total lifecycle cost model, parts obsolescence trajectory, decision tree.</p><div className="resource-meta">v1.4 · Published Q4 2025</div></a>
            <a href="#" className="resource"><span className="resource-format">PDF · 4 PAGES</span><svg className="resource-icon" viewBox="0 0 36 36" fill="none"><rect x="6" y="6" width="24" height="24" stroke="currentColor" strokeWidth="1.6" /><rect x="11" y="14" width="14" height="2" fill="currentColor" /><rect x="11" y="18" width="10" height="2" fill="currentColor" /><rect x="11" y="22" width="14" height="2" fill="currentColor" /></svg><h4>FEM Duty Class Selection Guide</h4><p>Quick reference for selecting the right FEM/ISO duty class — 1Am through 5m — based on operating profile, hoist cycle frequency, and load spectrum.</p><div className="resource-meta">v1.0 · Published Q3 2025</div></a>
            <a href="#" className="resource"><span className="resource-format">DOCX · TEMPLATE</span><svg className="resource-icon" viewBox="0 0 36 36" fill="none"><rect x="6" y="6" width="24" height="24" stroke="currentColor" strokeWidth="1.6" /><line x1="11" y1="14" x2="25" y2="14" stroke="currentColor" strokeWidth="1.4" /><line x1="11" y1="18" x2="25" y2="18" stroke="currentColor" strokeWidth="1.4" /><line x1="11" y1="22" x2="20" y2="22" stroke="currentColor" strokeWidth="1.4" /><line x1="11" y1="26" x2="25" y2="26" stroke="currentColor" strokeWidth="1.4" /><path d="M22 26L25 26" stroke="currentColor" strokeWidth="1.4" /></svg><h4>BRD Template for Crane Procurement</h4><p>Veltrixair&apos;s 17-section Business Requirements Document template — governance-grade structure with SAR-denominated budget thresholds, SMART success criteria, multi-signatory approval block.</p><div className="resource-meta">VTX-BRD-Template-2026 · DOCX</div></a>
            <a href="#" className="resource"><span className="resource-format">PDF · 6 PAGES</span><svg className="resource-icon" viewBox="0 0 36 36" fill="none"><rect x="6" y="6" width="24" height="24" stroke="currentColor" strokeWidth="1.6" /><path d="M11 14H25" stroke="currentColor" strokeWidth="1.4" /><path d="M11 18H20" stroke="currentColor" strokeWidth="1.4" opacity="0.6" /><path d="M11 22H22" stroke="currentColor" strokeWidth="1.4" opacity="0.6" /><circle cx="14" cy="11" r="0.8" fill="currentColor" /><circle cx="17" cy="11" r="0.8" fill="currentColor" /></svg><h4>SLA Appendix Template</h4><p>Standard Service Level Agreement appendix template for AMC contracts — response time bands, uptime targets, escalation matrix, performance reporting cadence.</p><div className="resource-meta">v1.2 · Published Q3 2025</div></a>
            <a href="#" className="resource"><span className="resource-format">PDF · 2 PAGES</span><svg className="resource-icon" viewBox="0 0 36 36" fill="none"><path d="M18 4L30 10V18C30 24 24 28 18 30C12 28 6 24 6 18V10L18 4Z" stroke="currentColor" strokeWidth="1.6" /><path d="M12 18L16 22L24 14" stroke="currentColor" strokeWidth="1.6" /></svg><h4>KSA Standards Stack Reference</h4><p>Single-page summary of the standards stack across KSA crane operations — SASO, FEM, ISO 9001, ISO 9927, OSHA 1910.179, ASME B30, ZATCA, PDPL.</p><div className="resource-meta">v1.0 · Published Q2 2025</div></a>
          </div>
        </div>
      </section>

      <section className="newsletter">
        <div className="container">
          <div className="newsletter-card reveal">
            <span className="eyebrow">Newsletter</span>
            <h3>Stay in the loop, <em>without the noise</em>.</h3>
            <p>Quarterly newsletter from the Veltrixair desk — regulatory bulletins, technical articles, case studies, sector analysis. Maximum four emails per year. PDPL-compliant retention. Easy unsubscribe.</p>
            <form className="newsletter-form" id="newsletter-form">
              <input type="email" id="newsletter-email" name="newsletter_email" placeholder="name@company.com" required />
              <button type="submit">Subscribe</button>
            </form>
            <div className="newsletter-meta">PDPL-compliant · 4 emails/year max · Unsubscribe in one click</div>
            <div className="newsletter-thanks" id="newsletter-thanks">
              <strong>You&apos;re on the list.</strong> A confirmation email is on its way. Welcome to the desk.
            </div>
          </div>
        </div>
      </section>

      <section className="related">
        <div className="container">
          <div className="section-head reveal">
            <div><span className="eyebrow">Continue Exploring</span><h2>Related <em>company pages</em>.</h2></div>
            <p>From the News &amp; Insights desk, readers typically continue to the About page (for company context), the Leadership page (for the people authoring the content), or the engagement intake (Quote or Site Visit) when an article surfaces a specific procurement question.</p>
          </div>
          <div className="related-grid reveal">
            <a href="/about" className="rel"><div className="rel-num">About</div><h5>About Veltrixair</h5><p>Founding rationale, tri-vertical structure, KSA commitment pillars, industries served, operational trajectory.</p></a>
            <a href="/leadership" className="rel"><div className="rel-num">Leadership</div><h5>Leadership Structure</h5><p>Founders (including the authors of many articles), C-Suite framework, BU leadership layer, governance principles.</p></a>
            <a href="/quote" className="rel"><div className="rel-num">Engagement</div><h5>Request a Quote</h5><p>Ready to act on something you read? The structured intake routes your scope to the appropriate engineering lead.</p></a>
          </div>
        </div>
      </section>
    </div>
  );
}
