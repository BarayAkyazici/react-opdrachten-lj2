import { useState } from 'react';
import Movie from './Movie';
import data from '../data.js';

const MovieList = () =>{
    const [movies, setMovies] = useState(data);
    return (
        <section className="movieList">
            {movies.map((movie) => (
                <Movie title={movie.title} author={movie.author} />
            ))};
        </section>
    )
}

