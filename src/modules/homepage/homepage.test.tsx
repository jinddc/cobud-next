import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Homepage } from "./homepage";
describe("Homepage", () => {
  it("composes the primary sections", () => {
    render(<Homepage />);
    expect(screen.getByRole("heading", { level: 1 })).toBeVisible();
    expect(
      screen.getByRole("heading", {
        name: "A small system that stays close to the design and repository.",
      }),
    ).toBeVisible();
  });
});
