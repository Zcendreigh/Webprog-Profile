import Section from './Section'
import { skills } from '../data/profile'

export default function Skills() {
  return (
    <Section id="skills" title="Skills" gray>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((group) => (
          <div
            key={group.category}
            className="rounded-xl border border-neutral-200 bg-white p-6 transition hover:-translate-y-1 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-950"
          >
            <h3 className="mb-4 font-display font-bold">{group.category}</h3>
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li
                  key={item}
                  className="rounded-full bg-neutral-900 px-3 py-1 text-sm text-white dark:bg-white dark:text-neutral-900"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  )
}
