export default function Home() {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-6 font-[family-name:var(--font-geist-sans)] overflow-hidden">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-100 via-white to-white dark:from-gray-900 dark:via-gray-950 dark:to-black" />

      {/* Decorative blobs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-purple-300/20 dark:bg-purple-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-20 w-72 h-72 bg-blue-300/20 dark:bg-blue-500/10 rounded-full blur-3xl" />

      <main className="relative max-w-3xl text-center space-y-8">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/50 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur-sm">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
          </span>
          Now in early access
        </div>

        {/* Heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1]">
          Build something{" "}
          <span className="bg-gradient-to-r from-purple-600 to-blue-500 bg-clip-text text-transparent">
            remarkable
          </span>
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-xl text-muted-foreground max-w-xl mx-auto leading-relaxed">
          A modern platform to ship faster, iterate with confidence, and delight
          your users — from first commit to production.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
          <a
            href="#"
            className="inline-flex h-12 items-center justify-center rounded-full bg-foreground px-8 text-sm font-medium text-background shadow-lg shadow-foreground/10 transition-all hover:scale-105 hover:shadow-xl hover:shadow-foreground/20 active:scale-100"
          >
            Get Started
          </a>
          <a
            href="#"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border px-8 text-sm font-medium text-foreground transition-all hover:bg-muted hover:scale-105 active:scale-100"
          >
            Learn More →
          </a>
        </div>

        {/* Social proof */}
        <div className="pt-8 flex flex-col items-center gap-3">
          <div className="flex -space-x-2">
            {[
              "bg-gradient-to-br from-purple-400 to-purple-600",
              "bg-gradient-to-br from-blue-400 to-blue-600",
              "bg-gradient-to-br from-emerald-400 to-emerald-600",
              "bg-gradient-to-br from-amber-400 to-amber-600",
              "bg-gradient-to-br from-rose-400 to-rose-600",
            ].map((bg, i) => (
              <div
                key={i}
                className={`w-8 h-8 rounded-full ${bg} border-2 border-background`}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground">
            Trusted by{" "}
            <span className="font-semibold text-foreground">2,000+</span>{" "}
            developers
          </p>
        </div>
      </main>
    </div>
  );
}
