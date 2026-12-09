# Changelog

## 2026-12-08 (version 4, branch `v4-espeak`)

- New test layout for the eSpeak NG paper: E-MOS (4 systems, 20 targets, 80 clips, 4 groups), NMOS
  (7 systems, 21 targets, 147 clips, 7 groups) and a new NMOS-GLOBE test `nmosg` (naturalness of
  accented speech, 4 systems, 28 targets, 112 clips, 4 groups). 78 ratings per listener, about 20
  minutes (was 47 ratings, 10 minutes). All clip ids are new and `STORAGE_KEY` is `mos_test_state_v4`.
- `config.js`: third test and block, new instructions for `nmosg`, `APPS_SCRIPT_URL` is the
  placeholder `REPLACE_WITH_V4_EXEC_URL` until a new deployment exists. The page treats a
  placeholder as "no backend": local group assignment and JSON download.
- `test.js`: data loading is generic over `CONFIG.TESTS`; consent text says about 20 minutes and
  mentions accented speech.
- `apps_script/Code.gs`: `GROUPS = {emos: 4, nmos: 7, nmosg: 4}`, block filter accepts `nmosg`,
  `config` tab has `nmosg_groups`. The version 3 deployment cannot serve this; a new Sheet and
  deployment are needed (README, "Backend").
- `tools/build_site_data.py`: optional `--nmosg_package`, tests and checks built generically.
- Tests: `test_backend.js` covers the 4/7/4 groups and `nmosg` rows and blocks; `test_e2e.js` runs
  all three blocks and the offline (placeholder URL) path; `dev_server.js` `DEV_KEEP_URL=1`.
- `data/` and `audio/` are built from a stand-in build for testing and must be regenerated from the
  real build (README, "Rebuilding data").

## 2026-10-08

- Replaced 21 NMOS clips (n004, n008, n010, n012, n013, n016, n030, n034, n050, n055, n058, n069,
  n072, n077, n081, n095, n100, n112, n114, n125, n137) whose source audio was invalid. Ids,
  targets and groups are unchanged. Ratings of these ids collected before this commit went live
  rate the old audio and must be excluded.

## 2026-10-07

- Connected the deployed Apps Script web app (`APPS_SCRIPT_URL` in `config.js`).
- Cut the test from 106 to 47 ratings per listener to limit fatigue: one E-MOS block (20 targets,
  100 clips, 5 groups) and one NMOS block (21 targets, 147 clips, 7 groups), each with 2 checks and
  1 repeat. New clip ids and orders; `STORAGE_KEY` bumped to `v2` so saved progress from the old
  layout is ignored. Backend unchanged (still 5 and 7 groups).

## 2026-10-06

- Initial site: consent, setup questions, sound check, E-MOS / NMOS / E-MOS blocks with practice
  trials, play limits, keyboard rating, progress bar, resume from `localStorage`.
- Batched `text/plain` submission with retry and backoff, `no-cors` fallback confirmed through
  `?action=status`, JSON backup download when delivery fails.
- Apps Script backend (`apps_script/Code.gs`): `setupSheet`, completion-aware group assignment,
  duplicate-safe `doPost`, `status`, rater upsert, `selfTest`.
- Data: 150 E-MOS clips (5 groups of 30), 245 NMOS clips (7 groups of 35), 4 attention checks and
  2 practice trials per test, sound-check tone and digits.
- Tools: `build_site_data.py`, `make_headphone_audio.py`, `dev_server.js` (Code.gs on an in-memory
  Sheet, byte-range serving), `test_backend.js`, `test_e2e.js` (Playwright).
