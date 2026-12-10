# LET Review Hub — Corrected Lesson & Curriculum Integration Package

## What this update fixes
- Loads the curriculum compatibility adapter in the correct script order.
- Consolidates the original starter lessons and the 21-topic English content into one lesson library.
- Expands the 21 English modules with plain-language explanations, practical examples, a step-by-step LET question method, and exam traps.
- Improves topic-to-lesson matching so relevant curriculum topics can open their published lessons.
- Bumps the service-worker cache version so phones can receive the updated files.

## Upload
Upload the extracted files to the repository root and replace matching files. Keep `supabase/` as a folder if uploading through a desktop file picker that supports folder upload. The website can display lessons without deploying Supabase; backend setup is separate.

## Content status — important
This package contains 25 lesson modules: 22 English (including Parts of Speech), 2 Professional Education, and 1 Home Economics. It does **not** yet contain complete lessons for all 399 curriculum topics. The 21 expanded English modules are still instructional drafts pending review against authoritative references and the current PRC Table of Specifications. The four foundation lessons are also drafts pending source audit. Do not treat this as complete coverage or official PRC material.

## Still not activated
Google login, cloud accounts/progress sync, the mandatory daily 200-question challenge, and the live AI tutor are not activated. Supabase files are backend scaffolding only.

## Existing progress
Progress remains in browser local storage under the same key. Export a backup before making major changes.
