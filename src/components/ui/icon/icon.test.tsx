import { Search } from "lucide-react";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";

import { Icon } from "./icon";
import { SpriteIcon } from "./sprite-icon";

describe("Icon", () => {
  it("hides decorative icons from assistive technology", () => {
    const { container } = render(<Icon source={Search} />);

    expect(container.firstElementChild).toHaveAttribute("aria-hidden", "true");
  });

  it("exposes a meaningful icon through its label", () => {
    render(<Icon source={Search} decorative={false} label="Search" size="lg" />);

    const icon = screen.getByRole("img", { name: "Search" });
    expect(icon).toHaveAttribute("data-icon-size", "lg");
    expect(icon).toHaveStyle({ "--icon-size": "24px" });
  });

  it("references the requested sprite symbol", () => {
    const { container } = render(
      <SpriteIcon name="check" decorative={false} label="Complete" />,
    );

    expect(screen.getByRole("img", { name: "Complete" })).toBeVisible();
    expect(container.querySelector("use")).toHaveAttribute(
      "href",
      "/icons/sprite.svg#check",
    );
  });
});
