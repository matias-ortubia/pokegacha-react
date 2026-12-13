/** Color del marco y la franja para Pokémon shiny (reemplaza al color del tipo). */
export const SHINY_COLOR = "#f8d030";

/** 25 -> "025", 1025 -> "1025" */
export function formatDexNumber(id: number): string {
    return String(id).padStart(3, "0");
}
