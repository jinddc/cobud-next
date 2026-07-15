import { Icon, SpriteIcon } from "@/components/ui/icon";
import { Container } from "@/components/ui/container";

import type { FeatureNavigationData } from "./feature-navigation.types";

export function FeatureNavigation({ data }: { data: FeatureNavigationData }) {
  return (
    <nav
      aria-label={data.label}
      className="border-y border-[var(--border-default)] bg-white"
    >
      <Container>
        <ul className="grid grid-cols-3 divide-x divide-[var(--border-default)]">
          {data.items.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex min-h-14 items-center justify-center gap-2 px-3 py-3 text-sm font-semibold text-[var(--foreground-muted)] transition-colors hover:text-[var(--foreground-primary)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--action-primary)] sm:min-h-16 sm:text-base"
              >
                {item.icon === "check" ? (
                  <SpriteIcon name="check" size="sm" />
                ) : (
                  <Icon source={item.icon} size="sm" />
                )}
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
