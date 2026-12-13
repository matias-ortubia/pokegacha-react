import type { SortOption } from "../../types/pokemon";
import styles from "./SortControls.module.css";

interface SortControlsProps {
    onSortChange: (option: SortOption | null) => void;
}

export function SortControls({ onSortChange }: SortControlsProps) {
    return (
        <label className={styles.sortControl}>
            Sort by
            <span className={styles.selectWrapper}>
                <select
                    id="sortingSelector"
                    className={styles.sortingSelector}
                    defaultValue=""
                    onChange={(e) => {
                        const value = e.target.value as SortOption | "";
                        onSortChange(value || null);
                    }}
                >
                    <option value="">Default</option>
                    <option value="byId">ID</option>
                    <option value="byType">Type</option>
                    <option value="byName">Name</option>
                    <option value="byObtainedDate">Obtained Date</option>
                </select>
            </span>
        </label>
    );
}
