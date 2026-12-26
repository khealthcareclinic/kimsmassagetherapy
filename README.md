# K Healthcare Clinic (Kim's Massage Therapy) Website

Custom static website built to replace the Hostinger AI Website Builder site for `https://kimsmassagetherapy.com`.

## Features
- **Zero build dependencies**: Pure HTML, CSS, and vanilla JavaScript — fast load times and deployable anywhere (GitHub Pages, Cloudflare Pages, or Hostinger Web Hosting / Git).
- **Bilingual (EN / 한국어)**: Instant language toggle persisted in `localStorage`.
- **Self-hosted assets**: All logos, therapist portraits, treatment posters, clinic photos, and hero video are stored locally under `assets/images/`.
- **Interactive Lightbox & Booking Modal**: Click-to-zoom treatment posters with keyboard navigation, quick North York / Richmond Hill booking selector, one-click KakaoTalk ID copy (`samypt`), and Toronto-timezone today hours highlighting.
- **Local SEO Ready**: `MedicalClinic` JSON-LD structured data for both North York and Richmond Hill locations + Open Graph metadata.

## Local Preview
```bash
python3 -m http.server 8090
```
Then open `http://localhost:8090`.
