export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 font-[family-name:var(--font-geist-sans)]">
      <main className="flex flex-col items-center text-center max-w-2xl">
        <span className="text-sm font-medium tracking-widest uppercase text-neutral-500 dark:text-neutral-400 mb-4">
          Your personal space
        </span>
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight text-neutral-900 dark:text-white">
          Capture your thoughts,
          <br />
          <span className="text-neutral-400 dark:text-neutral-500">one day at a time.</span>
        </h1>
        <p className="mt-6 text-lg text-neutral-600 dark:text-neutral-400 max-w-md">
          A simple, distraction-free journal to reflect, plan, and grow. Just you and your words.
        </p>
        <div className="flex gap-4 mt-10">
          <a
            href="/journal"
            className="rounded-full bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 px-6 py-3 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            Start writing
          </a>
          <a
            href="/about"
            className="rounded-full border border-neutral-300 dark:border-neutral-700 px-6 py-3 text-sm font-medium text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
          >
            Learn more
          </a>
        </div>
      </main>
    </div>
  );
}
