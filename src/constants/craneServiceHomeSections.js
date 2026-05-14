/**
 * IDs of service cards on the home page (`home.jsx`), without leading `#`.
 */
export const craneServiceSectionId = {
    installation: 'service-crane-installation',
    selfStanding: 'service-self-standing',
    dismantling: 'service-crane-dismantling',
    siteClearance: 'service-site-clearance',
    inspections: 'service-statutory-inspections',
    emergency: 'service-emergency',
}

/** `@key` → `/#service-...` for related links and breadcrumbs. */
export function homeSectionHref(key) {
    const id = craneServiceSectionId[key]
    return id ? `/#${id}` : '/#services'
}

const pathMap = {
    '/services/crane-installation': craneServiceSectionId.installation,
    '/services/self-standing': craneServiceSectionId.selfStanding,
    '/services/crane-dismantling': craneServiceSectionId.dismantling,
    '/services/site-clearance-structure-removal': craneServiceSectionId.siteClearance,
    '/services/statutory-inspections': craneServiceSectionId.inspections,
    '/services/emergency-breakdown': craneServiceSectionId.emergency,
}

/** “Service Lines” breadcrumb target for the active service detail page. */
export function homeSectionHrefForPathname(pathname) {
    const id = pathMap[pathname]
    return id ? `/#${id}` : '/#services'
}
