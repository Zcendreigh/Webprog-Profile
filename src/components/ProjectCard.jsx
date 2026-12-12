export default function ProjectCard({ title, category, description, tags, link }) {
  return (
    <article className="flex flex-col rounded-xl border border-neutral-200 border-t-4 border-t-neutral-900 p-6 transition hover:-translate-y-1 hover:shadow-md dark:border-neutral-800 dark:border-t-white">
      <p className="mb-1 text-sm uppercase tracking-widest text-neutral-500 dark:text-neutral-400">{category}</p>
      <h3 className="font-display text-lg font-bold">{title}</h3>
      <p className="mt-3 grow text-neutral-700 dark:text-neutral-300">{description}</p>

      <ul className="mt-4 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <li
            key={tag}
            className="rounded-full border border-neutral-400 px-3 py-0.5 text-sm text-neutral-700 dark:border-neutral-600 dark:text-neutral-300"
          >
            {tag}
          </li>
        ))}
      </ul>

      {link && (
        <a href={link} target="_blank" rel="noopener noreferrer" className="mt-4 font-semibold underline">
          View project
        </a>
      )}
    </article>
  )
}
