---
tags:
  - area/arena
  - topic/research
  - type/note
  - project/2cals
aliases:
  - "review-notes"
---
# 복습 노트: Git, Terminal, Vercel 기초

## 1. Claude Code에서 터미널 명령어 실행하기

Claude Code 채팅창에서 `!` 를 앞에 붙이면 터미널 명령어를 직접 실행할 수 있다.

```
! git push origin master
! cd C:/Users/... && npm install
```

- `!` 없이 쓰면 → Claude에게 말하는 것
- `!` 붙여서 쓰면 → 터미널에서 실행하는 것

일반 PowerShell 터미널에서도 동일하게 작동한다.

---

## 2. Git 핵심 명령어

### 처음 시작할 때 (최초 1회)
```bash
git init                          # 현재 폴더를 git 저장소로 초기화
git config user.email "이메일"    # 내 이름 등록
git config user.name "이름"       # 내 이메일 등록
```

### 매일 쓰는 명령어
```bash
git add .                         # 변경된 모든 파일을 스테이징(준비)
git commit -m "변경 내용 설명"    # 스냅샷 저장 (로컬)
git push origin master            # GitHub에 업로드
```

### 원격 저장소 연결
```bash
git remote add origin URL         # GitHub 주소 등록 (최초 1회)
git remote set-url origin URL     # 이미 등록된 주소 변경
git remote remove origin          # 등록된 주소 삭제
```

### `git push origin master` 분해
| 단어 | 의미 |
|------|------|
| `git` | Git 프로그램 실행 |
| `push` | 로컬 → 원격으로 올리기 |
| `origin` | 원격 저장소 별칭 (= GitHub URL) |
| `master` | 올릴 브랜치 이름 |

---

## 3. npm 핵심 명령어

```bash
npm install              # package.json에 있는 라이브러리 설치
npm run dev              # 개발 서버 실행 (보통 localhost:5173)
npm run build            # 배포용 파일 생성 (dist/ 폴더)
```

---

## 4. Vite + React 프로젝트 구조

```
프로젝트/
├── index.html           # 진입점 HTML
├── package.json         # 라이브러리 목록 및 스크립트
├── vite.config.js       # Vite 설정
└── src/
    ├── main.jsx         # React 시작점 (#root에 마운트)
    ├── App.jsx          # 최상위 컴포넌트
    └── index.css        # 글로벌 스타일
```

---

## 5. GitHub + Vercel 자동 배포 흐름

```
코드 수정
  ↓
git add . && git commit -m "설명"
  ↓
git push origin master
  ↓
GitHub 업데이트 감지
  ↓
Vercel 자동 빌드 시작
  ↓
https://2cals.vercel.app 자동 업데이트 (1~2분)
```

**핵심:** push 한 번으로 배포까지 자동으로 된다.

---

## 6. 자주 만나는 에러와 해결법

| 에러 | 원인 | 해결 |
|------|------|------|
| `remote origin already exists` | remote가 이미 등록됨 | `git remote set-url origin URL` |
| `Repository not found` | GitHub에 repo가 없거나 URL 오타 | github.com/new 에서 repo 먼저 생성 |
| `Author identity unknown` | git 사용자 설정 안 됨 | `git config user.email/name` 실행 |
| `Operation cancelled` (vite) | 폴더가 비어있지 않음 | 파일 직접 생성하거나 빈 폴더에서 실행 |

---

## 7. .gitignore가 필요한 이유

`.gitignore` 파일에 적힌 항목은 git이 추적하지 않는다.

```
node_modules    # 라이브러리 파일 (용량 크고 npm install로 언제든 복원 가능)
dist            # 빌드 결과물 (Vercel이 알아서 빌드함)
.DS_Store       # Mac 시스템 파일
```

`node_modules`는 수십만 개 파일이라 GitHub에 올리면 안 된다.
