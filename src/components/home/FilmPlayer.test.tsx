import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { act, fireEvent, render, screen } from "@testing-library/react";
import { HOME } from "@/lib/home";
import { FilmPlayer } from "./FilmPlayer";

const { film } = HOME.hero;

// jsdom has no media playback and no IntersectionObserver: a small stand-in that
// keeps `paused` honest, so the tests see what a visitor would see.
let sichtbar: (inView: boolean) => void;
let spielt: boolean;
let abgelehnt: boolean;
let reduced: boolean;

beforeEach(() => {
  spielt = false;
  abgelehnt = false;
  reduced = false;
  vi.spyOn(HTMLMediaElement.prototype, "play").mockImplementation(() => {
    if (abgelehnt) return Promise.reject(new DOMException("no", "NotAllowedError"));
    spielt = true;
    return Promise.resolve();
  });
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {
    spielt = false;
  });
  vi.spyOn(HTMLMediaElement.prototype, "paused", "get").mockImplementation(() => !spielt);
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(cb: (e: { isIntersecting: boolean }[]) => void) {
        sichtbar = (inView) => act(() => cb([{ isIntersecting: inView }]));
      }
      observe() {}
      disconnect() {}
    },
  );
  vi.stubGlobal("matchMedia", () => ({ matches: reduced }));
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function film_() {
  const { container } = render(<FilmPlayer film={film} />);
  return container.querySelector("video")!;
}
const tonKnopf = () => screen.queryByRole("button", { name: film.ton });

describe("FilmPlayer", () => {
  it("waits with its poster: silent, repeating, with the browser's controls", () => {
    const v = film_();
    expect(v.muted).toBe(true);
    expect(v.loop).toBe(true);
    expect(v.controls).toBe(true);
    expect(v).toHaveAttribute("playsinline");
    expect(v).toHaveAttribute("preload", "none");
    expect(v).toHaveAttribute("poster", film.poster);
    expect(v).toHaveAccessibleName(film.beschreibung);
    expect(spielt).toBe(false);
    expect(screen.getByText("KI-generiertes Video")).toBeInTheDocument();
  });

  it("plays in view, stops out of view and goes on when it comes back", () => {
    film_();
    sichtbar(true);
    expect(spielt).toBe(true);
    sichtbar(false);
    expect(spielt).toBe(false);
    sichtbar(true);
    expect(spielt).toBe(true);
  });

  // The observer reports „not in view“ first when the film starts below the fold.
  it("still starts when it was below the fold at first", () => {
    film_();
    sichtbar(false);
    sichtbar(true);
    expect(spielt).toBe(true);
  });

  it("stays paused when the visitor paused it", () => {
    const v = film_();
    sichtbar(true);
    v.pause();
    sichtbar(false);
    sichtbar(true);
    expect(spielt).toBe(false);
  });

  it("never starts by itself with reduced motion, the button still plays it", () => {
    reduced = true;
    film_();
    sichtbar(true);
    expect(spielt).toBe(false);
    fireEvent.click(tonKnopf()!);
    expect(spielt).toBe(true);
  });

  it("starts again from the beginning with sound, the button goes and the focus moves to the film", () => {
    const v = film_();
    sichtbar(true);
    v.currentTime = 20;
    fireEvent.click(tonKnopf()!);
    expect(v.currentTime).toBe(0);
    expect(v.muted).toBe(false);
    expect(spielt).toBe(true);
    expect(tonKnopf()).toBeNull();
    expect(v).toHaveFocus();
  });

  it("drops the button when the visitor turns the sound on in the controls", () => {
    const v = film_();
    v.muted = false;
    fireEvent(v, new Event("volumechange"));
    expect(tonKnopf()).toBeNull();
  });

  it("keeps quiet when the browser refuses to play", async () => {
    const fehler = vi.fn();
    process.on("unhandledRejection", fehler);
    abgelehnt = true;
    film_();
    sichtbar(true);
    await new Promise((r) => setTimeout(r, 0));
    process.off("unhandledRejection", fehler);
    expect(fehler).not.toHaveBeenCalled();
    expect(tonKnopf()).not.toBeNull();
  });

  // On a phone the burnt-in captions are too small to read: the same line stands under the film.
  it("shows the caption of the running scene as text", () => {
    const { container } = render(<FilmPlayer film={film} />);
    const video = container.querySelector("video")!;
    const zeile = container.querySelector("[data-untertitel]")!;
    expect(zeile).toHaveTextContent(film.untertitel[0][2]);
    Object.defineProperty(video, "currentTime", { value: 21, configurable: true });
    fireEvent.timeUpdate(video);
    expect(zeile).toHaveTextContent("Du musst das nicht mehr alleine machen.");
    Object.defineProperty(video, "currentTime", { value: 5, configurable: true });
    fireEvent.timeUpdate(video);
    expect(zeile).toHaveTextContent(/^$/);
  });
});
