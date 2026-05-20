**ภาพรวม**
- **จุดประสงค์**: ออกแบบการเชื่อมต่อกับ MJU API อย่างปลอดภัยสำหรับ RAE Next.js (App Router) โดยห้ามเรียก API จากฝั่ง client และห้ามเก็บ credential ในซอร์สโค้ด

**ข้อกำหนดสำคัญ**
- **ไม่ hardcode credential**: ใช้ environment variables เท่านั้น: `MJU_API_BASE_URL`, `MJU_API_TOKEN`.
- **ห้ามเรียกจาก client/browser**: ทุกคำขอต้องผ่าน server-side adapter ใน Next.js App Router
- **Cache / Privacy**: server responses ต้องตั้ง `Cache-Control: no-store` เมื่อข้อมูลเป็นข้อมูลส่วนบุคคล
- **Timeouts & Error handling**: ตั้ง timeout สำหรับ request, map ปัญหา upstream เป็น HTTP 5xx/4xx ที่เหมาะสม

การเปลี่ยนแปลงที่ทำไว้ (scaffold)
- เพิ่ม adapter scaffold: [lib/mju-api.ts](lib/mju-api.ts)
- เพิ่ม route health example: [app/api/mju/health/route.ts](app/api/mju/health/route.ts)
- เพิ่มเอกสารนี้: [docs/integrations/MJU_API_INTEGRATION_PLAN.md](docs/integrations/MJU_API_INTEGRATION_PLAN.md)

การออกแบบ (สรุป)
- ให้ทุกคำขอไปยัง MJU API ผ่าน `lib/mju-api.ts` ซึ่งเป็นชั้น adapter กลาง
- `lib/mju-api.ts` จะอ่าน `MJU_API_BASE_URL` และ `MJU_API_TOKEN` จาก environment เท่านั้น
- ใช้ AbortController เพื่อกำหนด timeout (ค่าเริ่มต้น 5000ms)
- แปลงข้อผิดพลาดจาก upstream เป็น error objects ที่ route layer จะ map เป็น HTTP response ที่เหมาะสม
- ทุก route ที่ตอบ client ต้องตั้ง header `Cache-Control: no-store` (หรือ header ที่เข้มงวดกว่านี้ ถ้าจำเป็น)

ตัวอย่าง usage (server-side)
- ใน route handler (เช่น `app/api/mju/health/route.ts`) เรียก `mjuHealthCheck()` หรือ `mjuFetch()` จาก `lib/mju-api.ts` แล้ว map ผลลัพธ์กลับไปยัง client โดยไม่เปิดเผย token

ข้อเสนอแนะถัดไป
1. ตั้งค่าสภาพแวดล้อม: กำหนด `MJU_API_BASE_URL` และ `MJU_API_TOKEN` ใน secret manager ของ hosting provider (เช่น Vercel Environment Variables)
2. เขียน unit tests สำหรับ `lib/mju-api.ts` โดย mocking fetch (ตรวจ timeout, error mapping)
3. เพิ่ม typed wrapper functions (เช่น `getStudentById(stdID)`), แยกตาม endpoint group ตามเอกสาร MJU API
4. เพิ่ม monitoring/observability (Sentry, Prometheus) และ rate-limiting หรือ circuit-breaker ถ้าจำเป็น

คำเตือน
- ห้าม commitค่า token หรือไฟล์ที่มี secret
- ห้ามเรียก MJU API โดยตรงจากเบราว์เซอร์

ไฟล์ที่เพิ่ม/แก้ไข
- [lib/mju-api.ts](lib/mju-api.ts)
- [app/api/mju/health/route.ts](app/api/mju/health/route.ts)
- [docs/integrations/MJU_API_INTEGRATION_PLAN.md](docs/integrations/MJU_API_INTEGRATION_PLAN.md)

ถ้าต้องการ ผมจะดำเนินการต่อโดย:
- สร้าง typed wrappers ตาม endpoints ที่ต้องการ
- เพิ่ม unit tests และตัวอย่าง CI ที่ inject secrets securely
- ช่วยเขียนตัวอย่างการตั้งค่า env ใน Vercel / GitHub Actions
