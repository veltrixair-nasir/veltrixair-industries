import { Helmet } from "react-helmet-async";
import { useEffect, useRef } from "react";
import "./site-visit.scss";

const SiteVisitContent = () => (
  <>
    <section className="subhero">
      <div className="container">
        <nav className="breadcrumb">
          <a href="index.html">Home</a>
          <span className="sep">/</span>
          <a href="index.html#services">Industries</a>
          <span className="sep">/</span>
          <span className="current">Request a Site Visit</span>
        </nav>
        <div className="subhero-inner">
          <div>
            <span className="eyebrow">Engagement / Site Visit</span>
            <h1>Bring an engineer, <em>before we bring a quote</em>.</h1>
            <p className="lede">
              Veltrixair's site visits are engineering engagements — not sales calls. A senior engineer arrives with diagnostic equipment, walks the asset, takes the photographs, talks to the operators and maintenance team, and produces a written assessment report. For complex scopes, a visit happens before a proposal exists. For strategic engagements, the visit comes first by choice. Either way, the engineering call comes before the commercial one.
            </p>
          </div>
          <aside className="subhero-meta">
            <div className="subhero-meta-item"><span className="k">Visit Lead Time</span><span className="v">Within 5 working days</span></div>
            <div className="subhero-meta-item"><span className="k">Typical Duration</span><span className="v">2 — 8 hours</span></div>
            <div className="subhero-meta-item"><span className="k">Engineer Profile</span><span className="v">Senior, OEM-credentialed</span></div>
            <div className="subhero-meta-item"><span className="k">Output</span><span className="v">Written assessment report</span></div>
            <div className="subhero-meta-item"><span className="k">Coverage</span><span className="v">Nationwide KSA</span></div>
            <div className="subhero-meta-item"><span className="k">Languages</span><span className="v">EN / AR / Hindi / Urdu</span></div>
          </aside>
        </div>
      </div>
    </section>
    <section className="process">
      <div className="container">
        <div className="section-head reveal" style={{ marginBottom: "40px" }}>
          <div>
            <span className="eyebrow">How a Site Visit Works</span>
            <h2 style={{ fontSize: "clamp(28px,3.6vw,44px)" }}>Four steps. <em>Submission to assessment report.</em></h2>
          </div>
          <p>
            Veltrixair's site visit workflow is the same regardless of the engagement size — pre-quote diagnostic visit, multi-day fleet survey, or strategic supplier evaluation. Submission triggers an engineer assignment, a coordination call locks the agenda, the on-site work happens, and a written report follows within five working days.
          </p>
        </div>

        <div className="process-grid reveal">
          <div className="process-step">
            <div className="process-num">i</div>
            <div className="process-tag">Step 01</div>
            <h4>Submission Received</h4>
            <p>Auto-acknowledgment with reference number. Engineer assigned based on visit purpose, site location and required discipline.</p>
            <div className="process-sla">&lt; 1 hour</div>
          </div>
          <div className="process-step">
            <div className="process-num">ii</div>
            <div className="process-tag">Step 02</div>
            <h4>Pre-Visit Coordination</h4>
            <p>Assigned engineer calls to confirm scope and agenda, capture access requirements, prepare PTW where needed.</p>
            <div className="process-sla">&lt; 48 hours</div>
          </div>
          <div className="process-step">
            <div className="process-num">iii</div>
            <div className="process-tag">Step 03</div>
            <h4>On-Site Assessment</h4>
            <p>Engineer arrives equipped — diagnostic kit, camera, asset register access. Walk-down, operator interviews, photographic record.</p>
            <div className="process-sla">2 — 8 hr typical</div>
          </div>
          <div className="process-step">
            <div className="process-num">iv</div>
            <div className="process-tag">Step 04</div>
            <h4>Assessment Report</h4>
            <p>Written report delivered — findings, condition assessment, recommendations, and scope-of-work outline if applicable.</p>
            <div className="process-sla">&lt; 5 working days</div>
          </div>
        </div>
      </div>
    </section>
    <section className="form-section">
      <div className="container">
        <div className="form-layout">
          <div>
            <form className="quote-form" id="visit-form" autoComplete="on" noValidate>

              <div className="form-content" id="form-content">
                <div className="advisory-flag" id="advisory-flag">
                  <div className="advisory-flag-icon">!</div>
                  <div className="advisory-flag-text">
                    <strong>Crane down or in active failure?</strong>
                    <span>For active production-stop or safety-critical situations, the 24/7 hotline gets you a mobile workshop and engineer on the road within 30 minutes — much faster than a scheduled visit. Call <a href="tel:+966598872426">+966 598 872 426</a> or see the <a href="emergency.html">24/7 Breakdown Response page</a>.</span>
                  </div>
                </div>
                <fieldset>
                  <legend>Section 01 / Visit Purpose</legend>
                  <h3 className="fieldset-title">Why do you need <em>an engineer on site</em>?</h3>
                  <p className="fieldset-intro">A site visit can serve different procurement intents — pre-quote scoping, modernize-vs-replace evaluation, post-incident inspection, or open-ended advisory. Tell us the purpose and we route the visit to the right engineer.</p>

                  <div className="form-row full">
                    <div className="field">
                      <label className="field-label" htmlFor="visit-purpose">Visit Purpose<span className="required">*</span></label>
                      <select id="visit-purpose" name="visit_purpose" required>
                        <option value="">— Select visit purpose —</option>
                        <option value="pre-quote">Pre-quote technical assessment — scope to be confirmed on site</option>
                        <option value="modernize-vs-replace">Modernize-vs-replace evaluation — engineering ROI study</option>
                        <option value="pre-fleet">Pre-contract fleet survey — multi-crane walk-down before engagement</option>
                        <option value="post-incident">Post-incident inspection — forensic engineering visit</option>
                        <option value="pre-purchase">Pre-purchase / acquisition due diligence</option>
                        <option value="compliance-audit">Compliance gap audit — pre-statutory-inspection sweep</option>
                        <option value="installation-survey">Site survey for installation</option>
                        <option value="problem-diagnosis">Problem diagnosis — something is wrong, need eyes on it</option>
                        <option value="strategic">Strategic supplier evaluation / capability discussion</option>
                        <option value="general-consultation">General engineering consultation</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="field">
                      <label className="field-label" htmlFor="related-service">Most Relevant Service Line</label>
                      <select id="related-service" name="related_service">
                        <option value="">— Optional / not sure —</option>
                        <option value="installation">01 / Installation & Commissioning</option>
                        <option value="self-standing">02 / Self-Standing Structure</option>
                        <option value="dismantling">03 / Dismantling & Decommissioning</option>
                        <option value="removal">04 / Site Clearance & Removal</option>
                        <option value="inspections">05 / Statutory Inspections / Load Testing</option>
                        <option value="emergency">06 / 24/7 Breakdown Response</option>
                        <option value="multiple">Multiple / cross-service</option>
                      </select>
                    </div>
                    <div className="field">
                      <label className="field-label" htmlFor="visit-urgency">Visit Urgency<span className="required">*</span></label>
                      <select id="visit-urgency" name="visit_urgency" required>
                        <option value="">— Select urgency —</option>
                        <option value="this-week">This week — subject to availability</option>
                        <option value="2-weeks">Within 2 weeks</option>
                        <option value="1-month">Within 1 month</option>
                        <option value="3-months">Within 3 months / strategic planning</option>
                        <option value="flexible">Flexible — engineer to advise</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row full">
                    <div className="field">
                      <label className="field-label" htmlFor="visit-focus">What Should the Engineer Focus On?<span className="required">*</span></label>
                      <textarea id="visit-focus" name="visit_focus" required placeholder="Describe what you want the engineer to assess — current symptoms, specific concerns, recurring issues, decisions you're trying to make. This is the brief the engineer takes to site."></textarea>
                      <span className="field-help">More detail here = a more useful visit. The engineer prepares specifically for what you describe.</span>
                    </div>
                  </div>
                </fieldset>
                <fieldset>
                  <legend>Section 02 / Company & Contact</legend>
                  <h3 className="fieldset-title">Who should we <em>coordinate with</em>?</h3>
                  <p className="fieldset-intro">The named contact handles the pre-visit coordination call. The site contact (Section 03) can be different — useful for multi-stakeholder visits.</p>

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
                        <option value="evaluating">Evaluating — visit is part of vendor selection</option>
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
                <fieldset>
                  <legend>Section 03 / Site & Asset Snapshot</legend>
                  <h3 className="fieldset-title">Where is the visit, <em>and what's there</em>?</h3>
                  <p className="fieldset-intro">Light asset snapshot — full asset details get captured during the visit itself. The site location drives engineer mobilization and access regime requirements.</p>

                  <div className="form-row">
                    <div className="field">
                      <label className="field-label" htmlFor="site-city">Site City / Region<span className="required">*</span></label>
                      <select id="site-city" name="site_city" required>
                        <option value="">— Select city —</option>
                        <optgroup label="Major Industrial Corridors">
                          <option value="riyadh">Riyadh</option>
                          <option value="jeddah">Jeddah</option>
                          <option value="mecca">Mecca</option>
                          <option value="medina">Medina</option>
                          <option value="dammam">Dammam</option>
                          <option value="khobar">Al-Khobar</option>
                          <option value="jubail">Jubail</option>
                          <option value="yanbu">Yanbu</option>
                        </optgroup>
                        <optgroup label="Secondary Hubs">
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
                        <optgroup label="Strategic / Special Project Sites">
                          <option value="neom">NEOM</option>
                          <option value="qiddiya">Qiddiya</option>
                          <option value="red-sea">Red Sea Project</option>
                          <option value="amaala">AMAALA</option>
                          <option value="diriyah">Diriyah Gate</option>
                        </optgroup>
                        <option value="other-ksa">Other KSA location</option>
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
                        <option value="ma-aden">Ma'aden facility</option>
                        <option value="royal-commission">Royal Commission city (Jubail/Yanbu)</option>
                        <option value="defence">Defence / restricted access</option>
                        <option value="greenfield">Greenfield / construction site</option>
                        <option value="port-marine">Port / marine restricted</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row full">
                    <div className="field">
                      <label className="field-label" htmlFor="site-address">Site Address / Plant Reference</label>
                      <textarea id="site-address" name="site_address" placeholder="Full site address, plant reference number, gate or entrance details, GPS coordinates if available. Useful for engineer routing."></textarea>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="field">
                      <label className="field-label" htmlFor="site-contact-name">Site Contact (if different)</label>
                      <input type="text" id="site-contact-name" name="site_contact_name" placeholder="Name + role" />
                    </div>
                    <div className="field">
                      <label className="field-label" htmlFor="site-contact-phone">Site Contact Phone</label>
                      <input type="tel" id="site-contact-phone" name="site_contact_phone" placeholder="+966 5X XXX XXXX" />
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
                        <option value="">— Optional —</option>
                        <option value="eot-single">EOT — Single Girder</option>
                        <option value="eot-double">EOT — Double Girder</option>
                        <option value="gantry">Gantry Crane</option>
                        <option value="semi-gantry">Semi-Gantry Crane</option>
                        <option value="jib-wall">Jib Crane — Wall</option>
                        <option value="jib-pillar">Jib Crane — Pillar</option>
                        <option value="workshop">Workshop / Light Duty</option>
                        <option value="process">Process Crane</option>
                        <option value="self-standing">Self-Standing Structure</option>
                        <option value="mobile">Mobile / Truck Crane</option>
                        <option value="multiple-types">Multiple types / mixed fleet</option>
                        <option value="other-type">Other / Unknown</option>
                      </select>
                    </div>
                    <div className="field">
                      <label className="field-label" htmlFor="crane-oem">OEM / Brand</label>
                      <select id="crane-oem" name="crane_oem">
                        <option value="">— Optional —</option>
                        <option value="demag">Demag (Konecranes)</option>
                        <option value="konecranes">Konecranes</option>
                        <option value="stahl">Stahl CraneSystems</option>
                        <option value="abus">ABUS</option>
                        <option value="swf">SWF Krantechnik</option>
                        <option value="verlinde">Verlinde</option>
                        <option value="rm-munck">R&M / Munck</option>
                        <option value="street">Street Crane</option>
                        <option value="liebherr">Liebherr</option>
                        <option value="local-fab">Local fabrication / unbranded</option>
                        <option value="multiple-oem">Multiple OEMs</option>
                        <option value="other-oem">Other</option>
                        <option value="unknown-oem">Unknown</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="field">
                      <label className="field-label" htmlFor="crane-age">Approximate Age of Cranes</label>
                      <select id="crane-age" name="crane_age">
                        <option value="">— Optional —</option>
                        <option value="under-5">Under 5 years</option>
                        <option value="5-10">5 — 10 years</option>
                        <option value="10-20">10 — 20 years</option>
                        <option value="20-plus">20+ years</option>
                        <option value="mixed">Mixed fleet</option>
                        <option value="unknown-age">Unknown</option>
                      </select>
                    </div>
                    <div className="field">
                      <label className="field-label" htmlFor="crane-environment">Operating Environment</label>
                      <select id="crane-environment" name="crane_environment">
                        <option value="">— Optional —</option>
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
                </fieldset>
                <fieldset>
                  <legend>Section 04 / Visit Scheduling</legend>
                  <h3 className="fieldset-title">When works <em>for the visit</em>?</h3>
                  <p className="fieldset-intro">A site visit needs the right people to be present — operators who saw the symptoms, maintenance team who will execute follow-up work, sometimes a site manager for major decisions. Tell us the scheduling reality.</p>

                  <div className="form-row">
                    <div className="field">
                      <label className="field-label" htmlFor="preferred-dates">Preferred Visit Dates</label>
                      <input type="text" id="preferred-dates" name="preferred_dates" placeholder="e.g. Tuesday/Wednesday next week, or any day after 15 May" />
                      <span className="field-help">Specific days that work — engineer's calendar will be matched to your preference.</span>
                    </div>
                    <div className="field">
                      <label className="field-label" htmlFor="avoid-dates">Avoid These Dates</label>
                      <input type="text" id="avoid-dates" name="avoid_dates" placeholder="e.g. avoid Eid week, plant shutdown 1-7 June" />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="field">
                      <label className="field-label" htmlFor="visit-duration">Expected Visit Duration</label>
                      <select id="visit-duration" name="visit_duration">
                        <option value="">— Engineer to advise —</option>
                        <option value="2-3-hours">2 — 3 hours (focused inspection)</option>
                        <option value="half-day">Half day (single asset, deeper assessment)</option>
                        <option value="full-day">Full day (multi-asset or detailed investigation)</option>
                        <option value="multi-day">Multi-day (full fleet survey or post-incident)</option>
                        <option value="flexible">Flexible — depends on findings</option>
                      </select>
                    </div>
                    <div className="field">
                      <label className="field-label" htmlFor="visit-time">Preferred Time of Day</label>
                      <select id="visit-time" name="visit_time">
                        <option value="">— Any time during business hours —</option>
                        <option value="morning">Morning (07:00 — 12:00)</option>
                        <option value="afternoon">Afternoon (13:00 — 17:00)</option>
                        <option value="evening">Evening / shift change observation</option>
                        <option value="night">Night shift (24/7 operations)</option>
                        <option value="weekend">Weekend (Friday / Saturday)</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row full">
                    <div className="field">
                      <label className="field-label" htmlFor="who-attends">Who Will Attend From Your Side?</label>
                      <textarea id="who-attends" name="who_attends" placeholder="e.g. 'Maintenance Manager + 2 technicians + Operator who reported the symptom + Site HSE for induction'. Helps the engineer prepare the right level of conversation."></textarea>
                    </div>
                  </div>

                  <div className="form-row full">
                    <div className="field">
                      <label className="field-label" htmlFor="agenda">Specific Agenda Items / Questions</label>
                      <textarea id="agenda" name="agenda" placeholder="Anything specific you want the engineer to address during the visit — questions, decisions to support, alternative options to evaluate, follow-up commitments expected, etc."></textarea>
                    </div>
                  </div>
                </fieldset>
                <fieldset>
                  <legend>Section 05 / Access & Compliance</legend>
                  <h3 className="fieldset-title">What about <em>site access</em>?</h3>
                  <p className="fieldset-intro">KSA industrial sites range from open-access SME workshops to HCIS-regulated petrochemical complexes requiring 30-day visitor sponsorship. The fields below help us plan access ahead of the visit so the engineer is not turned away at the gate.</p>

                  <div className="form-row">
                    <div className="field">
                      <label className="field-label" htmlFor="access-status">Access Pre-Approval Status</label>
                      <select id="access-status" name="access_status">
                        <option value="">— Select if applicable —</option>
                        <option value="approved">Already approved — engineer can attend</option>
                        <option value="in-progress">In progress — sponsorship submitted</option>
                        <option value="vtx-handles">Veltrixair to handle access process</option>
                        <option value="not-required">Not required — standard industrial site</option>
                        <option value="unknown">Unknown — please advise</option>
                      </select>
                    </div>
                    <div className="field">
                      <label className="field-label" htmlFor="visa-status">Engineer Visa Requirement</label>
                      <select id="visa-status" name="visa_status">
                        <option value="">— Optional —</option>
                        <option value="not-required">Not required — KSA-resident engineer fine</option>
                        <option value="iqama">Iqama / work permit required (visiting from elsewhere in KSA)</option>
                        <option value="specialist">Specialist visa (HCIS / restricted site)</option>
                        <option value="dont-know">Don't know — please advise</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="field">
                      <label className="field-label" htmlFor="ppe-status">PPE Provided By</label>
                      <select id="ppe-status" name="ppe_status">
                        <option value="">— Optional —</option>
                        <option value="client">Client supplies (helmet, vest, boots, etc.)</option>
                        <option value="engineer-brings">Engineer brings own PPE</option>
                        <option value="mixed">Mixed — confirm specifics</option>
                      </select>
                    </div>
                    <div className="field">
                      <label className="field-label" htmlFor="hot-work">Hot Work / Confined Space Anticipated?</label>
                      <select id="hot-work" name="hot_work">
                        <option value="">— Optional —</option>
                        <option value="no">No — observation only</option>
                        <option value="possible">Possible — depends on findings</option>
                        <option value="yes">Yes — PTW preparation needed</option>
                        <option value="confined-space">Confined space access required</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="field">
                      <label className="field-label" htmlFor="translator">Translator Requirement</label>
                      <select id="translator" name="translator">
                        <option value="">— Optional —</option>
                        <option value="no">No — all parties speak English</option>
                        <option value="arabic">Arabic preferred</option>
                        <option value="hindi-urdu">Hindi / Urdu preferred</option>
                        <option value="advise">Engineer to advise</option>
                      </select>
                    </div>
                    <div className="field">
                      <label className="field-label" htmlFor="visit-cost">Visit Engagement Type</label>
                      <select id="visit-cost" name="visit_cost">
                        <option value="">— Engineer to advise —</option>
                        <option value="pre-quote">Pre-quote / part of proposal process (typically no charge)</option>
                        <option value="paid-assessment">Paid engineering assessment / advisory</option>
                        <option value="amc-included">Included in existing AMC scope</option>
                        <option value="discuss">Open to discussion</option>
                      </select>
                      <span className="field-help">Most pre-quote visits are at no charge. Standalone assessments and forensic visits are typically paid engagements.</span>
                    </div>
                  </div>

                  <div className="form-row full">
                    <div className="field">
                      <label className="field-label" htmlFor="constraints">Other Site-Specific Constraints</label>
                      <textarea id="constraints" name="constraints" placeholder="Anything else the engineer should know before arriving — security clearances, plant shutdown windows, prayer time considerations, parking restrictions, sensitive operations adjacent to crane bay, etc."></textarea>
                    </div>
                  </div>
                </fieldset>
                <div className="consent-block">
                  <div className="consent-item">
                    <input type="checkbox" id="consent-pdpl" name="consent_pdpl" required />
                    <label htmlFor="consent-pdpl">
                      <span className="required">*</span> I consent to Veltrixair processing the information submitted in this form for the purpose of coordinating a site visit and producing a written assessment, in accordance with the Saudi Personal Data Protection Law (PDPL).
                    </label>
                  </div>
                  <div className="consent-item">
                    <input type="checkbox" id="consent-confidentiality" name="consent_confidentiality" />
                    <label htmlFor="consent-confidentiality">
                      Optional — I confirm that the assessment may include photographs and operational observations. Confidentiality and NDA terms can be arranged with the assigned engineer if required.
                    </label>
                  </div>
                  <div className="consent-item">
                    <input type="checkbox" id="consent-marketing" name="consent_marketing" />
                    <label htmlFor="consent-marketing">
                      Optional — I consent to receiving relevant Veltrixair industry updates (max 4 emails/year). Easily unsubscribable.
                    </label>
                  </div>
                </div>

                <div className="form-submit">
                  <button type="submit" className="btn-submit">
                    Request the Site Visit
                    <svg viewBox="0 0 14 14" fill="none"><path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.8"/></svg>
                  </button>
                  <span className="submit-meta">Reference number issued within 1 hour · Engineer coordination call within 48 hours</span>
                </div>
              </div>
              <div className="thank-you" id="thank-you">
                <div className="thank-you-icon">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M8 16L14 22L24 12" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3>Visit request <em>received</em>.</h3>
                <p>
                  Your site visit request has been routed to the appropriate engineering lead based on visit purpose, site location and required discipline. A confirmation email with your reference number is on its way.
                </p>
                <p style={{ marginTop: "18px" }}>
                  The assigned engineer will call within 48 hours to confirm scope, agenda, access requirements and a specific visit slot.
                </p>
                <p style={{ marginTop: "18px", fontSize: "13px", color: "#6B7280" }}>
                  For any drawings, photos or prior reports useful for the engineer's preparation, email <strong style={{ color: "var(--cobalt)" }}>cranes@veltrixair.com</strong> with the reference number below.
                </p>
                <div className="thank-you-id" id="reference-id">VTX-VST-2026-XXXX</div>
              </div>
            </form>
          </div>
          <aside className="quote-aside">
            <div className="aside-card hotline">
              <div className="aside-eyebrow live">24/7 Emergency Hotline</div>
              <h4>Crane down right now?</h4>
              <p>Active production-stop or safety event? Skip the visit-scheduling form. The hotline gets a mobile workshop and engineer on the road within 30 minutes.</p>
              <a href="tel:+966598872426" className="aside-hotline-number">+966 598 872 426</a>
              <div className="aside-hotline-meta">365 days · Manned, not voicemail</div>
            </div>
            <div className="aside-card">
              <div className="aside-eyebrow">What to Expect</div>
              <h4>The engineer who shows up <em style={{ color: "var(--gold)", fontStyle: "italic", fontWeight: 400 }}>brings the toolkit</em>.</h4>
              <p>Veltrixair site visits are engineering work, not sales meetings. Here's what arrives on site, what happens during the visit, and what you receive afterwards.</p>

              <ul className="aside-list">
                <li className="aside-list-item">
                  <span className="aside-list-num">i</span>
                  <div className="aside-list-text"><strong>Senior, OEM-credentialed engineer</strong><span>Selected by visit purpose — installation, inspection, dismantling or emergency specialist.</span></div>
                </li>
                <li className="aside-list-item">
                  <span className="aside-list-num">ii</span>
                  <div className="aside-list-text"><strong>Diagnostic equipment kit</strong><span>Vibration analyser, megger, thermal camera, hook caliper, ISO 4309 rope inspection gauges.</span></div>
                </li>
                <li className="aside-list-item">
                  <span className="aside-list-num">iii</span>
                  <div className="aside-list-text"><strong>Operator interviews</strong><span>The people who run the crane every day usually know what's wrong before the diagnostics do.</span></div>
                </li>
                <li className="aside-list-item">
                  <span className="aside-list-num">iv</span>
                  <div className="aside-list-text"><strong>Photographic record</strong><span>Time-stamped, GPS-tagged, archived in the Veltrixair PDPL-compliant digital store.</span></div>
                </li>
              </ul>

              <div className="aside-deliverable">
                <div className="label">Visit Deliverable — Assessment Report</div>
                <ul>
                  <li>Condition assessment with severity classification</li>
                  <li>Findings cross-referenced to OEM specification</li>
                  <li>Recommendations: monitor, remediate, modernize, replace</li>
                  <li>Scope-of-work outline if quote requested</li>
                  <li>Delivered within 5 working days post-visit</li>
                </ul>
              </div>
            </div>
            <div className="aside-card">
              <div className="aside-eyebrow">Need to Skip the Form?</div>
              <h4>Direct <em style={{ color: "var(--gold)", fontStyle: "italic", fontWeight: 400 }}>engineer-to-engineer</em> conversation.</h4>
              <p>For strategic or urgent visits where the form doesn't fit — call or email the engineering desk directly.</p>
              <div className="aside-contact-row">
                <a href="mailto:cranes@veltrixair.com" className="aside-contact-item">
                  <svg viewBox="0 0 16 16" fill="none"><path d="M2 4L8 9L14 4M2 4V12H14V4M2 4H14" stroke="currentColor" strokeWidth="1.4"/></svg>
                  <div>cranes@veltrixair.com<span className="meta">Email — 24h response</span></div>
                </a>
                <a href="https://wa.me/966598872426" className="aside-contact-item">
                  <svg viewBox="0 0 16 16" fill="none"><path d="M8 1.5C4.4 1.5 1.5 4.4 1.5 8C1.5 9.2 1.8 10.4 2.4 11.4L1.5 14.5L4.7 13.6C5.7 14.2 6.8 14.5 8 14.5C11.6 14.5 14.5 11.6 14.5 8C14.5 4.4 11.6 1.5 8 1.5Z" stroke="currentColor" strokeWidth="1.2"/></svg>
                  <div>WhatsApp Business<span className="meta">Most reliable for KSA</span></div>
                </a>
                <a href="/quote" className="aside-contact-item">
                  <svg viewBox="0 0 16 16" fill="none"><path d="M3 4H13M3 8H13M3 12H10" stroke="currentColor" strokeWidth="1.4"/></svg>
                  <div>Request a Full Quote<span className="meta">If scope is already known</span></div>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
    <section className="related">
      <div className="container">
        <div className="section-head reveal">
          <div>
            <span className="eyebrow">Common Visit Engagements</span>
            <h2>The <em>three visit purposes</em> we're asked about most.</h2>
          </div>
          <p>
            Most site visits cluster into three common procurement intents — pre-quote scoping for a known service line, replace-vs-refurbish evaluation, and pre-contract fleet survey. Each has its own service page if you want to read more before scheduling.
          </p>
        </div>

        <div className="related-grid reveal">
          <a href="/services/crane-installation" className="rel">
            <div className="rel-num">01 / Installation</div>
            <h5>Installation &amp; Commissioning</h5>
            <p>Greenfield or brownfield crane delivery — site survey through commissioning load test, aligned to OEM and SASO requirements.</p>
          </a>
          <a href="/services/crane-dismantling" className="rel">
            <div className="rel-num">03 / Dismantling</div>
            <h5>Controlled Decommissioning</h5>
            <p>Engineering-led dismantling when assets reach end-of-life — lift planning, energy isolation and documented closeout.</p>
          </a>
          <a href="/services/statutory-inspections" className="rel">
            <div className="rel-num">05 / Inspections</div>
            <h5>Compliance Gap Audit</h5>
            <p>Pre-statutory-inspection sweep — engineer identifies where a fleet stands against current SASO / FEM / OSHA requirements.</p>
          </a>
        </div>
      </div>
    </section>
  </>
);


function SiteVisitPage() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const visitPurpose = root.querySelector("#visit-purpose");
    const visitUrgency = root.querySelector("#visit-urgency");
    const advisoryFlag = root.querySelector("#advisory-flag");
    const form = root.querySelector("#visit-form");
    const formContent = root.querySelector("#form-content");
    const thankYou = root.querySelector("#thank-you");
    const referenceIdEl = root.querySelector("#reference-id");

    const checkAdvisory = () => {
      if (!visitPurpose || !visitUrgency || !advisoryFlag) return;
      const p = visitPurpose.value;
      const u = visitUrgency.value;
      if ((p === "problem-diagnosis" && u === "this-week") || p === "post-incident") {
        advisoryFlag.classList.add("visible");
      } else {
        advisoryFlag.classList.remove("visible");
      }
    };

    visitPurpose?.addEventListener("change", checkAdvisory);
    visitUrgency?.addEventListener("change", checkAdvisory);

    const onSubmit = (e) => {
      e.preventDefault();
      if (!form) return;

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
      if (referenceIdEl) referenceIdEl.textContent = "VTX-VST-" + year + "-" + random;

      if (formContent) formContent.style.display = "none";
      thankYou?.classList.add("visible");
      setTimeout(() => {
        thankYou?.scrollIntoView({ behavior: "smooth", block: "start" });
      }, 100);
    };

    form?.addEventListener("submit", onSubmit);

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -80px 0px" },
    );

    root.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

    return () => {
      visitPurpose?.removeEventListener("change", checkAdvisory);
      visitUrgency?.removeEventListener("change", checkAdvisory);
      form?.removeEventListener("submit", onSubmit);
      revealObserver.disconnect();
    };
  }, []);

  return (
    <>
      <Helmet>
        <title>Request a Site Visit � Veltrixair | Saudi Arabia</title>
        <meta
          name="description"
          content="Schedule a Veltrixair senior engineer site visit anywhere in the Kingdom of Saudi Arabia � pre-quote technical assessment, modernize-vs-replace evaluation, post-incident inspection, fleet survey or strategic advisory."
        />
      </Helmet>
      <main ref={rootRef} className="site-visit-page">
        <SiteVisitContent />
      </main>
    </>
  );
}

export default SiteVisitPage;
