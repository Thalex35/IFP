import { describe, expect, it } from "vitest";

import { officeSkillsProgram } from "@/lib/institution";

describe("Confirmed training terms", () => {
  it("sets the program duration to four months", () => {
    expect(officeSkillsProgram.durationMonths).toBe(4);
  });

  it("sets the registration fee to 500 HTG", () => {
    expect(officeSkillsProgram.fees.registration).toBe(500);
    expect(officeSkillsProgram.fees.currency).toBe("HTG");
  });

  it("sets the training fee to 2,500 HTG", () => {
    expect(officeSkillsProgram.fees.training).toBe(2500);
    expect(officeSkillsProgram.fees.currency).toBe("HTG");
  });
});