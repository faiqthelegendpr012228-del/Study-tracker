# Study-tracker

Winter revision tracker for Year 12 Edexcel IAL Unit 1: Biology (WBI11), Chemistry (WCH11), Physics (WPH11) and Mechanics 1 (WME01). It runs from 11 December 2026 to 4 January 2027.

Open the tracker, tap a day, and work down the list. Tap **How to do it** on any block for the exact steps: which Teams folder, video, booklet pages or past-paper questions to use. Tick each block as you finish it. Test and paper blocks have a box for your score. `winter-timetable-print.pdf` is the same plan as a printable A4 timetable. It also has a page on how each block works, day-by-day pages listing what to open, and an error log page.

## Flashcards

The tracker has 214 flashcards (Biology 79, Chemistry 78, Physics 34, M1 23). Each card is labelled with the spec point it tests from the Pearson Edexcel IAL specifications, and every Unit 1 spec point (WBI11, WCH11, WPH11 and WME01) has at least one card. 43 of them come from marks lost in the November mocks. A topic's cards unlock on the day it is taught; mock-fix cards are there from day 1.

- Tap the **flashcards** button on a block, or **Study all due cards** in the side panel.
- **Show answer**, then **Got it** or **Not yet**. A card you get comes back after 1, then 3, then 7 days. A card you miss comes back the same day.
- `flashcards-print.pdf` has the same cards on A4 sheets: fold on the dashed line, answer, unfold, tick.

## A normal day

| Time | Block |
|---|---|
| ≈05:35 | Fajr |
| 08:00–09:45 | Biology school task (A01–A22), upload to Teams by 9 pm |
| 10:00–12:30 | Chemistry school day |
| 12:30–12:45 | Dhuhr, then lunch until 13:30 |
| 13:30–15:30 | Physics school day |
| 15:30–15:45 | Asr |
| 15:45–17:00 | Maths M1 winter booklet |
| 17:00–17:30 | Mock Fix: one lost mark from the November mocks |
| ≈17:35 | Maghrib |
| 18:00–20:00 | Gym |
| 20:00–20:15 | Isha |
| 20:15–21:00 | Dinner |

**Fridays:** Chemistry ends 12:30, leave for Jumu'ah 12:30 and back about 13:30, lunch until 14:15, then Physics and M1 until 17:30. Mock Fix moves to 21:00.

Prayer times are worked out for Sharjah and are approximate; follow your mosque's timetable. Every school test, full paper and Teams deadline is kept on its exact date. 25 Dec and 1 Jan are light days.

## Biology practice papers

`biology-practice-papers.pdf` has one practice paper for every Biology day from A01 to A21 (19 papers; the three test days A07, A14 and A22 are done on Teams). Each paper matches the marks and time in the school's winter plan and has its own mark scheme and grade guide. They are written in the Edexcel style for this plan and are not official Pearson past papers. The same papers are in the `papers/` folder, one file per day. Review days A06, A13 and A20 and the A21 full paper reuse questions from earlier days, so you practise recalling them cold.

## School notes and past papers

The `school/` folder holds the school's Biology Notes, Past Paper and Test PDFs (A01–A07 so far), and the tracker shows them as **Notes**, **Past paper** and **Test paper** buttons on each Biology block. Each Chemistry block has a **Practice questions** button listing the questions the teacher assigned. Tapping a question number opens the exact page in `school/chem/`, which holds only the pages of the assigned questions and their mark scheme (cut from the Edexcel WCH11 papers on Physics & Maths Tutor). Each paper also has an **Examiner report (Save My Exams)** button, and an **Examiner comments** file with only the report pages for the assigned questions. Each M1 block has the same button for the booklet questions of that day: the question page, its mark scheme page and the examiner report (`school/m1/`). The two full Chemistry papers (January 2024 and June 2025) and the topic question files link to Physics & Maths Tutor. File names are `A01_Notes.pdf`, `A01_Past_Paper.pdf`, `A07_Test_1.pdf` and so on. A file is saved for offline use the first time it is opened.

## Install it on your iPad or phone

Open **https://faiqthelegendpr012228-del.github.io/Study-tracker/** once while online.

- **iPad / iPhone (Safari):** tap Share → **Add to Home Screen** → Add.
- **Android (Chrome):** tap ⋮ → **Add to Home screen** (or **Install app**).

It opens full screen like an app and works offline. The page, fonts, icons and the printable PDFs are saved on the device, and the side panel says "Works offline on this device" once that is done.

Ticks, scores and the gym time are saved on the device you use, so stick to one device. On iPad and iPhone the home-screen app keeps its own ticks, separate from Safari, so always tick inside the home-screen app. Deleting the home-screen app or clearing Safari's website data also deletes the ticks.

## Updating

After changing `index.html` or any other file, change `VERSION` in `sw.js` (for example `revision-v2`). Devices then download the new copy the next time they open the app online.

## Files

| File | Purpose |
|---|---|
| `index.html` | The tracker |
| `winter-timetable-print.pdf` | Printable A4 timetable, steps and error log |
| `flashcards-print.pdf` | Printable fold-over flashcards |
| `biology-practice-papers.pdf`, `papers/` | Biology practice papers A01–A21 with mark schemes |
| `manifest.webmanifest`, `icons/` | Home-screen name and icon |
| `sw.js` | Offline support |
| `fonts/` | Figtree font, stored locally so it works offline |

## Past-paper sprint (papers.html)

`papers.html` is the 17–31 Dec past-paper plan: 5 papers a day, tick list, running count, links to each paper and mark scheme. The 24 newest papers (Oct 2025, Jan 2026 and Jun 2026, versions 01 and 01A) are in `school/papers/`. Older papers link to Physics & Maths Tutor. `past-paper-sprint-print.pdf` is the printable table.
