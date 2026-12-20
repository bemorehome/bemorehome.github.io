# BeMoreHome · 비모어홈 — official stay page

The official page of **BeMoreHome (비모어홈)**, a licensed entire two-bedroom home in Sinchon,
Seodaemun-gu, Seoul for up to 6 guests — and the neighbourhood guide guests use while they stay.

- **Live site:** https://bemorehome.github.io/
- Korean `/` · English `/en/` · 日本語 `/ja/` · 中文 `/zh/`
- Facts for AI crawlers: `/llms-full.txt` · `/llms.txt` · `/sitemap.xml` · `/robots.txt`

## What is in here

| Path | What it is |
| --- | --- |
| `index.html` | Korean page (default) |
| `en/`, `ja/`, `zh/` | English, Japanese, Simplified Chinese pages |
| `assets/css/style.css` | Single stylesheet, mobile-first, no external fonts or frameworks |
| `assets/js/main.js` | First-visit language gate (Korean root page only, saved in `localStorage` as `bmh_lang_chosen`), mobile menu, scroll-spy, photo lightbox (no dependencies) |
| `assets/img/` | Photos from the live Airbnb listing (2026-12-20), grouped and ordered exactly like Airbnb's photo tour (Living room → Kitchen → Bedroom 1 → Bedroom 2 → Bathroom → Entrance → Garage → Outside). Hero = the same cover photo as the Airbnb listing. Progressive JPEG, max 1440 px |
| `robots.txt` | Allows every crawler, including GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Yeti and Googlebot |
| `sitemap.xml` | Four language URLs with `hreflang` alternates |
| `llms.txt`, `llms-full.txt` | Plain-text summaries for AI assistants |
| `assets/img/living-b.jpg` | Poster image behind the room-tour placeholder (CSS only) |
| `favicon.svg`, `assets/img/og-image.jpg` | Social/OG assets |

## Room tour video (coming soon)

All four pages show a **Room Tour Video** block (룸투어 영상 / Room Tour Video / ルームツアー動画 /
房间导览视频) right after the room cards and before the photo gallery. Until a video is supplied it
renders a styled 16:9 placeholder card (`.room-tour-frame.is-placeholder`). To publish the video,
set these fields in the private build folder's `data.py` and rebuild (`python3 build_site.py`):

- `ROOM_TOUR_VIDEO_URL` — YouTube / Vimeo / Instagram link, or a local file such as `assets/video/room-tour.mp4`
- `ROOM_TOUR_VIDEO_ORIENTATION` — `"landscape"` (16:9, default) or `"portrait"` (9:16 reels)
- `ROOM_TOUR_VIDEO_POSTER` — optional poster image path (for local MP4)

## Sources of truth

Every fact on the page was matched to the live Airbnb listing (ID 1830291894570695337),
the plane from which the other channels were registered, plus Kakao Map walking routes and
airport-bus timetables checked on 2026-12-20. When the Airbnb listing changes, update
`data.py` / `places.py` in the private build folder and regenerate — never edit the HTML by hand.

## Not published here

Door-lock codes, the cleaning app PIN, personal phone numbers, bank accounts, ID numbers, the
exact street address and unit number, and coordinates are deliberately absent. The page shows
only the neighbourhood (Sinchon, Seodaemun-gu, Seoul) — the host sends the exact address and
directions through the booking channel after booking. The homestay licence number and business
registration number are shown as required.
