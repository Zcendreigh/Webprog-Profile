import { useMemo, useState } from 'react'
import Section from './Section'
import ProjectCard from './ProjectCard'
import { projects } from '../data/profile'

const categories = ['All', ...new Set(projects.map((project) => project.category))]

export default function Projects() {
  const [selected, setSelected] = useState('All')

  const visibleProjects = useMemo(() => {
    if (selected === 'All') return projects
    return projects.filter((project) => project.category === selected)
  }, [selected])

  return (
    <Section id="projects" title="Projects">
      <div className="mb-8 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelected(category)}
            aria-pressed={selected === category}
            className={`rounded-full border-2 border-neutral-900 px-4 py-1 font-semibold transition dark:border-white ${
              selected === category
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                : 'hover:bg-neutral-100 dark:hover:bg-neutral-800'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {visibleProjects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </Section>
  )
}
