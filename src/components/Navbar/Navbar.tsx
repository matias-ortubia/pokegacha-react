import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css";

const linkClassName = ({ isActive }: { isActive: boolean }) =>
    `${styles.navbarButton} ${isActive ? styles.active : ""}`;

function CapsuleIcon() {
    return (
        <svg className={styles.icon} viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="2" y="0" width="5" height="1" />
            <rect x="0" y="1" width="9" height="3" />
            <rect x="0" y="5" width="9" height="3" />
            <rect x="2" y="8" width="5" height="1" />
        </svg>
    );
}

function GridIcon() {
    return (
        <svg className={styles.icon} viewBox="0 0 9 9" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="0" y="0" width="4" height="4" />
            <rect x="5" y="0" width="4" height="4" />
            <rect x="0" y="5" width="4" height="4" />
            <rect x="5" y="5" width="4" height="4" />
        </svg>
    );
}

export function Navbar() {
    return (
        <nav className={styles.navbar}>
            <NavLink to="/" end className={linkClassName}>
                <CapsuleIcon />
                <span className={styles.cursor} aria-hidden="true">▶</span>
                Catch
            </NavLink>
            <NavLink to="/obtained" className={linkClassName}>
                <GridIcon />
                <span className={styles.cursor} aria-hidden="true">▶</span>
                Obtained
            </NavLink>
        </nav>
    );
}
