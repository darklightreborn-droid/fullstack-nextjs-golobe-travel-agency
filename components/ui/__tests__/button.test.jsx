import { describe, test, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Button, buttonVariants } from "../button.jsx";

describe("Testing Button primary blue brand color (LCE-2)", () => {
  test("Testing default variant renders with bg-primary class", () => {
    render(<Button>Click me</Button>);
    const button = screen.getByRole("button", { name: /click me/i });
    expect(button.className).toContain("bg-primary");
    expect(button.className).toContain("text-primary-foreground");
  });

  test("Testing default variant applies blue hover state (#60A5FA)", () => {
    const classes = buttonVariants({ variant: "default" });
    expect(classes).toContain("hover:bg-[#60A5FA]");
  });

  test("Testing default variant applies blue active state (#2563EB)", () => {
    const classes = buttonVariants({ variant: "default" });
    expect(classes).toContain("active:bg-[#2563EB]");
  });

  test("Testing default variant applies blue focus state (#93C5FD)", () => {
    const classes = buttonVariants({ variant: "default" });
    expect(classes).toContain("focus:bg-[#93C5FD]");
  });

  test("Testing default variant does not include legacy green hover/active/focus shades", () => {
    const classes = buttonVariants({ variant: "default" });
    // Old green tints from the previous brand color (mint green HSL 159 44% 69%)
    expect(classes).not.toMatch(/#8DD3BB/i);
    expect(classes).not.toMatch(/#6FBFA5/i);
    expect(classes).not.toMatch(/#B0E0CF/i);
  });
});
