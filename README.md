# ReelNAS — Official Website & Public Documentation

> **Turn your private NAS into a fast, zero-ad vertical cinema.**
> Native vertical-swipe NAS video player for iOS, iPadOS, and Android — connecting directly to Synology DSM, fnOS, SMB2/3, WebDAV, and Alist/OpenList with pure LGPL 30+ format playback, resumable offline queues, and a biometric privacy vault.

- **Live Website:** https://wangyanshang.github.io/reelnas/
- **Support & NAS Setup Guide:** https://wangyanshang.github.io/reelnas/support/
- **Privacy Policy:** https://wangyanshang.github.io/reelnas/privacy/
- **Terms of Service:** https://wangyanshang.github.io/reelnas/terms/
- **LLM / Agent Index:** https://wangyanshang.github.io/reelnas/llms.txt
- **Free iOS Public Beta (TestFlight):** https://testflight.apple.com/join/pwYzDJJs
- **Issues & Launch Alerts:** https://github.com/wangyanshang/reelnas/issues

## Core Highlights

- **Vertical Cinema UX for Your Own Files:** Browse family videos, travel footage, drone clips, dashcam archives, and home cinema libraries with smooth vertical swiping — zero algorithmic feeds, zero ads, zero cloud transcoding required.
- **Direct Multi-Protocol NAS Support:** Synology DSM 6/7 (with OTP support), fnOS, SMB2/3, WebDAV (HTTPS & IPv6), and Alist/OpenList, with LAN mDNS discovery and automatic LAN/remote dual-endpoint switching.
- **Hardware + Pure LGPL Dual Engine:** Native AVPlayer / Media3 hardware decoding for MP4/MOV/M4V paired with pure LGPL `libmpv` (`-Dgpl=false`) for MKV, M2TS, AVI, RMVB, BDMV, ISO, and SRT/ASS subtitles.
- **Resumable Offline Queue:** Background HTTP Range & SMB resumable downloads with concurrency and Wi-Fi-only controls plus an instant Offline Library visibility toggle.
- **Privacy by Architecture:** Zero accounts, zero analytics SDKs, zero cookies, Keychain/Keystore encrypted NAS credentials, and per-path biometric privacy vault lock.

## Single Source of Truth Pricing

| Tier | Price | Included |
| --- | --- | --- |
| **Free Forever** | `$0` | 1 NAS source, hardware MP4/MOV/M4V playback, unlimited vertical swipe cinema, 2 offline download slots, bundled royalty-free demo clips, zero ads |
| **ReelNAS Pro** | `$14.99 / year` or `$29.99` Lifetime (`$19.99` 48h Launch Early-Bird) | 30+ full-format pure LGPL `libmpv` playback (MKV, M2TS, AVI, RMVB, BDMV, ISO, SRT/ASS), unlimited NAS sources, unlimited multi-stream resumable offline queue & folder batch downloads, custom import filters, per-folder & app-wide biometric privacy vault |

## Release Availability

- **Google Play:** `v1.0.0` live (`v1.1.0` verified & queued for staggered rollout)
- **iOS & iPadOS (TestFlight):** Public beta live (`https://testflight.apple.com/join/pwYzDJJs`); `v1.0.16` verified in internal testing
- **Huawei AppGallery (Android):** `v1.0.0` in review
- **HarmonyOS NEXT:** Coming soon (update in progress)

## Repository Layout

- `index.html` — Landing page with interactive vertical NAS swipe + offline queue preview, verified Demo Library app screenshots, single-source pricing, competitor comparison (ReelNAS vs Infuse vs VidHub vs VLC), FAQ, zero-cost launch alert form, and `SoftwareApplication` + `FAQPage` JSON-LD
- `privacy/index.html` — Zero-telemetry Privacy Policy
- `terms/index.html` — Standard EULA & In-App Purchase Terms
- `support/index.html` — NAS protocol setup guide (Synology DSM, fnOS, SMB2/3, WebDAV, Alist/OpenList), dual-endpoint troubleshooting, and anonymous zero-PII Copy Diagnostics workflow
- `assets/site.css`, `assets/demo.js`, `assets/favicon.svg`, `assets/og-reelnas.png`, `assets/screen-*.png` — OLED/Graphite + Apple System Indigo + Warm Amber styling, zero-dependency interactive preview, and verified app screenshots
- `robots.txt`, `sitemap.xml`, `llms.txt` — Search and AI discovery metadata

## Local Preview

```bash
python3 -m http.server 8791
```

Open `http://localhost:8791/`.
