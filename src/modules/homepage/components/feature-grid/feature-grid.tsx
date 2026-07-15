import { Container } from "@/components/ui/container";
import type { FeatureGridData } from "./feature-grid.types";
export function FeatureGrid({ data }: { data: FeatureGridData }) {
  return (
    <section id="components" className="bg-[var(--background-surface)] py-20 lg:py-24">
      <Container>
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--action-primary)]">
          {data.eyebrow}
        </p>
        <h2 className="mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
          {data.title}
        </h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {data.items.map((item) => (
            <article
              id={item.id}
              key={item.title}
              className="rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-white p-6 shadow-[var(--shadow-sm)]"
            >
              <h3 className="text-lg font-semibold">{item.title}</h3>
              <p className="mt-3 leading-7 text-[var(--foreground-muted)]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
