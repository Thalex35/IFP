# IFP — Sprint 1 implementation plan

## Prerequisite: inspect the design

The Figma Make editor is accessible, but its embedded application preview returns **401 Unauthorized**. The actual public-page and dashboard designs have **not** been reviewed. No visual redesign or major implementation will proceed until a public preview link or sufficient screenshots are supplied.

Once accessible, review public pages, dashboard navigation, typography, spacing, colors, controls, and mobile layouts. Use the uploaded IFP logo and derive the favicon from that same image.

## 1. Public institutional website

Create Home, About IFP, Programs, Enrollment, and Contact as distinct pages with shared navigation and footer, following the prototype.

- **Home:** IFP name and supplied slogan, institutional introduction, mission preview, current program, reasons to choose IFP grounded in its stated values, enrollment call-to-action, and contact section.
- **About:** background, mission, vision, core values, and gradual institutional expansion, using supplied facts without inventing founding history or policies.
- **Programs:** Informatics & Office Skills, its four-month duration and five supplied modules; structure content for later programs.
- **Enrollment:** registration fee **500 HTG**, training fee **2,500 HTG**, duration and confirmed schedules, instructions, and requirements. Do not describe the training fee as monthly without confirmation. No public student registration form.
- **Contact:** confirmed phone, location, and optional WhatsApp/social links. Omit unavailable channels. Only add a contact form if its delivery destination is confirmed and actual delivery is implemented.

English/French switching and light/dark themes apply across the website and private application. Add individual page titles and social-sharing descriptions.

## 2. Backend proposal — confirm before activation

**Recommended service:** Lovable Cloud, providing managed PostgreSQL data storage, staff authentication, and file storage. No service is connected or activated yet.

- **Management and ownership:** infrastructure is managed by Lovable and access is governed by the project/workspace permissions. Confirm IFP’s designated owner and authorized maintainers before staff provisioning. Legal ownership and specific contractual rights have not been verified.
- **Persistence:** staff identities and role assignments persist in managed storage, not browser storage. Future operational records will be added in their respective sprints; do not create student/payment workflows now.
- **Exports and backups:** database export is documented under More → Database → Manage → Settings → Export data. Export is not a verified automatic backup or restore service. Automatic-backup retention, point-in-time recovery, file-storage backup coverage, restore procedure, and any associated costs must be verified before relying on them. Agree on an IFP-controlled export/backup arrangement.
- **Potential costs:** usage-based charges depend on instance size, activity, and data transfer. Documentation lists a **20-credit monthly Cloud allowance** for Free and standard paid workspaces; contract terms can differ. Usage beyond allowance consumes credits. Exact monthly cost and this workspace’s entitlement are not yet verified. Credit exhaustion can pause Cloud after a grace period.

Obtain agreement on this proposal before enabling Cloud. Review documentation: https://docs.lovable.dev/features/cloud.

## 3. Staff authentication and authorization foundation

After backend approval:

- Implement secure staff login and sign-out with no public account creation; explicitly disable public sign-up at the authentication-service level, not just hide its button.
- Confirm the first Administrator’s identity and establish a controlled account-provisioning procedure.
- Store Administrator and Secretary role assignments separately from editable profile data. Deny private access to accounts without an authorized staff role.
- Protect all private pages and every private-data request. Do not infer staff privileges from browser storage.
- Do not invent differences between the roles: both access the Sprint 1 foundation; confirm detailed permissions before later modules introduce privileged actions.

## 4. Private dashboard foundation

Follow the prototype’s sidebar and dashboard layout, including collapsible navigation, mobile navigation, English/French switching, light/dark themes, notification placeholder and settings foundation.

Provide navigation destinations for Dashboard, Students, Groups & Sessions, Attendance, Payments, Curriculum, Institutional Strategy, Notifications, and Settings.

Dashboard sections cover total and active students, groups, attendance, payments, and recent activity. Use explicit unavailable/not-yet-connected states, **not made-up numbers or activity**. Future-module destinations remain clearly identified foundations without pretend create/edit/payment actions. Settings only offer controls that actually work in this sprint.

## 5. Verification and delivery report

- Test the concrete four-month duration and the two fee values; test staff-role access rules and disabled public signup.
- Check every public page, navigation, English/French switching, and both themes on desktop and mobile.
- Verify real staff sign-in, private access, sign-out, and unauthorized access denial; do not claim success based solely on a signed-out or demo screen.
- Check logo readability, favicon, empty dashboard states, and build/runtime diagnostics.
- Report what is implemented, what was actually tested, and each remaining limitation. Do not implement Sprints 2–9 or publish without authorization.

## Technical approach

Keep the existing TanStack Start/React application and Tailwind/shadcn controls. Define shared design tokens from the prototype before implementing screens. Use shared bilingual content and preference controls; use managed authentication and server-validated roles for private access. Record structural conventions in the project’s architecture instructions. Keep focused tests alongside existing project tests.

## Information needed before affected sections can be completed

1. Accessible prototype preview or screenshots — blocks faithful visual implementation.
2. Backend proposal approval and designated IFP owner — blocks activation and staff provisioning.
3. Confirmed phone, location, schedules, enrollment instructions, and requirements — request these after reviewing the prototype; do not invent them.
4. First Administrator’s identity and staff sign-in method — needed for real authentication verification.
