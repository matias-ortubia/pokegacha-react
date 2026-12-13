import { useEffect, useState } from "react";
import type { Pokemon } from "../types/pokemon";
import { usePokemonPull } from "../hooks/usePokemonPull";
import { useObtainedPokemonContext } from "../context/ObtainedPokemonContext";
import { PokemonList } from "../components/PokemonList/PokemonList";
import { PokemonCarousel } from "../components/PokemonCarousel/PokemonCarousel";

const MOBILE_BREAKPOINT = 1024;

function useIsMobile() {
    const [isMobile, setIsMobile] = useState(() => window.innerWidth < MOBILE_BREAKPOINT);

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return isMobile;
}

export function GachaPage() {
    const [lastPull, setLastPull] = useState<Pokemon[]>([]);
    // Cambia en cada tirada para que el carrusel vuelva a la primera carta
    const [pullCount, setPullCount] = useState(0);
    const { singlePull, multiPull } = usePokemonPull();
    const { addPokemon, addPokemonList } = useObtainedPokemonContext();
    const isMobile = useIsMobile();

    const isPulling = singlePull.isPending || multiPull.isPending;
    const hasError = singlePull.isError || multiPull.isError;

    const handleSinglePull = () => {
        singlePull.mutate(undefined, {
            onSuccess: (pkmn) => {
                setLastPull([pkmn]);
                setPullCount((count) => count + 1);
                addPokemon(pkmn);
            },
        });
    };

    const handleMultiPull = () => {
        multiPull.mutate(undefined, {
            onSuccess: (pkmnList) => {
                setLastPull(pkmnList);
                setPullCount((count) => count + 1);
                addPokemonList(pkmnList);
            },
        });
    };

    return (
        <main className="gachaPage">
            <div className="gachaButtonsContainer">
                <button type="button" className="button pull" onClick={handleSinglePull} disabled={isPulling}>
                    Pull x1
                </button>
                <button type="button" className="button pull multi" onClick={handleMultiPull} disabled={isPulling}>
                    Pull x10
                </button>
            </div>

            {isPulling && (
                <p className="pullStatus" role="status">
                    Catching Pokémon...
                </p>
            )}

            {!isPulling && hasError && (
                <p className="pullStatus pullError" role="alert">
                    Something went wrong. Please, try again later.
                </p>
            )}

            {!isPulling && !hasError && lastPull.length === 0 && (
                <p className="pullStatus">Pull to catch new Pokémon!</p>
            )}

            {!isPulling && lastPull.length > 0 && (
                <section className="results">
                    <h2 className="resultsTitle">
                        You caught {lastPull.length} Pokémon!
                    </h2>
                    {isMobile && lastPull.length > 1
                        ? <PokemonCarousel key={pullCount} pkmnList={lastPull} />
                        : <PokemonList pkmnList={lastPull} />}
                </section>
            )}
        </main>
    );
}
