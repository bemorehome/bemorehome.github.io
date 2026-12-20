# BeMoreHome · 비모어홈 — official stay page

The official page of **BeMoreHome (비모어홈)**, a licensed entire two-bedroom home in Sinchon,
Seodaemun-gu, Seoul for up to 6 guests — and the neighbourhood guide guests use while they stay.

- **Live site:** https://hjjoanne.github.io/bemorehome/
- Korean `/` · English `/en/` · 日本語 `/ja/` · 中文 `/zh/`
- Facts for AI crawlers: `/llms-full.txt` · `/llms.txt` · `/sitemap.xml` · `/robots.txt`

## What is in here

| Path | What it is |
| --- | --- |
| `index.html` | Korean page (default) |
| `en/`, `ja/`, `zh/` | English, Japanese, Simplified Chinese pages |
| `assets/css/style.css` | Single stylesheet, mobile-first, no external fonts or frameworks |
| `assets/js/main.js` | Mobile menu, scroll-spy, photo lightbox (no dependencies) |
| `assets/img/` | Photos from the live Airbnb listing (2026-12-20), grouped and ordered exactly like Airbnb's photo tour (Living room → Kitchen → Bedroom 1 → Bedroom 2 → Bathroom → Entrance → Garage → Outside). Hero = the same cover photo as the Airbnb listing. Progressive JPEG, max 1440 px |
| `robots.txt` | Allows every crawler, including GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Yeti and Googlebot |
| `sitemap.xml` | Four language URLs with `hreflang` alternates |
| `llms.txt`, `llms-full.txt` | Plain-text summaries for AI assistants |
| `favicon.svg`, `assets/img/og-image.jpg` | Social/OG assets |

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
