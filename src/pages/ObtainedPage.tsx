import { useMemo, useState } from "react";
import type { ObtainedPokemon, SortOption } from "../types/pokemon";
import { useObtainedPokemonContext } from "../context/ObtainedPokemonContext";
import { SortControls } from "../components/SortControls/SortControls";
import { ObtainedList } from "../components/ObtainedList/ObtainedList";
import { PokemonModal } from "../components/PokemonModal/PokemonModal";
import { sortById, sortByName, sortByType, sortByObtainedDate } from "../utils/listHelper";

function applySort(list: ObtainedPokemon[], sortOption: SortOption | null): ObtainedPokemon[] {
    switch (sortOption) {
        case "byId": return sortById(list);
        case "byIdDesc": return sortById(list, true);
        case "byName": return sortByName(list);
        case "byNameDesc": return sortByName(list, true);
        case "byType": return sortByType(list);
        case "byObtainedDate": return sortByObtainedDate(list);
        default: return list;
    }
}

export function ObtainedPage() {
    const { obtainedPkmnList } = useObtainedPokemonContext();
    const [sortOption, setSortOption] = useState<SortOption | null>(null);
    const [selectedPkmn, setSelectedPkmn] = useState<ObtainedPokemon | null>(null);

    const sortedList = useMemo(() => applySort(obtainedPkmnList, sortOption), [obtainedPkmnList, sortOption]);

    return (
        <main>
            <div className="pageToolbar">
                <h2 className="pageTitle">
                    Collection <span className="pageTitleCount">{obtainedPkmnList.length}</span>
                </h2>
                {sortedList.length > 0 && <SortControls onSortChange={setSortOption} />}
            </div>

            {sortedList.length === 0 ? (
                <p className="emptyState">
                    You haven't caught any Pokémon yet. Go to the <span>Catch</span> section to get some!
                </p>
            ) : (
                <ObtainedList pkmnList={sortedList} onSelect={setSelectedPkmn} />
            )}

            <PokemonModal pkmn={selectedPkmn} onClose={() => setSelectedPkmn(null)} />
        </main>
    );
}
