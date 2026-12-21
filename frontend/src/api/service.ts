//Create function for fetch Movies from TMDB API

import type { Movie, MovieAPI, MovieAPIWithPoster, TmdbDiscoverResponse } from "../types/movie";
import { adaptMovies } from "./adaptateur";
import { axiosFetchAPI } from "./client";

const hasPoster = (movie: MovieAPI): movie is MovieAPIWithPoster => movie.poster_path !== null

export async function getMovies(signal?: AbortSignal): Promise<Movie[]> {
    const randomPage: number = Math.floor(Math.random() * 50) + 1
    const movies: TmdbDiscoverResponse = await axiosFetchAPI("/discover/movie", { signal, params: { page: randomPage } });
    const filteredMovies = movies.results.filter(hasPoster)
    return filteredMovies.map((movie) => adaptMovies(movie))

}