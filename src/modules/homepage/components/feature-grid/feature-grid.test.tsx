import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FeatureGrid } from "./feature-grid";
import { featureGridMock } from "./feature-grid.mock";
describe("FeatureGrid", () => {
  it("renders every configured feature", () => {
    expect(featureGridMock.items.length).toBeGreaterThan(0);
    render(<FeatureGrid data={featureGridMock} />);
    for (const item of featureGridMock.items)
      expect(screen.getByRole("heading", { name: item.title })).toBeVisible();
  });
});
