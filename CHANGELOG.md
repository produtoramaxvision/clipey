# Changelog

All notable user-visible changes to Clipey are documented here.

## 1.16.1 (2026-12-14)

Clipey 1.16.1 is a hotfix. The app itself does not change; the release build now ships Clipey's verified sign-in clients.

### Fixed

- YouTube sign-in uses Clipey's verified Google client, so the "unverified app" screen and the 100-user limit no longer apply.
- TikTok sign-in uses the production TikTok app instead of the sandbox app, so any TikTok account can connect. TikTok's Direct Post review is still pending, so posts sent from Clipey to TikTok stay private until TikTok approves it; Clipey shows this in the export dialog.
- Downloads: the official download page is https://clipey.com.br/download/.

## 1.16.0 (2026-12-14)

Clipey 1.16.0 adds Linux arm64, a stronger Auto Clip, free automation tools and a safer MCP/CLI. It is built for Windows (x64 and Arm64), macOS (Apple Silicon and Intel) and Linux (x86_64 and arm64).

### Auto Clip

- **Quality filters:** Cuts open on a complete sentence, skip frozen, black or title-card footage (a visible face keeps the cut), and keep Clipey captions out of a burned-in caption band in the source video. A few strong words can be marked with emoji at a limited rate. Long recordings are scanned in windows so the selected text and cut points follow the transcript.
- **Pause cuts that keep activity:** Automatic pause cuts keep a silent gap when loud audio or on-screen motion remains in it, and use an audio energy profile for more natural cut points.
- **Captions stay clear of the headline:** In 9:16 clips, captions stay outside the platform safe area (top, bottom and right).
- **Advanced candidate formats:** Cold open, numbered parts, clip roles and gap-protected cuts, with a part suffix on exported files.
- **Local clip judge:** Per-clip scores flag a weak frame, a score made stale by later edits and a cropped face. Clipey warns below 8 GiB of RAM.
- **Clip count:** The default clip count is chosen automatically.

### Automation

- **Vertical letterbox fill:** Bars left when a 16:9 frame is fitted into 9:16 are filled with a blurred copy of the video.
- **Kinetic word captions:** Captions animate word by word.
- **Beat-synced edits:** Beats are detected natively, drawn on the preview and the ruler, and can be nudged. Snapping to beats is optional and off until you turn it on.
- **Publish schedule and retention:** Scheduling and the publish queue are available by default. Retention points can be shown locally; Clipey does not fetch YouTube Analytics.

### Editor

- **Generated backgrounds:** A new Generated tab under Composition > Background builds a Flow, Orbits or Bars plate from a seed, with random or brand colors. The same seed gives the same pixels on Windows, macOS and Linux. Plates can be saved to presets.
- **`.cube` LUT import:** Import a `.cube` LUT for color grading.
- **Draw shortcut:** The on-screen drawing shortcut toggles draw mode on each press during a recording. Press-and-hold (momentary) drawing is not active in 1.16.0.
- **AI editor agent:** Read-only creative tools (pacing critique, B-roll suggestions from Pexels, safe-area check and a contact-sheet view), three prompt playbooks, tool cards that show each call, a context ring, and the slash commands `/cortar`, `/zoom`, `/legendas`, `/criar` and `/cortes`. Editing from chat costs no credits.
- **Automatic sound effects check:** Placed effects are checked for sync, repetition and level against speech, with warnings in the export quality list.

### Export & publishing

- **MP4 size cap:** Pick a platform upload limit or a custom size in MB. Clipey aims the bitrate at the budget, measures the file and re-encodes once if it is still too large.
- **Transparent WebM export:** Export WebM with an alpha channel when the encoder supports it.
- **Export branding:** Exports carry the Clipey logo and a two-second end card.
- **Custom YouTube thumbnail:** The publish kit cover is sent as the video thumbnail.
- **LinkedIn publishing:** Publish a video to your own LinkedIn profile alongside YouTube, Facebook Pages, Instagram Reels and TikTok.

### MCP and CLI

- **Same tools in the CLI:** `clipey tool <name> --args <json|@file>` and `clipey tools --json` run the same tools as the MCP server. Tool names are camelCase; the old snake_case names stay as deprecated aliases for one version. More export tools are available, including `exportMulti` and `exportAlpha`.
- **Safer local MCP server:** The local MCP server authenticates with a stored token, and Settings warns when the mobile companion is set to listen on every network interface.

### Platform

- **Linux arm64:** Native `.deb`, `.rpm`, `.pacman` and AppImage packages for arm64 next to the x86_64 ones, with their own `latest-linux-arm64.yml` checksum file.
- **Bundled Vulkan loader:** More stable rendering on Linux systems without a full set of graphics drivers.
- **Rendering fixes:** Full-range video is read as full range in the Windows compositor, and macOS export and preview release memory steadily during long sessions.

### Licenses and notices

- **Third-party notices:** The app ships a notices file for bundled software and models, and the Help menu has a "Third-party notices" entry that opens it.

### Security hardening

- **Secrets in packaged builds:** `CLIPEY_*` environment secrets are ignored in packaged builds.

### Known limitations

- **Unsigned installers:** Windows and macOS installers and Linux packages are unsigned, as in 1.15.0. Windows SmartScreen and macOS Gatekeeper show a one-time warning.
- **Linux arm64 packages:** arm64 packages are built and launch-smoke-tested (the app binary starts under Xvfb and prints its version) on the public CI arm runner. They are not tested on real arm64 desktops with a GPU. The owner arm64 recipe is the fallback.
- **Mobile companion:** Unchanged from 1.15.0; the desktop host is off by default.
- **Studio features and Clipey Pro:** AI cover generation, the AI credits wallet, the Create with AI composer, the script assistant, the AI presenter and the Clipey Pro subscription are not available in 1.16.0. They need the media-forge service, which is not live yet, and are planned for a 1.16.x update. Overlays, visual transitions, look controls, motion curves and motion graphics are also not enabled in 1.16.0.

## 1.15.0

First public release. Clipey 1.15.0 is built for Windows (x64 and Arm64), macOS (Apple Silicon and Intel) and Linux (64-bit).

### Recording

- **Keystroke shortcut overlay (Windows):** Optional overlay displaying keyboard shortcut combinations and navigation keys during screen recording. A native privacy filter ensures ordinary typing, standalone Shift, and AltGr keys are never captured. Disabled by default; toggle it in the recording bar.
- **Gamepad capture & overlay (Windows):** Capture connected gamepad inputs and display real-time button, stick, and trigger activity directly on the video. Features stick quantization, edge coalescing, and automatic degradation to compact indicators under heavy event volume. Disabled by default.
- **On-screen live drawing:** Sketch and annotate directly on screen while recording using pen, highlighter, arrow, rectangle, and ellipse tools. Accessible via the recording bar or hotkey (Ctrl+Shift+D by default), with full keyboard drawing support and persistence to the video timeline.
- **Hardware acceleration choice:** Configure hardware acceleration preference (Auto, GPU, or CPU) in the app menu and Recording HUD device settings. Live preview, MP4 export, and capture backends (Windows WGC) respect the choice. A localized explanation is announced once per session if GPU is unavailable, and active recordings/exports are safeguarded with relaunch confirmation.
- **Auxiliary window exclusion & source protection:** Recording HUD, notes, drawing overlay, and device settings windows are automatically excluded from the window source picker and display captures. Mid-recording capture source loss is caught cleanly and surfaces a localized error code.
- **Color accuracy on Windows:** Software H.264 recordings now write correct BT.709 limited-range color tags (`pdin` to `colr` atom swap in MP4), eliminating washed-out colors.
- **Recording cadence & helper lifecycle:** The Windows cursor sampler registers with MMCSS for smooth tracking under heavy system load. Native helper processes (`cursor-sampler.exe`, `wgc-capture.exe`, `whisper-stt-server.exe`) exit reliably when Clipey terminates.
- **Resilient Linux takes:** Recording finalization on Linux preserves captured takes even if cursor telemetry fails to write.
- **Custom recordings directory:** Configure a custom folder location for saving raw screen recordings.

### Editor

- **Cursor motion presets:** Choose from Smooth, Balanced (default), Snappy, or Precise presets to tune cursor smoothing and motion blur, with live updates and single-step undo.
- **Mouse click and focus effects:** Highlight mouse clicks with customizable styles (ripple, rings, pulse) and pointer focus illumination (halo, spotlight) rendered natively via Direct3D 11 on Windows and Vulkan/wgpu on Linux. Disabled by default.
- **Face reframe & blurred backdrop:** Automatic face detection with MediaPipe reframes vertical (9:16) and square (1:1) video formats to follow the speaker. Empty margins around reframed footage are filled with a blurred copy of the video rather than black bars.
- **Link import:** Import video from public URLs into a project via bundled yt-dlp, with source quality selection, SSRF protection against private network addresses, and cancellation support.
- **Media card actions:** Context menu on media cards providing quick actions to rename, transcribe, find highlights, show in folder, copy path, and remove with undo.
- **Timeline editing workflow:** Timeline markers (pins), clip actions, temporary snap bypass, divider reset, and full keyboard control for the playhead, zoom pills, and pan window.
- **Project file format:** Projects save as `.clipey` files by default, with automatic adoption and migration for legacy project files.
- **Local MCP server for AI workflows:** Embedded Model Context Protocol (MCP) server enabling external AI agents to inspect project state, generate contact sheets, and apply safe timeline edits with user opt-in and concurrent-edit safety.

### Export & verification

- **Subtitle sidecar export:** Save `.srt` or `.vtt` subtitle files beside exported videos, with timings mapped to timeline cuts, trims, and playback speed modifications.
- **Hardware-accelerated export:** MP4 export respects the acceleration setting, leveraging hardware encoders (MediaFoundation on Windows) when set to GPU, or software rendering when set to CPU.
- **Export cancellation:** Cancel an in-progress MP4 export at any time with immediate cleanup of partial files.
- **Delivery verification with bundled ffprobe:** Packaged ffprobe across Windows, macOS, and Linux verifies output duration, stream validity, and audio/video sync before completing delivery.
- **Export performance & stability:** Hardware encoder surface re-acquisition per frame on Windows and buffer pooling prevent memory exhaustion during long exports or GIF rendering. Linux compositor export decoding safety hardened.

### Publishing/compliance

- **Direct social publishing:** Export and publish directly to YouTube, Facebook Pages, Instagram Reels, and TikTok from the export dialog.
- **Custom cover picker:** Choose an explicit image file for video cover thumbnails during export and social publishing, with verified path confinement and inclusion in publish kits.
- **TikTok Content Sharing Guidelines:** Compliant with TikTok's sharing guidelines, including creator info verification, commercial and branded content disclosure notices, duration checks, and live processing status updates.
- **Resumable uploads:** Interrupted YouTube uploads automatically resume from the last committed chunk without restarting from the beginning.
- **Persistent schedule queue:** Schedule posts for future publication. The queue persists across app restarts, retries temporary failures, and flags missed posts if the app was closed when a post was due.
- **Publish recovery & error clarity:** Scheduled jobs are claimed atomically with clear reasons when rescheduling or cancellation cannot proceed, and failure codes are fully localized across all 15 locales.
- **Publish kits:** Export complete publication packages containing the final video, cover thumbnail, subtitle sidecars, and platform post copy into a designated folder with traversal protection.
- **Secure OAuth & token lifecycle:** Dedicated, isolated Chromium session partition (`persist:publish-oauth`) for OAuth authentication; branded loopback confirmation pages; automatic server token revocation upon account disconnection with a persistent retry queue for offline states.
- **Provider status feedback:** Real-time visibility into post processing status, including pending TikTok encoding, detected Instagram container errors, and early prevention of 0-byte uploads.

### Transcription

- **Subtitle file import:** Import existing `.srt` and `.vtt` subtitle files directly into the timeline as timed captions without re-running speech recognition. Supports UTF-8 and BOM-less UTF-16.
- **CJK caption wrapping:** Natural line wrapping and display-width calculations for Chinese, Japanese, and Korean character sets and punctuation.
- **Auto Clip:** Intelligent candidate clip generation from long transcripts with chunked analysis, face-aware scoring, duration filtering (e.g. 15s, 30s, 60s), and structured candidate ranking.
- **AI Voiceover & Dubbing:** Text-to-speech generation with Gemini and Grok (xAI) alongside OpenAI; upfront cost estimates based on model rates; disk caching of unchanged lines to prevent duplicate generation costs.
- **Speech clarity & audio ducking:** Speech-presence equalization maintains vocal clarity and intelligibility over ducked background music.
- **Local Whisper speech recognition:** Transcribe recordings offline on your machine with per-project vocabulary glossaries and CTC word-level alignment. Whisper models download on first use from Hugging Face, while CTC aligners are fetched from Clipey release assets.

### Security hardening

- **Verified file handle architecture:** Media readers and decoders operate on canonical verified file handles opened with `O_NOFOLLOW | O_NONBLOCK` (and `dev`/`ino` verification on Windows) within approved directories. Decoders are fed via `pipe:0` or private restricted temporary copies, closing link traversal and TOCTOU vulnerabilities.
- **Native compositor path authorization:** Every asset path accessed or written by the native compositor is explicitly authorized against the active project document, preventing arbitrary file disclosure or output overwrites.
- **IPC sender validation:** Every IPC communication channel validates that incoming messages originate strictly from authorized Clipey application windows.
- **Sandboxing & Electron security fuses:** Every renderer window runs sandboxed. Packaged builds enforce Electron security fuses to disable Node.js execution arguments and protect runtime code integrity.
- **Private-network URL checks:** URLs pasted for link import and external thumbnail requests are pre-screened to reject loopback addresses, private RFC 1918/6890 ranges, and link-local destinations. This checks the submitted URL before download; it does not prevent a public URL from later redirecting to a private address. External yt-dlp path overrides are disabled in production builds.
- **Web-demuxer file worker CSP:** Demuxing file workers run in isolation under strict Content Security Policy directives.
- **Credential & data protection:** Account access tokens and API keys are stored in the system encrypted vault using asynchronous disk I/O with generation-tagged caching and cross-process `PathRwLock` guards. Diagnostics and CLI/MCP errors redact personal paths and secrets; diagnostic project-state output is limited to non-content metadata.
- **Publish kit folder confinement:** Publish kit generation enforces path confinement, refusing symlinks or junctions that resolve outside the selected destination directory.

### Accessibility

- **High-contrast focus indicators:** 3:1 minimum contrast ratio focus rings on all interactive elements across both dark and light color themes.
- **Screen reader live announcements:** ARIA live regions announce background progress and status changes, including export completion, publish queue events, subtitle export, and transcription progress.
- **Full keyboard navigation:** Complete keyboard support for timeline playhead scrubbing, pan window adjustments, zoom pills, publish mode tabs, and export preset radio selections.
- **Accessible form controls:** Explicit ARIA labels, descriptive roles, and accessible names for audio/video source selectors, language pickers, duration options, speed adjustments, and MCP toggles.
- **Modal focus traps:** Dialogs and confirmation prompts trap focus inside their shells and return focus to the triggering element upon dismissal.

### Localization

- **Comprehensive 15-language coverage:** Fully translated across 15 locales (English, Brazilian Portuguese, Spanish, French, German, Italian, Japanese, Korean, Russian, Simplified Chinese, Traditional Chinese, Arabic, Turkish, Vietnamese, and Czech).
- **Standardized technical terminology:** Consistent vocabulary across locales, including standardized transcript terminology in Arabic (التفريغ الصوتي), Russian (расшифровка), Traditional Chinese (逐字稿), Vietnamese (bản chép lời), Turkish (Transkript), and Korean (대본), plus informal register (du/dein) in German across relaunch dialogs and settings.
- **UI layout fit & truncation prevention:** Adjusted tab and button labels in French and Russian to prevent text clipping; delivery preset descriptions kept within container bounds; parameterized templates replace awkward concatenated strings.
- **Intl date & number formatting:** Project titles and generated speech cost estimates format dates, numbers, and currencies according to the active locale.

### Performance

- **Faster application startup:** AI agent libraries are kept out of the main startup bundle; first-run checks use a single asynchronous pass, and settings, announcements, and mobile state load without blocking window startup.
- **Smoother editor runtime:** Stabilized React `useMemo` hooks and list keys on hot playback and scrubbing render paths; structural sharing in timeline undo state to reduce heap memory usage; cached application settings by file mtime/size/ino.
- **Optimized telemetry processing:** Quantized gamepad stick axes, capped overlay serialization payloads under 2 MB, and unified image deduplication tables by SHA-256 to eliminate redundant memory overhead during recording.
- **Streamlined export memory:** Bounded audio mastering working memory, native CLI voiceover pipeline, and 32 MB in-memory source threshold for export decoding.
- **Accelerated face tracking:** Binary search acceleration for face bounding box lookup per timeline clip.

### Packaging

- **Multi-architecture binaries:** Native builds for Windows x64 (`Clipey.Setup.1.15.0-x64.exe`) and Windows on Arm (`Clipey.Setup.1.15.0-arm64.exe`); macOS Apple Silicon (`Clipey-macOS-Apple-Silicon-1.15.0.dmg`) and Intel (`Clipey-macOS-Intel-1.15.0.dmg`); and Linux AppImage, `.deb`, `.rpm`, and `.pacman` packages.
- **Bundled media diagnostics:** Pre-staged, bundled ffprobe utility across Windows, macOS, and Linux for export verification.
- **Update channels:** Opt-in beta update channel available via the system tray menu with downgrade protection and cross-channel race prevention.
- **In-app announcements:** Streamed updates from `clipey.com.br/announcements.json` with payload size caps.
- **CLI and MCP error details:** Common project, recording, and frame-inspection failures return stable error codes and actionable messages without exposing call stacks or private paths.
- **CLI improvements:** The command-line interface answers `--version` and rejects unknown leading flags.

### Upgrading

- **One-time welcome for new installs:** The welcome flow is not shown again to existing 1.14 users upgrading to 1.15. Fresh profiles still receive the first-run welcome.

### macOS setup

- **macOS 15 Sequoia first launch:** If Gatekeeper blocks the unsigned app, use System Settings > Privacy & Security > Open Anyway, as described in the installation instructions.

### Mobile companion

- **Mobile companion:** Connect a phone or tablet from Settings. The desktop host is off by default and pairs with a QR code and a short code. Android installs by APK sideload; iOS installs as a PWA over the local network. The phone can preview, edit, export, publish, and run auto clip only while the desktop allows it.

### Next

- **Generative AI studio:** Planned for a later version as a hosted media-forge client.

### Known limitations

- **Code signing:** Windows and macOS installers are currently unsigned (no paid Apple Developer or Microsoft Authenticode certificate in 1.15.0). Windows SmartScreen will show a warning on first run (click "More info" → "Run anyway"); macOS Gatekeeper requires a one-time "Open Anyway" approval in System Settings. See `docs/releases/code-signing-roadmap.md` for our signing roadmap.
- **macOS update mechanism:** Unsigned macOS builds cannot update in-place via Squirrel. When an update is detected, Clipey provides a direct "Download the new .dmg" button to replace the app bundle in Applications without losing settings or projects.
- **Linux unsigned status & verification:** Linux packages and AppImages are unsigned. Downloads can be verified using the SHA-512 checksum published in `latest-linux.yml`.
- **Linux transcription backend:** Local Whisper speech recognition on Linux uses Vulkan when compatible hardware and drivers (such as Mesa Vulkan drivers) are available, falling back to CPU execution otherwise.
- **Third-party platform reviews:** TikTok, Meta, and Google app verifications are ongoing; connecting publishing accounts may show an unverified app banner in external authorization screens.
- **TikTok server revocation:** Disconnecting a TikTok account logs a retry warning if the auth broker's server revocation route is not yet deployed; Clipey retains the revocation intent and retries automatically.
- **Model downloads:** Speech recognition models (~264 MB) are fetched on first use from Hugging Face; CTC word-alignment models are downloaded on demand from Clipey release assets.
