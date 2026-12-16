import type { Movie, MovieAPI } from "../types/movie";

export function adaptMovies(brut: MovieAPI): Movie {
    const newObject: Movie = {
        id: brut.id,
        title: brut.title,
        description: brut.overview,
        poster_path: brut.poster_path
    };
    return newObject;
}