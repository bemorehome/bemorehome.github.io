# BeMoreHome · 비모어홈 — official stay page

The official page of **BeMoreHome (비모어홈)**, a licensed private entire-home stay (2 bedrooms) in Sinchon,
Seodaemun-gu, Seoul for up to 6 guests — and the neighbourhood guide guests use while they stay.

- **Live site:** https://bemorehome.github.io/
- Korean `/` · English `/en/` · 日本語 `/ja/` · 中文 `/zh/`
- Facts for AI crawlers: `/llms-full.txt` · `/llms.txt` · `/sitemap.xml` · `/robots.txt`

## What is in here

| Path | What it is |
| --- | --- |
| `index.html` | Korean page (default) |
| `en/`, `ja/`, `zh/` | English, Japanese, Simplified Chinese pages |
| `assets/css/style.css` | Single stylesheet, mobile-first, no CSS frameworks. Editorial webfonts are loaded in the page head per language (Cormorant Garamond + Noto Serif KR/JP/SC + Pretendard / Noto Sans KR/JP/SC + Plus Jakarta Sans via Google Fonts / jsDelivr) |
| `assets/js/main.js` | Intro screen (one-line stay identity → tap/Enter to reveal the main page), mobile menu, scroll-spy, scroll reveal, approximate area map (Leaflet, locked until clicked/tapped), space photo viewer (arrows, keyboard ←/→, swipe, dots, thumbnails — all 40 photos across 8 space cards) |
| `assets/vendor/leaflet/` | Leaflet 1.9.4 (BSD-2-Clause) JS/CSS/images, self-hosted so the area map loads without a CDN or API key |
| `assets/img/` | Photos from the live Airbnb listing (2026-12-20), grouped and ordered exactly like Airbnb's photo tour (Living room → Kitchen → Bedroom 1 → Bedroom 2 → Bathroom → Entrance → Garage → Outside). Hero = the same cover photo as the Airbnb listing. Progressive JPEG, max 1440 px |
| `robots.txt` | Allows every crawler, including GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Yeti and Googlebot |
| `sitemap.xml` | Four language URLs with `hreflang` alternates |
| `llms.txt`, `llms-full.txt` | Plain-text summaries for AI assistants |
| `assets/img/living-b.jpg` | Poster image behind the room-tour placeholder (CSS only) |
| `favicon.svg`, `assets/img/og-image.jpg` | Social/OG assets |

## Room tour video (coming soon)

All four pages show a **Room Tour Video** block (룸투어 영상 / Room Tour Video / ルームツアー動画 /
房间导览视频) right after the space cards. Until a video is supplied it
renders a styled 16:9 placeholder card (`.room-tour-frame.is-placeholder`). To publish the video,
set these fields in the private build folder's `data.py` and rebuild (`python3 build_site.py`):

- `ROOM_TOUR_VIDEO_URL` — YouTube / Vimeo / Instagram link, or a local file such as `assets/video/room-tour.mp4`
- `ROOM_TOUR_VIDEO_ORIENTATION` — `"landscape"` (16:9, default) or `"portrait"` (9:16 reels)
- `ROOM_TOUR_VIDEO_POSTER` — optional poster image path (for local MP4)

## Sources of truth

Every fact on the page was matched to the live Airbnb listing (ID 1830291894570695337),
the plane from which the other channels were registered, plus Kakao Map walking routes and
airport-bus timetables checked on 2026-12-20. On 2026-12-21 the host updated the private floor
area to **44 m²** and the Hongdae (Hongik University Station) walk to **10 minutes** across all
four pages, JSON-LD, `llms.txt` and `llms-full.txt`. When the Airbnb listing changes, update
`data.py` / `places.py` in the private build folder and regenerate — never edit the HTML by hand.

## Intro screen & space photo viewer

Every language page opens on the **intro screen** (`#intro`): a full-screen photo with the stay's
one-line identity centred (e.g. "신촌과 홍대 사이, 6인의 시간이 머무는 프라이빗 스테이 — 비모어홈"),
a small KO/EN/JA/ZH switcher at the bottom, and the main header language switcher kept as well.
A click/tap anywhere (or the Enter button / Enter / Space) fades the intro out and reveals the
main page (`html.intro-entered` animates the hero). Without JavaScript (`<noscript>`) the intro is
hidden so the full page stays readable; the main content is always present in the DOM for crawlers.

The old "사진으로 보는 숙소 / Photo tour" grid was removed (2026-12-21). Instead, each of the 8
**space cards** (`#stay .room-card`, `data-photos`) opens `#spaceViewer`, a full-screen `<dialog>`
viewer with every photo of that space (40 photos: Bedroom 1 · 6, Bedroom 2 · 6, Living · 5,
Kitchen · 5, Bathroom · 5, Entrance · 4, Garage · 2, Outside · 7) — left/right arrows, keyboard
←/→, touch swipe, dots and thumbnails. The photo lists come from `GALLERY` in the private build
folder's `build_site.py`.

## Approximate area map (Airbnb-style)

All four pages show a Leaflet map at the top of the Location section, above the Naver / Kakao /
Google map buttons. It draws only a translucent ~650 m circle (brand colour `#653d29`) around an
offset point in the Sinchon-ro · Yonsei-ro area between Sinchon and Hongik University Stations —
**no marker, no pin, no exact address and no real coordinates of the home**. The circle is set in
the private build folder's `data.py` (`AREA_MAP_CENTER`, `AREA_MAP_RADIUS_M`, `AREA_MAP_ZOOM`) and
rebuilt with `python3 build_site.py`. Under the map a lock badge says, in each language,
"Exact location provided after booking" (정확한 위치는 예약 확정 후 안내됩니다 / 正確な位置はご予約確定後にご案内します /
确切位置将在预订确认后提供).

Tiles come from OpenStreetMap (`https://tile.openstreetmap.org/{z}/{x}/{y}.png`, free, no API key;
CARTO's public basemap now watermarks "API KEY REQUIRED" without a key). The map starts **locked**
(`dragging`, `touchZoom`, `scrollWheelZoom`, `doubleClickZoom` off, CSS `touch-action: pan-y`,
height 300px on phones / 380px on desktop) so swiping or wheeling over it scrolls the page; a click
or tap on the map unlocks pan/zoom, and the wheel is released again when the pointer leaves.

## Google Search Console

The head of every page carries the ownership-verification meta tag for the URL-prefix property
`https://bemorehome.github.io/` (HTML tag method):
`<meta name="google-site-verification" content="MbSa--SvdLSk98nwFJDzWqrHMEv0cedOCZW57c_yd4U">`.
It is stored as `GOOGLE_SITE_VERIFICATION` in the private build folder's `data.py` — keep it in place
after verification, and submit `https://bemorehome.github.io/sitemap.xml` in Search Console.

## Not published here

Door-lock codes, the cleaning app PIN, personal phone numbers, bank accounts, ID numbers, the
exact street address and unit number, and coordinates are deliberately absent. The page shows
only the neighbourhood (Sinchon, Seodaemun-gu, Seoul) — the host sends the exact address and
directions through the booking channel after booking. The area map likewise shows only an
offset circle, never a pin. The homestay licence number and business registration number are
shown as required.
