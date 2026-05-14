import { resolvePath } from "react-router-dom";

/** When the link target matches the current URL, the router often skips navigation; scroll to top anyway. */
export function scrollToTopIfSameRoute(to, location) {
    const from = `${location.pathname}${location.search || ""}`;
    const resolved = resolvePath(to, from);
    const same =
        resolved.pathname === location.pathname &&
        (resolved.hash || "") === (location.hash || "") &&
        (resolved.search || "") === (location.search || "");
    if (same) {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
}
