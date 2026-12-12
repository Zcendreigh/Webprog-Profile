import { FiMail, FiGithub, FiLinkedin } from 'react-icons/fi'
import { profile, contacts } from '../data/profile'

const icons = {
  email: FiMail,
  github: FiGithub,
  linkedin: FiLinkedin,
}

const socials = contacts.filter((contact) => icons[contact.type])

export default function Footer() {
  return (
    <footer className="border-t border-neutral-200 px-4 py-8 dark:border-neutral-800">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-4 text-center md:flex-row md:justify-between md:text-left">
        <p className="text-sm text-neutral-600 dark:text-neutral-400">
          &copy; {new Date().getFullYear()} {profile.name}. Built with React, Vite and Tailwind CSS.
        </p>

        <ul className="flex gap-3">
          {socials.map((social) => {
            const Icon = icons[social.type]
            return (
              <li key={social.type}>
                <a
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-neutral-300 text-xl transition hover:bg-neutral-900 hover:text-white dark:border-neutral-700 dark:hover:bg-white dark:hover:text-neutral-900"
                >
                  <Icon />
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </footer>
  )
}
