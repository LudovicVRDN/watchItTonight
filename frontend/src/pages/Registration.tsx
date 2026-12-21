import { Link } from 'react-router-dom'
import Button from '../components/Button'

const Registration = () => {
  return (
    <section
      aria-labelledby="register-heading"
      className="flex max-w-md flex-col gap-25 md:w-full lg:gap-10 mt-10"
    >
      <h1
        id="register-heading"
        className="mb-6 text-center text-4xl font-bold text-brand-gold drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)]"
      >
        S'inscrire
      </h1>
      <form
        aria-labelledby="register-heading"
        aria-label="Formulaire d'inscription"
        className="flex flex-col gap-4 text-brand-gold"
      >
        <label htmlFor="email" className="text-2xl font-bold drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)]">
          Email:
        </label>
        <input
          type="email"
          id="email"
          name="email"
          required
          aria-required="true"
          autoComplete="email"
          placeholder="exemple@email.com"
          className="rounded-md border border-brand-gold bg-brand-navy/85 px-2 py-1 md:h-15 md:w-full  text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
        />

        <label htmlFor="password" className="text-2xl font-bold drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)]">
          Mot de passe:
        </label>
        <input
          type="password"
          id="password"
          name="password"
          required
          aria-required="true"
          autoComplete="new-password"
          placeholder="Votre mot de passe"
          className="rounded-md border border-brand-gold bg-brand-navy/85 px-2 py-1 md:h-15 md:w-full  text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
        />

        <label htmlFor="confirmPassword" className="text-2xl font-bold drop-shadow-[0_2px_4px_rgba(9,12,44,0.9)]">
          Confirmer le mot de passe:
        </label>
        <input
          type="password"
          id="confirmPassword"
          name="confirmPassword"
          required
          aria-required="true"
          autoComplete="new-password"
          placeholder="Confirmez votre mot de passe"
          className="rounded-md border border-brand-gold bg-brand-navy/85 px-2 py-1 md:h-15 md:w-full  text-white placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
        />

        <Button
          children="S'inscrire"
          type="submit"

          aria-label="Créer mon compte"
        />
        <p className="mt-2 text-center text-sm text-slate-300 md:text-base">
          Déjà un compte ?{' '}
          <Link
            to="/"
            className="rounded-sm font-semibold text-brand-gold underline underline-offset-4 transition-colors duration-200 hover:text-brand-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-gold"
          >
            Se connecter
          </Link>
        </p>
      </form>
    </section>
  )
}

export default Registration
