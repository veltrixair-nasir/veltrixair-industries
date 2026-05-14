import { useEffect, useRef } from 'react'
import { Helmet } from 'react-helmet-async'
import './leadership.scss'

const META = {
    title: 'Leadership — Veltrixair | Saudi Arabia',
    description:
        'The Veltrixair leadership structure — founders, C-Suite, Director-level operational leadership, and the Industries BU governance framework.',
}

const PAGE_CONTENT = `
<section class="subhero">
  <div class="container">
    <nav class="breadcrumb">
      <a href="/">Home</a>
      <span class="sep">/</span>
      <a href="/about">About Veltrixair</a>
      <span class="sep">/</span>
      <span class="current">Leadership</span>
    </nav>
    <div class="subhero-inner">
      <div>
        <span class="eyebrow">About / Leadership</span>
        <h1>The people <em>accountable for the work</em>.</h1>
        <p class="lede">
          Industrial procurement runs on accountability - not just at company level, but at named-individual level. Veltrixair's leadership structure is built around clear authority, structured decision rights, and senior accountability for every Industries BU engagement.
        </p>
      </div>
      <aside class="subhero-meta">
        <div class="subhero-meta-item"><span class="k">Founding Team</span><span class="v">14+ confirmed</span></div>
        <div class="subhero-meta-item"><span class="k">C-Suite Roles</span><span class="v">8 defined</span></div>
        <div class="subhero-meta-item"><span class="k">BU Leadership</span><span class="v">Director-level</span></div>
        <div class="subhero-meta-item"><span class="k">Jurisdictions</span><span class="v">KSA · GCC · India</span></div>
      </aside>
    </div>
  </div>
</section>

<section class="founders">
  <div class="container">
    <div class="section-head reveal">
      <div>
        <span class="eyebrow">Founders</span>
        <h2>The two who <em>set the direction</em>.</h2>
      </div>
      <p>Veltrixair was founded by two GCC-experienced operators with complementary disciplines.</p>
    </div>
    <div class="founder-grid reveal">
      <div class="founder-card primary">
        <div class="founder-tag">Founder 01 / Chairman</div>
        <div class="founder-monogram-row">
          <div class="founder-monogram">TA</div>
          <div class="founder-name">
            <h3>Tarique <em>Ahmad</em></h3>
            <div class="founder-roles">Chairman & CFO<br/>VP - Data Protection & InfoSec Advisory</div>
          </div>
        </div>
      </div>
      <div class="founder-card primary">
        <div class="founder-tag">Founder 02 / Co-Chairman</div>
        <div class="founder-monogram-row">
          <div class="founder-monogram">RA</div>
          <div class="founder-name">
            <h3>Rehan <em>Afzal</em></h3>
            <div class="founder-roles">Co-Chairman & COO</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="org">
  <div class="container">
    <div class="section-head reveal">
      <div>
        <span class="eyebrow">Organisational Structure</span>
        <h2>The C-Suite framework <em>under the founders</em>.</h2>
      </div>
      <p>Toggle between the views below to see the structure at different levels of resolution.</p>
    </div>

    <div class="org-tabs reveal" role="tablist">
      <button class="org-tab active" data-tab="csuite">C-Suite Roles</button>
      <button class="org-tab" data-tab="bu">Industries BU</button>
      <button class="org-tab" data-tab="advisory">Advisory & Specialist</button>
    </div>

    <div class="org-panel active" id="panel-csuite">
      <div class="org-grid reveal">
        <div class="role-card named">
          <div class="role-tag">Role 01 / Finance</div>
          <h4>Chief Financial Officer</h4>
          <div class="role-named">Tarique Ahmad - Chairman & CFO</div>
          <p>Capital allocation, financial controls and commercial governance.</p>
        </div>
        <div class="role-card">
          <div class="role-tag">Role 02 / Operations</div>
          <h4>Chief Operating Officer</h4>
          <div class="role-named">Rehan Afzal - Co-Chairman & COO</div>
          <p>Operational delivery, service-level adherence and vendor governance.</p>
        </div>
      </div>
    </div>

    <div class="org-panel" id="panel-bu">
      <div class="org-grid reveal">
        <div class="role-card named">
          <div class="role-tag">BU 01 / Executive Sponsor</div>
          <h4>Industries BU - Executive Sponsor</h4>
          <div class="role-named">Rehan Afzal · COO</div>
          <p>Final operational authority on AMC tiers, vendor selection and SLAs.</p>
        </div>
      </div>
    </div>

    <div class="org-panel" id="panel-advisory">
      <div class="org-grid reveal">
        <div class="role-card named">
          <div class="role-tag">Advisory 01 / Privacy</div>
          <h4>VP - Data Protection & InfoSec Advisory</h4>
          <div class="role-named">Tarique Ahmad - Chairman & VP</div>
          <p>Senior-most engagement partner on the Data Privacy Advisory practice.</p>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="governance">
  <div class="container">
    <div class="section-head reveal">
      <div>
        <span class="eyebrow">Governance Principles</span>
        <h2>Five principles <em>under every leadership decision</em>.</h2>
      </div>
      <p>Leadership operates against a published governance framework.</p>
    </div>
  </div>
</section>

<section class="lead-cta">
  <div class="container">
    <span class="eyebrow">Engagement</span>
    <h2 class="reveal">Ready to engage <em>with the team</em>?</h2>
  </div>
</section>
`

export default function LeadershipPage() {
    const rootRef = useRef(null)

    useEffect(() => {
        const root = rootRef.current
        if (!root) return undefined

        const io = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('in')
                        io.unobserve(entry.target)
                    }
                })
            },
            { threshold: 0.12, rootMargin: '0px 0px -80px 0px' }
        )
        root.querySelectorAll('.reveal').forEach((el) => io.observe(el))

        const tabs = root.querySelectorAll('.org-tab')
        const panels = root.querySelectorAll('.org-panel')

        const handlers = Array.from(tabs).map((tab) => {
            const onClick = () => {
                const target = tab.getAttribute('data-tab')
                tabs.forEach((t) => t.classList.remove('active'))
                panels.forEach((p) => p.classList.remove('active'))
                tab.classList.add('active')
                const panel = root.querySelector(`#panel-${target}`)
                if (panel) panel.classList.add('active')
            }
            tab.addEventListener('click', onClick)
            return { tab, onClick }
        })

        return () => {
            io.disconnect()
            handlers.forEach(({ tab, onClick }) => tab.removeEventListener('click', onClick))
        }
    }, [])

    return (
        <div className="leadership-page" ref={rootRef}>
            <Helmet>
                <title>{META.title}</title>
                <meta name="description" content={META.description} />
            </Helmet>
            <div dangerouslySetInnerHTML={{ __html: PAGE_CONTENT }} />
        </div>
    )
}
