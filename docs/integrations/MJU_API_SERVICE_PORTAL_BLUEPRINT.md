**MJU API Service Portal — UX / Service Blueprint**

ภาพรวม
- วัตถุประสงค์: ออกแบบพอร์ทัลสำหรับผู้ขอใช้บริการ MJU API (onboarding, request workflow, catalog, docs) โดยคำนึงถึงความปลอดภัยและการแยกชั้น (server-only access to MJU API)
- ข้อจำกัดสำคัญ: ห้ามเปลี่ยนระบบ auth ของ MJU, ห้าม hardcode token/credentials, ห้ามเรียก MJU API จากฝั่ง client

User groups
- บุคลากร (Staff)
- นักพัฒนาระบบหน่วยงาน (Internal System Developers)
- ผู้ดูแลระบบ (Administrators)
- นักศึกษา (Students) — อ่านเอกสารและร้องขอการเข้าถึงเฉพาะกรณีที่จำเป็น

Pages (โครงสร้างและหน้าที่)
1. หน้าแนะนำบริการ API (Overview)
  - วัตถุประสงค์ของพอร์ทัล, คำอธิบายสรุปเกี่ยวกับ MJU API, ข้อกำหนดการใช้งาน, ลิงก์ไปยังเอกสาร OpenAPI
  - CTA: ขอใช้บริการ API, ดู Catalog, เริ่มต้นใช้งาน
  - Wireframe (ข้อความ):
    - Header: "MJU API Service Portal"
    - Section: "What is MJU API?" (bullet list: token-based, server-only)
    - Section: Quick links (Request API Access | API Catalog | Getting Started)

2. ขอใช้บริการ API (Request Access)
  - ฟอร์มสำหรับร้องขอการเข้าถึง API ต่อผู้ดูแลระบบ
  - Fields ที่ต้องการ (ดูด้านล่าง)
  - Flow: users submit → automatic validation (basic) → create request ticket → notify admins → admins review → approve/reject → on approval create client credentials or grant group permission (manual or automated)
  - Wireframe (ข้อความ):
    - Form title, fields, submit button, small help text about data privacy

3. ตรวจสอบสถานะคำขอ (Request Status)
  - ผู้ร้องสามารถดูสถานะคำขอ (Pending, Under review, Approved, Rejected)
  - แสดง audit trail / comments จากผู้ดูแล
  - Wireframe (ข้อความ):
    - Table/List ของคำขอล่าสุด (id, status, createdAt, admin note)

4. API Catalog
  - รายการ endpoints ที่ให้บริการ แยกเป็นกลุ่ม (ICT, Student, etc.)
  - แต่ละรายการมี short description, allowed data sensitivity level, example request/response (mocked), and required access level
  - Wireframe (ข้อความ):
    - Search bar, filters (group, sensitivity), list of endpoints with quick-expand

5. คู่มือเริ่มต้นใช้งาน (Getting Started)
  - ขั้นตอนการตั้งค่า: วิธีเรียกผ่าน server-side adapter ของ RAE (example snippets) — ห้ามเปิดเผย MJU_API_TOKEN ใน client
  - ตัวอย่างการตั้งค่า env (ชื่อตัวแปร): `MJU_API_BASE_URL`, `MJU_API_TOKEN`
  - Quickstart: 1) Request access 2) Receive approval 3) Configure env 4) Call via server adapter
  - Wireframe (ข้อความ): ordered steps, code snippet (server-side only)

6. FAQ
  - คำถามที่พบบ่อยเกี่ยวกับ credential, rate limits, SLA, data sensitivity, contact process
  - Wireframe: accordions per question

7. ติดต่อผู้ดูแลระบบ (Contact Admin)
  - แบบฟอร์มสั้น / รายชื่อผู้ดูแลกับอีเมล และช่องทางสำรอง (ticket system)
  - Wireframe: contact form + admin list

Form fields (Request Access form)
- ชื่อผู้ร้อง (Requestor name)
- อีเมลองค์กร (Organization email)
- ชื่อระบบ (System / Application name)
- หน่วยงาน (Department)
- ผู้รับผิดชอบ (Owner / Technical contact name + phone)
- วัตถุประสงค์การใช้ (Purpose / Use case)
- Endpoint(s) ที่ต้องการ (select / multi-select from Catalog)
- ระดับข้อมูล (Data sensitivity: Public / Internal / Personal / Sensitive)
- URL ของระบบที่เรียกใช้งาน (Callback / Integration URL)
- Expected traffic (requests per minute) — optional
- Additional notes / attachments — optional

UX / Workflow details
- Authentication & access: ผู้ใช้เข้าสู่ระบบพอร์ทัลด้วย SSO ของมหาวิทยาลัย (recommended) หรือบัญชี internal; ใครที่ไม่มี SSO จะถูกจำกัดสิทธิการขอ
- Validation: ตรวจ format ของ email, URL, และ required fields; ตรวจ collision (เช่น ระบบที่ร้องขอมี request เดิมในสถานะ pending)
- Notifications: email to requestor + admin on submit; on approve send instructions (no token in email, only guidance to retrieve credentials securely or steps admin will perform)
- Admin workflow: dashboard for approve/reject, add comments, set access expiry

Security & Privacy
- ห้าม hardcode token/credential ใน codebase
- Credentials issuance: เก็บ token ใน secret manager (do not show token in UI). If token must be provided to teams, use short-lived credentials or rotate regularly.
- All API calls from client must go to server-side adapter — provide example server snippet but never client snippet that includes token
- Log minimal PII; redact sensitive fields in logs

Wireframes (ข้อความ) — สั้นต่อหน้า
- Overview: Header, 3-column quicklinks, brief bullet points
- Request Access: Form with fields listed above, preview of selected endpoints, submit confirmation modal
- Request Status: List with filters (All / My requests / Pending), each item expandable to show details/comments
- API Catalog: Search + filters, each item expandable to show mock request/response and sensitivity badge
- Getting Started: ordered steps + server-side code box showing `mjuFetch` usage (mock) and env placeholders only
- FAQ: List of Q/A accordion
- Contact: contact form + admin directory

Mock UI / Page scaffold (สิ่งที่เพิ่มใน repo)
- Path: `/app/mju-portal/*` — เพิ่มเป็น mock pages (server-rendered, no token usage)

Files added (witness)
- /app/mju-portal/page.tsx — Overview
- /app/mju-portal/request/page.tsx — Request Access (mock form UI only)
- /app/mju-portal/status/page.tsx — Request Status (mock list)
- /app/mju-portal/catalog/page.tsx — API Catalog (mocked)
- /app/mju-portal/getting-started/page.tsx — Getting Started
- /app/mju-portal/faq/page.tsx — FAQ
- /app/mju-portal/contact/page.tsx — Contact Admin
- /docs/integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md — this document

เหตุผลในการเปลี่ยนแปลง
- เพื่อให้ทีมมีภาพรวม UX/service flow สำหรับทีมพัฒนาและผู้ดูแลระบบ ก่อนจะพัฒนา logic จริงและ integration กับระบบ auth/secret manager

Next steps (recommended)
1. Review blueprint with stakeholders (admins, legal/data-privacy, devs)
2. Implement SSO integration plan (non-blocking design stage)
3. Implement server-side pages and backend ticketing integration (mock → real)
4. Add unit/integration tests for request validation and admin flows
5. Add observability and audit logging (redact PII)

ข้อจำกัด
- เอกสารนี้เป็น blueprint และ mock UI เท่านั้น — ไม่ได้เชื่อมต่อกับ MJU API จริง ไม่เปลี่ยน auth ของระบบ
**MJU API Service Portal — UX / Service Blueprint**

ภาพรวม
- จุดประสงค์: ให้ผู้ขอใช้บริการ (internal stakeholders และ developers) สามารถอ่านข้อมูลขอรับสิทธิ์ เข้าขอใช้ API ติดตามสถานะ และเข้าถึงเอกสาร API ได้อย่างชัดเจน ปลอดภัย และเป็นระเบียบ
- ขอบเขต: หน้าเว็บสำหรับคำขอการเข้าถึง MJU API (ไม่รวมการออก token จริง) — ระบบจริงต้องเชื่อมกับ backend approval workflow และ secret manager

กลุ่มผู้ใช้ (User Groups)
- บุคลากร (Staff): ผู้ใช้ที่เป็นเจ้าหน้าที่ภายในมหาวิทยาลัย ต้องการเข้าถึงข้อมูลหน่วยงาน/บริการ
- นักพัฒนาระบบหน่วยงาน (Agency Developers): ต้องการ API keys/test access เพื่อผสานระบบภายในหน่วยงาน
- ผู้ดูแลระบบ (Admins): ตรวจสอบ/อนุมัติคำขอ และดู audit trail
- นักศึกษา (Students): อาจขอใช้ในกรณีที่เป็นโครงการหรืองานวิจัย (มีข้อจำกัด)

หลักการออกแบบความเป็นส่วนตัวและความปลอดภัย
- ห้าม hardcode token/credential ในโค้ดหรือเอกสาร
- ห้ามให้หน้า client เรียก MJU API โดยตรง — ทุกการเรียกต้องผ่าน server-side adapter
- ข้อมูลส่วนบุคคลที่ปรากฎต้องตั้ง `Cache-Control: no-store` และใช้ TLS เสมอ
- การจัดเก็บ secrets ต้องอยู่ใน secret manager หรือ environment ของเซิร์ฟเวอร์ — หน้า portal เป็นเพียง UI สำหรับคำขอและแสดงสถานะ

หน้าเว็บ (Structure)
1. หน้าแนะนำบริการ API (Landing)
   - เป้าหมาย: ให้ภาพรวม บทบาทผู้ใช้ และลิงก์สำคัญ (ขอใช้, Catalog, คู่มือ)
   - ปุ่มสำคัญ: `ขอใช้บริการ API`, `API Catalog`, `คู่มือเริ่มต้น`, `ตรวจสอบสถานะคำขอ`

2. ขอใช้บริการ API (Request Access)
   - ฟังก์ชัน: ฟอร์มคำขอที่เก็บข้อมูลที่จำเป็นสำหรับทีมรักษาความปลอดภัย/ผู้อนุมัติ
   - ฟิลด์ที่ต้องมี (ตัวอย่าง):
     - ชื่อผู้ขอ (display name)
     - อีเมลผู้ขอ (organizational email)
     - ชื่อระบบ / ชื่อแอป (System Name)
     - หน่วยงาน (Organization / Department)
     - ผู้รับผิดชอบ (Contact person name + phone)
     - วัตถุประสงค์การใช้งาน (Purpose / Use case)
     - Endpoint(s) ที่ต้องการ (select from API Catalog)
     - ระดับข้อมูลที่ต้องการ (Public / Internal / Sensitive)
     - URL ของระบบที่ต้องเชื่อม (Callback / Redirect / System URL)
     - ระยะเวลาที่ต้องการ (temporary / permanent)
     - แนบเอกสารประกอบ (optional)
   - UX notes: แสดงคำอธิบายแต่ละฟิลด์, ข้อกำหนดการรักษาความปลอดภัย และข้อจำกัด

3. ตรวจสอบสถานะคำขอ (Request Status)
   - ฟังก์ชัน: ให้ผู้ขอตรวจสอบสถานะ (Pending / Approved / Rejected), ประวัติการสื่อสาร, และหมายเหตุจากผู้อนุมัติ
   - การเข้าถึง: ใช้รหัสคำขอ + อีเมล หรือบัญชีภายในสำหรับการดูรายละเอียด

4. API Catalog
   - ฟังก์ชัน: รายการ endpoint ทั้งหมด แสดงกลุ่ม API, คำอธิบาย, ระดับข้อมูล, ข้อจำกัด (rate limit), และตัวอย่าง request/response (ตัวอย่างเป็น mock)
   - ความสามารถ: ฟิลเตอร์ตามกลุ่ม (ICT, Student, etc.) และการเลือก endpoint เพื่อใส่ในฟอร์มคำขอ

5. คู่มือเริ่มต้นใช้งาน (Getting Started)
   - บทนำ: ข้อมูลเกี่ยวกับ authentication model (อธิบายว่า token จัดการที่ฝั่ง server), ตัวอย่างสเต็ปการขอ, ตัวอย่างโค้ด server-side สำหรับเรียกผ่าน `lib/mju-api` (pseudocode / not containing token)
   - เคล็ดลับ: best practices ในการเรียก API, การจัดการ error และ timeout

6. FAQ
   - คำถามที่พบบ่อย เช่น ใครอนุมัติ? ใช้เวลากี่วัน? ต้องเตรียมอะไรบ้าง? เป็นต้น

7. ติดต่อผู้ดูแลระบบ (Contact Admin)
   - แบบฟอร์มสั้น/อีเมลผู้ดูแล พร้อม SLA คาดการณ์

Wireframes (text-only)
- 1. Landing (หน้าแนะนำบริการ API)
  - Header: "MJU API Service Portal"
  - Section: Quick intro paragraph
  - Card links: [ขอใช้บริการ API] [API Catalog] [คู่มือเริ่มต้น] [ตรวจสอบสถานะ]
  - Footer: contact admin link

- 2. Request Access (ขอใช้บริการ API)
  - Title
  - Progress indicator: Step 1/2/3 (ข้อมูล, เอกสาร, ตรวจสอบ)
  - Form fields (see list above)
  - Buttons: `ส่งคำขอ` (submit), `บันทึกเป็นร่าง`
  - After submit: show Request ID and estimated SLA

- 3. Request Status (ตรวจสอบสถานะคำขอ)
  - Input: Request ID + Email หรือ login
  - Show: status badge, timeline (Submitted → Under review → Approved/Rejected), messages

- 4. API Catalog
  - Search bar + filters
  - List of endpoints: each row shows name, path, summary, data level, `Add to request` button

- 5. Getting Started
  - Step-by-step: 1) สมัคร → 2) รออนุมัติ → 3) รับข้อมูลการเข้าถึง (ผ่าน secure channel) → 4) เรียก API ผ่าน server adapter
  - Pseudocode snippet: server-side call via `lib/mju-api` (no token shown)

- 6. FAQ
  - Accordion of Q&A

- 7. Contact Admin
  - Simple contact form: subject, message, optional attachment

Integration & Backend notes (service flow)
- Flow: User submits request → portal stores request in DB → notification to Admins → Admin reviews (Admin UI not scaffolded here) → if approved, backend triggers creation of credentials via secret manager and records mapping → user notified via secure channel (email/internal dashboard)
- Important: generation/distribution of tokens must be out-of-band from portal UI and implemented on server-side with strict audit logs

Mock UI scaffold policy
- โค้ดที่เพิ่มได้: mock server-side pages (Next.js App Router) ที่แสดง wireframes แบบข้อความเท่านั้น — ห้าม implement auth, token generation, หรือเชื่อมกับ MJU API จริง

Next steps (recommended)
1. Implement server-side storage for requests (DB schema) and admin review UI (backend task)
2. Add unit/integration tests for request lifecycle
3. Integrate secure credential provisioning (secret manager automation) — ops task

Witness (ไฟล์ที่เพิ่ม/เปลี่ยนแปลงในงานนี้)
- เพิ่มเอกสาร: [docs/integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md](docs/integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md)
- เพิ่ม mock UI page scaffolds: `app/mju-portal/*` (รายการไฟล์ดูด้านล่าง)

ไฟล์ mock UI ที่สร้างขึ้น (scaffold)
- /app/mju-portal/page.tsx — Landing
- /app/mju-portal/request/page.tsx — Request Access form (mock)
- /app/mju-portal/status/page.tsx — Request Status
- /app/mju-portal/catalog/page.tsx — API Catalog
- /app/mju-portal/getting-started/page.tsx — Getting Started
- /app/mju-portal/faq/page.tsx — FAQ
- /app/mju-portal/contact/page.tsx — Contact Admin

ข้อจำกัดที่ทำตามคำสั่ง
- ไม่แก้ auth จริง, ไม่ hardcode token/credential, ไม่ deploy production

===== Production-grade additions =====

1) SLA policy
- Availability target: 99.95% for critical API endpoints (ICT core student data), 99.9% for non-critical endpoints.
- Support & response times (for admin team handling access requests):
  - Acknowledge new request: within 1 business day
  - Initial review / decision: within 5 business days (expedited for urgent academic needs)
  - Incident response: severity P1 — initial response within 30 minutes; resolution target depends on root cause
- Maintenance windows: schedule and announce rolling maintenance; provide status page and subscription options

2) Data classification matrix
- Purpose: map endpoints to data sensitivity and handling rules
- Example matrix (concise):
  - Public: metadata, catalogs — may be cached, retention minimal
  - Internal: non-identifiable internal data — cache allowed with auth, retention per policy
  - Personal: student/staff personal data — never cache on client, responses set `Cache-Control: no-store`, strong access control
  - Sensitive: health/disciplinary/financial — require additional approvals and restricted access, PII redaction in logs

3) API versioning policy
- Use semantic versioning for API surface: MAJOR.MINOR.PATCH
  - MAJOR for breaking changes, MINOR for backward-compatible additions, PATCH for fixes
- Publish OpenAPI spec per version; keep previous stable major versions available for at least 12 months or per contractual SLA
- Deprecation policy: announce deprecation 90 days prior for MINOR changes, 180 days for MAJOR removals; provide migration guides and compatibility shims where feasible

4) Rate limit & fair usage
- Global and per-endpoint quotas: default example 60 req/min per client for sensitive endpoints, 600 req/min for public endpoints (tune per workload)
- Burst allowance: token bucket allowing short bursts with steady-state limits
- Penalties: throttling (429) with `Retry-After`, progressive backoff for repeat offenders, temporary suspension for abuse
- Fair use: prioritize interactive admin/portal traffic over bulk data exports; provide dedicated bulk/export APIs with request approval

5) Audit logging & retention
- What to log: request metadata (timestamp, client-id, endpoint, status, latency), admin actions (approve/reject, comments), credential issuance events
- What NOT to log: secrets, full PII payloads — PII should be redacted or hashed in logs
- Retention: security/audit logs retained for 1 year by default; longer retention (3-7 years) for compliance-critical records as required by university policy
- Access control: logs access limited to security/audit roles with MFA; maintain an access audit trail

6) Sandbox / Test environment
- Provide separate base URL (e.g., `https://sandbox.apis.mju.ac.th`) and test tokens that map to a sanitized dataset
- Data: use synthetic or anonymized test data; never copy live PII into sandbox
- Usage: Encourage developers to validate integration in sandbox; quota can be more permissive but monitored
- Promotion: process to request production access after successful sandbox validation

Architecture (text diagram)

  +--------------------+        +--------------------+        +--------------------+
  |  MJU API Portal    | <----> |  Portal Backend    | <----> |  Secret Manager    |
  |  (UI: developers)  |        | (Next.js server)   |        |  (Vault / KMS)     |
  +--------------------+        +--------------------+        +--------------------+
                                      |   ^
                                      |   |
                                      v   |
                              +--------------------+
                              |  MJU Server-side   |
                              |  Adapter (lib)     |
                              +--------------------+
                                      |
                                      v
                              +--------------------+
                              |  MJU API (upstream)|
                              +--------------------+

Notes: Portal Backend stores requests, notifications, and audit logs in DB; Secret Manager holds production tokens; Portal Backend never exposes tokens to client.

Request lifecycle (text diagram)

  User submits request (Portal UI)
            |
            v
  Portal Backend: validate & store request → notify Admins
            |
            v
  Admin Review UI → Approve / Request changes / Reject
            |
   Approve → provisioning workflow triggers
            v
  Provisioning: create credentials in Secret Manager (or hand off to Ops)
            |
            v
  Notify requestor (secure channel) + update request status (audit logged)

API governance recommendations
- Governance board: establish an API governance committee including IT security, legal/data privacy, representative faculties, and dev leads
- Onboarding policy: require Data Protection Impact Assessment (DPIA) for APIs returning personal/sensitive data
- Approval workflows: multi-step approvals for sensitive data requests (technical + privacy + business owner)
- API lifecycle management: maintain OpenAPI specs, track versions, document change logs, require automated tests and API contract checks in CI
- Compliance reviews: periodic audits of access lists, tokens, and usage reports

University-scale operational recommendations
- Capacity planning: set autoscaling policies for the portal backend and proxy layer; maintain load test cadence before term starts
- Monitoring & alerting: SLO-driven monitoring (latency, error-rate, availability). Integrate with campus incident management and pager rotation for P1 incidents
- Backup & DR: backup DB and secret metadata; define RTO/RPO for portal services
- Security: enforce MFA for admin accounts, role-based access control (RBAC), network-level protections (allowlist university IP ranges for some admin functions)
- Onboarding ops runbook: step-by-step playbook for provisioning tokens, rotating keys, and handling revocations

Appendix: checklist for production readiness
- Secrets stored in secret manager; no secrets in repo
- CI/CD pipeline prohibits leaking secrets in logs
- Audit logging enabled and retention configured
- Monitoring dashboards and alerts defined
- SLA and public status page configured
- Sandbox environment available and documented

Witness summary (changes made)
- Updated: [docs/integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md](docs/integrations/MJU_API_SERVICE_PORTAL_BLUEPRINT.md) — extended to include SLA, data classification, versioning, rate limits, audit, sandbox, architecture, lifecycle, governance and ops recommendations
- Existing scaffolds (no change to runtime auth):
  - [lib/mju-api.ts](lib/mju-api.ts)
  - [app/api/mju/health/route.ts](app/api/mju/health/route.ts)
  - /app/mju-portal/* pages (mock UI only)

Next steps (actionable)
1. Review this production-grade blueprint with University IT, Legal, and Faculty representatives
2. Define DB schema for requests and audit events; implement server-side handlers with tests
3. Implement secret manager integration and provisioning automation (Ops)
4. Configure monitoring, SLOs, and alerting; run load tests before production rollout
5. Create sandbox environment and provide onboarding guide for developers

Constraints reminder
- No hardcoded credentials in code; server-side only API access; no production deploy performed by this change
