// export interface Movie {
//     id: number
//     title: string
//     original_title?: string
//     overview?: string
//     poster_path: string | null
//     backdrop_path?: string | null
//     release_date?: string
//     vote_average?: number
//     vote_count?: number
//     genre_ids?: number[]
// }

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
    poster_path: string
}

//Create interface MovieAPI for data Response

export interface MovieAPI {
    adult: boolean,
    backdrop_path: string,
    genre_ids: number[],
    id: number,
    original_language: string,
    original_title: string,
    overview: string,
    popularity: number,
    poster_path: string,
    release_date: string,
    title: string,
    video: boolean,
    vote_average: number,
    vote_count: number
}