import type { Movie } from "../types/movie";
import Button from "./Button";

interface MoviesShelfProps {
    id: string;
    title: string;
    movies: Movie[];
    actionLabel: string;
    onAction: (movieId: number) => void;
    emptyMessage?: string
}

function MoviesShelf({
    id,
    title,
    movies,
    actionLabel,
    onAction,
    emptyMessage = 'Aucun film dans cette liste.',
}: MoviesShelfProps) {
    return (
        <section
            aria-labelledby={id}
            className="mt-10 flex w-full max-w-4xl flex-col items-center justify-center gap-4"
        >
            <h2 id={id} className="text-xl font-bold text-brand-gold lg:text-2xl">
                {title}
            </h2>

            {movies.length === 0 ? (
                <p className="text-sm text-slate-300 md:text-base">{emptyMessage}</p>
            ) : (
                <ul
                    role="list"
                    aria-labelledby={id}
                    className="flex w-full items-start gap-6 overflow-x-auto pb-3"
                >
                    {movies.map((movie) => (
                        <li key={movie.id} className="w-40 shrink-0">
                            <article
                                aria-label={movie.title}
                                className="flex flex-col items-center gap-2"
                            >
                                <figure className="h-60 w-full overflow-hidden rounded-md border border-brand-gold bg-brand-navy">
                                    <img
                                        src={movie.poster_path}
                                        alt={`Affiche du film ${movie.title}`}
                                        loading="lazy"
                                        className="h-full w-full object-cover"
                                    />
                                </figure>
                                <h3 className="text-center text-sm font-semibold text-white">
                                    {movie.title}
                                </h3>
                                <Button
                                    variant="darkblue"
                                    aria-label={`${actionLabel} : ${movie.title}`}
                                    onClick={() => onAction(movie.id)}
                                    className="w-full"
                                >
                                    {actionLabel}
                                </Button>
                            </article>
                        </li>
                    ))}
                </ul>
            )}
        </section>
    )
}

export default MoviesShelf