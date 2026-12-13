import { useEffect, useRef } from "react";
import type { Pokemon } from "../../types/pokemon";
import { capitalize } from "../../utils/formatHelper";
import { PokemonCard } from "../PokemonCard/PokemonCard";
import styles from "./PokemonModal.module.css";

interface PokemonModalProps {
    pkmn: Pokemon | null;
    onClose: () => void;
}

/**
 * Usa <dialog> nativo: showModal() ya resuelve el foco, la tecla Escape
 * y el fondo oscuro (::backdrop).
 */
export function PokemonModal({ pkmn, onClose }: PokemonModalProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog) return;

        if (pkmn && !dialog.open) dialog.showModal();
        if (!pkmn && dialog.open) dialog.close();
    }, [pkmn]);

    // Un click sobre el fondo llega con el propio <dialog> como target
    const handleClick = (e: React.MouseEvent<HTMLDialogElement>) => {
        if (e.target === e.currentTarget) onClose();
    };

    return (
        <dialog
            ref={dialogRef}
            className={styles.modal}
            onClose={onClose}
            onClick={handleClick}
            aria-label={pkmn ? `${capitalize(pkmn.name)} details` : undefined}
        >
            {pkmn && (
                <div className={styles.content}>
                    <button type="button" className={styles.closeButton} onClick={onClose} autoFocus>
                        ✕ Close
                    </button>
                    <PokemonCard pkmn={pkmn} />
                </div>
            )}
        </dialog>
    );
}
