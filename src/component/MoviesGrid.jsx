import { useState } from "react";
import "../styles.css"
import MovieCard from "./MovieCard";

const MoviesGrid = ({ movies }) => {
    const[searchTerm, setSearchTerm] = useState("");
    const[genre, setGenre] = useState("All Genre");
    const[rating, setRating] = useState("All");

    const handleSearchChange = (event) => {
        setSearchTerm(event.target.value);
    }

    const handleGenreChange = (event) => {
        setGenre(event.target.value);
    }

    const handleRatingChange = (event) => {
        setRating(event.target.value);
    }

    const filterGenre = (movie, genre) => {
        return genre === "All Genre" || movie.genre.toLowerCase().includes(genre.toLowerCase());
    }

    const matchSerchTerm = (movie, searchTerm) => {
        return movie.title.toLowerCase().includes(searchTerm.toLowerCase())
    }

    const filterRating = (movie, rating) => {
        switch(rating) {
            case "All":
                return true;
            case "Good":
                return movie.rating >= 8;
            case "Ok":
                return movie.rating >= 5 && movie.rating < 8;
            case "Bad":
                return movie.rating < 5;
            default:
                return false;
        }
    }

    const filteredMovies =  movies.filter(movie => (
        filterGenre(movie, genre) &&
        filterRating(movie, rating) &&
        matchSerchTerm(movie, searchTerm)
    ));

    return (
        <>
        <input className="search-input" type="text" value={searchTerm} placeholder="Search for a movie..." onChange={handleSearchChange}/>
        <div className="filter-bar">
            <div className="filter-slot">
                <label>Genre</label>
                <select className="filter-dropdown" value={genre} onChange={handleGenreChange}>
                    <option>All Genre</option>
                    <option>Action</option>
                    <option>Drama</option>
                    <option>Horror</option>
                    <option>Fantasy</option>
                </select>
            </div>
            <div className="filter-slot">
                <label>Rating</label>
                <select className="filter-dropdown" value={rating} onChange={handleRatingChange}>
                    <option>All</option>
                    <option>Good</option>
                    <option>Ok</option>
                    <option>Bad</option>
                </select>
            </div>
            
        </div>
        <div className="movies-grid">
            { 
                filteredMovies.map(movie => (
                    <MovieCard movie={movie} key={movie.id}/>
                ))
            }
        </div>
        </>
    );
}

export default MoviesGrid;