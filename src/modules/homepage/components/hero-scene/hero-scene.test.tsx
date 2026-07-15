import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { HeroScene } from "./hero-scene";
import { heroSceneMock } from "./hero-scene.mock";
describe("HeroScene", () => {
  it("renders configured actions", () => {
    render(<HeroScene data={heroSceneMock} />);
    expect(
      screen.getByRole("link", { name: heroSceneMock.primaryAction.label }),
    ).toHaveAttribute("href", heroSceneMock.primaryAction.href);
    expect(
      screen.getByRole("link", { name: heroSceneMock.secondaryAction!.label }),
    ).toHaveAttribute("href", heroSceneMock.secondaryAction!.href);
  });
});
