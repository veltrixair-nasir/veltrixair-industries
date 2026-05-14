import { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import "./pdpl-notice.scss";

const PDPL_NOTICE_HTML = String.raw`<!-- ============ TOP UTILITY BAR ============ -->
<div class="top-bar">
  <div class="top-bar-inner">
    <div class="top-bar-left">
      <span class="ksa-tag">Operating in the Kingdom of Saudi Arabia</span>
      <span>VAT&nbsp;•&nbsp;CR&nbsp;•&nbsp;SASO Registered</span>
    </div>
    <div class="top-bar-right">
      <span>24/7&nbsp;Emergency:&nbsp;+966&nbsp;XX&nbsp;XXX&nbsp;XXXX</span>
      <div class="lang-toggle">
        <a href="#" class="active">EN</a>
        <a href="#">عر</a>
      </div>
    </div>
  </div>
</div>

<!-- ============ NAV ============ -->
<nav class="nav">
  <div class="nav-inner">
    <a href="#" class="logo">
      <div class="logo-mark">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M2 4H18M4 4V16H16V4M4 8H16M9 12L11 12" stroke="white" stroke-width="1.5"/>
        </svg>
      </div>
      <div class="logo-text">
        <div class="logo-name">Veltrixair</div>
        <div class="logo-bu">Industries</div>
      </div>
    </a>
    <ul class="nav-links">
      <li><a href="#services">Services</a></li>
      <li><a href="#why">Why Veltrixair</a></li>
      <li><a href="#industries">Industries</a></li>
      <li><a href="#coverage">Coverage</a></li>
      <li><a href="#standards">Standards</a></li>
      <li><a href="about.html">About</a></li>
    </ul>
    <div class="nav-actions">
      <a href="/quote" class="nav-cta">
        Request a Quote
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" stroke-width="1.6"/></svg>
      </a>
      <a href="site-visit.html" class="nav-cta nav-cta-alt">
        Request Site Visit
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" stroke-width="1.6"/></svg>
      </a>
    </div>
    <button class="nav-toggle" id="navToggle" aria-label="Menu">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="1.6"/></svg>
    </button>
  </div>
</nav>
<div class="mobile-menu" id="mobileMenu">
  <a href="#services">Services</a>
  <a href="#why">Why Veltrixair</a>
  <a href="#industries">Industries</a>
  <a href="#coverage">Coverage</a>
  <a href="#standards">Standards</a>
  <a href="about.html">About</a>
  <a href="/quote">Request a Quote</a>
  <a href="site-visit.html">Request Site Visit</a>
</div>


<!-- ============ SUB-HERO ============ -->
<section class="subhero">
  <div class="container">
    <nav class="breadcrumb">
      <a href="index.html">Home</a>
      <span class="sep">/</span>
      <a href="privacy.html">Privacy Notice</a>
      <span class="sep">/</span>
      <span class="current">PDPL Notice</span>
    </nav>
    <div class="subhero-inner">
      <div>
        <span class="eyebrow">PDPL Notice / Compliance Statement</span>
        <h1>Conformance with the <em>Personal Data Protection Law</em>.</h1>
        <p class="lede">
          This is the formal Personal Data Protection Law conformity statement of the Veltrixair Industries BU. It maps PDPL articles to BU processing activities, documents the layered notices we provide at point of collection, sets out our breach response framework, and articulates our programme governance posture. It is structured for review by legal and compliance teams; the consumer-facing companion is the <a href="privacy.html" style="color:var(--gold);border-bottom:1px solid var(--gold)">Privacy Notice</a>. Read together, the two documents constitute the BU's published transparency posture under PDPL Article 14.
        </p>
      </div>
      <aside class="subhero-meta">
        <div class="subhero-meta-item"><span class="k">Document Reference</span><span class="v">VTX-PDPL-001</span></div>
        <div class="subhero-meta-item"><span class="k">Version</span><span class="v">v1.0</span></div>
        <div class="subhero-meta-item"><span class="k">Issuing Authority</span><span class="v">VP — Data Protection</span></div>
        <div class="subhero-meta-item"><span class="k">Approval</span><span class="v">Tarique Ahmad</span></div>
        <div class="subhero-meta-item"><span class="k">Issue Date</span><span class="v">Q1 2026</span></div>
        <div class="subhero-meta-item"><span class="k">Companion</span><span class="v">VTX-PRIV-CRN-001</span></div>
      </aside>
    </div>
  </div>
</section>

<!-- ============ COMPLIANCE STATEMENT CARD ============ -->
<section class="statement">
  <div class="container">
    <div class="statement-card reveal">
      <div class="statement-tag">Statement of Conformity</div>
      <h2>The Industries BU operates in conformance with the <em>Saudi PDPL</em>.</h2>
      <p>
        The Veltrixair Industries Business Unit operates in conformance with the Saudi <strong>Personal Data Protection Law</strong> issued under Royal Decree No. M/19, its <strong>Implementing Regulations</strong> issued by the Saudi Data and Artificial Intelligence Authority (SDAIA), and supplementary regulatory guidance issued by SDAIA from time to time. This document is the formal compliance statement of the BU, issued under the authority of the VP — Data Protection function.
      </p>
      <p>
        Personal data within the BU is processed only on a documented lawful basis under PDPL Article 5, retained no longer than the period documented in Section 09 below, transferred outside the Kingdom only under PDPL Article 29, and subject to the data subject rights set out in PDPL Article 4. Where this statement and the consumer-facing Privacy Notice differ in scope or detail, the Privacy Notice prevails for the substantive transparency obligation owed to data subjects; this document is the <strong>structural compliance reference</strong>.
      </p>
      <p>
        The statement is reviewed annually and on every material change to processing activities. The version reference at the top of this document is incremented on each revision. The change log is maintained internally and made available on legitimate request.
      </p>

      <div class="statement-signoff">
        <div class="statement-mono">TA</div>
        <div class="statement-signoff-text">
          <strong>Tarique Ahmad</strong>
          <span>VP — Data Protection &amp; InfoSec Advisory · Riyadh, KSA</span>
        </div>
      </div>

      <div class="statement-meta">
        <div class="statement-meta-item">
          <span class="statement-meta-key">Reference</span>
          <span class="statement-meta-val">VTX-PDPL-001</span>
        </div>
        <div class="statement-meta-item">
          <span class="statement-meta-key">Version</span>
          <span class="statement-meta-val">v1.0 · Q1 2026</span>
        </div>
        <div class="statement-meta-item">
          <span class="statement-meta-key">Review Cycle</span>
          <span class="statement-meta-val">Annual + on change</span>
        </div>
      </div>
    </div>
  </div>
</section>

<!-- ============ ARTICLE REFERENCE STRIP ============ -->
<section class="articles">
  <div class="container">
    <div class="section-head reveal" style="margin-bottom:36px">
      <div>
        <span class="eyebrow">PDPL Articles at a Glance</span>
        <h2 style="font-size:clamp(26px,3.4vw,40px);">Four articles. <em>The structural anchors.</em></h2>
      </div>
      <p>
        Four PDPL articles do most of the structural work in this document — Article 4 establishes data subject rights, Article 5 specifies lawful bases, Article 6 governs sensitive data, and Article 14 sets the transparency obligation. Each is unpacked in the sections that follow.
      </p>
    </div>

    <div class="articles-grid reveal">
      <div class="article-ref">
        <div class="article-ref-num">04<small></small></div>
        <div class="article-ref-tag">PDPL Art. 04</div>
        <h4>Data Subject Rights</h4>
        <p>Eight rights granted to individuals — access, correction, erasure, restriction, object, portability, withdraw consent, be informed. 30-day response window.</p>
      </div>
      <div class="article-ref">
        <div class="article-ref-num">05<small></small></div>
        <div class="article-ref-tag">PDPL Art. 05</div>
        <h4>Lawful Basis</h4>
        <p>Permitted bases for processing personal data — consent, contractual necessity, legal obligation, legitimate interests, vital interests, and prescribed purposes.</p>
      </div>
      <div class="article-ref">
        <div class="article-ref-num">06<small></small></div>
        <div class="article-ref-tag">PDPL Art. 06</div>
        <h4>Sensitive Data</h4>
        <p>Special category data — health, biometric, ethnic origin, religious belief, political opinion, criminal record. Explicit consent required for processing.</p>
      </div>
      <div class="article-ref">
        <div class="article-ref-num">14<small></small></div>
        <div class="article-ref-tag">PDPL Art. 14</div>
        <h4>Transparency Obligation</h4>
        <p>Requirement to inform data subjects at point of collection of identity, purpose, basis, recipients, retention, rights, complaint route. Layered notices below.</p>
      </div>
    </div>
  </div>
</section>

<!-- ============ MAIN PDPL CONTENT ============ -->
<section class="pdpl-layout">
  <div class="container">
    <div class="pdpl-grid">
      <!-- TOC Sidebar -->
      <aside class="pdpl-toc reveal">
        <div class="pdpl-toc-eyebrow">Contents</div>
        <h4>Twelve sections, <em>article-aligned</em>.</h4>
        <ol>
          <li><a href="#s1">Data controller &amp; DPO</a></li>
          <li><a href="#s2">Regulatory framework</a></li>
          <li><a href="#s3">Lawful basis map</a></li>
          <li><a href="#s4">Sensitive data (Art 6)</a></li>
          <li><a href="#s5">Transparency (Art 14)</a></li>
          <li><a href="#s6">Layered notice — point of collection</a></li>
          <li><a href="#s7">Data subject rights workflow</a></li>
          <li><a href="#s8">Cross-border transfers (Art 29)</a></li>
          <li><a href="#s9">Retention schedule (Art 18)</a></li>
          <li><a href="#s10">Breach response framework</a></li>
          <li><a href="#s11">Programme governance</a></li>
          <li><a href="#s12">Document control</a></li>
        </ol>
      </aside>

      <!-- Main content -->
      <div class="pdpl-content">

        <!-- Section 1 -->
        <div class="pdpl-section" id="s1">
          <div class="pdpl-section-tag">Section 01 / Identity</div>
          <h2>Data controller &amp; <em>DPO function</em>.</h2>
          <p>
            The <strong>Data Controller</strong> for personal data processed in connection with the Industries BU is Veltrixair, headquartered in Riyadh, Kingdom of Saudi Arabia. The Controller determines the purposes and means of processing for all activities described in this notice and in the companion <a href="privacy.html">Privacy Notice</a>.
          </p>
          <p>
            Veltrixair has designated the <strong>VP — Data Protection &amp; InfoSec Advisory</strong> function (held by Tarique Ahmad in his concurrent capacity as Chairman &amp; CFO) as the body discharging the duties of a Data Protection Officer. The function reports directly to the Chairman, outside the commercial chain — preserving independence in the handling of data subject rights, breach assessments, and refusal decisions.
          </p>
          <div class="pdpl-article-callout">
            <div class="pdpl-article-callout-tag">Operational Note</div>
            <p>The DPO function is contactable at <strong>privacy@veltrixair.com</strong> for data subject rights requests, regulator correspondence, and any matter falling within Articles 4 and 14. Substantive correspondence is reviewed by the function personally; routine administrative correspondence may be delegated.</p>
          </div>
        </div>

        <!-- Section 2 -->
        <div class="pdpl-section" id="s2">
          <div class="pdpl-section-tag">Section 02 / Framework</div>
          <h2>Regulatory <em>framework stack</em>.</h2>
          <p>
            The BU operates under a stack of intersecting Saudi regulatory instruments. PDPL is the primary instrument; the others either implement it, cross-reference it, or impose adjacent obligations on the same operational data flows.
          </p>
          <ul>
            <li><strong>PDPL — Personal Data Protection Law</strong> · Royal Decree No. M/19. The primary instrument.</li>
            <li><strong>PDPL Implementing Regulations</strong> · issued by SDAIA. Operational specifics on consent, retention, breach notification, cross-border transfers.</li>
            <li><strong>SDAIA Guidance Notes</strong> · supplementary regulatory guidance issued from time to time on specific PDPL matters.</li>
            <li><strong>ZATCA Fatoora Phase 2</strong> · e-invoicing regulations, governing the financial data category.</li>
            <li><strong>Saudi Labour Law</strong> · workforce records, end-of-service gratuity, and employment data retention obligations.</li>
            <li><strong>HCIS site access protocols</strong> · access logs and permit-to-work records on petrochemical complex sites.</li>
            <li><strong>NCA Essential Cybersecurity Controls (ECC)</strong> · adopted as the supplementary security control framework over personal data.</li>
            <li><strong>ISO/IEC 27001</strong> · adopted as a best-practice baseline for the information security management system supporting personal data processing.</li>
          </ul>
          <p>
            Where instruments intersect — for example, where PDPL retention principles meet ZATCA's mandatory record-retention period — the BU resolves the intersection by applying the longer mandatory retention plus PDPL's purpose-limitation principle to access controls. Records are kept for the regulatory minimum but are accessible only for the original processing purpose.
          </p>
        </div>

        <!-- Section 3 -->
        <div class="pdpl-section" id="s3">
          <div class="pdpl-section-tag">Section 03 / Article 5</div>
          <h2>Lawful basis <em>map</em>.</h2>
          <p>
            PDPL Article 5 sets out the lawful bases on which personal data may be processed. The map below assigns each processing activity within the BU to its lawful basis. No activity is conducted without an identified, documented basis.
          </p>

          <div class="basis-map">
            <div class="basis-row header">
              <div>Processing Activity</div>
              <div>Lawful Basis</div>
              <div>Notes</div>
            </div>
            <div class="basis-row">
              <div class="basis-activity">Quote &amp; <em>enquiry processing</em></div>
              <div><span class="basis-pill contract">Contractual</span></div>
              <div class="basis-notes">Pre-contractual steps under Article 5 — necessary to respond to the data subject's request for a quote.</div>
            </div>
            <div class="basis-row">
              <div class="basis-activity">Engagement <em>delivery</em></div>
              <div><span class="basis-pill contract">Contractual</span></div>
              <div class="basis-notes">AMC contracts, project delivery, site visit coordination — necessary for performance of the contract with the client.</div>
            </div>
            <div class="basis-row">
              <div class="basis-activity">Inspection <em>certificates</em></div>
              <div><span class="basis-pill legal">Legal Obligation</span></div>
              <div class="basis-notes">SASO inspection certificate retention requirements; ISO 9927 thorough examination records.</div>
            </div>
            <div class="basis-row">
              <div class="basis-activity">Workforce <em>records</em></div>
              <div><span class="basis-pill legal">Legal Obligation</span></div>
              <div class="basis-notes">Saudi Labour Law payroll, Iqama, end-of-service gratuity audit defence, GOSI obligations.</div>
            </div>
            <div class="basis-row">
              <div class="basis-activity">Site access <em>logs</em></div>
              <div><span class="basis-pill legitimate">Legitimate Int.</span></div>
              <div class="basis-notes">HCIS-mandated where applicable; otherwise legitimate interest in HSE, with balancing test documented.</div>
            </div>
            <div class="basis-row">
              <div class="basis-activity">ZATCA <em>e-invoicing</em></div>
              <div><span class="basis-pill legal">Legal Obligation</span></div>
              <div class="basis-notes">Fatoora Phase 2 e-invoicing requirements. Retention per ZATCA regulatory minimum.</div>
            </div>
            <div class="basis-row">
              <div class="basis-activity">Newsletter <em>subscriptions</em></div>
              <div><span class="basis-pill consent">Consent</span></div>
              <div class="basis-notes">Article 5 consent — granular, freely given, withdrawable. One-click unsubscribe in every issue.</div>
            </div>
            <div class="basis-row">
              <div class="basis-activity">HSE incident <em>processing</em></div>
              <div><span class="basis-pill vital">Vital Interest</span></div>
              <div class="basis-notes">Where processing health information may be necessary to protect life. Narrow application; documented per incident.</div>
            </div>
            <div class="basis-row">
              <div class="basis-activity">Web <em>analytics (pseudonymised)</em></div>
              <div><span class="basis-pill consent">Consent</span></div>
              <div class="basis-notes">Cookie consent banner. Pseudonymised IP, browser, referrer; never tied to identifiable individuals.</div>
            </div>
          </div>
        </div>

        <!-- Section 4 -->
        <div class="pdpl-section" id="s4">
          <div class="pdpl-section-tag">Section 04 / Article 6</div>
          <h2>Sensitive data <em>handling</em>.</h2>
          <p>
            PDPL Article 6 imposes elevated requirements on the processing of sensitive personal data — categories including health information, biometric data, racial or ethnic origin, religious belief, political opinion, trade union membership, and criminal record. Processing of sensitive data is permitted only with the data subject's <strong>explicit consent</strong> or under another lawful basis specifically prescribed by the Implementing Regulations.
          </p>
          <p>
            The Industries BU does <strong>not routinely process sensitive personal data</strong>. The BU's standard data flows — quote enquiries, engagement records, site visit imagery, financial records, workforce administration — do not require sensitive data. Where exceptions arise, they are handled under the framework below.
          </p>
          <ul>
            <li><strong>HSE incident health information</strong> · Where a workplace incident or near-miss requires processing of health-related information, the data is collected on the explicit basis of vital interests under PDPL Article 5, retained under elevated controls (encrypted, role-restricted access), and is the subject of a documented incident-specific processing record.</li>
            <li><strong>CCHI medical insurance administration</strong> · Workforce health insurance administration is handled by the CCHI-licensed insurer as a separate Controller under their own Article 6 basis. Veltrixair acts only as a transmission point for enrolment data.</li>
            <li><strong>Biometric site access</strong> · Where a client site (Aramco, SABIC, HCIS-regulated complex) operates biometric access, the client is the Controller for that processing. Veltrixair's role is limited to facilitating its workforce's enrolment under the client's framework.</li>
          </ul>
          <p>
            The other categories of sensitive data identified in Article 6 — ethnic origin, religious belief, political opinion, trade union membership, criminal record — are <strong>not processed</strong> by the Industries BU under any circumstance.
          </p>
        </div>

        <!-- Section 5 -->
        <div class="pdpl-section" id="s5">
          <div class="pdpl-section-tag">Section 05 / Article 14</div>
          <h2>Transparency <em>obligation</em>.</h2>
          <p>
            PDPL Article 14 imposes a transparency obligation on Controllers — at the point of collection, data subjects must be informed of the Controller's identity, the purposes of processing, the lawful basis, the categories of recipients, the retention period, the rights available to them, and the route to lodge a complaint.
          </p>
          <p>
            Veltrixair fulfils Article 14 through a layered approach. The structured legal view sits in this document. The readable, consumer-facing view sits in the <a href="privacy.html">Privacy Notice</a>. The just-in-time view appears at every collection point — short-form notices alongside each form, alongside email confirmations on submission, and alongside verbal notice at site visits where imagery is captured.
          </p>
          <div class="pdpl-article-callout">
            <div class="pdpl-article-callout-tag">Layered Notice Architecture</div>
            <p>The three layers operate together: this document and the Privacy Notice are <strong>persistent</strong> (linked from every page footer); layered notices are <strong>contextual</strong> (presented at collection); confirmations are <strong>transactional</strong> (sent on submission). Each layer cross-references the others, and each provides enough information to discharge Article 14 standalone.</p>
          </div>
        </div>

        <!-- Section 6 -->
        <div class="pdpl-section" id="s6">
          <div class="pdpl-section-tag">Section 06 / Layered Notice</div>
          <h2>Layered notice — <em>point of collection</em>.</h2>
          <p>
            The cards below reproduce, in compact form, the just-in-time notice provided to a data subject at the point of submitting each major form. Each card constitutes a standalone Article 14 notice — the data subject can act on it without reading the full Privacy Notice, though the link to the full notice is always provided.
          </p>

          <div class="layered-grid">
            <div class="layered-card">
              <div class="layered-tag">Quote Form · VTX-RFQ</div>
              <h5>Request a <em>quote</em></h5>
              <div class="layered-rows">
                <div class="layered-row"><div class="layered-key">Controller</div><div class="layered-value"><strong>Veltrixair</strong>, Riyadh KSA</div></div>
                <div class="layered-row"><div class="layered-key">Purpose</div><div class="layered-value">Process your enquiry, prepare a quote, route to the assigned engineering lead.</div></div>
                <div class="layered-row"><div class="layered-key">Basis</div><div class="layered-value">Contractual necessity (PDPL Art 5).</div></div>
                <div class="layered-row"><div class="layered-key">Retention</div><div class="layered-value">12 months unless an engagement results, in which case engagement-record retention applies.</div></div>
                <div class="layered-row"><div class="layered-key">Recipients</div><div class="layered-value">Internal engineering &amp; commercial teams; no third parties.</div></div>
                <div class="layered-row"><div class="layered-key">Rights</div><div class="layered-value"><a href="privacy.html#s9">Eight rights under PDPL Art 4</a></div></div>
                <div class="layered-row"><div class="layered-key">DPO</div><div class="layered-value"><strong>privacy@veltrixair.com</strong></div></div>
              </div>
            </div>

            <div class="layered-card">
              <div class="layered-tag">Site Visit Form · VTX-VST</div>
              <h5>Request a <em>site visit</em></h5>
              <div class="layered-rows">
                <div class="layered-row"><div class="layered-key">Controller</div><div class="layered-value"><strong>Veltrixair</strong>, Riyadh KSA</div></div>
                <div class="layered-row"><div class="layered-key">Purpose</div><div class="layered-value">Co-ordinate the site visit, schedule the engineer, prepare the assessment.</div></div>
                <div class="layered-row"><div class="layered-key">Basis</div><div class="layered-value">Contractual necessity (PDPL Art 5).</div></div>
                <div class="layered-row"><div class="layered-key">Retention</div><div class="layered-value">12 months for the visit record; site imagery retained 5+ years for asset history.</div></div>
                <div class="layered-row"><div class="layered-key">Recipients</div><div class="layered-value">Internal engineering team; client site as required for access coordination.</div></div>
                <div class="layered-row"><div class="layered-key">Rights</div><div class="layered-value"><a href="privacy.html#s9">Eight rights under PDPL Art 4</a></div></div>
                <div class="layered-row"><div class="layered-key">DPO</div><div class="layered-value"><strong>privacy@veltrixair.com</strong></div></div>
              </div>
            </div>

            <div class="layered-card">
              <div class="layered-tag">Careers Form · VTX-HR</div>
              <h5>Career <em>application</em></h5>
              <div class="layered-rows">
                <div class="layered-row"><div class="layered-key">Controller</div><div class="layered-value"><strong>Veltrixair</strong>, Riyadh KSA</div></div>
                <div class="layered-row"><div class="layered-key">Purpose</div><div class="layered-value">Assess the application, route to the recruitment lead, maintain a candidate pipeline.</div></div>
                <div class="layered-row"><div class="layered-key">Basis</div><div class="layered-value">Pre-contractual / consent (PDPL Art 5).</div></div>
                <div class="layered-row"><div class="layered-key">Retention</div><div class="layered-value">12 months for unsuccessful or pipeline candidates; converted on hire to workforce records.</div></div>
                <div class="layered-row"><div class="layered-key">Recipients</div><div class="layered-value">Internal HR team and the hiring manager for the relevant track.</div></div>
                <div class="layered-row"><div class="layered-key">Rights</div><div class="layered-value"><a href="privacy.html#s9">Eight rights under PDPL Art 4</a></div></div>
                <div class="layered-row"><div class="layered-key">DPO</div><div class="layered-value"><strong>privacy@veltrixair.com</strong></div></div>
              </div>
            </div>

            <div class="layered-card">
              <div class="layered-tag">Newsletter · Quarterly</div>
              <h5>Newsletter <em>subscription</em></h5>
              <div class="layered-rows">
                <div class="layered-row"><div class="layered-key">Controller</div><div class="layered-value"><strong>Veltrixair</strong>, Riyadh KSA</div></div>
                <div class="layered-row"><div class="layered-key">Purpose</div><div class="layered-value">Send the quarterly newsletter (max four emails per year). Nothing else.</div></div>
                <div class="layered-row"><div class="layered-key">Basis</div><div class="layered-value">Consent (PDPL Art 5) — granular, freely given, withdrawable.</div></div>
                <div class="layered-row"><div class="layered-key">Retention</div><div class="layered-value">Until you unsubscribe. One-click unsubscribe in every issue.</div></div>
                <div class="layered-row"><div class="layered-key">Recipients</div><div class="layered-value">Email service provider only — bound by data processing agreement.</div></div>
                <div class="layered-row"><div class="layered-key">Rights</div><div class="layered-value"><a href="privacy.html#s9">Eight rights under PDPL Art 4</a></div></div>
                <div class="layered-row"><div class="layered-key">DPO</div><div class="layered-value"><strong>privacy@veltrixair.com</strong></div></div>
              </div>
            </div>
          </div>

          <div class="pdpl-article-callout">
            <div class="pdpl-article-callout-tag">Site visit imagery — verbal notice</div>
            <p>Where personal data is captured on site (photographs of asset condition, occasional video of operational faults), notice is given <strong>verbally</strong> at the start of the site visit by the lead engineer, and confirmed in writing in the engagement record. Workforce or third parties incidentally captured are redacted before any external use of the imagery.</p>
          </div>
        </div>

        <!-- Section 7 -->
        <div class="pdpl-section" id="s7">
          <div class="pdpl-section-tag">Section 07 / Article 4</div>
          <h2>Data subject rights <em>workflow</em>.</h2>
          <p>
            PDPL Article 4 grants data subjects eight rights over the processing of their personal data. The Privacy Notice describes the rights in consumer-facing form. This section documents the <strong>internal workflow</strong> the BU follows when a request is received — the operational discipline that makes the rights real rather than aspirational.
          </p>
          <ul>
            <li><strong>T+5 working days · Acknowledgement.</strong> Receipt of the request is acknowledged with a reference number routed to the requesting data subject. Initial routing to the DPO function is automatic.</li>
            <li><strong>T+12 days · Identity verification.</strong> Where the request relates to specific personal data, the requester's identity is verified through proportionate means (existing relationship reference, ID document, secondary contact channel).</li>
            <li><strong>T+30 days · Substantive response.</strong> Per Article 4, substantive response is delivered within thirty days of verified receipt. Complex requests may invoke a documented extension under the Implementing Regulations, with notification to the requester.</li>
            <li><strong>Refusal grounds.</strong> Where a request is refused — for example, retention obligations under Saudi Labour Law preventing erasure — the refusal is documented with reference to the lawful basis. The DPO function reviews refusals before issue.</li>
            <li><strong>External escalation.</strong> Every response includes the route to escalate to SDAIA as the Competent Authority, where the requester is dissatisfied with the BU's response.</li>
          </ul>
          <p>
            Requests are received at <a href="mailto:privacy@veltrixair.com">privacy@veltrixair.com</a>. Standard requests are processed without charge; manifestly unfounded or excessive requests may attract a reasonable fee per the Implementing Regulations.
          </p>
        </div>

        <!-- Section 8 -->
        <div class="pdpl-section" id="s8">
          <div class="pdpl-section-tag">Section 08 / Article 29</div>
          <h2>Cross-border <em>transfers</em>.</h2>
          <p>
            PDPL Article 29 and the Implementing Regulations govern transfers of personal data outside the Kingdom. The BU's preferred posture is <strong>data residency in-Kingdom</strong>: KSA-region cloud infrastructure for cloud workloads, in-Kingdom servers for on-premise systems, and in-Kingdom processing for the workflows that handle personal data.
          </p>
          <p>
            Where transfer outside the Kingdom is required — for example, OEM technical support routing through a vendor's European service desk, or cloud workload spillover where KSA-region capacity is unavailable — the transfer is governed by a documented Transfer Impact Assessment maintained by the DPO function.
          </p>
          <ul>
            <li><strong>Lawful basis.</strong> Each transfer is mapped to a permitted basis under Article 29 — adequacy where SDAIA-recognised, contractual necessity for engagement-critical transfers, or explicit consent for non-essential transfers.</li>
            <li><strong>Recipient assessment.</strong> Recipient jurisdiction's data protection regime is assessed. Where adequacy is not established, additional contractual safeguards are imposed via DPA.</li>
            <li><strong>Technical safeguards.</strong> Transit encryption (TLS), at-rest encryption (AES-256), access controls (role-based), audit logging (centralised). Personal data in transit is never sent unencrypted.</li>
            <li><strong>India operations bilateral.</strong> Veltrixair operations in India support the Industries BU's back-office functions. Transfers India-bound are governed by both PDPL Art 29 and the India Digital Personal Data Protection Act 2023, with the bilateral DPA framework documented and reviewed annually.</li>
          </ul>
          <p>
            Onward transfers from a recipient outside the Kingdom — that is, a transfer from the Kingdom to country A and onward to country B — require additional approval under the BU's transfer governance and are not permitted by default.
          </p>
        </div>

        <!-- Section 9 -->
        <div class="pdpl-section" id="s9">
          <div class="pdpl-section-tag">Section 09 / Article 18</div>
          <h2>Retention <em>schedule</em>.</h2>
          <p>
            PDPL Article 18 establishes the retention principle — personal data is retained no longer than is necessary for the purpose collected. The BU's published retention schedule sits in Section 06 of the <a href="privacy.html#s6">Privacy Notice</a> and is reproduced there in full. This section documents the <strong>operational discipline</strong> behind the schedule.
          </p>
          <ul>
            <li><strong>Quarterly retention review.</strong> The DPO function reviews the retention schedule quarterly. Records past their retention period are flagged for the responsible function (HR for workforce, Finance for ZATCA, BU Operations for engagement records) for action.</li>
            <li><strong>Documented destruction.</strong> Records reaching end-of-retention are destroyed via documented destruction workflows. Destruction certificates are retained for audit trail purposes; the certificates themselves are not personal data.</li>
            <li><strong>Anonymisation alternative.</strong> Where data has continued analytical value but no continuing personal-data purpose, irreversible anonymisation is preferred over deletion. Anonymised aggregates are retained outside the personal-data control regime.</li>
            <li><strong>Statutory minimums prevail.</strong> Where Saudi statutory law mandates a minimum retention period (Saudi Labour Law for workforce, ZATCA for invoicing, SASO for inspection certificates), the statutory minimum prevails over the BU's operational preference for shorter retention.</li>
          </ul>
        </div>

        <!-- Section 10 -->
        <div class="pdpl-section" id="s10">
          <div class="pdpl-section-tag">Section 10 / Breach Response</div>
          <h2>Breach response <em>framework</em>.</h2>
          <p>
            The PDPL Implementing Regulations require notification to SDAIA within 72 hours of becoming aware of a personal data breach that is likely to cause harm to data subjects. The BU's internal breach response protocol exists to detect breaches early, contain them quickly, assess them rigorously, and notify on time.
          </p>

          <div class="breach-timeline breach-timeline--no-outer-border">
            <div class="breach-timeline-list">
              <div class="breach-step">
                <div class="breach-step-marker">T+0 hr</div>
                <h6>Detection &amp; <em>internal notification</em></h6>
                <p>Detection by any source — internal monitoring, employee report, vendor notification, regulator inquiry. CISO and DPO function notified within one hour.</p>
              </div>
              <div class="breach-step">
                <div class="breach-step-marker">T+1 hr</div>
                <h6>Initial <em>classification</em></h6>
                <p>Preliminary assessment of severity, scope, and the lawful processing affected. Triage decision: contained incident vs reportable breach.</p>
              </div>
              <div class="breach-step">
                <div class="breach-step-marker">T+4 hr</div>
                <h6>Containment <em>actions</em></h6>
                <p>Containment measures applied — credential rotation, system isolation, access revocation, log preservation. Preliminary incident report logged.</p>
              </div>
              <div class="breach-step">
                <div class="breach-step-marker">T+24 hr</div>
                <h6>Severity <em>assessment finalised</em></h6>
                <p>Severity assessment finalised; data subjects affected identified and counted; notification threshold under the IR evaluated; communications plan drafted.</p>
              </div>
              <div class="breach-step">
                <div class="breach-step-marker">T+72 hr</div>
                <h6>SDAIA <em>notification</em></h6>
                <p>Where the breach meets the notification threshold, SDAIA is notified within the 72-hour window per the Implementing Regulations. Notification is comprehensive — nature, scope, mitigation, contact.</p>
              </div>
              <div class="breach-step">
                <div class="breach-step-marker">T+30 days</div>
                <h6>Affected data subject <em>notification</em></h6>
                <p>Where individual notification is required, affected data subjects are notified directly with a description of the breach, the data affected, the remedial actions taken, and their rights.</p>
              </div>
              <div class="breach-step">
                <div class="breach-step-marker">+14 days</div>
                <h6>Post-incident <em>review</em></h6>
                <p>Within 14 days of full resolution, the DPO function leads a documented post-incident review — root cause, control gaps, remediation actions, lessons learned, and updates to this notice if material.</p>
              </div>
            </div>
          </div>
        </div>

        <!-- Section 11 -->
        <div class="pdpl-section" id="s11">
          <div class="pdpl-section-tag">Section 11 / Programme</div>
          <h2>Programme <em>governance</em>.</h2>
          <p>
            A privacy programme that exists only on paper is not in conformance with PDPL. The BU's programme is structured around six operational governance disciplines — each with documented cadence, ownership, and outputs.
          </p>

          <div class="governance-grid">
            <div class="governance-card">
              <div class="governance-num">i</div>
              <h5>Privacy Impact <em>Assessments</em></h5>
              <p>Annual review of existing processing activities. PIA on every new processing activity before go-live. Outputs are version-controlled documents in the BU's governance library.</p>
            </div>
            <div class="governance-card">
              <div class="governance-num">ii</div>
              <h5>Internal <em>audit cadence</em></h5>
              <p>Quarterly internal audit of the BU's PDPL conformity, conducted by the Privacy Advisory practice acting as second-line. Findings are tracked to closure.</p>
            </div>
            <div class="governance-card">
              <div class="governance-num">iii</div>
              <h5>Workforce <em>training</em></h5>
              <p>Mandatory PDPL training on hire; annual refresh thereafter. Completion is tracked at individual level. Engineers handling site imagery receive additional contextual training.</p>
            </div>
            <div class="governance-card">
              <div class="governance-num">iv</div>
              <h5>Vendor <em>DPAs</em></h5>
              <p>Every processor handling personal data on the BU's behalf is bound by a Data Processing Agreement. DPAs are reviewed annually; new vendors are onboarded only with DPA in place.</p>
            </div>
            <div class="governance-card">
              <div class="governance-num">v</div>
              <h5>DPO <em>independence</em></h5>
              <p>The DPO function reports directly to the Chairman, outside the commercial chain. Refusals of data subject rights requests are reviewed by the function before issue. Independence preserved structurally.</p>
            </div>
            <div class="governance-card">
              <div class="governance-num">vi</div>
              <h5>Continuous <em>improvement</em></h5>
              <p>Material findings from audits or incidents trigger review of this notice and the Privacy Notice. Material updates are communicated; minor corrections are tracked in the change log.</p>
            </div>
          </div>
        </div>

        <!-- Section 12 -->
        <div class="pdpl-section" id="s12">
          <div class="pdpl-section-tag">Section 12 / Document Control</div>
          <h2>Document control &amp; <em>updates</em>.</h2>
          <p>
            This document is version-controlled. Material changes — to processing activities, to the regulatory framework, to the lawful basis map, to the breach response framework — trigger a new version. The version reference at the top of this document is incremented; a change log is maintained internally and made available on legitimate request.
          </p>

          <div class="doc-control">
            <h4>Document <em>control register</em></h4>
            <div class="doc-control-row">
              <div class="doc-control-key">Reference</div>
              <div class="doc-control-value"><strong>VTX-PDPL-001</strong></div>
            </div>
            <div class="doc-control-row">
              <div class="doc-control-key">Version</div>
              <div class="doc-control-value"><strong>v1.0</strong> · Q1 2026</div>
            </div>
            <div class="doc-control-row">
              <div class="doc-control-key">Issue date</div>
              <div class="doc-control-value">Q1 2026</div>
            </div>
            <div class="doc-control-row">
              <div class="doc-control-key">Issuing authority</div>
              <div class="doc-control-value">VP — Data Protection &amp; InfoSec Advisory</div>
            </div>
            <div class="doc-control-row">
              <div class="doc-control-key">Approval</div>
              <div class="doc-control-value">Tarique Ahmad, Chairman &amp; CFO + VP DP</div>
            </div>
            <div class="doc-control-row">
              <div class="doc-control-key">Review cycle</div>
              <div class="doc-control-value"><strong>Annual</strong> + on material change</div>
            </div>
            <div class="doc-control-row">
              <div class="doc-control-key">Companion doc</div>
              <div class="doc-control-value"><a href="privacy.html">VTX-PRIV-CRN-001 — Privacy Notice</a></div>
            </div>
            <div class="doc-control-row">
              <div class="doc-control-key">Languages</div>
              <div class="doc-control-value">English (authoritative) · Arabic available on request</div>
            </div>
            <div class="doc-control-row">
              <div class="doc-control-key">Change log</div>
              <div class="doc-control-value">Maintained internally · available on legitimate request to the DPO function</div>
            </div>
          </div>

          <p>
            Where Arabic and English versions of the document differ, the English version prevails as the authoritative text in line with the BU's operating language for governance documents. Translation discrepancies should be reported to the DPO function for correction.
          </p>
        </div>

      </div>
    </div>
  </div>
</section>

<!-- ============ RELATED ============ -->
<section class="related">
  <div class="container">
    <div class="section-head reveal">
      <div>
        <span class="eyebrow">Continue Exploring</span>
        <h2>Related <em>company pages</em>.</h2>
      </div>
      <p>
        From the PDPL Notice, visitors typically continue to the consumer-facing Privacy Notice, the Leadership page (where the VP — Data Protection function sits), or to the engagement intake when ready to engage on a basis covered by this notice.
      </p>
    </div>

    <div class="related-grid reveal">
      <a href="privacy.html" class="rel">
        <div class="rel-num">Companion</div>
        <h5>Privacy Notice</h5>
        <p>The consumer-facing companion to this document — what we collect, why, how long we keep it, who we share with, and how to exercise your rights.</p>
      </a>
      <a href="leadership.html" class="rel">
        <div class="rel-num">Leadership</div>
        <h5>Leadership Structure</h5>
        <p>Founders, C-Suite framework — including the VP — Data Protection &amp; InfoSec Advisory function accountable for this statement.</p>
      </a>
      <a href="about.html" class="rel">
        <div class="rel-num">About</div>
        <h5>About Veltrixair</h5>
        <p>The tri-vertical enterprise. Industries, IT Products &amp; Services, Data Privacy Advisory — operating across KSA, GCC and India.</p>
      </a>
    </div>
  </div>
</section>

<!-- ============ TOC SMOOTH SCROLL ============ -->
<script>
(function(){
  document.querySelectorAll('.pdpl-toc a').forEach(link => {
    link.addEventListener('click', function(e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
  });
})();
</script>

<!-- ============ FOOTER ============ -->
<footer class="footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="#" class="logo">
          <div class="logo-mark">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M2 4H18M4 4V16H16V4M4 8H16M9 12L11 12" stroke="white" stroke-width="1.5"/>
            </svg>
          </div>
          <div class="logo-text">
            <div class="logo-name">Veltrixair</div>
            <div class="logo-bu">Industries</div>
          </div>
        </a>
        <p>
          A tri-vertical GCC enterprise headquartered in Riyadh — delivering Industries, IT Products & Services and Data Privacy Advisory across the Kingdom of Saudi Arabia, the GCC and India.
        </p>
      </div>

      <div>
        <h6>Crane Services</h6>
        <ul>
          <li><a href="installation.html">Installation & Commissioning</a></li>
          <li><a href="self-standing.html">Self-Standing Structures</a></li>
          <li><a href="dismantling.html">Dismantling & Decommissioning</a></li>
          <li><a href="removal.html">Site Clearance & Removal</a></li>
          <li><a href="/services/statutory-inspections">Statutory Inspections</a></li>
          <li><a href="emergency.html">24/7 Emergency Service</a></li>
        </ul>
      </div>

      <div>
        <h6>Group</h6>
        <ul>
          <li><a href="about.html">About Veltrixair</a></li>
          <li><a href="#">IT Products & Services</a></li>
          <li><a href="#">Data Privacy Advisory</a></li>
          <li><a href="leadership.html">Leadership</a></li>
          <li><a href="careers.html">Careers</a></li>
          <li><a href="news.html">News & Insights</a></li>
          <li><a href="careers.html">Careers</a></li>
          <li><a href="news.html">News & Insights</a></li>
        </ul>
      </div>

      <div class="footer-contact">
        <h6>Reach the Crane Desk</h6>
        <p><strong>Riyadh Headquarters</strong></p>
        <p>Kingdom of Saudi Arabia</p>
        <p style="margin-top:14px"><strong>Service:</strong> cranes@veltrixair.com</p>
        <p><strong>Sales:</strong> sales@veltrixair.com</p>
        <p style="margin-top:14px"><strong>24/7 Desk:</strong> +966 XX XXX XXXX</p>
      </div>
    </div>

    <div class="footer-bottom">
      <span>© 2026 Veltrixair · All rights reserved</span>
      <div>
        <a href="privacy.html">Privacy</a>
        
        <a href="saso-compliance.html">SASO Compliance</a>
      </div>
    </div>
  </div>
</footer>

<script>
// Reveal on scroll
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: '0px 0px -80px 0px' });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// Mobile nav
const tog = document.getElementById('navToggle');
const mob = document.getElementById('mobileMenu');
if(tog){
  tog.addEventListener('click', () => mob.classList.toggle('open'));
  mob.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mob.classList.remove('open')));
}

// Smooth subtle parallax on hero gantry
const gantry = document.querySelector('.hero-gantry');
if(gantry){
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 12;
    const y = (e.clientY / window.innerHeight - 0.5) * 8;
    gantry.style.transform = \`translate(\${x}px, \${y}px)\`;
  });
}
</script>`;

const CLEAN_PDPL_NOTICE_HTML = PDPL_NOTICE_HTML
  // Remove page-local header elements to avoid duplicating global layout.
  .replace(/<div class="top-bar">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>/, "")
  .replace(/<nav class="nav">[\s\S]*?<\/nav>/, "")
  .replace(/<div class="mobile-menu" id="mobileMenu">[\s\S]*?<\/div>/, "")
  // Remove page-local footer and inline legacy scripts.
  .replace(/<footer class="footer">[\s\S]*?<\/footer>/, "")
  .replace(/<script>[\s\S]*?<\/script>/g, "")
  .trim();

function PdplNoticePage() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -80px 0px" });

    document.querySelectorAll(".pdpl-notice-page .reveal").forEach((el) => io.observe(el));

    const gantry = document.querySelector(".pdpl-notice-page .hero-gantry");
    const onMove = (e) => {
      if (!gantry) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 12;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;
      gantry.style.transform = `translate(${x}px, ${y}px)`;
    };

    document.addEventListener("mousemove", onMove);

    return () => {
      io.disconnect();
      document.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>PDPL Notice — Veltrixair Industries BU | Saudi Arabia</title>
        <meta
          name="description"
          content="Veltrixair Industries BU formal PDPL compliance statement."
        />
      </Helmet>
      <main className="pdpl-notice-page" dangerouslySetInnerHTML={{ __html: CLEAN_PDPL_NOTICE_HTML }} />
    </>
  );
}

export default PdplNoticePage;
