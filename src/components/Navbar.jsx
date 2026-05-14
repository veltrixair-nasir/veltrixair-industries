import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import logoV1 from "../assets/logo/logo-v1.png";
import craneServiceBrochurePdf from "../assets/Veltrixair-crane-service-brochure6A.pdf";
import { scrollToTopIfSameRoute } from "../utils/scrollSameRoute.js";
import "./Navbar.scss";

/** In-page sections on `/` — scrolls when already on home; navigates with hash otherwise. */
function SectionLink({ id, children, onActivate, className }) {
    const location = useLocation();
    const navigate = useNavigate();
    const onHome = location.pathname === "/";

    const handleClick = (e) => {
        onActivate?.();
        if (!onHome) return;
        e.preventDefault();
        if (location.hash === `#${id}`) {
            window.scrollTo({ top: 0, left: 0, behavior: "auto" });
            return;
        }
        navigate({ pathname: "/", hash: `#${id}` }, { replace: true });
        queueMicrotask(() => {
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
        });
    };

    if (onHome) {
        return (
            <a href={`#${id}`} onClick={handleClick} className={className}>
                {children}
            </a>
        );
    }
    return (
        <Link
            to={`/#${id}`}
            className={className}
            onClick={() => {
                scrollToTopIfSameRoute(`/#${id}`, location);
                onActivate?.();
            }}
        >
            {children}
        </Link>
    );
}

const SERVICES_NAV = [
    { to: "/services/crane-installation", label: "Crane Installation & Commissioning" },
    { to: "/services/self-standing", label: "Self-Standing Structure Installation" },
    { to: "/services/crane-dismantling", label: "Crane Dismantling & Decommissioning" },
    { to: "/services/site-clearance-structure-removal", label: "Site Clearance & Structure Removal" },
    { to: "/services/statutory-inspections", label: "Statutory Inspections & Load Testing" },
    { to: "/services/emergency-breakdown", label: "24/7 Breakdown Response" },
];

const chevronDownSvg = (
    <svg className="nav-dropdown-chevron" width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden>
        <path d="M2 4L6 8L10 4" stroke="currentColor" strokeWidth="1.5" />
    </svg>
);

const arrowSvg = (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.6" />
    </svg>
);

const menuIcon = (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.6" />
    </svg>
);

const brochureDownloadSvg = (
    <svg className="nav-cta-brochure-icon" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
            d="M12 5v10m0 0l-3.5-3.5M12 15l3.5-3.5"
            stroke="currentColor"
            strokeWidth="1.85"
            strokeLinecap="round"
            strokeLinejoin="round"
        />
        <path d="M5 19.25h14" stroke="currentColor" strokeWidth="1.85" strokeLinecap="round" />
    </svg>
);

export default function Navbar() {
    const location = useLocation();
    const [menuOpen, setMenuOpen] = useState(false);
    const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: "auto" });

    const closeMenu = () => setMenuOpen(false);
    const closeServicesDropdown = () => {
        if (document.activeElement instanceof HTMLElement) {
            document.activeElement.blur();
        }
    };

    return (
        <>
            <div className="top-bar">
                <div className="top-bar-inner">
                    <div className="top-bar-left">
                        <span className="ksa-tag">Operating in the Kingdom of Saudi Arabia</span>
                        <span>VAT&nbsp;•&nbsp;CR&nbsp;•&nbsp;SASO Registered</span>
                    </div>
                    <div className="top-bar-right">
                        <span>24/7&nbsp;Emergency:&nbsp;+966&nbsp;598&nbsp;872&nbsp;426</span>
                        <div className="lang-toggle">
                            <span className="lang-toggle-item active">EN</span>
                            <span className="lang-toggle-item link-disabled" aria-disabled="true" title="Coming soon">
                                عر
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="nav-backdrop">
            <nav className="nav">
                <div className="nav-inner">
                    <Link
                        to="/"
                        className="logo"
                        onClick={() => {
                            scrollToTopIfSameRoute("/", location);
                            scrollTop();
                        }}
                    >
                        <img
                            src={logoV1}
                            alt="Veltrixair Industries"
                            className="logo-img"
                            width={216}
                            height={58}
                        />
                    </Link>
                    <ul className="nav-links">
                        <li>
                            <NavLink to="/about" onClick={() => scrollToTopIfSameRoute("/about", location)}>
                                About
                            </NavLink>
                        </li>
                        <li className="nav-dropdown">
                            <SectionLink id="services" className="nav-dropdown-trigger">
                                Services
                                {chevronDownSvg}
                            </SectionLink>
                            <ul className="nav-dropdown-panel" role="menu">
                                {SERVICES_NAV.map(({ to, label }) => (
                                    <li key={to} role="none">
                                        <NavLink
                                            to={to}
                                            className={({ isActive }) => (isActive ? "active" : undefined)}
                                            role="menuitem"
                                            style={{ paddingLeft: "24px" }}
                                            onClick={() => {
                                                scrollToTopIfSameRoute(to, location);
                                                closeServicesDropdown();
                                            }}
                                        >
                                            {label}
                                        </NavLink>
                                    </li>
                                ))}
                            </ul>
                        </li>
                        <li>
                            <SectionLink id="why">Why Veltrixair</SectionLink>
                        </li>
                        <li>
                            <SectionLink id="industries">Industries</SectionLink>
                        </li>
                        <li>
                            <SectionLink id="coverage">Coverage</SectionLink>
                        </li>
                        <li>
                            <SectionLink id="standards">Standards</SectionLink>
                        </li>
                        <li>
                            <NavLink to="/careers" onClick={() => scrollToTopIfSameRoute("/careers", location)}>
                                Careers
                            </NavLink>
                        </li>
                    </ul>
                    <div className="nav-actions">
                        <Link
                            to="/quote"
                            className="nav-cta"
                            onClick={() => scrollToTopIfSameRoute("/quote", location)}
                        >
                            Request a Quote
                            {arrowSvg}
                        </Link>
                        <Link
                            to="/site-visit"
                            className="nav-cta nav-cta-alt"
                            onClick={() => scrollToTopIfSameRoute("/site-visit", location)}
                        >
                            Request Site Visit
                            {arrowSvg}
                        </Link>
                        <a
                            href={craneServiceBrochurePdf}
                            download="Veltrixair-crane-service-brochure6A.pdf"
                            className="nav-cta nav-cta-brochure"
                            aria-label="Download service brochure"
                            title="Download service brochure"
                        >
                            {brochureDownloadSvg}
                        </a>
                    </div>
                    <button
                        type="button"
                        className="nav-toggle"
                        aria-label="Menu"
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((o) => !o)}
                    >
                        {menuIcon}
                    </button>
                </div>
            </nav>
            </div>

            <div
                className={`mobile-menu${menuOpen ? " open" : ""}`}
                onClick={(e) => {
                    if (e.target.closest("a")) closeMenu();
                }}
            >
                <NavLink to="/about" onClick={() => scrollToTopIfSameRoute("/about", location)}>
                    About
                </NavLink>
                <details className="mobile-nav-services">
                    <summary className="mobile-nav-services-summary">Services {chevronDownSvg}</summary>
                    <div className="mobile-nav-services-links">
                        <SectionLink id="services" onActivate={closeMenu} className="mobile-nav-services-overview">
                            All services (overview)
                        </SectionLink>
                        {SERVICES_NAV.map(({ to, label }) => (
                            <NavLink
                                key={to}
                                to={to}
                                onClick={() => {
                                    scrollToTopIfSameRoute(to, location);
                                    closeMenu();
                                }}
                            >
                                {label}
                            </NavLink>
                        ))}
                    </div>
                </details>
                <SectionLink id="why" onActivate={closeMenu}>
                    Why Veltrixair
                </SectionLink>
                <SectionLink id="industries" onActivate={closeMenu}>
                    Industries
                </SectionLink>
                <SectionLink id="coverage" onActivate={closeMenu}>
                    Coverage
                </SectionLink>
                <SectionLink id="standards" onActivate={closeMenu}>
                    Standards
                </SectionLink>
                <NavLink to="/careers" onClick={() => scrollToTopIfSameRoute("/careers", location)}>
                    Careers
                </NavLink>
                <NavLink to="/quote" onClick={() => scrollToTopIfSameRoute("/quote", location)}>
                    Request a Quote
                </NavLink>
                <NavLink to="/site-visit" onClick={() => scrollToTopIfSameRoute("/site-visit", location)}>
                    Request Site Visit
                </NavLink>
                <a
                    href={craneServiceBrochurePdf}
                    download="Veltrixair-crane-service-brochure6A.pdf"
                    className="mobile-menu-brochure"
                    aria-label="Download service brochure"
                    title="Download service brochure"
                >
                    {brochureDownloadSvg}
                </a>
            </div>
        </>
    );
}
