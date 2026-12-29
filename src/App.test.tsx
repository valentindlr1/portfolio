import { cleanup, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import App from "./App.tsx";
import { content } from "./content.ts";

beforeEach(() => {
  localStorage.clear();
  history.replaceState(null, "", "/");
});
afterEach(cleanup);

describe("language", () => {
  it("follows ?lang= over the saved choice", () => {
    localStorage.setItem("lang", "en");
    history.replaceState(null, "", "/?lang=es");
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(content.es.hero.title);
    expect(document.documentElement.lang).toBe("es");
  });

  it("ignores a language it doesn't have", () => {
    history.replaceState(null, "", "/?lang=fr");
    localStorage.setItem("lang", "es");
    render(<App />);
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(content.es.hero.title);
  });

  it("switches language and remembers it", async () => {
    history.replaceState(null, "", "/?lang=en");
    render(<App />);
    await userEvent.click(screen.getByRole("button", { name: "Español" }));
    expect(screen.getByRole("heading", { level: 1 }).textContent).toBe(content.es.hero.title);
    expect(localStorage.getItem("lang")).toBe("es");
  });
});

describe("email demo", () => {
  it("updates the answer when the visitor changes an option", async () => {
    const { sim } = content.en.muebles;
    history.replaceState(null, "", "/?lang=en");
    render(<App />);
    expect(screen.getByText(sim.no)).toBeTruthy();
    expect(screen.getByText(sim.reasons.cooldown)).toBeTruthy();

    await userEvent.click(screen.getByRole("radio", { name: sim.seenOptions.recent }));
    expect(screen.getByText(sim.yes)).toBeTruthy();
    expect(screen.getByText(sim.reasons.cameBack)).toBeTruthy();
  });
});
