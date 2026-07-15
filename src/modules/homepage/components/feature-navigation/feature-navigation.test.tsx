import { render, screen, within } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { FeatureNavigation } from "./feature-navigation";
import { featureNavigationMock } from "./feature-navigation.mock";

describe("FeatureNavigation", () => {
  it("renders every configured item with its destination", () => {
    render(<FeatureNavigation data={featureNavigationMock} />);

    for (const item of featureNavigationMock.items) {
      expect(screen.getByRole("link", { name: item.label })).toHaveAttribute(
        "href",
        item.href,
      );
    }
  });

  it("exposes a labelled navigation landmark and hides redundant icons", () => {
    const { container } = render(<FeatureNavigation data={featureNavigationMock} />);
    const navigation = screen.getByRole("navigation", { name: "Feature navigation" });

    expect(within(navigation).getAllByRole("link")).toHaveLength(3);
    expect(container.querySelectorAll('.icon-frame[aria-hidden="true"]')).toHaveLength(3);
    expect(within(navigation).queryByRole("img")).not.toBeInTheDocument();
  });

  it("uses the existing sprite for the verification item only", () => {
    const { container } = render(<FeatureNavigation data={featureNavigationMock} />);

    const spriteReferences = container.querySelectorAll("use");
    expect(spriteReferences).toHaveLength(1);
    expect(spriteReferences[0]).toHaveAttribute("href", "/icons/sprite.svg#check");
  });
});
