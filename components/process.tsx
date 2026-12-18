import { process } from "@/content/data/offers"

export default function Process() {
  return (
    <section className="bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base text-primary">How it works</h2>
          <h3>Clear steps, fixed prices, no jargon</h3>
        </div>
        <ol className="mx-auto mt-16 grid max-w-2xl list-none gap-8 p-0 lg:max-w-none lg:grid-cols-4">
          {process.map((s) => (
            <li key={s.step} className="rounded-2xl border bg-background p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-lg font-bold text-primary-foreground">
                {s.step}
              </div>
              <h4 className="mt-4 text-lg font-semibold text-foreground">{s.title}</h4>
              <p className="text-base leading-7">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
