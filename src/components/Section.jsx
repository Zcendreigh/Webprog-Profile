export default function Section({ id, title, gray = false, children }) {
  return (
    <section
      id={id}
      className={`scroll-mt-16 px-4 py-16 md:py-24 ${gray ? 'bg-neutral-100 dark:bg-neutral-900' : ''}`}
    >
      <div className="mx-auto max-w-5xl">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{title}</h2>
        <div className="mb-10 mt-3 h-1 w-14 rounded-full bg-neutral-900 dark:bg-white" />
        {children}
      </div>
    </section>
  )
}
