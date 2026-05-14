import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "./saso-compliance.scss";

const META = {
  title: "SASO Compliance - Veltrixair Industries BU | Saudi Arabia",
  description:
    "Veltrixair Industries BU SASO compliance posture - conformity assessment framework, standards stack, inspector credentialing, SASO inspection certificate format, and SABER platform integration.",
};

function SasoCompliancePage() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" }
    );

    const revealNodes = document.querySelectorAll(".saso-compliance-page .reveal");
    revealNodes.forEach((node) => observer.observe(node));

    const handleTocClick = (event) => {
      const href = event.currentTarget.getAttribute("href");
      if (!href || !href.startsWith("#")) return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const tocLinks = document.querySelectorAll(".saso-compliance-page .saso-toc a");
    tocLinks.forEach((link) => link.addEventListener("click", handleTocClick));

    return () => {
      observer.disconnect();
      tocLinks.forEach((link) => link.removeEventListener("click", handleTocClick));
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>{META.title}</title>
        <meta name="description" content={META.description} />
      </Helmet>

      <div className="saso-compliance-page">
<section className="subhero">
  <div className="container">
    <nav className="breadcrumb">
      <a href="index.html">Home</a>
      <span className="sep">/</span>
      <span className="current">SASO Compliance</span>
    </nav>
    <div className="subhero-inner">
      <div>
        <span className="eyebrow">SASO Compliance / Industries BU</span>
        <h1>Operating under <em>SASO requirements</em>.</h1>
        <p className="lede">
          This document sets out the conformity assessment posture of the Veltrixair Industries BU under the requirements of the Saudi Standards, Metrology and Quality Organization (SASO) — the standards stack we operate to, the inspector credentials we maintain, the format of the inspection certificates we issue, our integration with the SABER conformity platform for regulated equipment and component imports, and the mapping of our six service lines to applicable SASO and international standards. Read alongside the <a href="terms.html" style={{ color: "var(--gold)", borderBottom: "1px solid var(--gold)" }}>Terms</a> for the contractual framework and the <a href="privacy.html" style={{ color: "var(--gold)", borderBottom: "1px solid var(--gold)" }}>Privacy Notice</a> for data handling.
        </p>
      </div>
      <aside className="subhero-meta">
        <div className="subhero-meta-item"><span className="k">Document Reference</span><span className="v">VTX-SASO-001</span></div>
        <div className="subhero-meta-item"><span className="k">Version</span><span className="v">v1.0</span></div>
        <div className="subhero-meta-item"><span className="k">Issuing Authority</span><span className="v">BU Director</span></div>
        <div className="subhero-meta-item"><span className="k">Approval</span><span className="v">Co-Chairman &amp; COO</span></div>
        <div className="subhero-meta-item"><span className="k">Issue Date</span><span className="v">Q1 2026</span></div>
        <div className="subhero-meta-item"><span className="k">Review Cycle</span><span className="v">Annual + on change</span></div>
      </aside>
    </div>
  </div>
</section>


<section className="statement">
  <div className="container">
    <div className="statement-card reveal">
      <div className="statement-tag">Conformity Statement</div>
      <h2>The Industries BU operates in alignment with <em>SASO requirements</em>.</h2>
      <p>
        The Veltrixair Industries BU operates in alignment with the technical regulations and standards published by the <strong>Saudi Standards, Metrology and Quality Organization (SASO)</strong>, with the requirements of the SABER conformity assessment platform for product imports, and with the international standards adopted by reference within the SASO framework — including ISO 9927 for crane inspection, ASME B30 series for crane operational safety, FEM for duty classification, AWS D1.1 for structural welding, and IEC 60204-32 for hoist electrical safety.
      </p>
      <p>
        Inspection findings are issued by the BU's structurally <strong>independent inspection function</strong>, with independence preserved per Clause 2.6 of the engagement Terms. Imported parts pass through the SABER platform with documented Certificates of Conformity. Installation, modernization and dismantling work follows OEM-credentialled methodology, and post-work conformity documentation is retained in the BU's governance library for the periods required under SASO and Saudi commercial law.
      </p>
      <p>
        This statement describes the BU's <strong>operational posture</strong>; it is not a statement of certification by SASO of the BU itself. Specific certifications, accreditations and inspector recognitions are evidenced by individual credentials and are made available to clients on request as part of vendor due diligence.
      </p>

      <div className="statement-meta">
        <div className="statement-meta-item">
          <span className="statement-meta-key">Reference</span>
          <span className="statement-meta-val">VTX-SASO-001</span>
        </div>
        <div className="statement-meta-item">
          <span className="statement-meta-key">Version</span>
          <span className="statement-meta-val">v1.0 · Q1 2026</span>
        </div>
        <div className="statement-meta-item">
          <span className="statement-meta-key">Review Cycle</span>
          <span className="statement-meta-val">Annual + on change</span>
        </div>
      </div>
    </div>
  </div>
</section>


<section className="stack">
  <div className="container">
    <div className="section-head reveal" style={{ marginBottom: "36px" }}>
      <div>
        <span className="eyebrow">The Standards Stack</span>
        <h2 style={{ fontSize: "clamp(26px,3.4vw,40px)" }}>Five layers. <em>How the requirements fit together.</em></h2>
      </div>
      <p>
        SASO compliance for crane services rests on a layered standards stack — the legal framework at the top, SASO Technical Regulations beneath it, GSO (Gulf Cooperation Council) standards adopted regionally, international engineering standards adopted by reference, and OEM-specific manufacturer standards that govern the asset itself. The five layers below describe how they fit together.
      </p>
    </div>

    <div className="stack-grid reveal">
      <div className="stack-layer">
        <div className="stack-layer-num">i</div>
        <div className="stack-layer-title">
          <h4>KSA <em>legal framework</em></h4>
          <div className="stack-layer-tag">Layer 01 · Statutory</div>
        </div>
        <div className="stack-layer-content">
          The legal basis under Saudi law — Royal Decrees and Council of Ministers resolutions establishing the regulatory authority of <strong>SASO</strong> over technical regulations and product conformity. This layer sets the legal force; specific technical content sits in the layers below.
        </div>
      </div>

      <div className="stack-layer">
        <div className="stack-layer-num">ii</div>
        <div className="stack-layer-title">
          <h4>SASO <em>Technical Regulations</em></h4>
          <div className="stack-layer-tag">Layer 02 · National</div>
        </div>
        <div className="stack-layer-content">
          SASO Technical Regulations applicable to lifting equipment, mechanical and electrical safety, pressure equipment and related industrial categories. Mandatory for products and services within scope. Conformity assessed via SASO-recognised mechanisms including <strong>SABER</strong> for products.
        </div>
      </div>

      <div className="stack-layer">
        <div className="stack-layer-num">iii</div>
        <div className="stack-layer-title">
          <h4>GSO <em>standards</em></h4>
          <div className="stack-layer-tag">Layer 03 · Regional</div>
        </div>
        <div className="stack-layer-content">
          Gulf Cooperation Council standards adopted by KSA — the regional consensus standards harmonised across GCC member states. SASO frequently adopts GSO standards as the technical content underlying its Technical Regulations, reducing fragmentation across the GCC.
        </div>
      </div>

      <div className="stack-layer">
        <div className="stack-layer-num">iv</div>
        <div className="stack-layer-title">
          <h4>International <em>standards adopted</em></h4>
          <div className="stack-layer-tag">Layer 04 · ISO / ASME / FEM / AWS / IEC</div>
        </div>
        <div className="stack-layer-content">
          The international engineering standards adopted by reference within the SASO and GSO framework: <code>ISO 9927</code> (crane inspection), <code>ASME B30</code> series (crane operational safety), <code>FEM 9.511</code> (mechanism duty classification), <code>AWS D1.1</code> (structural welding), <code>IEC 60204-32</code> (hoist electrical), <code>ISO 4309</code> (wire ropes), <code>AISC 360</code> + <code>ASCE 7</code> (structural design loads).
        </div>
      </div>

      <div className="stack-layer">
        <div className="stack-layer-num">v</div>
        <div className="stack-layer-title">
          <h4>OEM <em>manufacturer specifications</em></h4>
          <div className="stack-layer-tag">Layer 05 · Asset-specific</div>
        </div>
        <div className="stack-layer-content">
          The asset-specific specifications issued by the OEM (Demag, Konecranes, Stahl, ABB, Siemens) — installation, commissioning, maintenance, modernization and parts methodology. These are the operationally specific standards that complement the regulatory layers above and govern the actual work performed on a specific crane.
        </div>
      </div>
    </div>
  </div>
</section>


<section className="saso-layout">
  <div className="container">
    <div className="saso-grid">

      <aside className="saso-toc reveal">
        <div className="saso-toc-eyebrow">Contents</div>
        <h4>Nine sections, <em>operationally structured</em>.</h4>
        <ol>
          <li><a href="#s1">Conformity assessment framework</a></li>
          <li><a href="#s2">Inspector credentialling</a></li>
          <li><a href="#s3">Inspection certificate format</a></li>
          <li><a href="#s4">SABER &mdash; parts imports</a></li>
          <li><a href="#s5">Service-line &times; standards</a></li>
          <li><a href="#s6">Periodic examination workflow</a></li>
          <li><a href="#s7">Welding &amp; fabrication conformity</a></li>
          <li><a href="#s8">Programme governance</a></li>
          <li><a href="#s9">Document control</a></li>
        </ol>
      </aside>


      <div className="saso-content">


        <div className="saso-section" id="s1">
          <div className="saso-section-tag">Section 01 / Framework</div>
          <h2>Conformity <em>assessment framework</em>.</h2>
          <p>
            Conformity is structural in the BU's operating model — built into how engagements are scoped, executed and documented, rather than added as a downstream step. The framework operates across four overlapping layers that together produce a SASO-aligned engagement output.
          </p>
          <ul>
            <li><strong>Pre-engagement.</strong> Scope of Work referenced to applicable SASO Technical Regulations and the standards stack (Section 02 below). The Quote document records the regulatory basis for the engagement.</li>
            <li><strong>In-engagement.</strong> Work performed to OEM-credentialled methodology under standards documented at quote stage. Engineering changes that materially affect compliance trigger a documented variation.</li>
            <li><strong>Inspection &amp; sign-off.</strong> Where applicable, the inspection function performs the conformity assessment independently of the engineering team. Findings are recorded in a SASO-aligned certificate (Section 04 below).</li>
            <li><strong>Document retention.</strong> Inspection certificates, technical reports, parts CoCs and engineering deliverables retained in the BU governance library for the period required by SASO and Saudi commercial law &mdash; typically <strong>10+ years</strong> for inspection records.</li>
          </ul>
          <div className="saso-callout">
            <div className="saso-callout-tag">Inspection independence</div>
            <p>The conformity assessment function is structurally separated from the maintenance, modernization and project-engineering scopes within the BU. An inspector cannot pass an asset modified by their own team without a peer-review step. This independence preserves the integrity of the SASO-aligned certificate and is referenced in <strong>Clause 2.6 of the engagement Terms</strong>.</p>
          </div>
        </div>


        <div className="saso-section" id="s2">
          <div className="saso-section-tag">Section 02 / Credentialling</div>
          <h2>Inspector <em>credentialling</em>.</h2>
          <p>
            The personnel performing SASO-aligned inspections, load tests and structural assessments hold a stack of credentials that together evidence competence across the standards layers. Credentialling is tracked at individual level and refreshed on the cadence required by each scheme.
          </p>

          <div className="cred-grid">
            <div className="cred-card">
              <div className="cred-num">i</div>
              <h5>ISO 9927-1 <em>thorough examination</em></h5>
              <p>Inspector qualifications aligned with the ISO 9927-1 framework for thorough examination of cranes. Refreshed per the certification body's CPD requirements.</p>
            </div>
            <div className="cred-card">
              <div className="cred-num">ii</div>
              <h5>OEM-credentialled <em>training</em></h5>
              <p>Authorised training pathways with Demag, Konecranes, Stahl, ABB and Siemens drives. OEM credentials cover installation, commissioning, modernization and inspection.</p>
            </div>
            <div className="cred-card">
              <div className="cred-num">iii</div>
              <h5>NDT <em>certifications</em></h5>
              <p>Non-destructive testing technicians hold Level II certifications (UT, MT, PT) under recognised certification schemes. NDT findings carry the technician's certification reference.</p>
            </div>
            <div className="cred-card">
              <div className="cred-num">iv</div>
              <h5>HSE &amp; <em>site protocols</em></h5>
              <p>HCIS site induction, OSHA 1910.179 awareness, permit-to-work qualifications for petrochemical site access. Refresher cycles aligned with HCIS-regulated facility requirements.</p>
            </div>
            <div className="cred-card">
              <div className="cred-num">v</div>
              <h5>Welding <em>qualifications</em></h5>
              <p>Welding personnel performing structural work hold AWS D1.1 / D14.1 qualifications appropriate to the joint configurations. Welder qualification records are retained per project.</p>
            </div>
            <div className="cred-card">
              <div className="cred-num">vi</div>
              <h5>Continuous <em>professional development</em></h5>
              <p>CPD is mandated, not optional. Inspector and engineer CPD records are tracked centrally and reviewed annually. Findings from regulatory updates trigger targeted refresher training.</p>
            </div>
          </div>
        </div>


        <div className="saso-section" id="s3">
          <div className="saso-section-tag">Section 03 / Certificate Format</div>
          <h2>SASO inspection certificate <em>format</em>.</h2>
          <p>
            A Veltrixair-issued inspection certificate is the deliverable that records a SASO-aligned conformity assessment for an in-service or post-installation crane. The anatomy below is representative; the specific format varies with asset class (overhead, gantry, jib, mobile) and inspection type (commissioning, periodic, post-incident).
          </p>

          <div className="certificate-mock">
            <div className="cert-head">
              <div>
                <div className="cert-title">Crane Inspection &amp; <em>Conformity Certificate</em></div>
                <div className="cert-subtitle">Issued under ISO 9927-1 &middot; SASO-aligned</div>
              </div>
              <div className="cert-ref">VTX-INSP-2026-XXXX</div>
            </div>

            <div className="cert-body">
              <div className="cert-field">
                <div className="cert-field-label">Asset Identification</div>
                <div className="cert-field-val">Make &middot; Model &middot; Serial &middot; Year</div>
              </div>
              <div className="cert-field">
                <div className="cert-field-label">Capacity / SWL</div>
                <div className="cert-field-val">XX tonnes &middot; FEM duty class</div>
              </div>
              <div className="cert-field">
                <div className="cert-field-label">Site Location</div>
                <div className="cert-field-val">Facility &middot; Bay &middot; Asset tag</div>
              </div>
              <div className="cert-field">
                <div className="cert-field-label">Inspection Type</div>
                <div className="cert-field-val">Periodic / Commissioning / Post-incident</div>
              </div>
              <div className="cert-field">
                <div className="cert-field-label">Methodology</div>
                <div className="cert-field-val">Visual &middot; Functional &middot; NDT &middot; Load test</div>
              </div>
              <div className="cert-field">
                <div className="cert-field-label">Findings</div>
                <div className="cert-field-val serif">Pass / Conditional / Fail</div>
              </div>
              <div className="cert-field">
                <div className="cert-field-label">Date of Inspection</div>
                <div className="cert-field-val">DD MMM YYYY</div>
              </div>
              <div className="cert-field">
                <div className="cert-field-label">Validity Period</div>
                <div className="cert-field-val">12 months &middot; subject to operating conditions</div>
              </div>
            </div>

            <div className="cert-foot">
              <div className="cert-signoff">
                <div className="cert-signoff-name">Inspector name</div>
                <div className="cert-signoff-creds">ISO 9927-1 &middot; OEM-credentialled &middot; ID NNNN</div>
              </div>
              <div className="cert-qr" aria-label="Verification QR code"></div>
            </div>
          </div>

          <p>
            Each certificate carries a unique reference under the <code>VTX-INSP-YYYY-NNNN</code> series. The QR code links to a verification record in the BU governance library, enabling client and regulator verification of certificate authenticity. Certificates marked Conditional carry a deficiency list with documented remedial actions and a re-inspection date; certificates marked Fail render the asset not fit for service until remediated and re-inspected.
          </p>

          <div className="saso-callout gold">
            <div className="saso-callout-tag">Asset class variations</div>
            <p>The certificate format varies with asset class. Overhead and gantry cranes follow the format above; mobile cranes carry additional axle-load and stability documentation; jib cranes carry reduced documentation appropriate to their simpler kinematics. The inspection methodology field records the specific test protocol applied for the asset class.</p>
          </div>
        </div>


        <div className="saso-section" id="s4">
          <div className="saso-section-tag">Section 04 / SABER</div>
          <h2>SABER &mdash; <em>parts imports</em>.</h2>
          <p>
            The SABER platform is the SASO online conformity assessment system through which products imported into the Kingdom are registered and issued with a Certificate of Conformity (CoC) before customs clearance. For the Industries BU, SABER is the operational gateway for imported OEM components, replacement parts procured within project scopes, and technical equipment used in field delivery.
          </p>
          <p>
            The Veltrixair process for imported parts under SABER follows a documented sequence:
          </p>
          <ul>
            <li><strong>Product registration</strong> on SABER under the BU's importer profile, with the OEM-supplied technical documentation, HS classification and applicable SASO Technical Regulation reference.</li>
            <li><strong>Conformity assessment</strong> via the recognised conformity assessment body, with the required test reports, OEM certificates and product specifications uploaded to SABER.</li>
            <li><strong>CoC issuance</strong> upon successful conformity assessment. The CoC is the formal evidence of SASO compliance and is required for customs clearance.</li>
            <li><strong>Customs clearance</strong> through ZATCA / FASAH, with the CoC linked to the bill of lading and the import declaration.</li>
            <li><strong>In-Kingdom delivery</strong> to the BU's Riyadh hub, with goods receipt against the CoC reference. The CoC reference is retained in the engagement record for the duration of the parts in service plus the SASO-required retention period.</li>
          </ul>
          <p>
            For high-frequency parts &mdash; brake coils, contactors, common bearings, wire rope grades &mdash; the BU maintains an in-Kingdom buffer stock cleared through SABER in advance, reducing the lead time for client engagements that depend on those parts. The buffer stock list is documented and reviewed quarterly.
          </p>
        </div>


        <div className="saso-section" id="s5">
          <div className="saso-section-tag">Section 05 / Service-line Mapping</div>
          <h2>Service-line &times; <em>standards mapping</em>.</h2>
          <p>
            The six service lines of the Industries BU each map to a specific subset of the standards stack. The matrix below documents the principal standards applicable to each service line; specific engagements may invoke additional standards based on the asset class and site conditions.
          </p>

          <div className="svc-matrix">
            <div className="svc-row header">
              <div>Code</div>
              <div>Service Line</div>
              <div>Principal Standards</div>
            </div>
            <div className="svc-row">
              <div><span className="svc-code">VTX-CRN-01</span></div>
              <div className="svc-name">Installation &amp; <em>commissioning</em></div>
              <div className="svc-stds"><code>SASO TR Lifting</code> <code>FEM 1.001</code> <code>FEM 9.511</code> <code>AWS D1.1</code> <code>IEC 60204-32</code> <code>OEM commissioning protocol</code></div>
            </div>
            <div className="svc-row">
              <div><span className="svc-code">VTX-CRN-02</span></div>
              <div className="svc-name">Self-standing <em>structures</em></div>
              <div className="svc-stds"><code>AISC 360</code> <code>ASCE 7</code> <code>AWS D1.1</code> <code>SASO TR Lifting</code> <code>FEM 1.001</code> <code>OEM structural specs</code></div>
            </div>
            <div className="svc-row">
              <div><span className="svc-code">VTX-CRN-03</span></div>
              <div className="svc-name">Dismantling &amp; <em>decommissioning</em></div>
              <div className="svc-stds"><code>SASO TR Lifting</code> <code>OSHA 1910.179</code> <code>HCIS site protocols</code> <code>OEM dismantling sequence</code></div>
            </div>
            <div className="svc-row">
              <div><span className="svc-code">VTX-CRN-04</span></div>
              <div className="svc-name">Site clearance &amp; <em>removal</em></div>
              <div className="svc-stds"><code>SASO TR Lifting</code> <code>KSA waste regulations</code> <code>HCIS site protocols</code> <code>handover documentation</code></div>
            </div>
            <div className="svc-row">
              <div><span className="svc-code">VTX-CRN-06</span></div>
              <div className="svc-name">Statutory inspections &amp; <em>load testing</em></div>
              <div className="svc-stds"><code>ISO 9927-1</code> <code>ASME B30.2</code> <code>ASME B30.10</code> <code>ASME B30.16</code> <code>ASME B30.20</code> <code>SASO TR Lifting</code></div>
            </div>
            <div className="svc-row">
              <div><span className="svc-code">VTX-CRN-09</span></div>
              <div className="svc-name">24/7 <em>emergency response</em></div>
              <div className="svc-stds"><code>SASO TR Lifting</code> <code>ISO 9927-1</code> <code>OEM diagnostic</code> <code>post-incident inspection sign-off</code></div>
            </div>
          </div>
        </div>


        <div className="saso-section" id="s6">
          <div className="saso-section-tag">Section 06 / Workflow</div>
          <h2>Periodic examination <em>workflow</em>.</h2>
          <p>
            The workflow below is the indicative timeline for a periodic statutory examination of an in-service crane &mdash; from booking through certificate issue. Specific engagements may compress or extend the timeline based on asset accessibility, NDT scope and load-test requirements.
          </p>

          <div className="workflow-timeline">
            <div className="workflow-list">
              <div className="workflow-step">
                <div className="workflow-step-marker">T+0 d</div>
                <h6>Inspection <em>requested</em></h6>
                <p>Booking via the Quote intake (VTX-RFQ) or under a recurring inspection agreement. Asset register reviewed; previous certificate retrieved if applicable.</p>
              </div>
              <div className="workflow-step">
                <div className="workflow-step-marker">T+5 d</div>
                <h6>Site assessment &amp; <em>access coordination</em></h6>
                <p>Site access protocols confirmed (HCIS / Aramco / SABIC where applicable); permit-to-work workflow initiated; inspector and equipment scheduled.</p>
              </div>
              <div className="workflow-step">
                <div className="workflow-step-marker">T+10 d</div>
                <h6>On-site <em>inspection</em></h6>
                <p>Visual examination, functional checks, NDT (UT/MT/PT) where required, load test where required. Findings logged in real-time on the inspection tablet.</p>
              </div>
              <div className="workflow-step">
                <div className="workflow-step-marker">T+12 d</div>
                <h6>Technical <em>review</em></h6>
                <p>Inspection lead consolidates findings, peer-review by independent inspector for non-routine cases, deficiency list compiled if applicable.</p>
              </div>
              <div className="workflow-step">
                <div className="workflow-step-marker">T+14 d</div>
                <h6>Certificate <em>issued</em></h6>
                <p>SASO-aligned certificate issued under VTX-INSP-YYYY-NNNN reference. Electronic delivery to the Client; hardcopy on request. QR verification active immediately.</p>
              </div>
              <div className="workflow-step">
                <div className="workflow-step-marker">+11 m</div>
                <h6>Re-inspection <em>reminder</em></h6>
                <p>30 days before validity expiry, automated reminder issued to the Client and to the assigned engineering lead. Clients on recurring inspection agreements are scheduled automatically.</p>
              </div>
            </div>
          </div>

          <p>
            Where the inspection results in a Conditional finding, the workflow continues with a remediation step &mdash; deficiency list issued, remedial actions scoped, work performed under the relevant installation, dismantling or emergency service line, and a follow-up inspection performed before the certificate is upgraded to Pass. The original certificate reference is retained; the upgrade is recorded as a supplemental document.
          </p>
        </div>


        <div className="saso-section" id="s7">
          <div className="saso-section-tag">Section 07 / Welding</div>
          <h2>Welding &amp; <em>fabrication conformity</em>.</h2>
          <p>
            Where the engagement involves structural welding &mdash; installation of new portal columns, modification of crane runways, repair of structural members, fabrication of below-the-hook lifting devices &mdash; the work is performed under documented welding procedures and by qualified welders.
          </p>
          <ul>
            <li><strong>Welding Procedure Specifications (WPS)</strong> issued for each joint configuration before fabrication, qualified per AWS D1.1 / D14.1 requirements. WPS document retained for the asset's service life.</li>
            <li><strong>Welder qualification records (WQR)</strong> maintained per individual welder, with renewal on the cadence required by AWS. Welder ID stamped or recorded against each weld.</li>
            <li><strong>NDT post-fabrication</strong> &mdash; visual examination universally; UT, MT or RT applied per the joint criticality and AWS acceptance criteria. NDT reports retained alongside the fabrication record.</li>
            <li><strong>Material traceability</strong> &mdash; mill certificates retained for structural steel (typically <code>ASTM A572</code>, <code>A992</code>, or equivalent regional grades) traced to heat number where required by the engagement.</li>
            <li><strong>Below-the-hook devices</strong> fabricated to <code>ASME B30.20</code> with proof-load testing and identification plate per the standard.</li>
          </ul>
        </div>


        <div className="saso-section" id="s8">
          <div className="saso-section-tag">Section 08 / Programme</div>
          <h2>Programme <em>governance</em>.</h2>
          <p>
            SASO compliance, like privacy compliance, is not achieved by a one-time gesture. The BU's programme is structured around five operational governance disciplines &mdash; each with documented cadence, ownership, and outputs.
          </p>

          <div className="cred-grid">
            <div className="cred-card">
              <div className="cred-num">i</div>
              <h5>Quality Management <em>System</em></h5>
              <p>Internal QMS aligned with ISO 9001 principles. Engagement workflows, document templates, inspection methodology and training records are version-controlled.</p>
            </div>
            <div className="cred-card">
              <div className="cred-num">ii</div>
              <h5>Internal <em>audit</em></h5>
              <p>Quarterly audit of inspection methodology and certificate issuance. Findings tracked to closure with documented remedial actions; recurring findings escalated to BU Director.</p>
            </div>
            <div className="cred-card">
              <div className="cred-num">iii</div>
              <h5>Regulatory <em>monitoring</em></h5>
              <p>SASO bulletins, GSO updates and SABER platform changes monitored continuously. Material updates published as Regulatory Bulletins on the <a href="news.html">News &amp; Insights</a> desk within 72 hours.</p>
            </div>
            <div className="cred-card">
              <div className="cred-num">iv</div>
              <h5>Inspector CPD <em>tracking</em></h5>
              <p>Individual inspector CPD records maintained centrally. Refresher cycles tied to certification body cadence; targeted training triggered on regulatory updates.</p>
            </div>
            <div className="cred-card">
              <div className="cred-num">v</div>
              <h5>Document <em>retention</em></h5>
              <p>Inspection certificates, technical reports, parts CoCs and welding records retained in the BU governance library for the period required by SASO and Saudi commercial law &mdash; typically 10+ years for inspection records.</p>
            </div>
            <div className="cred-card">
              <div className="cred-num">vi</div>
              <h5>Continuous <em>improvement</em></h5>
              <p>Audit findings, regulatory updates and incident reviews trigger updates to the methodology, the certificate format, and this document. Material revisions increment the version reference.</p>
            </div>
          </div>
        </div>


        <div className="saso-section" id="s9">
          <div className="saso-section-tag">Section 09 / Document Control</div>
          <h2>Document control &amp; <em>updates</em>.</h2>
          <p>
            This document is version-controlled. Material changes &mdash; to the standards stack, to the certificate format, to the SABER process, to the service-line standards mapping &mdash; trigger a new version. The version reference at the top of this document is incremented on each revision.
          </p>

          <div className="doc-control">
            <h4>SASO compliance <em>register</em></h4>
            <div className="doc-control-row">
              <div className="doc-control-key">Reference</div>
              <div className="doc-control-value"><strong>VTX-SASO-001</strong></div>
            </div>
            <div className="doc-control-row">
              <div className="doc-control-key">Version</div>
              <div className="doc-control-value"><strong>v1.0</strong> &middot; Q1 2026</div>
            </div>
            <div className="doc-control-row">
              <div className="doc-control-key">Issuing authority</div>
              <div className="doc-control-value">BU Director, Industries</div>
            </div>
            <div className="doc-control-row">
              <div className="doc-control-key">Approval</div>
              <div className="doc-control-value">Co-Chairman &amp; COO &mdash; Rehan Afzal</div>
            </div>
            <div className="doc-control-row">
              <div className="doc-control-key">Review cycle</div>
              <div className="doc-control-value"><strong>Annual</strong> + on regulatory change to SASO Technical Regulations or referenced standards</div>
            </div>
            <div className="doc-control-row">
              <div className="doc-control-key">Companion docs</div>
              <div className="doc-control-value"><a href="terms.html">VTX-TERMS-001 &mdash; Terms</a> &middot; <a href="privacy.html">VTX-PRIV-CRN-001 &mdash; Privacy Notice</a> &middot; <a href="pdpl-notice.html">VTX-PDPL-001 &mdash; PDPL Notice</a></div>
            </div>
            <div className="doc-control-row">
              <div className="doc-control-key">Languages</div>
              <div className="doc-control-value">English (authoritative) &middot; Arabic available on request</div>
            </div>
            <div className="doc-control-row">
              <div className="doc-control-key">Linked credentials</div>
              <div className="doc-control-value">Inspector credentials, OEM training records, NDT certifications &mdash; available on request as part of vendor due diligence</div>
            </div>
          </div>

          <p style={{ fontSize: "13.5px", lineHeight: 1.65, color: "#3A4253", marginTop: "24px" }}>
            This document describes the BU's operational posture under SASO requirements. It is not a substitute for the specific Certificate of Conformity issued for an imported product, the inspection certificate issued for a specific asset, or the engineering deliverables issued for a specific engagement. For verification of any specific certificate, contact the BU governance function with the certificate reference.
          </p>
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
        <h2>Related <em>company pages</em>.</h2>
      </div>
      <p>
        This SASO Compliance posture sits alongside the Terms, Privacy Notice and PDPL Notice as the four governance documents published by the Industries BU. Visitors evaluating engagement typically continue to the engagement intake; visitors evaluating capability continue to the service-line pages.
      </p>
    </div>

    <div className="related-grid reveal">
      <a href="terms.html" className="rel">
        <div className="rel-num">Companion</div>
        <h5>Terms</h5>
        <p>Website terms and engagement framework. The contractual basis on which Veltrixair delivers crane services in KSA &mdash; including the inspection-authority independence clause referenced in Section 01.</p>
      </a>
      <a href="inspections.html" className="rel">
        <div className="rel-num">Service Line</div>
        <h5>Statutory Inspections &amp; Load Testing</h5>
        <p>VTX-CRN-06 &mdash; the service-line page for the inspection function described in this document. Methodology, scope, deliverables.</p>
      </a>
      <a href="/quote" className="rel">
        <div className="rel-num">Engagement</div>
        <h5>Request a Quote</h5>
        <p>Engagement intake for crane services. Submission carries a reference under VTX-RFQ and routes to the assigned engineering lead.</p>
      </a>
    </div>
  </div>
</section>


      </div>
    </>
  );
}

export default SasoCompliancePage;
