import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { HeroVideo } from "@/components/hero-video";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

describe("Video nền", () => {
  it("không tự phát khi người xem hạn chế chuyển động", () => {
    vi.spyOn(window, "matchMedia").mockReturnValue({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    } as unknown as MediaQueryList);
    const play = vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    render(<HeroVideo src="/workshop.mp4" poster="/workshop.webp" />);
    expect(play).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole("button", { name: "Phát video nền" }));
    expect(play).toHaveBeenCalledOnce();
  });

  it("cho phép tạm dừng video đang phát", () => {
    vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue();
    const pause = vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
    render(<HeroVideo src="/workshop.mp4" poster="/workshop.webp" />);
    const video = screen.getByTestId("hero-video");
    Object.defineProperty(video, "paused", { value: false, configurable: true });
    fireEvent.play(video);
    fireEvent.click(screen.getByRole("button", { name: "Tạm dừng video nền" }));
    expect(pause).toHaveBeenCalledOnce();
  });
});
