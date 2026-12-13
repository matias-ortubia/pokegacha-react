import { useRef, useState } from "react";
import type { Pokemon } from "../../types/pokemon";
import { PokemonCard } from "../PokemonCard/PokemonCard";
import styles from "./PokemonCarousel.module.css";

interface PokemonCarouselProps {
    pkmnList: Pokemon[];
}

const SWIPE_THRESHOLD = 50;

const pad = (n: number) => String(n).padStart(2, "0");

export function PokemonCarousel({ pkmnList }: PokemonCarouselProps) {
    const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
    const touchStartX = useRef(0);
    const touchEndX = useRef(0);

    const isFirstSlide = currentSlideIndex === 0;
    const isLastSlide = currentSlideIndex === pkmnList.length - 1;

    const goToPrev = () => setCurrentSlideIndex((index) => Math.max(0, index - 1));
    const goToNext = () => setCurrentSlideIndex((index) => Math.min(pkmnList.length - 1, index + 1));

    const handleTouchStart = (e: React.TouchEvent) => {
        touchStartX.current = e.touches[0].clientX;
        touchEndX.current = e.touches[0].clientX;
    };

    const handleTouchMove = (e: React.TouchEvent) => {
        touchEndX.current = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
        const diffX = touchEndX.current - touchStartX.current;

        if (diffX > SWIPE_THRESHOLD) {
            goToPrev(); // swipe hacia la derecha
        } else if (diffX < -SWIPE_THRESHOLD) {
            goToNext(); // swipe hacia la izquierda
        }

        touchStartX.current = 0;
        touchEndX.current = 0;
    };

    return (
        <div className={styles.carousel}>
            <div
                className={styles.carouselTrackContainer}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                <div
                    className={styles.carouselTrack}
                    style={{ transform: `translateX(-${currentSlideIndex * 100}%)` }}
                >
                    {pkmnList.map((pkmn, index) => (
                        <div
                            className={styles.carouselSlide}
                            key={`${pkmn.id}-${index}`}
                            aria-hidden={index !== currentSlideIndex}
                        >
                            <PokemonCard pkmn={pkmn} />
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.controls}>
                <button
                    type="button"
                    className={styles.arrow}
                    onClick={goToPrev}
                    disabled={isFirstSlide}
                    aria-label="Previous Pokémon"
                >
                    ◀
                </button>

                <div className={styles.carouselDots} aria-hidden="true">
                    {pkmnList.map((_, index) => (
                        <span
                            key={index}
                            className={`${styles.carouselDot} ${index === currentSlideIndex ? styles.active : ""}`}
                        />
                    ))}
                </div>

                <button
                    type="button"
                    className={styles.arrow}
                    onClick={goToNext}
                    disabled={isLastSlide}
                    aria-label="Next Pokémon"
                >
                    ▶
                </button>
            </div>

            <p className={styles.counter} aria-live="polite">
                {pad(currentSlideIndex + 1)} / {pad(pkmnList.length)}
            </p>
        </div>
    );
}
