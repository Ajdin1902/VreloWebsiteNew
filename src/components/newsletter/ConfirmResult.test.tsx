// src/components/newsletter/ConfirmResult.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { ConfirmResult } from "./ConfirmResult";

describe("ConfirmResult", () => {
  it("shows the result as the page headline", () => {
    render(<ConfirmResult status="ok" />);
    expect(screen.getByRole("heading", { level: 1, name: /Bestätigt/i })).toBeInTheDocument();
  });
  it("hints how to keep future issues out of spam", () => {
    render(<ConfirmResult status="ok" />);
    expect(screen.getByText(/Spam-Ordner/i)).toBeInTheDocument();
    expect(screen.getByText(/Posteingang/i)).toBeInTheDocument();
  });
  it("shows a calm error + link back for invalid", () => {
    render(<ConfirmResult status="invalid" />);
    expect(screen.getByText(/ungültig oder abgelaufen/i)).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /Newsletter/i })).toHaveAttribute("href", "/newsletter");
  });
  it("shows a generic error for error", () => {
    render(<ConfirmResult status="error" />);
    expect(screen.getByText(/schiefgelaufen/i)).toBeInTheDocument();
  });
});
