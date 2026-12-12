import Section from './Section'
import { about, hobbies, goals } from '../data/profile'

const card = 'rounded-xl border border-neutral-200 p-6 dark:border-neutral-800'

export default function About() {
  return (
    <Section id="about" title="About Me">
      <div className="grid gap-10 md:grid-cols-2">
        <div className="space-y-4 text-lg text-neutral-700 dark:text-neutral-300">
          {about.map((text) => (
            <p key={text}>{text}</p>
          ))}
        </div>

        <div className="space-y-6">
          <div className={card}>
            <h3 className="mb-3 font-display font-bold">Hobbies &amp; Interests</h3>
            <ul className="space-y-1 text-neutral-700 dark:text-neutral-300">
              {hobbies.map((hobby) => (
                <li key={hobby.title}>
                  <span className="font-semibold">{hobby.title}:</span> {hobby.items.join(', ')}
                </li>
              ))}
            </ul>
          </div>

          <div className={card}>
            <h3 className="mb-3 font-display font-bold">Goals in Life</h3>
            <ul className="list-disc space-y-1 pl-5 text-neutral-700 dark:text-neutral-300">
              {goals.map((goal) => (
                <li key={goal}>{goal}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
