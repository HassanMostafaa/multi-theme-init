import { ThemeToggle } from "./components/theme-toggle";

const benefits = [
  {
    title: "No dependency",
    description:
      "The setup uses only App Router, CSS variables, and localStorage.",
  },
  {
    title: "No flash on load",
    description:
      "A tiny script runs in the head and applies the saved theme before paint.",
  },
  {
    title: "Ready for more themes",
    description:
      "Add another data-theme block in CSS and another option in the toggle.",
  },
];

export default function Home() {
  return (
    <main className="flex min-h-screen bg-background px-6 py-16 text-foreground sm:px-10">
      <div className="mx-auto flex w-full max-w-5xl flex-1 items-center">
        <section className="w-full rounded-[2rem] border border-border bg-surface p-8 shadow-[0_24px_80px_rgba(0,0,0,0.08)] sm:p-12">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-muted">
                Multi Theme Init
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                Simple dark and light mode for a Next.js app.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-8 text-muted sm:text-lg">
                This project now uses a small production-friendly theme pattern:
                CSS variables define the tokens, `data-theme` swaps the values,
                and the selected theme is saved in local storage.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <span className="text-sm font-medium text-muted">
                Theme switcher
              </span>
              <ThemeToggle />
            </div>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {benefits.map((benefit) => (
              <article
                key={benefit.title}
                className="rounded-3xl border border-border bg-background p-5"
              >
                <h2 className="text-lg font-semibold">{benefit.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted">
                  {benefit.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-border bg-background p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">
              How to extend it
            </p>
            <p className="mt-4 text-sm leading-7 text-muted sm:text-base">
              If you want more than dark and light, add another{" "}
              <code>[data-theme=&quot;name&quot;]</code> block in{" "}
              <code>app/globals.css</code> and add that option to{" "}
              <code>app/theme.ts</code>.
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
