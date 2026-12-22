import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CelebrationBanner, LiveDot, SpringSwap } from "@/components/motion/primitives";

describe("motion primitives", () => {
  it("renders CelebrationBanner with XP and achievements", () => {
    render(<CelebrationBanner xpAwarded={125} achievements={[{ key: "first-lesson", title: "First steps" }]} />);
    expect(screen.getByText(/Every goal passes\. Lab complete!/i)).toBeInTheDocument();
    expect(screen.getByText("125")).toBeInTheDocument();
    expect(screen.getByText("First steps")).toBeInTheDocument();
  });

  it("renders CelebrationBanner when XP was already earned", () => {
    render(<CelebrationBanner xpAwarded={0} />);
    expect(screen.getByText(/already earned this lesson's XP/i)).toBeInTheDocument();
  });

  it("renders LiveDot and disables pulse ring under html.reduce-motion", () => {
    document.documentElement.classList.add("reduce-motion");
    const { container } = render(<LiveDot tone="success" pulse />);
    expect(container.querySelector(".kd-pulse-ring")).toBeNull();
    document.documentElement.classList.remove("reduce-motion");
  });

  it("renders SpringSwap child content", () => {
    render(
      <SpringSwap swapKey="passed">
        <span>ok</span>
      </SpringSwap>,
    );
    expect(screen.getByText("ok")).toBeInTheDocument();
  });
});
