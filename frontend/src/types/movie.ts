
export interface TmdbDiscoverResponse {
    page: number
    results: MovieAPI[]
    total_pages: number
    total_results: number
}

// Create interface Movie for type all const and let

export interface Movie {
    id: number,
    title: string,
    description: string,
    poster_path: string,
    watched?: boolean
}

//Create interface MovieAPI for data Response

export interface MovieAPI {
    adult: boolean,
    backdrop_path: string | null,
    genre_ids: number[],
    id: number,
    original_language: string,
    original_title: string,
    overview: string,
    popularity: number,
    poster_path: string | null,
    release_date: string,
    title: string,
    video: boolean,
    vote_average: number,
    vote_count: number
}

export type MovieAPIWithPoster = MovieAPI & { poster_path: string }