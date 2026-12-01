import { describe, expect, it } from "vitest";
import { resolveStaffRole } from "@/lib/staff-access";

describe("staff access", () => {
  it("grants Administrator access", () => expect(resolveStaffRole(["administrator"])).toBe("administrator"));
  it("grants Secretary access", () => expect(resolveStaffRole(["secretary"])).toBe("secretary"));
  it("denies accounts without a staff role", () => expect(resolveStaffRole([])).toBeNull());
});
