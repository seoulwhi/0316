<p align="center">
  <img src="https://img.shields.io/badge/Next.js-16.1.6-black?style=for-the-badge&logo=next.js" />
  <img src="https://img.shields.io/badge/React-19.2.4-61DAFB?style=for-the-badge&logo=react" />
  <img src="https://img.shields.io/badge/TypeScript-5.7.3-3178C6?style=for-the-badge&logo=typescript" />
  <img src="https://img.shields.io/badge/TailwindCSS-4.2-06B6D4?style=for-the-badge&logo=tailwindcss" />
</p>

<h1 align="center">📇 스레드명함집</h1>

<p align="center">
  <strong>당신의 가치를 한 장의 디지털 명함에 담다</strong><br/>
  스레드(Threads) 플랫폼에 최적화된 디지털 명함 & 퍼스널 브랜딩 서비스
</p>

<p align="center">
  <a href="#-서비스-소개">서비스 소개</a> •
  <a href="#-기술-스택">기술 스택</a> •
  <a href="#-페이지-구성">페이지 구성</a> •
  <a href="#-디자인-시스템">디자인 시스템</a> •
  <a href="#-시작하기">시작하기</a> •
  <a href="#-개발-로드맵">개발 로드맵</a>
</p>

---

## 🎯 서비스 소개

**스레드명함집**은 3,000명 이상의 팔로워를 보유한 네이버 경제 인플루언서가 직접 운영하는 **퍼스널 브랜딩 서비스**입니다.

스레드(Threads) 환경에 최적화된 디지털 명함을 제작하여, 바쁜 일상 속에서 최소한의 시간으로 최고의 브랜드 이미지를 만들어 드립니다.

### 핵심 가치

| 💎 비주얼 아이덴티티 | 📈 성장 전략 | ⚡ AI 기반 효율성 |
|:---:|:---:|:---:|
| 스레드 환경에 최적화된 독창적인 브랜드 이미지 구축 | 데이터 기반 팔로워 성장 전략 & 콘텐츠 가이드 제공 | AI 기술을 접목한 빠르고 정교한 작업 |

### 서비스 프로세스

```
   💬 Consultation          ✏️ Design              🚀 Launch
  ─────────────────    ─────────────────     ─────────────────
   채팅 기반 상담을        맞춤형 스레드         운영 가이드와 함께
   통해 브랜드 방향성      명함 및 프로필을       전달, 지속 가능한
   함께 설정              AI로 빠르게 제작       성장 팁 제공
```

---

## 🛠 기술 스택

### 프레임워크 & 언어

| 기술 | 버전 | 역할 |
|------|------|------|
| **Next.js** | 16.1.6 | 풀스택 React 프레임워크 (App Router) |
| **React** | 19.2.4 | UI 렌더링 엔진 |
| **TypeScript** | 5.7.3 | 타입 안전성 보장 |

### 스타일링 & UI

| 기술 | 버전 | 역할 |
|------|------|------|
| **TailwindCSS** | 4.2 | 유틸리티 CSS 프레임워크 |
| **shadcn/ui** | new-york | 재사용 UI 컴포넌트 라이브러리 |
| **Radix UI** | 다수 | 접근성 준수 헤드리스 프리미티브 |
| **Framer Motion** | 11.15 | 선언적 애니메이션 |
| **Lucide React** | 0.564 | 아이콘 시스템 |

### 기타

| 기술 | 역할 |
|------|------|
| **Zod** | 스키마 기반 유효성 검증 |
| **React Hook Form** | 폼 상태 관리 |
| **Vercel Analytics** | 웹 분석 트래킹 |
| **Sonner** | 토스트 알림 |

---

## 📄 페이지 구성

현재 **랜딩 페이지** 1개(싱글 페이지 애플리케이션)로 구성되어 있으며, 총 **7개 섹션**으로 이루어져 있습니다.

```
┌─────────────────────────────────────────────────────┐
│  🔝 Navbar (고정 헤더)                                │
│  스크롤 시 배경 블러 + 그림자 전환                       │
│  [로고]    [서비스] [프로세스] [FAQ]    [시작하기 CTA]   │
├─────────────────────────────────────────────────────┤
│                                                     │
│  🦸 Hero Section                                     │
│  "당신의 가치를 한 장의 디지털 명함에 담다"               │
│  [네이버 경제 인플루언서 배지]                           │
│  [CTA 버튼]              [📱 폰 목업 미리보기]          │
│                                                     │
├─────────────────────────────────────────────────────┤
│  📊 Social Proof (신뢰 지표)                          │
│  [3,000+ 팔로워] [공식 인플루언서] [검증된 전략]          │
├─────────────────────────────────────────────────────┤
│                                                     │
│  💎 Values Section (서비스 가치)                       │
│  [비주얼 아이덴티티] [성장 전략] [AI 기반 효율성]         │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  🔄 Process Section (3단계 프로세스 타임라인)            │
│  01 Consultation ──── 02 Design ──── 03 Launch       │
│                                                     │
├─────────────────────────────────────────────────────┤
│                                                     │
│  ❓ FAQ Section (아코디언)                             │
│  제작 기간 | SNS 호환 | 수정 횟수 | 준비 자료            │
│                                                     │
├─────────────────────────────────────────────────────┤
│  🔗 Footer                                           │
│  [로고] [Instagram] [Threads] [Naver Blog]            │
│  © 2026 스레드명함집                                   │
└─────────────────────────────────────────────────────┘
```

### 컴포넌트 파일 구조

```
components/
├── navbar.tsx                 ← 고정 헤더 (스크롤 반응 + 모바일 햄버거)
├── hero-section.tsx           ← 히어로 (CTA + 폰 목업 + 애니메이션)
├── social-proof-section.tsx   ← 소셜 증거 통계 (3열 그리드)
├── values-section.tsx         ← 가치 제안 카드 (3열 그리드, 호버 효과)
├── process-section.tsx        ← 3단계 타임라인 (좌우 교차 레이아웃)
├── faq-section.tsx            ← FAQ 아코디언 (Radix Accordion)
├── footer.tsx                 ← 푸터 (소셜 링크 + 저작권)
├── theme-provider.tsx         ← 다크모드 테마 프로바이더
└── ui/                        ← shadcn/ui 프리미티브 (57개)
```

---

## 🎨 디자인 시스템

### 컬러 팔레트

프로젝트는 **OKLCH 색상 공간**을 사용합니다.

| 토큰 | 값 | 사용처 | 미리보기 |
|------|-----|--------|---------|
| Primary | `oklch(0.39 0.16 260)` | 브랜드 컬러, CTA, 강조 | 🔵 인디고 블루 |
| Background | `oklch(0.985 0.002 240)` | 페이지 배경 | ⬜ 연한 블루화이트 |
| Foreground | `oklch(0.25 0.02 250)` | 기본 텍스트 | ⬛ 진한 네이비 |
| Card | `oklch(1 0 0)` | 카드 배경 | ⬜ 순백 |
| Secondary | `oklch(0.955 0.015 250)` | 보조 배경 | 🔘 연한 블루그레이 |
| Muted | `oklch(0.50 0.03 250)` | 부가 텍스트 | 🔘 중간 그레이 |
| Border | `oklch(0.90 0.015 250)` | 테두리 선 | 🔘 밝은 그레이 |

### 타이포그래피

| 요소 | 폰트 | 굵기 | 크기 |
|------|------|------|------|
| **기본 폰트** | Noto Sans KR | 400~800 | — |
| **H1 (헤드라인)** | Noto Sans KR | 800 (extrabold) | 30px ~ 48px |
| **H2 (섹션 제목)** | Noto Sans KR | 700 (bold) | 24px ~ 30px |
| **본문** | Noto Sans KR | 400 | 16px ~ 18px |
| **캡션/라벨** | Noto Sans KR | 600 (semibold) | 12px ~ 14px |

### 애니메이션 패턴

| 패턴 | 라이브러리 | 사용처 |
|------|-----------|--------|
| Scroll-trigger 진입 | Framer Motion `whileInView` | 모든 섹션 |
| Hover 확대/색상 전환 | TailwindCSS + Framer Motion | CTA 버튼, 카드 |
| Stagger delay | Framer Motion `delay: i * 0.15` | 카드, 타임라인 |
| Floating (부유) | Framer Motion `animate y` repeat | Hero 배지 |
| Pulse (맥동) | TailwindCSS `animate-pulse` | 히어로 배지 도트 |
| Ping (파급) | TailwindCSS `animate-ping` | CTA 버튼 도트 |

### 반응형 전략

```
Mobile First → md (768px) 브레이크포인트

  Mobile (< 768px)              Desktop (≥ 768px)
┌──────────────────┐     ┌──────────────────────────┐
│ 1열 세로 레이아웃  │     │ 2열 그리드 (Hero)          │
│ 햄버거 메뉴       │     │ 3열 그리드 (Values/Stats)  │
│ 전체 너비 카드     │     │ 좌우 교차 타임라인          │
│ 스택형 프로세스    │     │ 인라인 네비게이션           │
└──────────────────┘     └──────────────────────────┘

최대 너비: max-w-5xl (1024px)
FAQ 영역:  max-w-2xl (672px)
```

---

## 🚀 시작하기

### 사전 요구사항

- **Node.js** 18.17 이상
- **pnpm** 패키지 매니저

### 설치 및 실행

```bash
# 1. 종속성 설치
pnpm install

# 2. 개발 서버 실행 (http://localhost:3000)
pnpm dev

# 3. 프로덕션 빌드
pnpm build

# 4. 프로덕션 서버 실행
pnpm start
```

### 사용 가능한 스크립트

| 명령어 | 설명 |
|--------|------|
| `pnpm dev` | 개발 서버 시작 (Hot Reload) |
| `pnpm build` | 프로덕션 빌드 |
| `pnpm start` | 프로덕션 서버 실행 |
| `pnpm lint` | ESLint 코드 검사 |

---

## 📋 개발 로드맵

### Phase 1 — 기반 구축 (1주차)

- [ ] 빌드 환경 정비 (`ignoreBuildErrors` 제거, TypeScript 오류 해결)
- [ ] CSS 파일 정리 (`styles/globals.css` 중복 제거)
- [ ] SEO 메타태그 강화 (Open Graph, Twitter Card)
- [ ] 파비콘/아이콘 파일 생성
- [ ] `robots.txt`, `sitemap.xml` 추가

### Phase 2 — 기능 개발 (2~3주차)

- [ ] CTA 버튼 실제 전환 링크 연결 (카카오톡 오픈채팅 등)
- [ ] 상담 신청 폼 구현 (React Hook Form + Zod)
- [ ] API Route 구현 (`app/api/contact/route.ts`)
- [ ] 다크 모드 활성화 (ThemeProvider 연결 + 토글 버튼)
- [ ] 포트폴리오/고객 사례 갤러리 섹션 추가

### Phase 3 — 최적화 & 배포 (4주차)

- [ ] 미사용 컴포넌트 정리 (57개 중 대부분 미사용)
- [ ] 이미지 최적화 (`unoptimized: true` 제거)
- [ ] 접근성(A11y) 점검 (키보드 탐색, WCAG AA 대비)
- [ ] Vercel 배포 & 커스텀 도메인 연결
- [ ] Google Analytics / 카카오 Pixel 설정

---

## ⚠️ 알려진 이슈

| # | 이슈 | 상태 |
|---|------|------|
| 1 | `ignoreBuildErrors: true`로 TypeScript 오류 무시 중 | 🔴 해결 필요 |
| 2 | `styles/globals.css`와 `app/globals.css` 중복 존재 | 🟡 정리 필요 |
| 3 | ThemeProvider 선언만 있고 layout.tsx에 미연결 | 🟡 연결 또는 제거 |
| 4 | 57개 UI 컴포넌트 중 1개(accordion)만 실제 사용 | 🟡 번들 최적화 대상 |
| 5 | CTA 버튼 모두 앵커 링크(`#cta`)만 설정 | 🔴 실제 링크 연결 필요 |
| 6 | 파비콘 PNG 파일 누락 | 🟡 생성 필요 |
| 7 | 모바일 메뉴 닫힘 시 exit 애니메이션 미동작 | 🟢 낮은 우선순위 |

---

## 📁 프로젝트 구조

```
스레드명함집/
├── 📂 app/
│   ├── globals.css              # 디자인 토큰 (OKLCH 색상 변수)
│   ├── layout.tsx               # 루트 레이아웃 (메타데이터, 폰트, Analytics)
│   └── page.tsx                 # 메인 랜딩 페이지 (7개 섹션 조합)
├── 📂 components/
│   ├── navbar.tsx               # 고정 내비게이션 바
│   ├── hero-section.tsx         # 히어로 (CTA + 폰 목업)
│   ├── social-proof-section.tsx # 소셜 증거 통계
│   ├── values-section.tsx       # 서비스 가치 카드
│   ├── process-section.tsx      # 3단계 프로세스
│   ├── faq-section.tsx          # FAQ 아코디언
│   ├── footer.tsx               # 푸터
│   ├── theme-provider.tsx       # 다크모드 프로바이더
│   └── 📂 ui/                   # shadcn/ui 컴포넌트 (57개)
├── 📂 hooks/
│   ├── use-mobile.ts            # 모바일 감지 훅
│   └── use-toast.ts             # 토스트 알림 훅
├── 📂 lib/
│   └── utils.ts                 # cn() 유틸리티
├── 📂 public/                   # 정적 에셋
├── 📂 styles/                   # 대체 스타일 (미사용)
├── components.json              # shadcn/ui 설정
├── next.config.mjs              # Next.js 설정
├── package.json                 # 의존성 관리
├── tsconfig.json                # TypeScript 설정
└── postcss.config.mjs           # PostCSS 설정
```

---

<p align="center">
  <sub>© 2026 스레드명함집. All rights reserved.</sub>
</p>
