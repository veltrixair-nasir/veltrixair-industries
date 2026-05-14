import { useEffect, useRef, useState } from "react";
import "./quote.scss";

function QuotePage() {
  const pageRef = useRef(null);
  const [selectedService, setSelectedService] = useState("");
  const [urgency, setUrgency] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [referenceId, setReferenceId] = useState("VTX-RFQ-2026-XXXX");

  useEffect(() => {
    const root = pageRef.current;
    if (!root) return undefined;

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
    return () => io.disconnect();
  }, []);

  const handleServiceChange = (event) => {
    const value = event.target.value;
    setSelectedService(value);
    if (value === "emergency") setUrgency("emergency");
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const form = event.currentTarget;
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
    setReferenceId(`VTX-RFQ-${year}-${random}`);
    setSubmitted(true);
    setTimeout(() => {
      const thankYou = pageRef.current?.querySelector("#thank-you");
      thankYou?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  };

  const showEmergency = selectedService === "emergency" || urgency === "emergency";

  return (
    <div className="quote-page" ref={pageRef}>


{/*============ SUB-HERO ============*/}
<section className="subhero">
  <div className="container">
    <nav className="breadcrumb">
      <a href="/">Home</a>
      <span className="sep">/</span>
      <a href="/#services">Industries</a>
      <span className="sep">/</span>
      <span className="current">Request a Quote</span>
    </nav>
    <div className="subhero-inner">
      <div>
        <span className="eyebrow">Engagement / Quote Request</span>
        <h1>Tell us your scope, <em>we engineer the offer</em>.</h1>
        <p className="lede">
          Veltrixair's quote process begins with structured scope capture — the more we understand about the asset, the site and the operational context, the more accurate the SAR-denominated proposal that follows. The form below takes 5–10 minutes depending on scope. Service-specific fields appear once the primary engagement is selected, so you only complete the questions that matter to your work.
        </p>
      </div>
      <aside className="subhero-meta">
        <div className="subhero-meta-item"><span className="k">Quote Turnaround</span><span className="v">5 — 10 working days</span></div>
        <div className="subhero-meta-item"><span className="k">Site Visit</span><span className="v">Within 5 working days</span></div>
        <div className="subhero-meta-item"><span className="k">Currency</span><span className="v">SAR-Denominated</span></div>
        <div className="subhero-meta-item"><span className="k">Coverage</span><span className="v">Nationwide KSA</span></div>
        <div className="subhero-meta-item"><span className="k">Languages</span><span className="v">EN / AR / Hindi / Urdu</span></div>
      </aside>
    </div>
  </div>
</section>

{/*============ PROCESS TIMELINE ============*/}
<section className="process" style={{ background: "var(--paper)" }}>
  <div className="container">
    <div className="section-head reveal" style={{ marginBottom: "40px" }}>
      <div>
        <span className="eyebrow">What Happens After You Submit</span>
        <h2 style={{ fontSize: "clamp(28px,3.6vw,44px)" }}>Four steps. <em>Triage to proposal.</em></h2>
      </div>
      <p>
        Veltrixair's quote process is structured rather than reactive. Every submission runs through the same four-stage workflow — triage within hours, technical assignment within a day, on-site review within a week, and a SAR-denominated proposal pack within ten working days.
      </p>
    </div>

    <div className="process-grid reveal">
      <div className="process-step">
        <div className="process-num">i</div>
        <div className="process-tag">Step 01</div>
        <h4>Submission Received</h4>
        <p>Auto-acknowledgment with reference number. Submission routed to the appropriate engineering lead based on service line.</p>
        <div className="process-sla">&lt; 1 hour</div>
      </div>
      <div className="process-step">
        <div className="process-num">ii</div>
        <div className="process-tag">Step 02</div>
        <h4>Technical Triage</h4>
        <p>Senior engineer reviews scope, calls if clarification is needed, confirms next-step approach with you on the call.</p>
        <div className="process-sla">&lt; 24 hours</div>
      </div>
      <div className="process-step">
        <div className="process-num">iii</div>
        <div className="process-tag">Step 03</div>
        <h4>Site Visit / Technical Review</h4>
        <p>On-site engineering assessment, photographic record, asset register reconciliation, scope-of-work confirmation.</p>
        <div className="process-sla">&lt; 5 working days</div>
      </div>
      <div className="process-step">
        <div className="process-num">iv</div>
        <div className="process-tag">Step 04</div>
        <h4>SAR-Denominated Proposal</h4>
        <p>Full technical & commercial pack — methodology, BoQ, pricing, payment terms, SLA appendix, signature block.</p>
        <div className="process-sla">&lt; 10 working days</div>
      </div>
    </div>
  </div>
</section>

{/*============ FORM SECTION ============*/}
<section className="form-section">
  <div className="container">
    <div className="form-layout">
      {/*============ MAIN FORM ============*/}
      <div>
        <form className="quote-form" id="quote-form" autoComplete="on" noValidate onSubmit={handleSubmit}>

          {/*Form content (visible by default)*/}
          <div className="form-content" id="form-content" style={{ display: submitted ? "none" : "block" }}>

            {/*Emergency flag (visible only when emergency selected)*/}
            <div className={`emergency-flag${showEmergency ? " visible" : ""}`} id="emergency-flag">
              <div className="emergency-flag-icon">!</div>
              <div className="emergency-flag-text">
                <strong>Crane down right now?</strong>
                <span>For active production-stop situations, call the 24/7 hotline directly: <a href="tel:+966598872426">+966 598 872 426</a> — manned within 30 seconds, faster than this form.</span>
              </div>
            </div>

            {/*============ SECTION 1: SERVICE ============*/}
            <fieldset>
              <legend>Section 01 / Service Required</legend>
              <h3 className="fieldset-title">What do you need from <em>Veltrixair</em>?</h3>
              <p className="fieldset-intro">Choose the primary service. Service-specific fields will appear in Section 04 once selected. If your engagement spans multiple services, mark the additional ones below.</p>

              <div className="form-row full">
                <div className="field">
                  <label className="field-label" htmlFor="primary-service">Primary Service Line<span className="required">*</span></label>
                  <select id="primary-service" name="primary_service" required value={selectedService} onChange={handleServiceChange}>
                    <option value="">— Select primary service —</option>
                    <option value="installation">01 / Crane Installation & Commissioning</option>
                    <option value="self-standing">02 / Self-Standing Structure Installation</option>
                    <option value="dismantling">03 / Crane Dismantling & Decommissioning</option>
                    <option value="removal">04 / Site Clearance & Structure Removal</option>
                    <option value="inspections">05 / Statutory Inspections & Load Testing</option>
                    <option value="emergency">06 / 24/7 Breakdown Response</option>
                    <option value="multiple">Multiple services / Strategic discussion</option>
                  </select>
                </div>
              </div>

              <div className="form-row full">
                <div className="field">
                  <label className="field-label">Additional Services (if applicable)</label>
                  <div className="checkbox-grid cols-3">
                    <label className="checkbox-item"><input type="checkbox" name="additional[]" value="installation" /><span>Installation</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="additional[]" value="self-standing" /><span>Self-Standing</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="additional[]" value="dismantling" /><span>Dismantling</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="additional[]" value="removal" /><span>Site Removal</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="additional[]" value="inspections" /><span>Inspection / Load Test</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="additional[]" value="emergency" /><span>Emergency Coverage</span></label>
                  </div>
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="urgency">Engagement Urgency<span className="required">*</span></label>
                  <select id="urgency" name="urgency" required value={urgency} onChange={(event) => setUrgency(event.target.value)}>
                    <option value="">— Select urgency —</option>
                    <option value="emergency">Emergency — production stopped</option>
                    <option value="urgent">Urgent — within 7 days</option>
                    <option value="standard">Standard — within 1-3 months</option>
                    <option value="planning">Strategic planning — 3+ months</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="how-heard">How Did You Find Us?</label>
                  <select id="how-heard" name="how_heard">
                    <option value="">— Optional —</option>
                    <option value="search">Web search</option>
                    <option value="referral">Referral / word of mouth</option>
                    <option value="existing-relationship">Existing client / past project</option>
                    <option value="oem-recommendation">OEM recommendation</option>
                    <option value="industry-event">Industry event / exhibition</option>
                    <option value="linkedin">LinkedIn</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </fieldset>

            {/*============ SECTION 2: COMPANY & CONTACT ============*/}
            <fieldset>
              <legend>Section 02 / Company & Contact</legend>
              <h3 className="fieldset-title">Who are <em>we talking to</em>?</h3>
              <p className="fieldset-intro">Veltrixair will respond to a named contact. WhatsApp is the most reliable response channel for KSA business communications outside office hours.</p>

              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="company">Company Name<span className="required">*</span></label>
                  <input type="text" id="company" name="company" required placeholder="e.g. Saudi Manufacturing Co. Ltd" />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="industry">Industry Sector<span className="required">*</span></label>
                  <select id="industry" name="industry" required>
                    <option value="">— Select sector —</option>
                    <option value="oil-gas">Oil & Gas — Upstream</option>
                    <option value="petrochemical">Petrochemical / Refining</option>
                    <option value="steel-metals">Steel & Metals</option>
                    <option value="cement">Cement & Building Materials</option>
                    <option value="power">Power Generation</option>
                    <option value="water">Water & Desalination</option>
                    <option value="manufacturing-heavy">Manufacturing — Heavy</option>
                    <option value="manufacturing-light">Manufacturing — Light / Workshop</option>
                    <option value="ports-logistics">Ports & Logistics</option>
                    <option value="marine">Marine & Shipbuilding</option>
                    <option value="mining">Mining & Quarrying</option>
                    <option value="construction">Construction & EPC</option>
                    <option value="defence">Defence & Aerospace</option>
                    <option value="government">Government / Municipal</option>
                    <option value="other-industry">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="contact-name">Your Name<span className="required">*</span></label>
                  <input type="text" id="contact-name" name="contact_name" required placeholder="Full name" />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="contact-position">Your Position</label>
                  <input type="text" id="contact-position" name="contact_position" placeholder="e.g. Maintenance Manager" />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="contact-email">Business Email<span className="required">*</span></label>
                  <input type="email" id="contact-email" name="contact_email" required placeholder="name@company.com" />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="contact-phone">Mobile (WhatsApp preferred)<span className="required">*</span></label>
                  <input type="tel" id="contact-phone" name="contact_phone" required placeholder="+966 5X XXX XXXX" />
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="existing-client">Existing Veltrixair Client?</label>
                  <select id="existing-client" name="existing_client">
                    <option value="no">No — first engagement</option>
                    <option value="yes-active">Yes — active AMC</option>
                    <option value="yes-past">Yes — past projects</option>
                    <option value="unsure">Unsure</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="contact-preferred">Preferred Contact Method</label>
                  <select id="contact-preferred" name="contact_preferred">
                    <option value="email">Email</option>
                    <option value="phone">Phone call</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="site-visit">Site visit</option>
                    <option value="video-call">Video call (Teams / Zoom)</option>
                  </select>
                </div>
              </div>
            </fieldset>

            {/*============ SECTION 3: SITE & ASSET ============*/}
            <fieldset>
              <legend>Section 03 / Site & Asset Details</legend>
              <h3 className="fieldset-title">Where is the work, <em>and what's the asset</em>?</h3>
              <p className="fieldset-intro">Site location drives response zones and mobilization cost. Asset details — OEM, capacity, age, environment — drive the engineering scope. The more accurate this section, the fewer rounds of clarification before a quote.</p>

              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="site-city">Site City / Region<span className="required">*</span></label>
                  <select id="site-city" name="site_city" required>
                    <option value="">— Select city —</option>
                    <optgroup label="Major Industrial Corridors (Zone 01)">
                      <option value="riyadh">Riyadh</option>
                      <option value="jeddah">Jeddah</option>
                      <option value="mecca">Mecca</option>
                      <option value="medina">Medina</option>
                      <option value="dammam">Dammam</option>
                      <option value="khobar">Al-Khobar</option>
                      <option value="jubail">Jubail</option>
                      <option value="yanbu">Yanbu</option>
                    </optgroup>
                    <optgroup label="Secondary Hubs (Zone 02)">
                      <option value="hofuf">Hofuf / Al-Ahsa</option>
                      <option value="tabuk">Tabuk</option>
                      <option value="hail">Hail</option>
                      <option value="khamis">Khamis Mushayt</option>
                      <option value="abha">Abha</option>
                      <option value="najran">Najran</option>
                      <option value="al-kharj">Al-Kharj</option>
                      <option value="buraidah">Buraidah</option>
                      <option value="taif">Taif</option>
                    </optgroup>
                    <optgroup label="Strategic / Special Project Sites (Zone 04)">
                      <option value="neom">NEOM</option>
                      <option value="qiddiya">Qiddiya</option>
                      <option value="red-sea">Red Sea Project</option>
                      <option value="amaala">AMAALA</option>
                      <option value="diriyah">Diriyah Gate</option>
                    </optgroup>
                    <option value="other-ksa">Other KSA location (Zone 03)</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="site-access">Site Access Regime</label>
                  <select id="site-access" name="site_access">
                    <option value="">— Select if applicable —</option>
                    <option value="standard">Standard industrial site</option>
                    <option value="hcis">HCIS-regulated facility</option>
                    <option value="aramco">Saudi Aramco SAES site</option>
                    <option value="sabic">SABIC industrial city</option>
                    <option value="ma'aden">Ma'aden facility</option>
                    <option value="royal-commission">Royal Commission city (Jubail/Yanbu)</option>
                    <option value="defence">Defence / restricted access</option>
                    <option value="greenfield">Greenfield / construction site</option>
                    <option value="port-marine">Port / marine restricted</option>
                  </select>
                </div>
              </div>

              <div className="form-row row-3">
                <div className="field">
                  <label className="field-label" htmlFor="num-cranes">Number of Cranes</label>
                  <input type="number" id="num-cranes" name="num_cranes" min="1" max="999" placeholder="1" />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="crane-type">Crane Type</label>
                  <select id="crane-type" name="crane_type">
                    <option value="">— Select type —</option>
                    <option value="eot-single">EOT — Single Girder</option>
                    <option value="eot-double">EOT — Double Girder</option>
                    <option value="gantry">Gantry Crane</option>
                    <option value="semi-gantry">Semi-Gantry Crane</option>
                    <option value="jib-wall">Jib Crane — Wall Mounted</option>
                    <option value="jib-pillar">Jib Crane — Pillar Mounted</option>
                    <option value="workshop">Workshop / Light Duty</option>
                    <option value="process">Process Crane (Steel / Foundry / Hot Metal)</option>
                    <option value="self-standing-portal">Self-Standing — Portal Frame</option>
                    <option value="self-standing-aframe">Self-Standing — A-Frame</option>
                    <option value="mobile">Mobile / Truck Crane</option>
                    <option value="tower">Tower Crane</option>
                    <option value="multiple-types">Multiple types / mixed fleet</option>
                    <option value="other-type">Other / Unknown</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="crane-oem">OEM / Brand</label>
                  <select id="crane-oem" name="crane_oem">
                    <option value="">— Select brand —</option>
                    <option value="demag">Demag (Konecranes)</option>
                    <option value="konecranes">Konecranes</option>
                    <option value="stahl">Stahl CraneSystems</option>
                    <option value="abus">ABUS</option>
                    <option value="swf">SWF Krantechnik</option>
                    <option value="verlinde">Verlinde</option>
                    <option value="rm-munck">R&M / Munck</option>
                    <option value="street">Street Crane</option>
                    <option value="liebherr">Liebherr</option>
                    <option value="kone">Kone (legacy)</option>
                    <option value="local-fab">Local fabrication / unbranded</option>
                    <option value="multiple-oem">Multiple OEMs</option>
                    <option value="other-oem">Other</option>
                    <option value="unknown-oem">Unknown</option>
                  </select>
                </div>
              </div>

              <div className="form-row row-3">
                <div className="field">
                  <label className="field-label" htmlFor="crane-swl">SWL Capacity (Tonnes)</label>
                  <input type="text" id="crane-swl" name="crane_swl" placeholder="e.g. 25 or 5+10+20" />
                  <span className="field-help">If multiple cranes, list capacities separated by + or comma.</span>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="crane-year">Year of Manufacture</label>
                  <input type="number" id="crane-year" name="crane_year" min="1950" max="2030" placeholder="e.g. 2008" />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="crane-environment">Operating Environment</label>
                  <select id="crane-environment" name="crane_environment">
                    <option value="">— Select environment —</option>
                    <option value="indoor">Indoor — general industrial</option>
                    <option value="outdoor-covered">Outdoor — covered / canopy</option>
                    <option value="outdoor-exposed">Outdoor — open exposed</option>
                    <option value="marine">Marine / coastal corrosive</option>
                    <option value="hot-metal">Hot metal / foundry</option>
                    <option value="hazardous-area">Hazardous area (ATEX / IECEx)</option>
                    <option value="cleanroom">Cleanroom / pharmaceutical</option>
                    <option value="cold-storage">Cold storage / freezer</option>
                    <option value="dusty">Dusty / cement / silica</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="crane-span">Span / Lift Height</label>
                  <input type="text" id="crane-span" name="crane_span" placeholder="e.g. 25m span × 12m lift" />
                  <span className="field-help">Approximate values are fine — Veltrixair will verify on site.</span>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="duty-class">FEM / ISO Duty Class</label>
                  <select id="duty-class" name="duty_class">
                    <option value="">— Select if known —</option>
                    <option value="fem-1am">FEM 1Am / ISO M3 — Light duty</option>
                    <option value="fem-1bm">FEM 1Bm / ISO M4 — Light-medium</option>
                    <option value="fem-2m">FEM 2m / ISO M5 — Medium duty</option>
                    <option value="fem-3m">FEM 3m / ISO M6 — Heavy duty</option>
                    <option value="fem-4m">FEM 4m / ISO M7 — Very heavy</option>
                    <option value="fem-5m">FEM 5m / ISO M8 — Continuous heavy</option>
                    <option value="unknown-duty">Unknown — to be assessed</option>
                  </select>
                </div>
              </div>
            </fieldset>

            {/*============ SECTION 4: SERVICE-SPECIFIC SCOPE ============*/}
            <fieldset>
              <legend>Section 04 / Scope Detail</legend>
              <h3 className="fieldset-title">Tell us about the <em>specific scope</em>.</h3>
              <p className="fieldset-intro">The fields below appear based on your Section 01 selection — only the questions relevant to your service line. If you selected "Multiple services" or haven't selected yet, this section will adapt once chosen.</p>

              <div id="service-empty" style={{ display: selectedService ? "none" : "block", padding: "24px", background: "rgba(10,37,64,0.04)", textAlign: "center", fontSize: "13.5px", color: "#6B7280", fontStyle: "italic" }}>
                Select a primary service in Section 01 to reveal scope-specific questions.
              </div>

              {/*============ INSTALLATION SCOPE ============*/}
              <div className={`service-specific${selectedService === "installation" ? " active" : ""}`} data-service="installation">
                <div className="service-specific-header">
                  <span className="badge">VTX-CRN-01</span>
                  <h4>Installation Scope</h4>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="install-type">Project Type</label>
                    <select id="install-type" name="install_type">
                      <option value="new-build">New build — first installation</option>
                      <option value="replacement">Replacement of existing crane</option>
                      <option value="expansion">Capacity expansion / additional crane</option>
                      <option value="relocation">Relocation from another site</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="install-structure">Building / Structure Status</label>
                    <select id="install-structure" name="install_structure">
                      <option value="existing-ready">Existing & ready — runway in place</option>
                      <option value="existing-needs-work">Existing — needs runway / structural prep</option>
                      <option value="under-construction">Under construction</option>
                      <option value="self-standing-required">No building — self-standing required</option>
                      <option value="tbd">TBD / engineering input needed</option>
                    </select>
                  </div>
                </div>
                <div className="form-row full">
                  <div className="field">
                    <label className="field-label" htmlFor="install-config">Crane Configuration</label>
                    <div className="checkbox-grid">
                      <label className="checkbox-item"><input type="radio" name="install_config" value="single" /><span>Single crane on runway</span></label>
                      <label className="checkbox-item"><input type="radio" name="install_config" value="multiple-runway" /><span>Multiple cranes / one runway</span></label>
                      <label className="checkbox-item"><input type="radio" name="install_config" value="multiple-bays" /><span>Multiple cranes / multiple bays</span></label>
                      <label className="checkbox-item"><input type="radio" name="install_config" value="tandem" /><span>Tandem / synchronised lifting</span></label>
                    </div>
                  </div>
                </div>
              </div>

              {/*============ SELF-STANDING SCOPE ============*/}
              <div className={`service-specific${selectedService === "self-standing" ? " active" : ""}`} data-service="self-standing">
                <div className="service-specific-header">
                  <span className="badge">VTX-CRN-02</span>
                  <h4>Self-Standing Scope</h4>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="ss-site-type">Site Type</label>
                    <select id="ss-site-type" name="ss_site_type">
                      <option value="greenfield">Greenfield — open site</option>
                      <option value="existing-yard">Existing outdoor yard</option>
                      <option value="inside-building">Inside existing building (host can't bear loads)</option>
                      <option value="port-marine">Port / marine site</option>
                      <option value="phased-construction">Phased construction site</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="ss-geotech">Geotechnical Report Available?</label>
                    <select id="ss-geotech" name="ss_geotech">
                      <option value="yes">Yes — full report</option>
                      <option value="partial">Partial / preliminary data</option>
                      <option value="no">No — Veltrixair to commission</option>
                      <option value="dont-know">Don't know</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="ss-footprint">Available Footprint</label>
                    <input type="text" id="ss-footprint" name="ss_footprint" placeholder="e.g. 30m × 15m" />
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="ss-permanent">Permanent or Relocatable?</label>
                    <select id="ss-permanent" name="ss_permanent">
                      <option value="permanent">Permanent installation</option>
                      <option value="relocatable">Relocatable / modular bolted</option>
                      <option value="tbd">TBD / engineering recommendation</option>
                    </select>
                  </div>
                </div>
              </div>

              {/*============ DISMANTLING SCOPE ============*/}
              <div className={`service-specific${selectedService === "dismantling" ? " active" : ""}`} data-service="dismantling">
                <div className="service-specific-header">
                  <span className="badge">VTX-CRN-03</span>
                  <h4>Dismantling Scope</h4>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="dis-reason">Reason for Dismantling</label>
                    <select id="dis-reason" name="dis_reason">
                      <option value="end-of-life">End-of-life — design life expired</option>
                      <option value="capacity-upgrade">Capacity upgrade — replacing with bigger crane</option>
                      <option value="relocation">Plant relocation — moving the equipment</option>
                      <option value="damage">Damage / structural failure</option>
                      <option value="plant-closure">Full plant decommissioning</option>
                      <option value="modernization-replace">Technology replacement / modernization driver</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="dis-hazmat">Hazmat Suspected?</label>
                    <select id="dis-hazmat" name="dis_hazmat">
                      <option value="known-yes">Yes — known PCBs / asbestos / lead paint</option>
                      <option value="suspected">Suspected — pre-2000 equipment</option>
                      <option value="no">No — recent equipment</option>
                      <option value="unknown">Unknown — to be surveyed</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="dis-disposition">Asset Disposition Preference</label>
                    <select id="dis-disposition" name="dis_disposition">
                      <option value="resale">Resale — refurbished crane market</option>
                      <option value="scrap">Scrap recovery</option>
                      <option value="salvage">Component salvage (motors / gearboxes)</option>
                      <option value="storage">Storage for future relocation</option>
                      <option value="advisory">Advisory — recommend best path</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="dis-docs">Documentation Availability</label>
                    <select id="dis-docs" name="dis_docs">
                      <option value="full">Full — drawings, manuals, modification records</option>
                      <option value="partial">Partial — some drawings available</option>
                      <option value="minimal">Minimal — capacity plate only</option>
                      <option value="none">None — black box</option>
                    </select>
                  </div>
                </div>
              </div>

              {/*============ REMOVAL SCOPE ============*/}
              <div className={`service-specific${selectedService === "removal" ? " active" : ""}`} data-service="removal">
                <div className="service-specific-header">
                  <span className="badge">VTX-CRN-04</span>
                  <h4>Removal & Site Clearance Scope</h4>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="rem-scope">Removal Scope</label>
                    <select id="rem-scope" name="rem_scope">
                      <option value="single">Single structure — one crane + supports</option>
                      <option value="multi-crane">Multi-crane plant decommissioning</option>
                      <option value="full-plant">Full legacy facility clearance</option>
                      <option value="phased">Phased removal during live operations</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="rem-foundation">Foundation Breakout Required?</label>
                    <select id="rem-foundation" name="rem_foundation">
                      <option value="yes-full">Yes — full foundation breakout</option>
                      <option value="partial">Partial — anchor bolts flush only</option>
                      <option value="no">No — leave foundation intact</option>
                      <option value="tbd">TBD / engineering recommendation</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="rem-restoration">Restoration Specification</label>
                    <select id="rem-restoration" name="rem_restoration">
                      <option value="site-flush">Site flush — surface restored, no protrusions</option>
                      <option value="full-spec">Full spec — concrete patched, paving repaired, drainage verified</option>
                      <option value="basic">Basic — debris cleared only</option>
                      <option value="redev-ready">Redevelopment-ready handover</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="rem-live">Live Operations Adjacent?</label>
                    <select id="rem-live" name="rem_live">
                      <option value="no">No — site offline</option>
                      <option value="yes-isolated">Yes — but isolated work envelope possible</option>
                      <option value="yes-active">Yes — adjacent equipment running</option>
                    </select>
                  </div>
                </div>
              </div>

              {/*============ INSPECTIONS SCOPE ============*/}
              <div className={`service-specific${selectedService === "inspections" ? " active" : ""}`} data-service="inspections">
                <div className="service-specific-header">
                  <span className="badge">VTX-CRN-06</span>
                  <h4>Inspection / Load Testing Scope</h4>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="insp-type">Inspection Type</label>
                    <select id="insp-type" name="insp_type">
                      <option value="annual-statutory">Annual Statutory Inspection (SASO)</option>
                      <option value="biennial-thorough">Biennial Thorough Examination (ISO 9927)</option>
                      <option value="load-test">Static & Dynamic Load Test (100% / 125% SWL)</option>
                      <option value="post-incident">Post-Incident Inspection</option>
                      <option value="pre-purchase">Pre-Purchase / Acquisition Inspection</option>
                      <option value="pre-insurance">Pre-Insurance / Pre-Sale</option>
                      <option value="commissioning">Commissioning Load Test (new install)</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="insp-driver">Reason for Engagement</label>
                    <select id="insp-driver" name="insp_driver">
                      <option value="routine-cycle">Routine inspection cycle due</option>
                      <option value="lapsed">Inspection lapsed — compliance gap</option>
                      <option value="incident">Post-incident requirement</option>
                      <option value="acquisition">Equipment acquisition due diligence</option>
                      <option value="insurance">Insurance underwriter requirement</option>
                      <option value="regulator">Regulator / SASO request</option>
                    </select>
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="insp-last">Last Inspection Date (if known)</label>
                    <input type="date" id="insp-last" name="insp_last" />
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="insp-cranes">Number of Cranes for Inspection</label>
                    <input type="number" id="insp-cranes" name="insp_cranes" min="1" max="999" placeholder="1" />
                  </div>
                </div>
              </div>

              {/*============ EMERGENCY SCOPE ============*/}
              <div className={`service-specific${selectedService === "emergency" ? " active" : ""}`} data-service="emergency">
                <div className="service-specific-header">
                  <span className="badge">VTX-CRN-09</span>
                  <h4>Emergency Response Scope</h4>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label className="field-label" htmlFor="emerg-now">Crane Down Right Now?</label>
                    <select id="emerg-now" name="emerg_now">
                      <option value="no">No — preventive engagement / future coverage</option>
                      <option value="yes-p1">Yes — P1 production stop (CALL HOTLINE INSTEAD)</option>
                      <option value="yes-p2">Yes — P2 operational degradation</option>
                      <option value="yes-p3">Yes — P3 advisory / no production impact</option>
                    </select>
                  </div>
                  <div className="field">
                    <label className="field-label" htmlFor="emerg-purpose">Engagement Purpose</label>
                    <select id="emerg-purpose" name="emerg_purpose">
                      <option value="active-emergency">Active emergency response</option>
                      <option value="add-to-contract">Add 24/7 coverage to existing service agreement</option>
                      <option value="standalone-response">Standalone breakdown response contract</option>
                      <option value="strategic-project">Strategic project — pre-position crew</option>
                      <option value="fleet-coverage">Fleet-wide response programme</option>
                    </select>
                  </div>
                </div>
                <div className="form-row full">
                  <div className="field">
                    <label className="field-label" htmlFor="emerg-symptom">Fault / Symptom Description</label>
                    <textarea id="emerg-symptom" name="emerg_symptom" placeholder="What's not working? When did it start? Any error codes? Did the operator notice anything unusual before failure?"></textarea>
                  </div>
                </div>
              </div>

              {/*============ MULTIPLE / STRATEGIC ============*/}
              <div className={`service-specific${selectedService === "multiple" ? " active" : ""}`} data-service="multiple">
                <div className="service-specific-header">
                  <span className="badge">STRATEGIC</span>
                  <h4>Multi-Service / Strategic Discussion</h4>
                </div>
                <div className="form-row full">
                  <div className="field">
                    <label className="field-label" htmlFor="strat-context">Strategic Context</label>
                    <textarea id="strat-context" name="strat_context" placeholder="Describe the strategic engagement — fleet-wide programme, multi-year framework agreement, mega-project requirements, multi-service procurement, etc."></textarea>
                  </div>
                </div>
              </div>
            </fieldset>

            {/*============ SECTION 5: COMMERCIAL CONTEXT ============*/}
            <fieldset>
              <legend>Section 05 / Commercial Context</legend>
              <h3 className="fieldset-title">Budget, timeline, <em>and procurement framing</em>.</h3>
              <p className="fieldset-intro">Budget bands are guidance only — Veltrixair will quote against scope, not against budget. The ranges help calibrate proposal depth and supporting documentation. All commercial fields are optional but accelerate quote turnaround.</p>

              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="budget">Budget Envelope (SAR)</label>
                  <select id="budget" name="budget">
                    <option value="">— Optional —</option>
                    <option value="under-50k">Under SAR 50,000</option>
                    <option value="50k-250k">SAR 50,000 — 250,000</option>
                    <option value="250k-1m">SAR 250,000 — 1M</option>
                    <option value="1m-5m">SAR 1M — 5M</option>
                    <option value="5m-25m">SAR 5M — 25M</option>
                    <option value="25m-plus">SAR 25M+</option>
                    <option value="tbd">TBD — quote against scope</option>
                    <option value="confidential">Confidential — discuss in person</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="timeline">Required Completion Timeline</label>
                  <select id="timeline" name="timeline">
                    <option value="">— Optional —</option>
                    <option value="emergency-now">Emergency — now</option>
                    <option value="urgent-week">Urgent — within 7 days</option>
                    <option value="within-month">Within 1 month</option>
                    <option value="1-3-months">1 — 3 months</option>
                    <option value="3-6-months">3 — 6 months</option>
                    <option value="6-12-months">6 — 12 months</option>
                    <option value="strategic">12+ months / strategic</option>
                    <option value="flexible">Flexible</option>
                  </select>
                </div>
              </div>

              <div className="form-row">
                <div className="field">
                  <label className="field-label" htmlFor="procurement-process">Procurement Process</label>
                  <select id="procurement-process" name="procurement_process">
                    <option value="">— Optional —</option>
                    <option value="direct">Direct purchase order</option>
                    <option value="rfq">RFQ / formal quote</option>
                    <option value="rfp">RFP — full proposal</option>
                    <option value="tender">Open tender</option>
                    <option value="framework">Framework agreement / call-off</option>
                    <option value="emergency">Emergency direct award</option>
                  </select>
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="payment-terms">Payment Terms Preference</label>
                  <select id="payment-terms" name="payment_terms">
                    <option value="">— Optional —</option>
                    <option value="standard-30">Standard — net 30 days</option>
                    <option value="net-60">Net 60 days</option>
                    <option value="milestone">Milestone-based</option>
                    <option value="upfront-balance">Upfront % + balance on delivery</option>
                    <option value="lc">Letter of Credit</option>
                    <option value="discuss">Open to discussion</option>
                  </select>
                </div>
              </div>

              <div className="form-row full">
                <div className="field">
                  <label className="field-label">Required Documentation in Proposal</label>
                  <div className="checkbox-grid cols-3">
                    <label className="checkbox-item"><input type="checkbox" name="docs[]" value="technical" /><span>Technical proposal</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="docs[]" value="commercial" /><span>Commercial pricing pack</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="docs[]" value="boq" /><span>Detailed BoQ</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="docs[]" value="schedule" /><span>Project schedule (Gantt)</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="docs[]" value="sla" /><span>SLA appendix</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="docs[]" value="references" /><span>Reference projects</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="docs[]" value="certifications" /><span>Compliance certifications</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="docs[]" value="hse" /><span>HSE / RAMS pack</span></label>
                    <label className="checkbox-item"><input type="checkbox" name="docs[]" value="replace-roi" /><span>Replacement economics / ROI appendix</span></label>
                  </div>
                </div>
              </div>

              <div className="form-row full">
                <div className="field">
                  <label className="field-label" htmlFor="description">Brief Project Description<span className="required">*</span></label>
                  <textarea id="description" name="description" required placeholder="Describe what you need in your own words — current situation, what you're trying to achieve, any specific concerns or constraints. The structured fields above capture procurement data; this is where you tell us the actual story."></textarea>
                </div>
              </div>

              <div className="form-row full">
                <div className="field">
                  <label className="field-label" htmlFor="constraints">Specific Constraints / Concerns</label>
                  <textarea id="constraints" name="constraints" placeholder="Site access restrictions, security clearances, working hour limitations, adjacent operations, special permits required, KSA visa / Iqama considerations for foreign nationals, etc."></textarea>
                </div>
              </div>

              <div className="form-row full">
                <div className="field">
                  <label className="field-label">Attachments</label>
                  <span className="field-help" style={{ fontSize: "13px", color: "#3A4253", fontStyle: "normal", lineHeight: "1.55" }}>After submission, you'll receive a confirmation with a reference number. Email drawings, photos, OEM manuals or specifications to <strong style={{ color: "var(--cobalt)" }}>cranes@veltrixair.com</strong> referencing that number — files travel directly to the assigned engineering lead.</span>
                </div>
              </div>
            </fieldset>

            {/*============ CONSENT & SUBMIT ============*/}
            <div className="consent-block">
              <div className="consent-item">
                <input type="checkbox" id="consent-pdpl" name="consent_pdpl" required />
                <label htmlFor="consent-pdpl">
                  <span className="required">*</span> I consent to Veltrixair processing the information submitted in this form for the purpose of preparing a quote, in accordance with the Saudi Personal Data Protection Law (PDPL). Data will be retained for the duration of the engagement plus statutory retention periods.
                </label>
              </div>
              <div className="consent-item">
                <input type="checkbox" id="consent-marketing" name="consent_marketing" />
                <label htmlFor="consent-marketing">
                  Optional — I consent to receiving relevant Veltrixair industry updates (max 4 emails/year). Easily unsubscribable. Required only if you want our quarterly KSA crane regulatory update.
                </label>
              </div>
            </div>

            <div className="form-submit">
              <button type="submit" className="btn-submit">
                Submit Quote Request
                <svg viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8"/></svg>
              </button>
              <span className="submit-meta">A reference number will be issued within 1 hour · Senior engineer call-back within 24 hours</span>
            </div>
          </div>

          {/*============ THANK-YOU STATE (hidden by default) ============*/}
          <div className={`thank-you${submitted ? " visible" : ""}`} id="thank-you">
            <div className="thank-you-icon">
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                <path d="M8 16L14 22L24 12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <h3>Submission <em>received</em>.</h3>
            <p>
              Your request has been routed to the appropriate engineering lead. A confirmation email with your reference number is on its way to your inbox. A senior engineer will call within 24 hours to confirm next steps.
            </p>
            <p style={{ marginTop: "18px", fontSize: "13px", color: "#6B7280" }}>
              For drawings, photos or OEM specifications, email <strong style={{ color: "var(--cobalt)" }}>cranes@veltrixair.com</strong> with the reference number below.
            </p>
            <div className="thank-you-id" id="reference-id">{referenceId}</div>
          </div>
        </form>
      </div>

      {/*============ SIDEBAR ============*/}
      <aside className="quote-aside">
        {/*Hotline card*/}
        <div className="aside-card hotline">
          <div className="aside-eyebrow live">24/7 Emergency Hotline</div>
          <h4>Crane down right now?</h4>
          <p>Skip the form. Call the hotline. Triage technician answers within 30 seconds, mobile workshop dispatched within 30 minutes.</p>
          <a href="tel:+966598872426" className="aside-hotline-number">+966 598 872 426</a>
          <div className="aside-hotline-meta">365 days · Manned, not voicemail</div>
        </div>

        {/*Direct contact card*/}
        <div className="aside-card">
          <div className="aside-eyebrow">Alternative Engagement</div>
          <h4>Prefer to <em style={{ color: "var(--gold)", fontStyle: "italic", fontWeight: "400" }}>not fill the form</em>?</h4>
          <p>For strategic discussions, framework agreements, or anything that doesn't fit a structured quote request — reach out directly.</p>
          <div className="aside-contact-row">
            <a href="mailto:cranes@veltrixair.com" className="aside-contact-item">
              <svg viewBox="0 0 16 16" fill="none"><path d="M2 4L8 9L14 4M2 4V12H14V4M2 4H14" stroke="currentColor" strokeWidth="1.4"/></svg>
              <div>cranes@veltrixair.com<span className="meta">Email — 24h response</span></div>
            </a>
            <a href="https://wa.me/966598872426" className="aside-contact-item">
              <svg viewBox="0 0 16 16" fill="none"><path d="M8 1.5C4.4 1.5 1.5 4.4 1.5 8C1.5 9.2 1.8 10.4 2.4 11.4L1.5 14.5L4.7 13.6C5.7 14.2 6.8 14.5 8 14.5C11.6 14.5 14.5 11.6 14.5 8C14.5 4.4 11.6 1.5 8 1.5Z" stroke="currentColor" strokeWidth="1.2"/><path d="M5.5 5.5C5.5 6.5 6 8 7 9C8 10 9.5 10.5 10.5 10.5L11 9.5L9.5 9L8.5 9.5C8 9.5 7.5 9 7 8.5C6.5 8 6 7.5 6 7L6.5 6L6 4.5L5 5L5.5 5.5Z" stroke="currentColor" strokeWidth="1.2"/></svg>
              <div>WhatsApp Business<span className="meta">Most reliable for KSA</span></div>
            </a>
            <a href="/site-visit" className="aside-contact-item">
              <svg viewBox="0 0 16 16" fill="none"><path d="M8 1L3 4V8C3 11 5 13.5 8 14.5C11 13.5 13 11 13 8V4L8 1Z" stroke="currentColor" strokeWidth="1.4"/><path d="M5 8L7 10L11 6" stroke="currentColor" strokeWidth="1.4"/></svg>
              <div>Schedule a Site Visit<span className="meta">Within 5 working days</span></div>
            </a>
          </div>
        </div>

        {/*What we need to know card*/}
        <div className="aside-card">
          <div className="aside-eyebrow">What Helps Us Quote Faster</div>
          <h4>The <em style={{ color: "var(--gold)", fontStyle: "italic", fontWeight: "400" }}>five things</em> that matter most.</h4>
          <ul className="aside-list">
            <li className="aside-list-item">
              <span className="aside-list-num">i</span>
              <div className="aside-list-text"><strong>Service line</strong><span>Which of the six — drives where your quote goes first.</span></div>
            </li>
            <li className="aside-list-item">
              <span className="aside-list-num">ii</span>
              <div className="aside-list-text"><strong>Site city</strong><span>Determines response zone and mobilization cost.</span></div>
            </li>
            <li className="aside-list-item">
              <span className="aside-list-num">iii</span>
              <div className="aside-list-text"><strong>Crane OEM + capacity</strong><span>Anchors the engineering scope and parts strategy.</span></div>
            </li>
            <li className="aside-list-item">
              <span className="aside-list-num">iv</span>
              <div className="aside-list-text"><strong>Year of manufacture</strong><span>Determines hazmat profile and replacement economics.</span></div>
            </li>
            <li className="aside-list-item">
              <span className="aside-list-num">v</span>
              <div className="aside-list-text"><strong>Timeline / urgency</strong><span>Drives which crews and parts get assigned first.</span></div>
            </li>
          </ul>
        </div>
      </aside>
    </div>
  </div>
</section>

{/*============ RELATED ============*/}
<section className="related">
  <div className="container">
    <div className="section-head reveal">
      <div>
        <span className="eyebrow">Explore Service Lines</span>
        <h2>Not sure <em>what you need</em>?</h2>
      </div>
      <p>
        Browse the six Veltrixair service lines to clarify the engagement before submitting. Each page describes the scope, methodology, standards and commercial framing for that service.
      </p>
    </div>

    <div className="related-grid reveal">
      <a href="/services/crane-installation" className="rel">
        <div className="rel-num">01 / Installation</div>
        <h5>Crane Installation & Commissioning</h5>
        <p>EOT, gantry, jib and process crane installation across the Kingdom — turnkey EPC delivery.</p>
      </a>
      <a href="/services/statutory-inspections" className="rel">
        <div className="rel-num">05 / Inspections</div>
        <h5>Statutory Inspections &amp; Load Testing</h5>
        <p>Third-party inspections, NDT and load testing to SASO, OSHA and FEM standards — documentation ready for HSE and regulators.</p>
      </a>
      <a href="/services/emergency-breakdown" className="rel">
        <div className="rel-num">09 / Emergency</div>
        <h5>24/7 Breakdown Response</h5>
        <p>Sub-4-hour response in major industrial corridors — manned hotline, mobile workshop fleet.</p>
      </a>
    </div>
  </div>
</section>





    </div>
  );
}

export default QuotePage;
