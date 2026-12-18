import { problems } from "@/content/data/offers"

export default function Problems() {
  return (
    <section className="bg-muted/40 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base text-primary">Sound familiar?</h2>
          <h3>The problems I solve</h3>
        </div>
        <div className="mx-auto mt-16 grid max-w-2xl gap-8 lg:max-w-none lg:grid-cols-3">
          {problems.map((p) => (
            <div key={p.title} className="rounded-2xl border bg-background p-8">
              <h4 className="text-xl font-semibold text-foreground">{p.title}</h4>
              <p className="text-base leading-7">{p.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
