# MOLAK BARTAR — GitHub Pages edition

Persian, RTL-first static website for MOLAK BARTAR (مولاک برتر), exported for GitHub Pages under `/shiny-waffle/`.

## Static-site limits

This edition has no API, database, saved submissions, admin dashboard, member login, or OTP. The public opportunities list intentionally contains no records. Forms only prepare Persian WhatsApp messages and open `https://wa.me/989122703669?text=…` after the visitor submits; the visitor must review and send the message in WhatsApp. The site does not send or store anything automatically.

## Local build

```sh
npm ci
NEXT_PUBLIC_SITE_URL=https://javadrazdh.github.io/shiny-waffle NEXT_PUBLIC_BASE_PATH=/shiny-waffle npm run build
```

The static output is written to `out/`. `.github/workflows/deploy.yml` retains the existing GitHub Pages build-and-deploy workflow. No push or publication is part of local preparation.
