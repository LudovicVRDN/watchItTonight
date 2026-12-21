import { useEffect, useState } from "react";
import type { Movie } from "../types/movie";
import { getMovies } from "../api/service";
import axios from "axios";

export function useDiscoverMovies() {
    const [data, setData] = useState<Movie[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);
    const [reloadKey, setReloadKey] = useState<number>(0);


    function refetch() {
        setReloadKey((n) => n + 1);
    }

    useEffect(() => {
        const controller = new AbortController()
        const loadMovies = async (): Promise<void> => {
            try {
                setLoading(true)
                setError(null)
                const randomMovies = await getMovies(controller.signal)
                setData(randomMovies)
            } catch (err) {
                if (axios.isCancel(err)) return
                setError("Impossible de charger les films pour le moment.")
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }

        loadMovies()
        return () => controller.abort()
    }, [reloadKey])

    return { data, loading, error, refetch }

}

