import styles from "./ShinyStar.module.css";

export function ShinyStar() {
    return (
        <svg className={styles.star} viewBox="0 0 7 7" shapeRendering="crispEdges" role="img" aria-label="Shiny">
            <rect x="3" y="0" width="1" height="7" />
            <rect x="0" y="3" width="7" height="1" />
            <rect x="2" y="2" width="3" height="3" />
        </svg>
    );
}
