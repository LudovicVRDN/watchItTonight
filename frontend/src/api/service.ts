//Create function for fetch Movies from TMDB API

import type { Movie, TmdbDiscoverResponse } from "../types/movie";
import { adaptMovies } from "./adaptateur";
import { axiosFetchAPI } from "./client";

export async function getMovies(signal?: AbortSignal): Promise<Movie[]> {
    const randomPage: number = Math.floor(Math.random() * 50) + 1
    const movies: TmdbDiscoverResponse = await axiosFetchAPI("/discover/movie", { signal, params: { page: randomPage } });

    return movies.results.map((movie) => adaptMovies(movie))

}