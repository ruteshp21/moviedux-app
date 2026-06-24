const MovieCard = ({movie}) => {

    const getRatingClass = (rating) => {
        if (rating >= 8)
            return "rating-good";
        else if (rating < 8 && rating >= 5)
            return "rating-ok";
        else
            return "rating-bad";
    }

    const handleError = (event) => {
        event.target.src = "images/default.jpg";
    }

    return (
        <div className="movie-card" key={movie.id}>
            <img src={`images/${movie.image}`} alt={movie.title} onErrorCapture={handleError}/>
            <div className="movie-card-info">
                <h3 className="movie-card-title">{movie.title}</h3>
                <p className="movie-card-genre">{movie.genre}</p>
                <p className={`movie-card-rating ${getRatingClass(movie.rating)}`}>{movie.rating}</p>
            </div>
        </div>
    );
}

export default MovieCard;