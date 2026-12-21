import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faFilm, faClapperboard, faMobileScreenButton } from '@fortawesome/free-solid-svg-icons'

const features = [
    {
        icon: faFilm,
        title: 'Une sélection inspirante',
        description: 'Des nouveautés, des tendances et des idées de films pour tous les goûts.',
    },
    {
        icon: faClapperboard,
        title: 'Une navigation fluide et moderne',
        description: 'Un design soigné, inspiré des salles obscures, pour une expérience visuelle optimale.',
    },
    {
        icon: faMobileScreenButton,
        title: 'Pensé pour vous',
        description: 'Une interface intuitive, rapide et accessible partout, à tout moment.',
    },
]

const About = () => {
    return (
        <div className="mx-auto mt-6 mb-10 flex w-full max-w-5xl flex-col gap-10 px-2 sm:px-4 md:mt-10 md:gap-12">
            {/* En-tête de présentation */}
            <section
                aria-labelledby="about-heading"
                className="flex flex-col items-center gap-4 text-center drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)]"
            >
                <h1
                    id="about-heading"
                    className="text-3xl font-bold text-brand-gold sm:text-4xl lg:text-5xl"
                >
                    C'est quoi WatchItTonight ?
                </h1>
                <p className="max-w-3xl text-base leading-relaxed font-medium text-slate-100 sm:text-lg lg:text-xl">
                    Bienvenue sur WatchItTonight, votre nouveau réflexe pour ne plus jamais passer des heures à vous demander quoi regarder ce soir.
                </p>
            </section>

            {/* Constat & Mission en 2 colonnes dès tablette */}
            <section
                aria-label="Notre histoire et notre mission"
                className="grid grid-cols-1 gap-6 md:grid-cols-2"
            >
                <article
                    aria-labelledby="about-origin"
                    className="flex flex-col gap-3 rounded-2xl border border-brand-gold/40 bg-brand-navy/85 p-6 shadow-xl backdrop-blur-sm sm:p-8"
                >
                    <h2 id="about-origin" className="text-xl font-bold text-brand-gold sm:text-2xl">
                        Le constat
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">
                        On s'est tous déjà retrouvés plantés devant l'écran, à faire défiler les catalogues pendant une heure sans jamais réussir à choisir. C'est de ce constat qu'est né WatchItTonight : l'envie de créer un espace simple, rapide et immersif pour vous aider à trouver le film parfait en quelques clics.
                    </p>
                </article>

                <article
                    aria-labelledby="about-mission"
                    className="flex flex-col gap-3 rounded-2xl border border-brand-gold/40 bg-brand-navy/85 p-6 shadow-xl backdrop-blur-sm sm:p-8"
                >
                    <h2 id="about-mission" className="text-xl font-bold text-brand-gold sm:text-2xl">
                        Notre mission
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-200 sm:text-base lg:text-lg">
                        Fini la galère du choix ! Que vous soyez à la recherche du dernier blockbuster qui fait parler de lui ou d'une pépite à découvrir blotti dans votre canapé, notre plateforme vous plonge immédiatement dans l'ambiance. Pensé spécialement pour être fluide et agréable, que vous naviguiez depuis votre téléphone, votre tablette ou votre ordinateur, le site met le cinéma à portée de main.
                    </p>
                </article>
            </section>

            {/* Pourquoi WatchItTonight ? en 3 cartes responsives */}
            <section aria-labelledby="about-why" className="flex flex-col gap-6">
                <h2
                    id="about-why"
                    className="text-center text-2xl font-bold text-brand-gold sm:text-3xl"
                >
                    Pourquoi WatchItTonight ?
                </h2>

                <ul
                    role="list"
                    aria-labelledby="about-why"
                    className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
                >
                    {features.map((feature) => (
                        <li
                            key={feature.title}
                            className="flex flex-col items-center gap-3 rounded-2xl border border-brand-gold/40 bg-brand-navy/85 p-6 text-center shadow-lg transition-transform duration-200 hover:-translate-y-1 hover:border-brand-gold"
                        >
                            <div
                                aria-hidden="true"
                                className="flex h-12 w-12 items-center justify-center rounded-full border border-brand-gold/60 bg-brand-gold/10 text-xl text-brand-gold"
                            >
                                <FontAwesomeIcon icon={feature.icon} />
                            </div>
                            <h3 className="text-lg font-bold text-brand-gold sm:text-xl">
                                {feature.title}
                            </h3>
                            <p className="text-sm leading-relaxed text-slate-200 sm:text-base">
                                {feature.description}
                            </p>
                        </li>
                    ))}
                </ul>
            </section>

            {/* Bannière de conclusion + CTA */}
            <section
                aria-label="Commencer l'expérience"
                className="flex flex-col items-center gap-5 rounded-2xl border border-brand-gold/50 bg-brand-navy/90 p-6 text-center shadow-xl sm:p-8"
            >
                <p className="max-w-2xl text-base leading-relaxed font-medium text-slate-100 sm:text-lg lg:text-xl">
                    Installez-vous confortablement, laissez-vous guider par nos suggestions, et passez une excellente soirée ciné avec WatchItTonight 
                </p>
                <div className="flex flex-wrap items-center justify-center gap-4">
                    <Link
                        to="/register"
                        className="rounded-md bg-brand-gold px-5 py-2.5 font-semibold text-brand-navy transition-colors duration-200 hover:bg-brand-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        Créer un compte
                    </Link>
                    <Link
                        to="/"
                        className="rounded-md border border-brand-gold bg-brand-navy px-5 py-2.5 font-semibold text-brand-gold transition-colors duration-200 hover:bg-brand-gold hover:text-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                    >
                        Retour à l'accueil
                    </Link>
                </div>
            </section>
        </div>
    )
}

export default About
