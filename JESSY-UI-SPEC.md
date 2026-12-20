# Jessy multilingual UI v1 — 2026-12-20

## Shared contract
- Mobile-first, existing dark/navy/green themes preserved; 48 CSS px target, visible keyboard focus, minimum 16px fields, 22px target / 17px translation text; reduced motion.
- Search -> results -> select -> play / follow. Category tree hidden while searching. Settings (language order, rate, repetition, gap, music) collapsed; sticky playback strip and visible selected count.
- No invented pronunciation metrics. Browser recognition yields transcript-based word agreement (0–100, five bands); unavailable, permission denied, silence and network failure show explicit status without a score. Acoustic pronunciation, intonation and fluency require a validated engine and reference recordings. Never label transcript agreement as pronunciation precision.
- Voice search / review must not run concurrently with playback; stop cancels pending utterance and microphone. Provide a visible privacy notice about browser speech service processing.
- Per-language adapter: target BCP-47 locale, interface/translation locale, message dictionary, text direction, segmentation via Intl.Segmenter where supported; choose and validate voice/recognizer separately per device. No speculative bilingual recognition. Test Chinese/Japanese word segmentation, Hindi/Nepali scripts, Spanish/Indonesian/Russian, and Korean target. Keep language-specific storage/cache namespace and stable sentence IDs.
- Preserve personal data keys, grammar, category tree, theme, rate, music and backup compatibility. All data blobs unchanged. No auto merge.
- Release gates: unit/data checks; Android Chrome and iOS Safari install/offline/reload/update; native real microphone and TTS; touch/focus/screen reader; no stale service worker; no data loss. Targets (not measured): load ≤2s, search ≤300ms, playback start ≤500ms.
- Future work: real-device performance, review/learning history, random playback, background playback, adaptive font size, bottom nav; implement only after regression tests. This release candidate implements the core search, playback and review flow, not the full earlier mockup.

## Verification
Production before changes: delivery search 190 results / 50 shown; selecting two updates count and pressing selected play displays first selected sentence; actual audio not verified. No per-card follow-up assessment on production. Screenshot showed controls occupying first screen.
Local Node test: 40,070 source rows; indexed pattern matching equals original for each row. Timing varies by machine. All existing script assets byte-identical; cache contains new assets. Browser executable unavailable in local test runtime, so visual/speech/installation candidate testing remains open.

Mock-based integration checks: two selected sentences × three rounds, infinite-stop, speech error, recognition result (100 / level 5) and microphone permission denial/button reset passed. Mocks are not real audio or microphone validation.

## Four mobile destinations (preview v2)
Home / Review / Saved / History are always reachable through a four-button bottom bar with accessible current-page state, 56px targets and bottom safe-area padding. Home preserves the original search, categories and personal lessons. Review prioritizes successful recognition scores below 75, then most recent practice; History uses only completed playback/recognition, never synthetic scores. Saved bookmarks use stable three-field sentence keys. All new study records are local to the device/origin, separate from old personal-sentence storage. Purple is the new default, with previous themes retained; palette tokens are language-independent. Real microphone/TTS and iOS/Android installation still require device QA.

## Compact category tiles (preview v3)
Top-level categories use a four-column rounded tile grid at widths 380px+ (three columns on smaller phones; two at 300px or less). All eight existing labels and semantic summaries remain intact. The opened category spans the entire grid, with nested subcategories and leaf buttons arranged two across, minimum 48px targets and full-width expanded branches. Search hides category panels as before; browser/back hierarchy and data are unchanged.

## Image card dashboard (preview v4)
Explicit home group of eight near-square buttons with separate local color PNG pictograms and short labels; accessible full category names. Four columns at normal phone widths, including 320px, three only at very narrow widths. Hide duplicate long tree on landing; clicking a card invokes the original category summary handler, showing the selected branch, preserving original history/back, filters, study menus and data. Place study summary after the main category area on landing. Cache version v4 refreshes UI resources with an offline fallback. Pictograms rasterized from Noto Color Emoji (Google and contributors; font SIL OFL 1.1); no font redistributed.

## Consistent nested image cards (preview v5)
One reusable grid presents every category level, including leaf selections, from the existing semantic tree. Cards invoke original summary/leaf handlers and browser back restores the previous branch. The tree is hidden during category browsing, not removed. Full child labels remain visible; longer ones wrap. Specific child keywords select local PNG pictograms; unmatched items use their parent category illustration. The top-level Places card combines a train station and airplane; train/airport children use individual pictures. Same 4-column near-square tiles at normal phone widths; results still show existing sentence controls.

## Compact reading and thumb controls (preview v6)
Keep first-level image tiles unchanged; nested card heights target 65px with 31px pictograms and full 13px labels, 4 columns on standard phones/5 at 420px/6 at 560px, 3 at extremely narrow widths. Hide redundant brand/theme and dashboard/settings while browsing nested categories; theme and settings remain accessible from home or sentence results as applicable. Compact sentence cards (8px padding, 4px internal gap, 5px list gap); preserve full sentences and 48px touch targets. Fix playback actions directly above bottom navigation while results are available, with added safe-area scroll clearance. Existing category selections, playback and study data are unchanged.

## Browser QA and compact grammar (preview v7 candidate)
v6 Chromium actual-browser QA at 320/390/430px layouts: eight home cards, 17 Places children within screen, no horizontal overflow; Places → Travel → Airport → Check-in returned 75 sentences. Selecting two and saving one were successful. Speech output failed in the QA browser; real Android/iOS playback, pronunciation, install and offline tests remain required. v7 hides redundant inline-flex brand and personal shortcut in category reading mode, and tightens collapsed grammar detail while retaining 48px summary target. Do not merge until device gates pass.
