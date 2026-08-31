---
tags:
  - area/arena
  - topic/research
  - type/note
  - project/2cals
aliases:
  - "today-summary"
---
# 2026-04-30 작업 요약: 2cals 캘린더 앱 개발 및 배포

## 무엇을 만들었나

**2cals** — 두 달치 캘린더를 A4 한 장에 보여주고 PDF로 다운로드할 수 있는 웹앱

- URL: https://2cals.vercel.app
- GitHub: https://github.com/dharmasean/2cals

---

## 진행 순서

### 1단계: 요구사항 정리 (Deep Interview)
Claude Code의 `/deep-interview` 기능으로 아이디어를 명확하게 정리했다.

**확정된 요구사항:**
- 두 달치 캘린더를 세로로 배치
- 월요일 시작, 일요일 끝 (ISO 순서)
- 각 주에 ISO 주차 표시 (W14, W15...)
- 한국 공휴일 표시 (빨간색)
- 월 선택 가능 (기본값: 이번 달)
- A4 사이즈 PDF 다운로드
- 미니멀하고 예쁜 디자인

### 2단계: HTML 프로토타입 (`preview.html`)
React 앱 전에 순수 HTML로 먼저 레이아웃을 검증했다.

**반복적으로 개선한 것들:**
- 메모란 제거
- 근로자의 날(5/1) 누락 → 추가
- 요일 헤더(MON, TUE...)와 날짜 숫자 정렬 불일치 → 둘 다 오른쪽 정렬
- 월별 SVG 아이콘 추가 (헤더 가운데에 각 달을 표현하는 그림)

### 3단계: React + Vite 앱 개발

**파일 구조:**
```
2cals/
├── src/
│   ├── App.jsx                    # 메인 컴포넌트 (연도/월 선택, PDF 버튼)
│   ├── index.css                  # 글로벌 스타일
│   ├── components/
│   │   ├── CalendarPage.jsx       # 두 달 담는 A4 컨테이너
│   │   ├── MonthBlock.jsx         # 한 달 캘린더 그리드
│   │   └── MonthIcon.jsx          # 월별 SVG 아이콘 (12개)
│   ├── data/
│   │   └── holidays.js            # 한국 공휴일 2024~2028
│   └── utils/
│       └── calendar.js            # ISO 주차 계산, 날짜 셀 생성
├── index.html
├── vite.config.js
└── package.json
```

**사용한 라이브러리:**
- `react` + `react-dom` — UI 프레임워크
- `vite` + `@vitejs/plugin-react` — 빌드 도구
- `html2canvas` — DOM을 이미지로 캡처
- `jspdf` — 이미지를 A4 PDF로 변환

**PDF 생성 방식:**
1. `html2canvas`로 캘린더 DOM을 고해상도(scale 2) 이미지로 캡처
2. `jsPDF`로 A4 문서 생성 후 이미지 삽입
3. 파일명 자동 생성 (예: `calendar-2026-04_2026-05.pdf`)

### 4단계: GitHub + Vercel 배포

**GitHub 설정:**
```bash
git init
git config user.email "tony.taewon.kim@gmail.com"
git config user.name "dharmasean"
git add .
git commit -m "Initial commit: 2cals calendar app"
git remote add origin https://github.com/dharmasean/2cals.git
git push -u origin master
```

**Vercel 배포:**
- vercel.com → New Project → GitHub repo 연결
- Framework: Vite (자동 감지)
- 이후 `git push origin master` 할 때마다 자동 재배포

---

## 앞으로 개선할 수 있는 것들
- [ ] 2028년 이후 공휴일 데이터 추가
- [ ] 음력 표시
- [ ] 모바일 반응형
- [ ] 커스텀 이벤트 입력 기능
- [ ] 인쇄 미리보기 CSS 최적화
