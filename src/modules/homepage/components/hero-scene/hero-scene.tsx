import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import type { HeroSceneData } from "./hero-scene.types";
export function HeroScene({ data }: { data: HeroSceneData }) {
  return (
    <section id="overview" className="overflow-hidden py-20 lg:py-28">
      <Container className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          {data.eyebrow ? (
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--action-primary)]">
              {data.eyebrow}
            </p>
          ) : null}
          <h1 className="mt-5 max-w-3xl text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            {data.title}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-[var(--foreground-muted)]">
            {data.description}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button asChild>
              <a href={data.primaryAction.href}>{data.primaryAction.label}</a>
            </Button>
            {data.secondaryAction ? (
              <a
                href={data.secondaryAction.href}
                className="inline-flex min-h-11 items-center justify-center rounded-xl border border-[var(--border-default)] px-5 text-sm font-semibold"
              >
                {data.secondaryAction.label}
              </a>
            ) : null}
          </div>
        </div>
        <div
          aria-label={data.visual.title}
          className="min-h-80 rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--background-surface)] p-8 shadow-[var(--shadow-lg)]"
        >
          <div className="mt-24 rounded-2xl border border-[var(--border-default)] bg-white p-5">
            <p className="font-semibold">{data.visual.title}</p>
            <p className="mt-2 text-sm leading-6 text-[var(--foreground-muted)]">
              {data.visual.description}
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
