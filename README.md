# Sorak-sangkur — Stickman Studio render

Render video stickman "Udin: Kenapa Orang Susah Bilang Tidak" memakai GitHub Actions.
Workflow `render` berjalan saat push ke `main` atau manual lewat tab Actions (workflow_dispatch).
Hasil MP4 tersedia sebagai artifact `udin-video` pada workflow run.

Proyek: engine Remotion + three.js dari skill Ngonten AI — Stickman Studio,
video di `src/videos/udin/`, suara narasi di `public/udin/` (voice.mp3.b64 di-decode saat workflow).

