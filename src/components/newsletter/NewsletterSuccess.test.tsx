// src/components/newsletter/NewsletterSuccess.test.tsx
import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { NewsletterSuccess } from "./NewsletterSuccess";

describe("NewsletterSuccess", () => {
  it("says as a status that the confirmation is still missing", () => {
    render(<NewsletterSuccess />);
    expect(screen.getByRole("status")).toHaveTextContent(/Fast geschafft.*bestätige deine Anmeldung/i);
  });

  it("hints that the confirmation mail may land in the spam folder", () => {
    render(<NewsletterSuccess />);
    expect(screen.getByRole("status")).toHaveTextContent(/Spam-Ordner/i);
  });
});
