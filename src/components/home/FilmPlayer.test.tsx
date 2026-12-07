import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { HOME } from "@/lib/home";
import { FilmPlayer } from "./FilmPlayer";

const { film } = HOME.hero;

let spielt: boolean;

beforeEach(() => {
  spielt = false;
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() => {
    spielt = true;
    return Promise.resolve();
  });
});

afterEach(() => {
  vi.restoreAllMocks();
});

function film_() {
  const { container } = render(<FilmPlayer film={film} />);
  return container.querySelector("video")!;
}

describe("FilmPlayer", () => {
  it("waits with its poster until the visitor presses play, then plays with sound", () => {
    const v = film_();
    expect(v).not.toHaveAttribute("autoplay");
    expect(v.muted).toBe(false);
    expect(v.loop).toBe(false);
    expect(v.controls).toBe(true);
    expect(v).toHaveAttribute("playsinline");
    expect(v).toHaveAttribute("preload", "none");
    expect(v).toHaveAttribute("poster", film.poster);
    expect(v).toHaveAccessibleName(film.beschreibung);
    expect(spielt).toBe(false);
    expect(screen.queryByRole("button")).toBeNull();
    expect(screen.getByText("KI-generiertes Video")).toBeInTheDocument();
  });

  // On a phone the burnt-in captions are too small to read: the same line stands under the film.
  it("shows the caption of the running scene as text", () => {
    const { container } = render(<FilmPlayer film={film} />);
    const video = container.querySelector("video")!;
    const zeile = container.querySelector("[data-untertitel]")!;
    expect(zeile).toHaveTextContent(film.untertitel[0][2]);
    Object.defineProperty(video, "currentTime", { value: 16, configurable: true });
    fireEvent.timeUpdate(video);
    expect(zeile).toHaveTextContent("Wo liegt das Angebot für Huber?");
    Object.defineProperty(video, "currentTime", { value: 21, configurable: true });
    fireEvent.timeUpdate(video);
    expect(zeile).toHaveTextContent(/^$/);
  });
});
