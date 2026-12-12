import { profile } from '../data/profile'
import { asset } from '../utils/assetPath'

export default function Hero() {
  return (
    <section id="home" className="flex min-h-[calc(100vh-4rem)] items-center px-4 py-12">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-10 text-center md:flex-row md:gap-14 md:text-left">
        <img
          src={asset(profile.photo)}
          alt={`Photo of ${profile.name}`}
          className="h-44 w-44 shrink-0 rounded-full border-4 border-neutral-900 object-cover md:h-64 md:w-64 dark:border-white"
        />

        <div>
          <p className="mb-2 text-sm uppercase tracking-widest text-neutral-500 dark:text-neutral-400">
            Hello, I'm
          </p>
          <h1 className="font-display text-4xl font-extrabold md:text-6xl">{profile.name}</h1>
          <p className="mt-3 text-lg font-medium text-neutral-700 dark:text-neutral-300">{profile.role}</p>
          <p className="mt-4 max-w-xl text-neutral-600 dark:text-neutral-400">{profile.tagline}</p>

          <div className="mt-8 flex flex-wrap justify-center gap-3 md:justify-start">
            <a
              href="#projects"
              className="rounded-full bg-neutral-900 px-6 py-2.5 font-semibold text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-300"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border-2 border-neutral-900 px-6 py-2 font-semibold transition hover:bg-neutral-900 hover:text-white dark:border-white dark:hover:bg-white dark:hover:text-neutral-900"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
