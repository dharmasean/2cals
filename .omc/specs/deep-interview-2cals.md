---
tags:
  - area/arena
  - topic/research
  - type/spec
  - project/2cals
aliases:
  - "deep-interview-2cals"
---
# Deep Interview Spec: 2cals — Two-Month Calendar PDF Generator

## Metadata
- Interview ID: di-2cals-001
- Rounds: 3
- Final Ambiguity Score: 18%
- Type: greenfield
- Generated: 2026-04-30
- Threshold: 0.20
- Initial Context Summarized: no
- Status: PASSED

## Clarity Breakdown
| Dimension | Score | Weight | Weighted |
|-----------|-------|--------|----------|
| Goal Clarity | 0.90 | 40% | 0.36 |
| Constraint Clarity | 0.72 | 30% | 0.22 |
| Success Criteria | 0.80 | 30% | 0.24 |
| **Total Clarity** | | | **0.82** |
| **Ambiguity** | | | **18%** |

## Goal
A web app deployed at a fixed URL that displays two consecutive months of calendar in a vertical A4 layout, and exports it as a PDF. The user selects a starting month (defaults to current month); the app shows that month and the next. Designed for printing/archiving as a clean, minimal A4 document.

## Constraints
- **Layout:** Two months stacked vertically on a single A4 page (portrait)
- **Week start:** Monday → Sunday (ISO week ordering)
- **Week numbers:** Each row shows the ISO week number (e.g. Week 1, Week 12)
- **Holidays:** Korean public holidays displayed on the correct dates
- **Note space:** Blank writing area within or beside each month for hand-written notes
- **Output:** PDF download, A4 sized (210×297mm), print-ready
- **Input:** Year + month selector on the page; default = current month
- **Deployment:** Web server (URL-accessible, deployable to a hosting service)
- **Design:** Clean and beautiful — minimal aesthetic, similar to the NAVER Calendar printout reference

## Non-Goals
- No user authentication or accounts
- No syncing with external calendars (Google, Naver, etc.)
- No recurring event management
- No mobile-optimized interactive UX (primary use case is desktop → print)
- Holidays outside Korea not required

## Acceptance Criteria
- [ ] Opening the URL shows a month selector defaulting to the current month
- [ ] Changing the month updates the view to show that month + the next month
- [ ] Every week row starts on Monday and ends on Sunday
- [ ] Each week row displays the correct ISO week number
- [ ] All Korean public holidays for the displayed months appear on the correct dates with their names
- [ ] Each month has a visible blank note/memo area for writing
- [ ] Clicking "PDF 다운로드" (or equivalent) downloads a PDF
- [ ] The PDF is A4 size (210×297mm) and both months fit cleanly on one page
- [ ] The design is clean and minimal (no clutter, good typography, adequate whitespace)

## Assumptions Exposed & Resolved
| Assumption | Challenge | Resolution |
|------------|-----------|------------|
| "2 cals" means two calendar views | Confirmed from repo name + image | Two consecutive months, vertically stacked |
| Week starts Sunday (common in Korea) | Challenged — user specified Monday start | Monday → Sunday, ISO ordering |
| Screen view is the deliverable | Clarified output method | PDF download is primary output |
| User picks any two arbitrary months | Clarified | Always month N + month N+1; user picks N |
| Browser print (Ctrl+P) is sufficient | Clarified | Dedicated PDF download button required |

## Technical Context
- Greenfield — empty repository, Node.js v24 available
- Recommended stack: **React + Vite** (or Next.js) for the UI, **react-pdf** or **@react-pdf/renderer** for PDF generation, or a print-CSS approach with `html2canvas` + `jspdf`
- Korean public holidays: use a static JSON dataset (공공데이터포털 or `korean-holidays` npm package)
- ISO week numbers: use `date-fns` (`getISOWeek`)
- Deployment target: any Node-compatible host (Vercel, Netlify, Railway, etc.)

## Ontology (Key Entities)

| Entity | Type | Fields | Relationships |
|--------|------|--------|---------------|
| Month | core domain | year, month (1-12) | contains Weeks |
| Calendar | core domain | month1, month2 | contains 2× Month |
| Week | core domain | weekNumber (ISO), days[7] | belongs to Month |
| WeekNumber | supporting | isoWeek, year | displayed per Week |
| Holiday | supporting | date, name (Korean), isPublic | belongs to Day |
| Note | supporting | position (per month) | belongs to Month |
| PDFExport | external system | pageSize (A4), orientation (portrait) | renders Calendar |

## Ontology Convergence
| Round | Entity Count | New | Changed | Stable | Stability Ratio |
|-------|-------------|-----|---------|--------|----------------|
| 1 | 5 | 5 | - | - | N/A |
| 2 | 6 | 1 | 0 | 5 | 83% |
| 3 | 7 | 1 | 0 | 6 | 86% |

## Interview Transcript
<details>
<summary>Full Q&A (3 rounds)</summary>

### Round 1
**Q:** 이 웹앱에서 사용자가 하는 핵심 행동은 무엇인가요?
**A:** 두 달치의 달력을 뽑으려고 함. 필요한 사항: ① 두 달치 세로 배치 ② 예쁜 디자인 ③ 주 시작=월요일 ④ 주차 표시 ⑤ 메모 여백 ⑥ 한국 공휴일 ⑦ A4 최적화
**Ambiguity:** 35% (Goal: 0.75, Constraints: 0.65, Criteria: 0.55)

### Round 2
**Q:** 앱을 열었을 때 어떤 두 달이 나와야 하나요? 달을 바꿀 수 있어야 하나요?
**A:** 웹 URL로 접근, 서버 배포 필요. 첫 화면에 년/월 입력, 해당 달 + 다음 달 표시. 기본값=이번 달.
**Ambiguity:** 28% (Goal: 0.88, Constraints: 0.65, Criteria: 0.55)

### Round 3
**Q:** 최종적으로 어떻게 사용하실 건가요? 인쇄 관련해서요.
**A:** PDF로 A4 용지에 맞춰서 다운로드.
**Ambiguity:** 18% (Goal: 0.90, Constraints: 0.72, Criteria: 0.80)

</details>
