// src/services/movieService.ts
import axios from "axios";
import type { Movie } from "../types/movie";

const TMDB_TOKEN = import.meta.env.VITE_TMDB_TOKEN;

axios.defaults.baseURL = "https://api.themoviedb.org/3";

export interface FetchMoviesParams {
  query: string;
  page?: number;
}

interface FetchMoviesResponse {
    page: number;
    results: Movie[];
    total_pages: number;
    total_results: number;
}

export async function fetchMovies({ query, page = 1 }: FetchMoviesParams): Promise<Movie[]> {
    const response = await axios.get<FetchMoviesResponse>("/search/movie", {
        params: {
            query,
            page,
            include_adult: false,
            language: "en-US",
        },
        headers: {
            Authorization: `Bearer ${TMDB_TOKEN}`,
        },
    });

    return response.data.results;
}
