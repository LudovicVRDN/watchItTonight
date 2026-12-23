import { useState } from 'react'
import affiche1 from '../assets/Affiche1.jpg'
import affiche2 from '../assets/Affiche2.jpg'
import affiche3 from '../assets/Affiche3.jpg'
import affiche4 from '../assets/Affiche4.jpg'
import affiche5 from '../assets/Affiche5.jpg'
import affiche6 from '../assets/Affiche6.jpg'
import affiche7 from '../assets/Affiche7.jpg'
import Button from '../components/Button'
import MoviesShelf from '../components/MoviesShelf'
import type { Movie } from '../types/movie'

const initialMovie: Movie[] = [
  { id: 1, title: 'Film 1', description: "bla bla bla", poster_path: affiche1, watched: false },
  { id: 2, title: 'Film 2', description: "bla bla bla", poster_path: affiche2, watched: false },
  { id: 3, title: 'Film 3', description: "bla bla bla", poster_path: affiche3, watched: false },
  { id: 4, title: 'Film 4', description: "bla bla bla", poster_path: affiche4, watched: false },
  { id: 5, title: 'Film 5', description: "bla bla bla", poster_path: affiche5, watched: false },
  { id: 6, title: 'Film 6', description: "bla bla bla", poster_path: affiche6, watched: false },
  { id: 7, title: 'Film 7', description: "bla bla bla", poster_path: affiche7, watched: false },
]



const Dashboard = () => {
  const [watched, setWatched] = useState<Movie[]>([])
  const [watchLaterMovies, setWatchLaterMovies] = useState<Movie[]>(initialMovie)


  function handleMarkAsWatched(movieId: number) {
    const movie = watchLaterMovies.find(movie => movie.id === movieId)
    if (!movie) {
      return
    }
    setWatchLaterMovies((prev) => prev.filter((m) => m.id !== movieId))
    setWatched((prev) => [...prev, movie])

  }

  function handleMoveToWatchLater(movieId: number) {
    const movie = watched.find(movie => movie.id === movieId)
    if (!movie) {
      return
    }
    setWatched((prev) => prev.filter((m) => m.id !== movieId))
    setWatchLaterMovies((prev) => [...prev, movie])

  }

  return (
    <div className="flex w-full flex-col items-center justify-center gap-4">
      <section
        aria-labelledby="dashboard-heading"
        className="flex flex-col items-center justify-center gap-15 lg:gap-35"
      >
        <h1
          id="dashboard-heading"
          className="text-2xl font-bold text-brand-gold drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)] lg:text-4xl mt-5"
        >
          Bienvenue sur WatchItTonight
        </h1>
        <form
          aria-label="Rechercher un film par genre et par époque"
          className="mt-5 flex flex-col items-center gap-4"
        >
          <label
            htmlFor="search"
            className="text-lg font-bold text-brand-gold drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)] lg:text-2xl"
          >
            Choisis un genre de film :
          </label>
          <select
            id="search"
            name="search"
            aria-label="Choisir un genre de film"
            className="rounded-md border border-brand-gold bg-brand-navy/85 px-2 py-1 text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            <option value="">-- Sélectionner un genre --</option>
            <option value="28" className="text-white">Action</option>
            <option value="16" className="text-white">Animation</option>
            <option value="12" className="text-white">Aventure</option>
            <option value="35" className="text-white">Comédie</option>
            <option value="99" className="text-white">Documentaire</option>
            <option value="18" className="text-white">Drame</option>
            <option value="10751" className="text-white">Famille</option>
            <option value="14" className="text-white">Fantastique</option>
            <option value="27" className="text-white">Horreur</option>
            <option value="80" className="text-white">Policier</option>
            <option value="10749" className="text-white">Romance</option>
            <option value="878" className="text-white">Science-fiction</option>
            <option value="53" className="text-white">Thriller</option>
          </select>

          <label
            htmlFor="year"
            className="text-lg font-bold text-brand-gold drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)] lg:text-2xl"
          >
            Choisis une époque :
          </label>
          <select
            id="year"
            name="year"
            aria-label="Choisir une époque de sortie"
            className="rounded-md border border-brand-gold bg-brand-navy/85 px-2 py-1 text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            <option value="">-- Toutes les époques --</option>
            <option value="2020-2026" className="text-white">Films récents (depuis 2020)</option>
            <option value="2010-2019" className="text-white">Années 2010</option>
            <option value="2000-2009" className="text-white">Années 2000</option>
            <option value="1990-1999" className="text-white">Années 90</option>
            <option value="1980-1989" className="text-white">Années 80</option>
            <option value="1900-1979" className="text-white">Classiques (avant 1980)</option>
          </select>

          <Button
            type="submit"
            aria-label="Valider pour générer une liste de films selon le genre et l'époque"
          >
            Valider
          </Button>
        </form>
      </section>

      <MoviesShelf
        id="watch-later-heading"
        title="Films que je veux regarder"
        movies={watchLaterMovies}
        actionLabel="Je l'ai vu"
        onAction={handleMarkAsWatched}
        emptyMessage="Aucun film à afficher"
      />

      <MoviesShelf
        id="watched-heading"
        title="Films déjà vus"
        movies={watched}
        actionLabel="Regarder à nouveau"
        onAction={handleMoveToWatchLater}
        emptyMessage="Aucun film à afficher"
      />


    </div>
  )
}


export default Dashboard
