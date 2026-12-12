import { useState } from 'react'
import { FiMail, FiPhone, FiGithub, FiLinkedin } from 'react-icons/fi'
import Section from './Section'
import { profile, contacts } from '../data/profile'

const icons = {
  email: FiMail,
  phone: FiPhone,
  github: FiGithub,
  linkedin: FiLinkedin,
}

const field =
  'w-full rounded-lg border border-neutral-300 bg-white px-3 py-2 focus:outline-none focus:ring-2 focus:ring-neutral-500 dark:border-neutral-700 dark:bg-neutral-950'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
    setSent(false)
  }

  const validate = () => {
    const newErrors = {}
    if (!form.name.trim()) newErrors.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) newErrors.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) newErrors.message = 'Your message should be at least 10 characters.'
    return newErrors
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = validate()
    setErrors(newErrors)

    if (Object.keys(newErrors).length > 0) return

    const subject = encodeURIComponent(`Portfolio message from ${form.name}`)
    const body = encodeURIComponent(`${form.message}\n\n${form.name} (${form.email})`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`

    setSent(true)
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <Section id="contact" title="Contact Me" gray>
      <div className="grid gap-10 md:grid-cols-2">
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <div>
            <label htmlFor="name" className="mb-1 block font-semibold">
              Name
            </label>
            <input id="name" name="name" type="text" value={form.name} onChange={handleChange} className={field} />
            {errors.name && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.name}</p>}
          </div>

          <div>
            <label htmlFor="email" className="mb-1 block font-semibold">
              Email
            </label>
            <input id="email" name="email" type="email" value={form.email} onChange={handleChange} className={field} />
            {errors.email && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="message" className="mb-1 block font-semibold">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows="5"
              value={form.message}
              onChange={handleChange}
              className={field}
            />
            {errors.message && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.message}</p>}
          </div>

          <button
            type="submit"
            className="rounded-full bg-neutral-900 px-6 py-2.5 font-semibold text-white transition hover:bg-neutral-700 dark:bg-white dark:text-neutral-900 dark:hover:bg-neutral-300"
          >
            Send Message
          </button>

          {sent && (
            <p role="status" className="font-semibold">
              Thank you! Your email app should open with your message.
            </p>
          )}
        </form>

        <ul className="space-y-4">
          {contacts.map((contact) => {
            const Icon = icons[contact.type]
            return (
              <li key={contact.label}>
                <a
                  href={contact.href}
                  target={contact.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 rounded-xl border border-neutral-200 bg-white p-4 transition hover:-translate-y-1 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-xl text-white dark:bg-white dark:text-neutral-900">
                    <Icon />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-semibold">{contact.label}</span>
                    <span className="block break-words text-neutral-600 dark:text-neutral-400">{contact.value}</span>
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      </div>
    </Section>
  )
}
