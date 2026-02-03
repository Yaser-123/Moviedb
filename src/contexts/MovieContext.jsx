import { createContext, useState, useContext, useEffect } from "react";

const MovieContext = createContext();

// Custom hook for consuming the MovieContext
export const useMovieContext = () => useContext(MovieContext);

export const MovieProvider = ({ children }) => {
    const [favorites, setFavorites] = useState(() => {
        try {
            // Safely retrieve initial favorites from localStorage
            const storedFavs = localStorage.getItem("favorites");
            return storedFavs ? JSON.parse(storedFavs) : [];
        } catch (error) {
            console.error("Error reading from localStorage:", error);
            return [];
        }
    });

    useEffect(() => {
        try {
            // Safely save favorites to localStorage whenever it changes
            localStorage.setItem("favorites", JSON.stringify(favorites));
        } catch (error) {
            console.error("Error writing to localStorage:", error);
        }
    }, [favorites]);

    // Add a movie to favorites
    const addToFavorites = (movie) => {
        setFavorites((prev) => {
            if (prev.some((fav) => fav.id === movie.id)) {
                console.warn("Movie already in favorites:", movie);
                return prev; // Avoid duplicates
            }
            return [...prev, movie];
        });
    };

    // Remove a movie from favorites by ID
    const removeFromFavorites = (movieId) => {
        setFavorites((prev) => prev.filter((movie) => movie.id !== movieId));
    };

    // Check if a movie is in favorites
    const isFavorite = (movieId) => {
        return favorites.some((movie) => movie.id === movieId);
    };

    const value = {
        favorites,
        addToFavorites,
        removeFromFavorites,
        isFavorite,
    };

    return (
        <MovieContext.Provider value={value}>
            {children}
        </MovieContext.Provider>
    );
};
