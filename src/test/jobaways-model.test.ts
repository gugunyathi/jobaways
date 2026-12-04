import { describe, expect, it } from "vitest";

import { JOBAWAYS_TERMS } from "@/features/pitch-deck/jobaways-model";

describe("Jobaways pitch terms", () => {
  it("sets the platform share at 20% of labour costs", () => {
    expect(JOBAWAYS_TERMS.labourTakeRate).toBe(0.2);
  });

  it("sets turnstile toilet access at R5", () => {
    expect(JOBAWAYS_TERMS.toiletAccessFeeZar).toBe(5);
  });

  it("requires employers to pay before worker pickup", () => {
    expect(JOBAWAYS_TERMS.employerPrepaymentRequired).toBe(true);
  });
});