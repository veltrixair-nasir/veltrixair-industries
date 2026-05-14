import { Link, useLocation } from "react-router-dom";
import logoV3 from "../assets/logo/logo-v3.png";
import { scrollToTopIfSameRoute } from "../utils/scrollSameRoute.js";
import "./Footer.scss";

export default function Footer() {
    const location = useLocation();

    return (
        <footer className="footer">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <Link
                            to="/"
                            className="logo"
                            onClick={() => {
                                scrollToTopIfSameRoute("/", location);
                                window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                            }}
                        >
                            <img
                                src={logoV3}
                                alt="Veltrixair Industries"
                                className="logo-img"
                                width={216}
                                height={58}
                            />
                        </Link>
                        <p>
                            A tri-vertical GCC enterprise headquartered in Riyadh — delivering Industries, IT
                            Products & Services and Data Privacy Advisory across the Kingdom of Saudi Arabia, the GCC
                            and India.
                        </p>
                    </div>

                    <div>
                        <h6>Crane Services</h6>
                        <ul>
                            <li>
                                <Link
                                    to="/services/crane-installation"
                                    onClick={() => {
                                        scrollToTopIfSameRoute("/services/crane-installation", location);
                                        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                                    }}
                                >
                                    Installation & Commissioning
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/services/self-standing"
                                    onClick={() => {
                                        scrollToTopIfSameRoute("/services/self-standing", location);
                                        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                                    }}
                                >
                                    Self-Standing Structures
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/services/crane-dismantling"
                                    onClick={() => {
                                        scrollToTopIfSameRoute("/services/crane-dismantling", location);
                                        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                                    }}
                                >
                                    Dismantling & Decommissioning
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/services/site-clearance-structure-removal"
                                    onClick={() => {
                                        scrollToTopIfSameRoute(
                                            "/services/site-clearance-structure-removal",
                                            location
                                        );
                                        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                                    }}
                                >
                                    Site Clearance & Removal
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/services/statutory-inspections"
                                    onClick={() => {
                                        scrollToTopIfSameRoute("/services/statutory-inspections", location);
                                        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                                    }}
                                >
                                    Statutory Inspections
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/services/emergency-breakdown"
                                    onClick={() => {
                                        scrollToTopIfSameRoute("/services/emergency-breakdown", location);
                                        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                                    }}
                                >
                                    24/7 Emergency Service
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div>
                        <h6>Group</h6>
                        <ul>
                            <li>
                                <Link to="/about" onClick={() => scrollToTopIfSameRoute("/about", location)}>
                                    About Veltrixair
                                </Link>
                            </li>
                            <li>
                                <a
                                    href="https://veltrixairtechnologies.com/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    IT Products & Services
                                </a>
                            </li>
                            <li>
                                <span className="link-disabled" aria-disabled="true" title="Coming soon">
                                    Data Privacy Advisory
                                </span>
                            </li>
                            <li>
                                <Link
                                    to="/leadership"
                                    onClick={() => {
                                        scrollToTopIfSameRoute("/leadership", location);
                                        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                                    }}
                                >
                                    Leadership
                                </Link>
                            </li>
                            <li>
                                <Link to="/careers">Careers</Link>
                            </li>
                            <li>
                                <Link
                                    to="/news"
                                    onClick={() => {
                                        scrollToTopIfSameRoute("/news", location);
                                        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                                    }}
                                >
                                    News & Insights
                                </Link>
                            </li>
                        </ul>
                    </div>

                    <div className="footer-contact">
                        <h6>Reach the Crane Desk</h6>
                        <p>
                            <strong>Riyadh Headquarters</strong>
                        </p>
                        <p>Kingdom of Saudi Arabia</p>
                        <p className="footer-mt">
                            <strong>Service:</strong> cranes@veltrixair.com
                        </p>
                        <p>
                            <strong>Sales:</strong> sales@veltrixair.com
                        </p>
                        <p className="footer-mt">
                            <strong>24/7 Desk:</strong> +966 598 872 426
                        </p>
                    </div>
                </div>

                <div className="footer-bottom">
                    <span>© 2026 Veltrixair · All rights reserved</span>
                    <div>
                        <Link
                            to="/privacy"
                            onClick={() => {
                                scrollToTopIfSameRoute("/privacy", location);
                                window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                            }}
                        >
                            Privacy
                        </Link>
                        <Link
                            to="/pdpl-notice"
                            onClick={() => {
                                scrollToTopIfSameRoute("/pdpl-notice", location);
                                window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                            }}
                        >
                            PDPL Notice
                        </Link>
                        <Link
                            to="/terms"
                            onClick={() => {
                                scrollToTopIfSameRoute("/terms", location);
                                window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                            }}
                        >
                            Terms
                        </Link>
                        <Link
                            to="/saso-compliance"
                            onClick={() => {
                                scrollToTopIfSameRoute("/saso-compliance", location);
                                window.scrollTo({ top: 0, left: 0, behavior: "auto" });
                            }}
                        >
                            SASO Compliance
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
