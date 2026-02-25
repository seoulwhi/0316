# 📋 스레드명함집 — 개발 문서 및 개발계획서

> **프로젝트명**: 스레드명함집 (Thread Business Card)
> **서비스 개요**: 스레드(Threads) 플랫폼에 최적화된 디지털 명함/퍼스널 브랜딩 제작 서비스 랜딩 페이지
> **작성일**: 2026-02-25
> **대상**: 40대 비즈니스 전문가 / 네이버 경제 인플루언서 고객층

---

## 1. 프로젝트 개요 및 현재 상태

### 1.1 서비스 비전

"당신의 가치를 한 장의 디지털 명함에 담다" — 스레드명함집은 네이버 경제 인플루언서의 퍼스널 브랜딩 노하우를 기반으로, 스레드 환경에 최적화된 디지털 명함 제작 서비스입니다.

### 1.2 현재 디자인 완성 상태

| 영역 | 상태 | 비고 |
|------|------|------|
| 랜딩 페이지 UI/UX 디자인 | ✅ 완료 | v0로 생성 후 커스터마이징 |
| 반응형 레이아웃 (모바일/데스크탑) | ✅ 완료 | md 브레이크포인트 기준 |
| 애니메이션/인터랙션 | ✅ 완료 | Framer Motion 적용 |
| 디자인 시스템 (색상/폰트) | ✅ 완료 | OKLCH 컬러 토큰 설정 |
| 다크 모드 설정 | 🔲 미사용 | CSS 변수만 정의, ThemeProvider 미연결 |
| 백엔드/API | 🔲 없음 | 정적 데이터 하드코딩 |
| CTA 릭크 연결 | 🔲 없음 | `#cta`, `#process` 등 앵커만 설정 |

---

## 2. 기술 스택 분석

### 2.1 핵심 기술 스택

```mermaid
graph TB
    A["Next.js 16.1.6"] --> B["React 19.2.4"]
    A --> C["TypeScript 5.7.3"]
    A --> D["TailwindCSS 4.2"]
    D --> E["PostCSS / tw-animate-css"]
    B --> F["Framer Motion 11.15"]
    B --> G["shadcn/ui (new-york)"]
    G --> H["Radix UI Primitives"]
    A --> I["Vercel Analytics"]
    B --> J["Lucide React Icons"]
```

### 2.2 주요 의존성 목록

| 패키지 | 버전 | 용도 |
|--------|------|------|
| `next` | 16.1.6 | 풀스택 React 프레임워크, App Router |
| `react` / `react-dom` | 19.2.4 | UI 렌더링 엔진 |
| `tailwindcss` | 4.2.0 | 유틸리티 CSS 프레임워크 |
| `framer-motion` | 11.15.0 | 선언적 애니메이션 라이브러리 |
| `lucide-react` | 0.564.0 | 아이콘 시스템 |
| `@radix-ui/*` | 다수 | Headless UI 프리미티브 (접근성) |
| `class-variance-authority` | 0.7.1 | 컴포넌트 변형 스타일링 |
| `zod` | 3.24.1 | 스키마 유효성 검증 |
| `react-hook-form` | 7.54.1 | 폼 상태 관리 |
| `sonner` | 1.7.1 | 토스트 알림 |
| `@vercel/analytics` | 1.6.1 | 웹 분석 |

### 2.3 프로젝트 디렉토리 구조

```
스레드명함집/
├── app/
│   ├── globals.css          ← 디자인 토큰 (OKLCH 색상 변수)
│   ├── layout.tsx           ← 루트 레이아웃 (메타데이터, 폰트)
│   └── page.tsx             ← 메인 랜딩 페이지 (섹션 조합)
├── components/
│   ├── navbar.tsx           ← 고정 내비게이션 바
│   ├── hero-section.tsx     ← 히어로 섹션 (CTA + 폰 목업)
│   ├── social-proof-section.tsx ← 소셜 증거 통계
│   ├── values-section.tsx   ← 서비스 가치 제안 카드
│   ├── process-section.tsx  ← 3단계 프로세스 타임라인
│   ├── faq-section.tsx      ← FAQ 아코디언
│   ├── footer.tsx           ← 푸터 (소셜 링크)
│   ├── theme-provider.tsx   ← 다크모드 테마 프로바이더
│   └── ui/                  ← shadcn/ui 프리미티브 (57개)
├── hooks/
│   ├── use-mobile.ts        ← 모바일 감지 훅
│   └── use-toast.ts         ← 토스트 알림 훅
├── lib/
│   └── utils.ts             ← cn() 유틸리티 함수
├── public/                  ← 정적 에셋 (SVG 아이콘)
└── styles/
    └── globals.css          ← 대체 스타일 파일 (미사용)
```

---

## 3. 디자인 시스템 명세

### 3.1 컬러 팔레트 (OKLCH)

> [!IMPORTANT]
> 프로젝트는 TailwindCSS 4의 OKLCH 색상 공간을 사용합니다. OKLCH는 인간의 색 감각에 최적화된 색상 모델입니다.

| 토큰 | Light Mode 값 | 용도 |
|------|---------------|------|
| `--primary` | `oklch(0.39 0.16 260)` | 메인 브랜드 컬러 (인디고/블루) |
| `--primary-foreground` | `oklch(0.985 0 0)` | 프라이머리 위 텍스트 (화이트) |
| `--background` | `oklch(0.985 0.002 240)` | 페이지 배경 (아주 연한 블루) |
| `--foreground` | `oklch(0.25 0.02 250)` | 기본 텍스트 (진한 네이비) |
| `--card` | `oklch(1 0 0)` | 카드 배경 (순백) |
| `--secondary` | `oklch(0.955 0.015 250)` | 보조 배경 (연한 블루그레이) |
| `--muted-foreground` | `oklch(0.50 0.03 250)` | 부가 텍스트 (중간 그레이) |
| `--border` | `oklch(0.90 0.015 250)` | 테두리 선 |
| `--ring` | `oklch(0.39 0.16 260)` | 포커스 링 (프라이머리 동일) |

### 3.2 타이포그래피

| 속성 | 값 |
|------|-----|
| **기본 폰트** | Noto Sans KR (400, 500, 600, 700, 800) |
| **모노스페이스** | Geist Mono |
| **언어** | 한국어 (ko) |
| **H1** | `text-3xl ~ text-5xl`, `font-extrabold`, `tracking-tight` |
| **H2** | `text-2xl ~ text-3xl`, `font-bold` |
| **H3** | `text-lg`, `font-bold` |
| **Body** | `text-base ~ text-lg`, `leading-relaxed` |
| **Caption** | `text-xs ~ text-sm`, `font-semibold`, `tracking-widest` |

### 3.3 디자인 패턴

| 패턴 | 적용 방식 |
|------|-----------|
| **반응형** | Mobile-first, `md:` 브레이크포인트 (768px) |
| **최대 너비** | `max-w-5xl` (1024px), FAQ는 `max-w-2xl` |
| **border-radius** | 기본 `0.75rem`, 카드 `rounded-2xl`, 폰 `rounded-[2.5rem]` |
| **그림자** | 카드 `shadow-lg`, CTA `shadow-xl`, 폰 `shadow-2xl` |
| **애니메이션** | scroll-trigger (`whileInView`), hover, stagger delay |

---

## 4. 컴포넌트별 디자인 분석

### 4.1 Navbar — 고정 내비게이션

```mermaid
graph LR
    A["Logo: 스레드명함집"] --> B["Nav Links"]
    B --> B1["서비스 #values"]
    B --> B2["프로세스 #process"]
    B --> B3["FAQ #faq"]
    A --> C["CTA: 시작하기 #cta"]
    A --> D["모바일: 햄버거 메뉴"]
```

| 속성 | 상세 |
|------|------|
| 위치 | `fixed top-0`, z-index 50 |
| 배경 | 스크롤 전: 투명 → 스크롤 후: `bg-background/70 backdrop-blur-xl` |
| 입장 애니메이션 | y: -100 → 0 (0.5s easeOut) |
| 모바일 | 햄버거 메뉴 (X/Menu 토글), 드롭다운 패널 |

### 4.2 Hero Section — 히어로 영역

| 요소 | 상세 |
|------|------|
| **배지** | "네이버 경제 인플루언서" — pulse 애니메이션 도트 |
| **헤드라인** | "당신의 가치를 한 장의 디지털 명함에 담다, 스레드명함집" |
| **서브 카피** | "3,000명의 팔로워가 검증한..." |
| **CTA 버튼** | "지금 바로 내 명함 만들기" — ping 애니메이션 + ArrowRight 아이콘 |
| **폰 목업** | CSS로 구현, 스레드 프로필 미리보기 (3K+ 팔로워, 98% 만족도, 50+ 프로젝트) |
| **플로팅 배지** | "Verified 인증된 전문가" — y축 부유 애니메이션 (3s 반복) |
| **배경** | 블러 처리된 원형 그라데이션 2개 (`bg-primary/5 blur-3xl`) |

### 4.3 Social Proof Section — 소셜 증거

3열 그리드로 구성된 신뢰도 지표:

| 항목 | 아이콘 | 값 | 설명 |
|------|--------|-----|------|
| 팔로워 | Users | 3,000+ | 스레드 팔로워 |
| 인플루언서 | Award | 공식 | 네이버 경제 인플루언서 |
| 브랜딩 | ShieldCheck | 검증된 | 브랜딩 전략 |

### 4.4 Values Section — 서비스 가치 제안

3열 카드 그리드, 호버 시 `border-primary/30` + `shadow-lg` 효과:

| 카드 | 아이콘 | 설명 |
|------|--------|------|
| 비주얼 아이덴티티 | Palette | 스레드 최적화 브랜드 이미지 구축 |
| 성장 전략 | TrendingUp | 데이터 기반 콘텐츠 가이드 |
| AI 기반 효율성 | Zap | AI 기술 접목한 빠른 작업 |

### 4.5 Process Section — 3단계 프로세스

배경색 `bg-secondary`로 구분, 타임라인 레이아웃 (데스크탑: 좌우 교차):

| 단계 | 아이콘 | 타이틀 | 상세 |
|------|--------|--------|------|
| 01 | MessageCircle | Consultation | 채팅 기반 상담, 브랜드 방향성 설정 |
| 02 | PenTool | Design | AI 기반 맞춤형 명함 제작 |
| 03 | Rocket | Launch | 운영 가이드 전달, 지속 성장 팁 |

### 4.6 FAQ Section — 자주 묻는 질문

Radix Accordion 기반, 4개 Q&A 항목:

| 질문 | 답변 요약 |
|------|-----------|
| 제작 기간? | 영업일 3일 내외 |
| 다른 SNS 사용? | 인스타/링크드인 등 범용 |
| 수정 요청 횟수? | 기본 2회, 추가 협의 가능 |
| 준비 자료? | 프로필 사진 + 간단한 자기소개 |

### 4.7 Footer — 푸터

| 요소 | 상세 |
|------|------|
| 로고 | "스레드명함집" 텍스트 |
| 소셜 링크 | Instagram, Threads, Naver Blog (커스텀 SVG) |
| 저작권 | © 2026 스레드명함집 |

---

## 5. 개발 계획서

### 5.1 개발 단계 로드맵

```mermaid
gantt
    title 스레드명함집 개발 로드맵
    dateFormat  YYYY-MM-DD
    
    section Phase 1 - 기반 구축
    환경 설정 & 빌드 검증        :p1a, 2026-02-26, 1d
    디자인 시스템 정리 및 최적화    :p1b, after p1a, 2d
    SEO 및 메타데이터 강화         :p1c, after p1a, 1d
    
    section Phase 2 - 기능 개발
    CTA 연결 (카카오톡/오픈채팅)   :p2a, after p1b, 2d
    연락처 폼/상담 신청 기능       :p2b, after p2a, 3d
    다크 모드 활성화               :p2c, after p1b, 1d
    포트폴리오/사례 섹션 추가      :p2d, after p2a, 3d
    
    section Phase 3 - 최적화 & 배포
    성능 최적화 (이미지/번들)       :p3a, after p2b, 2d
    접근성(A11y) 점검              :p3b, after p3a, 1d
    Vercel 배포 & 도메인 연결       :p3c, after p3b, 1d
    GA/Pixel 트래킹 설정            :p3d, after p3c, 1d
```

### 5.2 Phase 1 — 기반 구축 (1주차)

#### ✅ 1-1. 환경 설정 & 빌드 검증

- [ ] `pnpm install` 종속성 설치 및 `pnpm dev` 개발 서버 구동 확인
- [ ] `pnpm build` 프로덕션 빌드 오류 해결 (현재 `ignoreBuildErrors: true` 설정 중)
- [ ] TypeScript strict mode 적용 여부 검토
- [ ] ESLint / Prettier 설정 통일

#### ✅ 1-2. 디자인 시스템 정리

- [ ] `styles/globals.css` 중복 파일 제거 (`app/globals.css`만 사용)
- [ ] 다크 모드 CSS 변수 커스터마이징 (현재 기본값 그대로)
- [ ] 브랜드 Primary 색상 최종 확정 (현재 `oklch(0.39 0.16 260)` = 인디고)
- [ ] 폰트 로딩 최적화 (Noto Sans KR subset 확인)

#### ✅ 1-3. SEO & 메타데이터

- [ ] Open Graph 메타태그 추가 (`og:title`, `og:description`, `og:image`)
- [ ] Twitter Card 메타태그 추가
- [ ] `robots.txt` 및 `sitemap.xml` 추가
- [ ] 파비콘/아이콘 파일 생성 (`icon-light-32x32.png`, `icon-dark-32x32.png`, `apple-icon.png`)

---

### 5.3 Phase 2 — 핵심 기능 개발 (2~3주차)

#### 🔲 2-1. CTA 연결 (외부 링크 / 채팅 상담)

**현재 문제**: 모든 CTA 버튼이 `#cta`, `#process` 등 앵커 링크로만 연결되어 있음

**구현 방안**:

| CTA | 연결 대상 | 구현 방식 |
|-----|-----------|-----------|
| "시작하기" (Navbar) | 카카오톡 오픈채팅 or 상담 폼 | 외부 URL 또는 모달 폼 |
| "지금 바로 내 명함 만들기" (Hero) | 상담 신청 or 카카오톡 | 외부 URL 또는 인라인 폼 |

- [ ] 카카오톡 오픈채팅 URL 결정 및 연결
- [ ] 또는 자체 상담 신청 폼 구현 (Phase 2-2 참조)

#### 🔲 2-2. 연락처/상담 신청 기능

**옵션 A: 간단한 구글 폼 연동**
```
Google Forms → 임베드 또는 외부 링크
```

**옵션 B: 자체 폼 구현** *(권장)*

```mermaid
graph LR
    A["상담 신청 폼"] --> B["React Hook Form + Zod 검증"]
    B --> C{"백엔드 선택"}
    C --> D["Vercel Serverless Function"]
    C --> E["Google Sheets API"]
    C --> F["Supabase"]
    D --> G["이메일 알림 (Resend/Nodemailer)"]
```

**폼 필드 구성 (안)**:

| 필드 | 타입 | 필수 | 비고 |
|------|------|------|------|
| 이름 | text | ✅ | - |
| 연락처 | tel | ✅ | 전화번호 or 카카오톡 ID |
| 스레드 계정 | text | ❌ | @username |
| 관심 서비스 | select | ✅ | 디지털 명함 / 프로필 디자인 / 운영 컨설팅 |
| 요청사항 | textarea | ❌ | 자유 기재 |

- [ ] 폼 UI 컴포넌트 구현 (shadcn/ui `form`, `input`, `select`, `textarea` 활용)
- [ ] Zod 스키마 작성 및 유효성 검증
- [ ] API Route 구현 (`app/api/contact/route.ts`)
- [ ] 이메일 알림 또는 데이터 저장 연동
- [ ] 제출 성공/실패 피드백 (sonner toast)

#### 🔲 2-3. 다크 모드 활성화

- [ ] `layout.tsx`에 `ThemeProvider` 연결 (`next-themes`)
- [ ] Navbar에 다크/라이트 토글 버튼 추가
- [ ] 다크 모드 CSS 변수 커스터마이징 (브랜드 일관성)
- [ ] 다크 모드 시각 검수

#### 🔲 2-4. 포트폴리오/사례 섹션 추가 (선택)

- [ ] 이전 디지털 명함 제작 사례 갤러리 섹션
- [ ] 고객 후기/리뷰 캐러셀
- [ ] Before & After 비교 이미지

---

### 5.4 Phase 3 — 최적화 & 배포 (4주차)

#### 🔲 3-1. 성능 최적화

- [ ] Next.js Image 컴포넌트 활용 (현재 `unoptimized: true` 제거)
- [ ] 폰트 preload / `display: swap` 확인
- [ ] 번들 사이즈 분석 (`@next/bundle-analyzer`)
- [ ] 미사용 shadcn/ui 컴포넌트 제거 (57개 중 실제 사용 1개: accordion)
- [ ] Lighthouse 점수 목표: Performance 90+, A11y 95+, SEO 100

#### 🔲 3-2. 접근성 점검

- [ ] 키보드 네비게이션 테스트
- [ ] 스크린 리더 호환 (ARIA 라벨 확인)
- [ ] 색상 대비 비율 검증 (WCAG AA 기준)
- [ ] 모바일 터치 타겟 크기 확인 (최소 44px)

#### 🔲 3-3. 배포

- [ ] Vercel 프로젝트 연결 & 환경 변수 설정
- [ ] 커스텀 도메인 연결 (예: threadcard.kr)
- [ ] SSL 인증서 확인
- [ ] 301 리다이렉트 설정 (www → 루트)

#### 🔲 3-4. 분석/트래킹

- [ ] Vercel Analytics 동작 확인 (이미 설치됨)
- [ ] Google Analytics 4 추가 (선택)
- [ ] Meta Pixel / 카카오 Pixel 추가 (선택)
- [ ] CTA 클릭 이벤트 트래킹

---

## 6. 기술적 이슈 & 주의사항

> [!WARNING]
> ### 현재 발견된 기술적 이슈

| # | 이슈 | 심각도 | 해결 방안 |
|---|------|--------|-----------|
| 1 | `next.config.mjs`에서 `ignoreBuildErrors: true` 설정 | ⚠️ 높음 | TypeScript 에러 해결 후 제거 |
| 2 | `styles/globals.css`와 `app/globals.css` 중복 | 🔸 중간 | `styles/globals.css` 삭제 |
| 3 | ThemeProvider 선언만 있고 미사용 | 🔸 중간 | layout.tsx에 연결 또는 제거 |
| 4 | 57개 UI 컴포넌트 중 1개(accordion)만 사용 | 🔸 중간 | 미사용 컴포넌트 정리 (번들 최적화) |
| 5 | 모든 CTA가 앵커 링크만 사용 (`#cta`, `#process`) | ⚠️ 높음 | 실제 전환 링크 연결 필요 |
| 6 | 파비콘 파일 누락 (`icon-light/dark-32x32.png`, `apple-icon.png`) | 🔸 중간 | 아이콘 파일 생성 |
| 7 | 모바일 메뉴에서 `AnimatePresence` 미사용 | 🔹 낮음 | exit 애니메이션 미동작, AnimatePresence 래핑 권장 |

---

## 7. 향후 확장 가능성

### 단기 (1~2개월)

- 카카오톡 채널/오픈채팅 연동
- 결제 시스템 통합 (토스페이먼츠 / 카카오페이)
- 포트폴리오 CMS 연동 (Notion API 또는 Sanity)

### 중기 (3~6개월)

- 고객 대시보드 (명함 수정/관리)
- 명함 템플릿 미리보기 도구
- 온라인 예약 시스템

### 장기 (6개월+)

- AI 기반 자동 명함 디자인 생성
- 다국어 지원 (영어/일본어)
- 구독형 브랜딩 패키지 서비스

---

## 8. 프로젝트 실행 가이드

### 로컬 개발 환경

```bash
# 1. 종속성 설치
pnpm install

# 2. 개발 서버 실행
pnpm dev
# http://localhost:3000 에서 확인

# 3. 프로덕션 빌드
pnpm build

# 4. 프로덕션 서버 실행
pnpm start
```

### 주요 스크립트

| 명령어 | 설명 |
|--------|------|
| `pnpm dev` | 개발 서버 시작 (Hot Reload) |
| `pnpm build` | 프로덕션 빌드 |
| `pnpm start` | 프로덕션 서버 실행 |
| `pnpm lint` | ESLint 검사 |
