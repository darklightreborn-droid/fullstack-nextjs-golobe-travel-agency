import { render, screen } from "@testing-library/react";
import { describe, expect, test, vi } from "vitest";
import { FallIntoTravel } from "@/components/sections/FallIntoTravel";

// next/image renders fine under jsdom but we stub it to a plain <img> so
// we don't have to worry about Next's optimizer in the test env.
vi.mock("next/image", () => ({
  default: ({ src, alt, ...rest }) => {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={typeof src === "string" ? src : ""} alt={alt} {...rest} />;
  },
}));

vi.mock("next/link", () => ({
  default: ({ href, children, ...rest }) => (
    <a href={typeof href === "string" ? href : "#"} {...rest}>
      {children}
    </a>
  ),
}));

describe("FallIntoTravel section", () => {
  test("Testing renders title, subtitle, and CTA pointing at the configured href", () => {
    render(<FallIntoTravel ctaLabel="Book Flight" ctaHref="/flights" />);

    const heading = screen.getByRole("heading", {
      level: 2,
      name: /fall into travel/i,
    });
    expect(heading).toBeTruthy();

    expect(screen.getByText(/going somewhere to celebrate/i)).toBeTruthy();

    const cta = screen.getByRole("link", { name: /book flight/i });
    expect(cta.getAttribute("href")).toBe("/flights");
  });

  test("Testing renders the four image collage with non-empty alt text", () => {
    render(<FallIntoTravel ctaLabel="Book Hotel" ctaHref="/hotels" />);

    const images = screen.getAllByRole("img");
    expect(images.length).toBe(4);
    images.forEach((img) => {
      expect(img.getAttribute("alt")).toBeTruthy();
      expect(img.getAttribute("src")).toMatch(
        /\/images\/fall-into-travel\/\d\.jpg$/,
      );
    });
  });

  test("Testing hides the CTA when no ctaHref is provided", () => {
    render(<FallIntoTravel />);
    expect(screen.queryByRole("link", { name: /book/i })).toBeNull();
  });
});
