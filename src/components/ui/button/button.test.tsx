import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";
describe("Button", () => {
  it("forwards click behavior", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Start building</Button>);
    await user.click(screen.getByRole("button", { name: "Start building" }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
