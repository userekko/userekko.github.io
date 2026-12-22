# App screenshots

Each screenshot on the home page is one file here. To update one, save the new
screenshot over the old file with the same name. If the new file is the same
size, nothing else needs changing; if not, update its `width` and `height` in
index.html so the page reserves the right space while it loads.

Size: 660 x 1434 pixels, WebP, the phone screen only (no store caption, no
bezel). energy-balance.webp is an older 640 x 1327 crop. To see every slot
labelled on the page, open http://127.0.0.1:8765/index.html?slots

Slot 1 is a video, not a still: checkin-loop.mp4 (660 x 1434, H.264, no audio
track; it plays muted on a loop) with checkin-loop-poster.webp, its first
frame, shown while it loads and to visitors who prefer reduced motion. Replace
both together, and update the video's aria-label in index.html to describe
what it shows.

| Slot | File | What it should show | Where on the page |
|---|---|---|---|
| 1 | checkin-loop.mp4 + checkin-loop-poster.webp | Weekly check-in: the Home check-in card, the results, then How is this calculated? | Hero |
| 2 | food-photo.webp | AI food logger results for the meal in food-meal.webp, with totals and the Log button | Logging |
| 2a | food-meal.webp (600 x 783) | The meal photo itself, shown as a print beside the phone | Logging |
| 3 | weight-trend.webp | Weight trend with the smoothed line | Weekly check-ins |
| 4 | tdee.webp | Estimated TDEE vs the calorie target | Weekly check-ins |
| 5 | coach.webp | AI coach chat | Coach |
| 6 | wearables.webp | Wearable card: recovery, sleep, steps, active calories | Coach |
| 7 | records.webp | Personal records: best streak, best week, lowest and highest weight | Pricing |

energy-balance.webp is cropped and ready but not used on any page yet.
