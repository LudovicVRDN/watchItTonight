import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Carrousel from '../components/Carrousel'

const Home = () => {
    return (
        <div className="mt-10 flex w-full flex-col items-center gap-8 overflow-x-hidden md:mt-20 md:text-xl xl:mt-5">
            <section
                aria-labelledby="home-heading"
                aria-describedby="login-subtitle"
                className="mb-5 flex flex-col items-center justify-center gap-4"
            >
                <div className="drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)]">
                    <h1 id="home-heading" className="text-3xl font-semibold text-brand-gold md:text-4xl">
                        Bienvenue !
                    </h1>
                    <p id="login-subtitle" className="text-brand-gold">
                        Connexion:
                    </p>
                </div>
                <form
                    aria-label="Formulaire de connexion"
                    className="flex flex-col gap-4 text-brand-gold"
                >
                    <label htmlFor="username" className="drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)]">
                        Nom d'utilisateur:
                    </label>
                    <input
                        type="text"
                        id="username"
                        name="username"
                        required
                        aria-required="true"
                        autoComplete="username"
                        placeholder="Nom d'utilisateur"
                        className="rounded-md border border-brand-gold bg-brand-navy/85 px-2 py-1 text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                    />
                    <label htmlFor="password" className="drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)]">
                        Mot de passe:
                    </label>
                    <input
                        type="password"
                        id="password"
                        name="password"
                        required
                        aria-required="true"
                        autoComplete="current-password"
                        placeholder="Mot de passe"
                        className="rounded-md border border-brand-gold bg-brand-navy/85 px-2 py-1 text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
                    />
                    <Button children='Se connecter' type='submit' aria-label='Bouton de connexion'  />
                </form>
                <p className="text-center text-sm text-slate-300 md:text-base">
                    Pas encore de compte ?{' '}
                    <Link
                        to="/register"
                        className="font-semibold text-brand-gold underline underline-offset-4 transition-colors duration-200 hover:text-brand-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold rounded-sm"
                    >
                        S'inscrire
                    </Link>
                </p>
            </section>
            <Carrousel />
        </div>
    )
}

export default Home
