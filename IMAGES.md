# Photos on the site

Most photos are from **Envato Elements**, licensed to the project "Logic & Loop website" (Envato Elements licence: commercial use allowed for that registered project; a new project needs a new registration). The originals are in `logic-and-loop/brand/envato/photos/`. The rest are from Unsplash under the Unsplash License (free for commercial use, no attribution needed: https://unsplash.com/license).

They are stock photos, not photos of our team or clients, so never caption them as such. Replace them with real team, office and client photos as those become available.

Files live in `public/images/` as WebP (max 1600 px on the long side, quality 80). Alt text and sizes are in `components/Photo.tsx`. To replace one, save the new original in the brand folder under the same name, convert it the same way, and update its size and alt text in `Photo.tsx`.

| File | Source | Used on |
|---|---|---|
| city-window.webp | Envato Elements | Home hero slideshow, Careers hero, Minute One hero |
| team-whiteboard.webp | Envato Elements | Home hero slideshow, Services page header, home services cards |
| pair-coding.webp | Envato Elements | Home hero slideshow, Careers |
| team-laptops.webp | Envato Elements | Home hero slideshow, Careers, home services cards, industry-page banner |
| analytics-dashboard.webp | Envato Elements | Home hero slideshow, AI & data service cards |
| whiteboard-sketch.webp | Envato Elements | Home hero slideshow, Design, advise & support service cards |
| young-team-walking.webp | Envato Elements | Home hero slideshow, Careers |
| real-estate-visit.webp | Envato Elements | Real estate industry |
| clinic-reception.webp | Envato Elements | Premium clinics industry |
| counselling-session.webp | Envato Elements | Education & edtech industry |
| startup-team.webp | Envato Elements | Startups industry |
| friends-campus.webp | Envato Elements | Careers (early careers) |
| computer-lab.webp | Envato Elements | Online assessments service |
| exam-hall.webp | Envato Elements | Managed hiring drives service |
| code-screen.webp | Envato Elements | Build service cards |
| team-meeting.webp | Envato Elements | Industries page header, About |
| glass-atrium.webp | Envato Elements | Home band ("One accountable team") |
| workflow-automation.webp | Envato Elements | Home hero slideshow (Automation & integration slide), Automate & integrate service cards |
| desk-laptop.webp | Unsplash photo-1763568258320-c954a19683e3 | Spare |
| residential-tower.webp | Unsplash photo-1663985139222-6af2f8646104 | Spare |
| sea-link.webp | Unsplash photo-1569758267239-d08deb78bb1a | Spare, marketing |

Unsplash photos are at `https://unsplash.com/photos/<id>`, searchable by the ID after `photo-`. For Envato photos, your Envato Elements download history (Account, Downloads) shows each item and its licence certificate.

## Generated covers

`public/images/gen/<id>.webp` (1600x900) are AI-generated illustrations, one per service, industry and product, made with Image Studio (`node image-studio/server.mjs`, model qwen/qwen-image-2.1-turbo via OpenRouter) from the prompts in `docs/image-prompts.md`. They replace the stock photo in the header of each `/services/<slug>` and `/industries/<slug>` page; the stock photo is the fallback for any page without a cover. Alt text is in `covers` in `components/Photo.tsx`, and `tests/covers.test.ts` checks every cover has its file.

`public/images/social/` holds share cards for LinkedIn and decks, with the footer stamped on by code. They aren't used on the site.

To change one: edit its prompt, regenerate and approve it in Image Studio, which overwrites the file (and keeps a backup for "Restore previous").
