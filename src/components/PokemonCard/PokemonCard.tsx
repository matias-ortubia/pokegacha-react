import type { Pokemon } from "../../types/pokemon";
import { formatNameWithDash, capitalize } from "../../utils/formatHelper";
import { getColorByType } from "../../utils/typeColors";
import { formatDexNumber } from "../../utils/cardHelpers";
import { ShinyStar } from "../ShinyStar/ShinyStar";
import styles from "./PokemonCard.module.css";

interface PokemonCardProps {
    pkmn: Pokemon;
}

export function PokemonCard({ pkmn }: PokemonCardProps) {
    const typeNames = pkmn.types.map((slot) => slot.type.name);

    return (
        <article className={styles.card} style={{ backgroundColor: getColorByType(typeNames[0]) }}>
            <div className={styles.namePlate}>
                <h3 className={styles.name}>
                    {pkmn.isShiny && <ShinyStar />}
                    {capitalize(pkmn.name)}
                </h3>
                <span className={styles.number}>No.{formatDexNumber(pkmn.id)}</span>
            </div>

            <div className={styles.spriteBox}>
                {pkmn.img && <img className={styles.sprite} src={pkmn.img} alt={pkmn.name} />}
            </div>

            <ul className={styles.types} aria-label="Types">
                {typeNames.map((typeName) => (
                    <li key={typeName} className={styles.typeChip}>
                        <span className={styles.typeDot} style={{ backgroundColor: getColorByType(typeName) }} />
                        {typeName}
                    </li>
                ))}
            </ul>

            <div className={styles.ability}>
                <span className={styles.label}>Ability</span>
                <span className={styles.abilityName}>{formatNameWithDash(pkmn.ability)}</span>
            </div>

            <ul className={styles.moves} aria-label="Moves">
                {pkmn.moves.map((move, index) => (
                    <li key={move?.name ?? index} className={styles.move}>
                        {move?.name != null ? formatNameWithDash(move.name) : " "}
                    </li>
                ))}
            </ul>
        </article>
    );
}
