import type { ObtainedPokemon } from "../../types/pokemon";
import { formatNameWithDash, capitalize } from "../../utils/formatHelper";
import { getColorByType } from "../../utils/typeColors";
import { formatDexNumber } from "../../utils/cardHelpers";
import styles from "./ObtainedList.module.css";
import { ShinyStar } from "../ShinyStar/ShinyStar";

interface ObtainedListProps {
    pkmnList: ObtainedPokemon[];
    onSelect: (pkmn: ObtainedPokemon) => void;
}

export function ObtainedList({ pkmnList, onSelect }: ObtainedListProps) {
    return (
        <ul className={styles.list}>
            {pkmnList.map((pkmn, index) => {
                const stripeColor = getColorByType(pkmn.types[0].type.name);

                return (
                    <li key={`${pkmn.id}-${pkmn.obtainedAt}-${index}`}>
                        <button type="button" className={styles.row} onClick={() => onSelect(pkmn)}>
                            <span className={styles.stripe} style={{ backgroundColor: stripeColor }} />
                            <span className={styles.thumb}>
                                {pkmn.img && <img className={styles.thumbImg} src={pkmn.img} alt="" />}
                            </span>
                            <span className={styles.info}>
                                <span className={`${styles.name}`}>
                                    {pkmn.isShiny && <ShinyStar />}
                                    {capitalize(pkmn.name)}
                                </span>
                                <span className={styles.meta}>
                                    No.{formatDexNumber(pkmn.id)} · {formatNameWithDash(pkmn.ability)}
                                </span>
                            </span>
                            <span className={styles.chevron} aria-hidden="true">▶</span>
                        </button>
                    </li>
                );
            })}
        </ul>
    );
}
