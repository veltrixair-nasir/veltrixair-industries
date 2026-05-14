import { useEffect, useRef } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import './privacy.scss';

const META = {
  title: 'Privacy Notice — Veltrixair Industries BU | Saudi Arabia',
  description:
    'Veltrixair Industries BU privacy notice — KSA PDPL-conformant data processing notice covering enquiry forms, AMC asset registers, site CCTV, technician training records, ZATCA filings and cross-border transfers.',
};

export default function PrivacyPage() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -80px 0px' }
    );

    root.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    const tocLinks = root.querySelectorAll('.privacy-toc a');
    const onTocClick = (event) => {
      const href = event.currentTarget.getAttribute('href');
      if (!href || !href.startsWith('#')) return;

      const target = root.querySelector(href);
      if (target) {
        event.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    tocLinks.forEach((link) => link.addEventListener('click', onTocClick));

    return () => {
      io.disconnect();
      tocLinks.forEach((link) => link.removeEventListener('click', onTocClick));
    };
  }, []);

  return (
    <div className="privacy-page" ref={rootRef}>
      <Helmet>
        <title>{META.title}</title>
        <meta name="description" content={META.description} />
      </Helmet>

      <section className="subhero">
        <div className="container">
          <nav className="breadcrumb">
            <Link to="/">Home</Link>
            <span className="sep">/</span>
            <span className="current">Privacy Notice</span>
          </nav>
          <div className="subhero-inner">
            <div>
              <span className="eyebrow">Privacy / Industries BU</span>
              <h1>
                How we handle <em>your data</em>.
              </h1>
              <p className="lede">
                This privacy notice explains how the Veltrixair Industries BU collects, uses,
                retains and discloses personal data — issued in conformance with the Saudi
                Personal Data Protection Law (PDPL), its Implementing Regulations, and the
                Saudi Data and AI Authority (SDAIA) guidance. Veltrixair operates a separate
                Data Privacy Advisory practice, and we apply the same standards to ourselves
                that we advise clients to apply to their organisations. The notice is written
                to be read — not buried in legal qualifications.
              </p>
            </div>
            <aside className="subhero-meta">
              <div className="subhero-meta-item">
                <span className="k">Document Reference</span>
                <span className="v">VTX-PRIV-CRN-001</span>
              </div>
              <div className="subhero-meta-item">
                <span className="k">Issuing Authority</span>
                <span className="v">VP — Data Protection</span>
              </div>
              <div className="subhero-meta-item">
                <span className="k">Regulatory Basis</span>
                <span className="v">KSA PDPL · SDAIA</span>
              </div>
              <div className="subhero-meta-item">
                <span className="k">Last Updated</span>
                <span className="v">Q1 2026</span>
              </div>
              <div className="subhero-meta-item">
                <span className="k">Review Cadence</span>
                <span className="v">Annual + on change</span>
              </div>
              <div className="subhero-meta-item">
                <span className="k">Languages</span>
                <span className="v">EN · AR available</span>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="docmeta">
        <div className="container">
          <div className="section-head reveal" style={{ marginBottom: 36 }}>
            <div>
              <span className="eyebrow">At a Glance</span>
              <h2 style={{ fontSize: "clamp(26px,3.4vw,40px)" }}>
                The four numbers <em>under this notice</em>.
              </h2>
            </div>
            <p>
              Four operational facts that anchor everything below — the regulatory framework we
              operate against, the document control regime, the data subject response window,
              and the cross-border transfer position.
            </p>
          </div>

          <div className="docmeta-grid reveal">
            <div className="docmeta-card">
              <div className="docmeta-tag">Regulatory</div>
              <div className="docmeta-value">
                PDPL<small> + IR</small>
              </div>
              <h5>Saudi PDPL conformity</h5>
              <p>
                Personal Data Protection Law and Implementing Regulations, plus SDAIA guidance,
                are the operating framework.
              </p>
            </div>
            <div className="docmeta-card">
              <div className="docmeta-tag">Response Window</div>
              <div className="docmeta-value">
                30<small> days</small>
              </div>
              <h5>Data subject requests</h5>
              <p>
                Statutory response window for access, correction, erasure, restriction or
                transfer requests under PDPL Article 4.
              </p>
            </div>
            <div className="docmeta-card">
              <div className="docmeta-tag">Breach Notification</div>
              <div className="docmeta-value">
                72<small> hours</small>
              </div>
              <h5>SDAIA notification</h5>
              <p>
                Personal data breach notification window to the Competent Authority under the
                PDPL Implementing Regulations.
              </p>
            </div>
            <div className="docmeta-card">
              <div className="docmeta-tag">Cross-Border</div>
              <div className="docmeta-value">
                SDAIA<small> approved</small>
              </div>
              <h5>Transfer governance</h5>
              <p>
                Transfers outside KSA only under PDPL Article 29 lawful basis with documented
                transfer impact assessment.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="privacy-layout">
        <div className="container">
          <div className="privacy-grid">
            <aside className="privacy-toc reveal">
              <div className="privacy-toc-eyebrow">Contents</div>
              <h4>
                Eleven sections, <em>structured for reading</em>.
              </h4>
              <ol>
                <li>
                  <a href="#s1">Who we are</a>
                </li>
                <li>
                  <a href="#s2">What data we collect</a>
                </li>
                <li>
                  <a href="#s3">Why we collect it</a>
                </li>
                <li>
                  <a href="#s4">How we use it</a>
                </li>
                <li>
                  <a href="#s5">Lawful basis</a>
                </li>
                <li>
                  <a href="#s6">How long we keep it</a>
                </li>
                <li>
                  <a href="#s7">Who we share with</a>
                </li>
                <li>
                  <a href="#s8">Cross-border transfers</a>
                </li>
                <li>
                  <a href="#s9">Your rights under PDPL</a>
                </li>
                <li>
                  <a href="#s10">Cookies &amp; tracking</a>
                </li>
                <li>
                  <a href="#s11">Contact &amp; complaints</a>
                </li>
              </ol>
            </aside>

            <div className="privacy-content">
              <div className="privacy-section" id="s1">
                <div className="privacy-section-tag">Section 01 / Identity</div>
                <h2>
                  Who we <em>are</em>.
                </h2>
                <p>
                  Veltrixair is a Riyadh-headquartered tri-vertical GCC enterprise. This notice
                  covers the <strong>Industries Business Unit</strong> — the operational
                  vertical responsible for crane installation, dismantling, modernization,
                  parts, inspections and 24/7 emergency response across the Kingdom of Saudi
                  Arabia. Where the IT Products &amp; Services or Data Privacy Advisory
                  verticals process your data, separate notices apply.
                </p>
                <p>
                  For the purposes of the Saudi Personal Data Protection Law, the{" "}
                  <strong>Data Controller</strong> for the Industries BU is Veltrixair,
                  headquartered in Riyadh, KSA. The Data Controller is responsible for
                  determining the purposes and means of processing personal data described in
                  this notice. Internal accountability for privacy matters sits with the VP —
                  Data Protection &amp; InfoSec Advisory practice (Tarique Ahmad), which serves
                  as the BU's Data Protection Officer function.
                </p>
              </div>

              <div className="privacy-section" id="s2">
                <div className="privacy-section-tag">Section 02 / Categories</div>
                <h2>
                  What data <em>we collect</em>.
                </h2>
                <p>
                  We collect personal data only where it is necessary for the operational
                  delivery of crane services, regulatory conformity, or the legitimate
                  management of our business. The categories below are exhaustive — if data is
                  being processed about you by the Industries BU, it falls into one of these
                  categories.
                </p>

                <div className="data-table">
                  <div className="data-table-row header">
                    <div>Category</div>
                    <div>What it includes</div>
                    <div>Source</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">
                      Enquiry &amp; quote <em>data</em>
                    </div>
                    <div className="data-desc">
                      Name, role, company, business email, mobile number, site city, scope of
                      enquiry — submitted via the Quote, Site Visit and Careers forms.
                    </div>
                    <div className="data-retention">Direct from you</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">
                      Engagement <em>records</em>
                    </div>
                    <div className="data-desc">
                      Site contact details, asset register references, service-of-work
                      documentation, change-control records, signed acceptance certificates.
                    </div>
                    <div className="data-retention">Direct + client</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">
                      Site visit <em>imagery</em>
                    </div>
                    <div className="data-desc">
                      Photographs taken during site visits and assessments, occasionally video
                      recordings of crane operation faults — limited to the asset, not
                      workforce.
                    </div>
                    <div className="data-retention">On-site capture</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">
                      Workforce <em>data</em>
                    </div>
                    <div className="data-desc">
                      Iqama and visa records, OEM training certificates, ISO 9927 inspector
                      credentials, payroll records, end-of-service gratuity calculations.
                    </div>
                    <div className="data-retention">Employees / contractors</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">
                      Site access <em>data</em>
                    </div>
                    <div className="data-desc">
                      HCIS / Aramco / SABIC site visitor logs, permit-to-work records, induction
                      attendance records — shared with the client site under their access
                      regime.
                    </div>
                    <div className="data-retention">Client site systems</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">
                      Financial &amp; <em>tax data</em>
                    </div>
                    <div className="data-desc">
                      Invoicing records, ZATCA Fatoora Phase 2 e-invoice metadata, VAT records,
                      banking details for vendor payments and customer collections.
                    </div>
                    <div className="data-retention">Direct + ZATCA</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">
                      Web &amp; <em>analytics data</em>
                    </div>
                    <div className="data-desc">
                      Pseudonymised IP, browser type, pages visited, referrer source — used in
                      aggregate to understand site traffic, never tied to individual
                      identities.
                    </div>
                    <div className="data-retention">Browser session</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">
                      Newsletter <em>data</em>
                    </div>
                    <div className="data-desc">
                      Email address and consent record for the quarterly newsletter — used
                      solely for the four-emails-per-year publication, never resold or shared.
                    </div>
                    <div className="data-retention">Direct from you</div>
                  </div>
                </div>

                <div className="pdpl-callout">
                  <div className="pdpl-callout-tag">PDPL Article 6 — Sensitive Data</div>
                  <p>
                    The Industries BU does not routinely process{" "}
                    <strong>sensitive personal data</strong> (health, biometric, racial,
                    religious or political data) for clients or enquirers. Where workforce
                    health information is processed for HSE incident management or CCHI medical
                    insurance administration, it is handled under explicit consent and with
                    elevated retention controls per PDPL Article 6.
                  </p>
                </div>
              </div>

              <div className="privacy-section" id="s3">
                <div className="privacy-section-tag">Section 03 / Purpose</div>
                <h2>
                  Why we <em>collect it</em>.
                </h2>
                <p>
                  We process personal data for six identified purposes, each with a documented
                  lawful basis. Data collected for one purpose is not silently repurposed for
                  another — purpose limitation is built into the BU's data handling workflows.
                </p>
                <ol>
                  <li>
                    <strong>Service delivery.</strong> To respond to enquiries, prepare quotes,
                    schedule site visits, deliver engagements, manage AMC contracts, and fulfil
                    our contractual obligations to clients.
                  </li>
                  <li>
                    <strong>Regulatory conformity.</strong> To meet SASO inspection certificate
                    retention obligations, ZATCA invoicing requirements, HCIS site access
                    protocols, Saudi Labour Law workforce records, and PDPL itself.
                  </li>
                  <li>
                    <strong>Recruitment.</strong> To assess applications submitted via the
                    Careers page, route to the appropriate hiring lead, and maintain a
                    candidate pipeline for forecast openings.
                  </li>
                  <li>
                    <strong>HSE &amp; quality.</strong> To manage permit-to-work records,
                    post-incident inspections, near-miss reporting, and the operational
                    discipline that prevents safety events.
                  </li>
                  <li>
                    <strong>Communication.</strong> To send transactional engagement updates
                    (quote confirmations, visit coordination, invoice notifications) and — only
                    with separate consent — the quarterly newsletter.
                  </li>
                  <li>
                    <strong>Legitimate business operations.</strong> Internal financial
                    controls, vendor management, audit, defence of legal claims, and the
                    standard operations of running an industrial services enterprise.
                  </li>
                </ol>
              </div>

              <div className="privacy-section" id="s4">
                <div className="privacy-section-tag">Section 04 / Use</div>
                <h2>
                  How we <em>use it</em>.
                </h2>
                <p>
                  Data submitted through the Quote and Site Visit forms is routed automatically
                  to the assigned engineering lead based on service line and site city. The
                  reference numbers issued at submission (VTX-RFQ, VTX-VST, VTX-HR) follow the
                  data through the engagement lifecycle. We do not enrich submitted data with
                  third-party datasets; we do not profile enquirers; we do not sell or rent
                  personal data under any circumstance.
                </p>
                <p>
                  For workforce data, processing is limited to what is necessary for the
                  employment relationship and Saudi Labour Law conformity — Iqama renewals, OEM
                  training currency, payroll, end-of-service gratuity, and the records that
                  establish a documented employment history. Workforce data is never used for
                  commercial profiling or shared with marketing systems.
                </p>
                <p>
                  Site visit imagery is captured exclusively for technical engineering purposes
                  — recording the condition of an asset, documenting a fault, supporting a
                  written assessment report. Images are stored in the Veltrixair PDPL-compliant
                  digital store with time-stamping and access logging. Where workforce or third
                  parties are incidentally captured, identifying detail is redacted before any
                  external use.
                </p>
              </div>

              <div className="privacy-section" id="s5">
                <div className="privacy-section-tag">Section 05 / Lawful Basis</div>
                <h2>
                  Lawful basis under <em>PDPL Article 5</em>.
                </h2>
                <p>
                  PDPL Article 5 sets out the lawful bases on which personal data may be
                  processed. The Industries BU relies on five of them, each tied to specific
                  processing activities.
                </p>
                <ul>
                  <li>
                    <strong>Consent.</strong> For the quarterly newsletter (separate, granular,
                    withdrawable), and for marketing communications. Never the basis for
                    engagement-critical processing.
                  </li>
                  <li>
                    <strong>Contractual necessity.</strong> For quote preparation, AMC delivery,
                    site visit coordination, engagement records, invoicing — the processing
                    without which the service cannot be delivered.
                  </li>
                  <li>
                    <strong>Legal obligation.</strong> For ZATCA records, SASO inspection
                    certificate retention, Saudi Labour Law payroll records, HCIS site access
                    logs, and statutory employment documentation.
                  </li>
                  <li>
                    <strong>Legitimate interests.</strong> For internal audit, fraud prevention,
                    defence of legal claims, and the operational discipline of running a
                    safety-critical industrial services BU. Balancing test documented per PDPL.
                  </li>
                  <li>
                    <strong>Vital interests.</strong> For HSE incident response, where
                    processing of health data may be necessary to protect life — the rare
                    basis, applied narrowly.
                  </li>
                </ul>
              </div>

              <div className="privacy-section" id="s6">
                <div className="privacy-section-tag">Section 06 / Retention</div>
                <h2>
                  How long <em>we keep it</em>.
                </h2>
                <p>
                  Retention periods follow PDPL Article 18 — personal data is kept only for as
                  long as necessary for the purpose collected, plus statutory minimums where
                  applicable. The table below is the BU's published retention schedule. After
                  the retention period, data is deleted or anonymised through documented
                  destruction workflows.
                </p>

                <div className="data-table">
                  <div className="data-table-row header">
                    <div>Data Category</div>
                    <div>Retention basis</div>
                    <div>Period</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">Enquiry / quote forms</div>
                    <div className="data-desc">
                      Until engagement closes; if no engagement results, 12 months for sales
                      pipeline review.
                    </div>
                    <div className="data-retention">12 months</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">Engagement records</div>
                    <div className="data-desc">
                      Duration of engagement plus 7 years for commercial records; 10+ years for
                      inspection certificates per SASO.
                    </div>
                    <div className="data-retention">7 — 10+ yrs</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">Site visit imagery</div>
                    <div className="data-desc">
                      Duration of engagement plus 5 years for asset history reference; sanitised
                      before retention beyond 5 years.
                    </div>
                    <div className="data-retention">5 + years</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">Workforce records</div>
                    <div className="data-desc">
                      Duration of employment plus 10 years per Saudi Labour Law and end-of-service
                      gratuity audit defence.
                    </div>
                    <div className="data-retention">+10 years</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">Recruitment data</div>
                    <div className="data-desc">
                      12 months for unsuccessful or pipeline candidates; converted to workforce
                      records on hire.
                    </div>
                    <div className="data-retention">12 months</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">Financial / ZATCA</div>
                    <div className="data-desc">
                      Per ZATCA and Saudi tax law — invoice records and Fatoora Phase 2 archives
                      retained per regulatory minimum.
                    </div>
                    <div className="data-retention">Per ZATCA</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">Web analytics</div>
                    <div className="data-desc">
                      Aggregated session data retained for 13 months; pseudonymised IPs not linked
                      to identifiable individuals.
                    </div>
                    <div className="data-retention">13 months</div>
                  </div>
                  <div className="data-table-row">
                    <div className="data-cat">Newsletter subscribers</div>
                    <div className="data-desc">
                      Until unsubscribe; one-click unsubscribe at the footer of every issue, plus
                      dedicated unsubscribe email.
                    </div>
                    <div className="data-retention">Until opt-out</div>
                  </div>
                </div>
              </div>

              <div className="privacy-section" id="s7">
                <div className="privacy-section-tag">Section 07 / Disclosure</div>
                <h2>
                  Who we <em>share with</em>.
                </h2>
                <p>
                  Veltrixair does not sell personal data. We share it only where necessary for the
                  categories below, and only with parties under enforceable confidentiality and data
                  processing obligations.
                </p>
                <ul>
                  <li>
                    <strong>OEM partners.</strong> Demag, Konecranes, Stahl and other authorised
                    channels — for parts ordering, technical support, warranty claims, and
                    OEM-credentialed training enrolment.
                  </li>
                  <li>
                    <strong>Sub-contractors and specialist vendors.</strong> Civil works contractors,
                    NDT specialists, transport vendors — bound by data processing agreements where
                    personal data is exchanged.
                  </li>
                  <li>
                    <strong>Regulatory bodies.</strong> SASO, ZATCA, SDAIA, HCIS, Civil Defence,
                    Ministry of Human Resources — where required by law or formal regulatory request.
                  </li>
                  <li>
                    <strong>Professional advisors.</strong> External legal counsel, auditors, insurers
                    — under professional confidentiality and engaged for specific defined purposes.
                  </li>
                  <li>
                    <strong>Banking and payment processors.</strong> For SAR-denominated transactions
                    and WPS-compliant payroll, under standard banking confidentiality.
                  </li>
                  <li>
                    <strong>Cloud infrastructure.</strong> Tier-1 cloud providers operating SDAIA-aligned
                    KSA-region data centres where available; where not available, transfers governed under
                    Section 08 below.
                  </li>
                </ul>
                <p>
                  We <strong>do not</strong> share personal data with: marketing platforms outside our
                  direct control, data brokers, advertising networks, or any third party for commercial
                  enrichment. The Industries BU operates no advertising-funded surfaces.
                </p>
              </div>

              <div className="privacy-section" id="s8">
                <div className="privacy-section-tag">Section 08 / Cross-Border</div>
                <h2>
                  Cross-border transfers <em>under PDPL Article 29</em>.
                </h2>
                <p>
                  Data residency is preferred to be in-Kingdom. Where cloud infrastructure, OEM systems
                  or international vendor relationships require data to leave Saudi Arabia, transfers are
                  governed under PDPL Article 29 — which permits cross-border transfers under specific
                  lawful conditions including SDAIA-recognised adequacy, explicit consent, contractual
                  necessity, or vital interest.
                </p>
                <p>
                  Transfers outside KSA are documented in a transfer impact assessment maintained by the
                  VP — Data Protection function. The assessment records the recipient jurisdiction, the
                  lawful basis under Article 29, the technical and organisational safeguards (encryption,
                  access controls, contractual data processing terms), and the SDAIA notification status
                  where required.
                </p>
                <div className="pdpl-callout">
                  <div className="pdpl-callout-tag">Operational Note</div>
                  <p>
                    For India-based Veltrixair operations supporting the Industries BU (back-office, design
                    support, IT services), transfers are governed by both PDPL Article 29 and the India
                    Digital Personal Data Protection Act 2023. The bilateral framework is documented and
                    regularly reviewed.
                  </p>
                </div>
              </div>

              <div className="privacy-section" id="s9">
                <div className="privacy-section-tag">Section 09 / Rights</div>
                <h2>
                  Your rights under <em>PDPL Article 4</em>.
                </h2>
                <p>
                  PDPL Article 4 establishes data subject rights for individuals whose personal data is
                  processed in the Kingdom. The eight rights below describe what you can ask of the
                  Industries BU, and how. All requests are responded to within thirty (30) days of
                  verified identity, free of charge except for manifestly unfounded or excessive requests.
                </p>

                <div className="rights-grid">
                  <div className="right-card">
                    <div className="right-num">i</div>
                    <h5>
                      Right to <em>be informed</em>
                    </h5>
                    <p>
                      To know that we hold personal data about you, the purposes for which it is processed,
                      and the lawful basis. This notice is the primary instrument of that right.
                    </p>
                  </div>
                  <div className="right-card">
                    <div className="right-num">ii</div>
                    <h5>
                      Right of <em>access</em>
                    </h5>
                    <p>To obtain a copy of the personal data we hold about you, in a structured and intelligible format.</p>
                  </div>
                  <div className="right-card">
                    <div className="right-num">iii</div>
                    <h5>
                      Right to <em>correction</em>
                    </h5>
                    <p>To request correction of inaccurate or incomplete personal data, with confirmation once corrected.</p>
                  </div>
                  <div className="right-card">
                    <div className="right-num">iv</div>
                    <h5>
                      Right to <em>erasure</em>
                    </h5>
                    <p>To request deletion where the lawful basis no longer applies, subject to retention obligations under Saudi law.</p>
                  </div>
                  <div className="right-card">
                    <div className="right-num">v</div>
                    <h5>
                      Right to <em>restriction</em>
                    </h5>
                    <p>To request limited processing while a correction or objection is being assessed, or where lawfulness is contested.</p>
                  </div>
                  <div className="right-card">
                    <div className="right-num">vi</div>
                    <h5>
                      Right to <em>object</em>
                    </h5>
                    <p>To object to processing based on legitimate interests, and to direct marketing — including the newsletter — at any time.</p>
                  </div>
                  <div className="right-card">
                    <div className="right-num">vii</div>
                    <h5>
                      Right to <em>portability</em>
                    </h5>
                    <p>Where processing is based on consent or contract and is automated, to receive personal data in a transferable format.</p>
                  </div>
                  <div className="right-card">
                    <div className="right-num">viii</div>
                    <h5>
                      Right to <em>withdraw consent</em>
                    </h5>
                    <p>Where processing relies on consent, you may withdraw it at any time. Withdrawal does not affect prior lawful processing.</p>
                  </div>
                </div>

                <p>
                  To exercise any of these rights, contact{" "}
                  <a href="mailto:privacy@veltrixair.com">privacy@veltrixair.com</a> with a brief description
                  of the request and proof of identity. We will acknowledge within 5 working days and respond
                  substantively within 30 days. Where a request cannot be fulfilled (for example, data retained
                  under statutory obligation), the response will explain why with reference to the lawful basis.
                </p>
              </div>

              <div className="privacy-section" id="s10">
                <div className="privacy-section-tag">Section 10 / Cookies</div>
                <h2>
                  Cookies &amp; <em>tracking</em>.
                </h2>
                <p>
                  The Veltrixair website uses a minimal cookie footprint, deliberately. We do not use advertising
                  cookies, tracking pixels from third-party marketing platforms, or behavioural retargeting
                  infrastructure. The cookies we do use fall into two categories.
                </p>
                <ul>
                  <li>
                    <strong>Strictly necessary.</strong> Cookies required for the site to function — form submission
                    state, language preference, accessibility settings. These are set without consent under PDPL because
                    the site cannot operate without them.
                  </li>
                  <li>
                    <strong>Analytics (consent-based).</strong> Pseudonymised analytics that record page visits and referrer
                    source in aggregate. Set only with explicit consent. Withdrawing consent removes the cookie immediately
                    and prevents future setting.
                  </li>
                </ul>
                <p>
                  We do not use Google Analytics, Meta Pixel, LinkedIn Insight Tag, or other behavioural advertising trackers.
                  The absence is intentional — the Industries BU does not run paid advertising surfaces and has no operational
                  use for the data those trackers collect.
                </p>
              </div>

              <div className="privacy-section" id="s11">
                <div className="privacy-section-tag">Section 11 / Contact</div>
                <h2>
                  Contact &amp; <em>complaints</em>.
                </h2>
                <p>
                  For any privacy matter — exercising a right, raising a concern, reporting a breach, or asking a question —
                  the contact channel below is the right starting point. The VP — Data Protection function reviews privacy
                  correspondence personally.
                </p>

                <div className="contact-block">
                  <h4>
                    Privacy <em>contact channel</em>
                  </h4>
                  <div className="contact-block-row">
                    <div className="contact-block-key">Email</div>
                    <div className="contact-block-value">
                      <strong>privacy@veltrixair.com</strong> — primary route, monitored daily
                    </div>
                  </div>
                  <div className="contact-block-row">
                    <div className="contact-block-key">Postal</div>
                    <div className="contact-block-value">
                      <strong>Veltrixair — Attn: VP Data Protection</strong>
                      <br />
                      Riyadh, Kingdom of Saudi Arabia
                    </div>
                  </div>
                  <div className="contact-block-row">
                    <div className="contact-block-key">Acknowledgement</div>
                    <div className="contact-block-value">
                      Within <strong>5 working days</strong> of receipt
                    </div>
                  </div>
                  <div className="contact-block-row">
                    <div className="contact-block-key">Response</div>
                    <div className="contact-block-value">
                      Substantive response within <strong>30 days</strong> per PDPL Article 4
                    </div>
                  </div>
                  <div className="contact-block-row">
                    <div className="contact-block-key">Escalation</div>
                    <div className="contact-block-value">
                      If unresolved, complaint may be lodged with the Saudi Data &amp; AI Authority (SDAIA) as the Competent
                      Authority under PDPL
                    </div>
                  </div>
                  <div className="contact-block-row">
                    <div className="contact-block-key">Languages</div>
                    <div className="contact-block-value">
                      English and Arabic — Hindi and Urdu workforce-focused queries supported
                    </div>
                  </div>
                </div>

                <p>
                  Veltrixair will not retaliate against any individual who exercises a right under PDPL. The relationship —
                  whether commercial, employment, or pre-engagement enquiry — is unaffected by the act of submitting a privacy
                  request. We treat data subject rights as a feature of the framework, not a complaint channel.
                </p>

                <div className="pdpl-callout">
                  <div className="pdpl-callout-tag">Notice Updates</div>
                  <p>
                    This notice is reviewed <strong>annually</strong> and on material change to processing activities. Material
                    changes are communicated to known data subjects (workforce, AMC clients, active candidates) via email; web
                    visitors are notified via a banner at the top of the page for 30 days. The version reference at the top of
                    this document — <strong>VTX-PRIV-CRN-001</strong> — is incremented on every revision.
                  </p>
                </div>
              </div>
            </div>
          </div>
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
              From the Privacy Notice, visitors typically continue to the About page (for the company that operates this
              notice), the Leadership page (which includes the VP — Data Protection function accountable for this notice), or to
              the engagement intake when ready to engage.
            </p>
          </div>

          <div className="related-grid reveal">
            <Link to="/about" className="rel">
              <div className="rel-num">About</div>
              <h5>About Veltrixair</h5>
              <p>
                The tri-vertical enterprise. Industries, IT Products &amp; Services, Data Privacy Advisory — operating across KSA,
                GCC and India.
              </p>
            </Link>
            <Link to="/leadership" className="rel">
              <div className="rel-num">Leadership</div>
              <h5>Leadership Structure</h5>
              <p>
                Founders, C-Suite framework — including the VP — Data Protection &amp; InfoSec Advisory function accountable for
                this notice.
              </p>
            </Link>
            <Link to="/quote" className="rel">
              <div className="rel-num">Engagement</div>
              <h5>Request a Quote</h5>
              <p>
                Engagement intake for crane services. Submission carries a reference number and routes to the assigned
                engineering lead.
              </p>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
