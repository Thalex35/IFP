export const staffRoles = ["administrator", "secretary"] as const;
export type StaffRole = (typeof staffRoles)[number];

/** Returns the staff role granting private access, or null when the account has none. */
export function resolveStaffRole(roles: ReadonlyArray<string>): StaffRole | null {
  if (roles.includes("administrator")) return "administrator";
  if (roles.includes("secretary")) return "secretary";
  return null;
}
