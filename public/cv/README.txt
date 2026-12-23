CV / Academic profile

Navigation
- The header "CV" link goes to /academic, the on-site academic profile
  (research direction, notes, education, experience, systems, skills).
- If no CV PDF is configured, /academic shows "CV available on request"
  with a mailto link.

Adding a CV PDF
1. PREFERRED — upload in the Payload admin:
   - Payload admin → Media → Create new → upload your PDF
   - Payload admin → Tenants → your tenant → CV field → select the PDF
   /academic then shows "Download CV (PDF)" linking to the Payload media
   file route, e.g.
   https://aayurtshrestha.com.np/admin/api/media/file/<filename>

2. OPTIONAL static fallback — set person.resume in
   src/resources/content.tsx to a path (e.g. "/cv/Aayurt-Shrestha-CV.pdf")
   and place the PDF in public/.

No PDF ships with this repo; the fallback is only used if configured.
