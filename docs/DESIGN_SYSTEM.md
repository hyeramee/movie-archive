# Movie Archive — Design System

[기획·구현 명세](./PROJECT_SPEC.md)의 4~6절과 9절을 바탕으로 화면 간에 공유하는 UI 규칙을 정리한다.

- **확정** — 1~3절의 공통 규칙을 적용한다. 화면별 예외는 화면 ID로 확인한다.
- **미확정** — 4절에 정리한 항목은 시안의 예시 수치와 구분한다.
- **참고** — 5절은 영화 서비스의 Figma 시안과 등록 토큰의 비교 기록이다. 부록은 외부 커머스 화면 분석 자료다.

## 1. 레이아웃과 탐색

| 구분     | 화면 너비   | 디자인 기준 너비 | 배치                                  |
| -------- | ----------- | ---------------- | ------------------------------------- |
| 모바일   | 320~767px   | 390px            | 포스터 목록 2열, 하단 고정 내비게이션 |
| 태블릿   | 768~1023px  | 768px            | 가용 너비에 맞춰 배치                 |
| 데스크톱 | 1024px 이상 | 1440px           | 상단 내비게이션, 포스터 목록 다열     |

- 넓은 레이아웃의 콘텐츠 최대 너비는 1600px이다. 상세·약관은 중앙에 본문을 배치하고 입력·설정 화면은 더 좁게 구성한다.
- 주요 메뉴는 HOME / CALENDAR / ARCHIVE다. 헤더에 로고·전역 검색·알림을 배치하고, 지역·영화관 선택은 해당 탐색 영역에 둔다.
- 모바일 상세에서는 하단 내비게이션을 숨기고 상단에 뒤로가기를 제공한다. 직접 진입해 이전 화면이 없으면 홈으로 이동한다.
- 고정 버튼과 내비게이션이 본문을 가리지 않도록 공간을 확보한다. 가로 스크롤은 캐러셀과 시간표 등 필요한 영역에 한정한다.

| 화면             | 구성 및 예외                                                                                                                                          |
| ---------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| HOME-01          | 현재 상영작 → 맞춤 상영 소식 → 개봉 예정작 → 기획전·회고전 순서로 수동 캐러셀을 배치한다. 비로그인 또는 맞춤 조회 성공 후 0건이면 맞춤 섹션을 숨긴다. |
| HOME-02~04       | 공통 목록을 재사용한다. 현재 상영작에만 홈의 지역·영화관 조건을 전달한다. 긴 목록은 세로 무한 스크롤을 사용한다.                                      |
| CAL-01           | 날짜·영화관·스크린별 시간표와 시간 비례 타임라인을 전환해도 탐색 조건을 유지한다.                                                                     |
| DTL-01 / SCH-01  | 영화 상세 하단에 주요 행동 버튼을 고정한다. 상영 일정은 바텀시트에서 날짜 → 영화관 → 회차 순으로 선택한다.                                            |
| SRC-01 / AUTH-01 | 전역 검색과 로그인은 각각 독립 페이지로 구성한다. 로그인에서는 주요 내비게이션을 숨긴다.                                                              |

### M2 공통 레이아웃 적용 범위

- [AppLayout](../src/app/AppLayout.tsx)은 헤더와 본문을 같은 기준선에 정렬한다. [HOME-01 헤더](https://www.figma.com/design/ejsmB4faWubewQQ0OyHZPo/?node-id=107-12851)의 높이 60px, 로고 22px, 로고와 메뉴 사이 32px, 메뉴 간격 24px을 기준으로 한다.
- 넓은 본문은 좌우 여백을 제외하고 최대 1600px까지 확장한다. 모바일 16px·태블릿 24px 여백과 태블릿 상단 메뉴는 시안 확인 전 임시 적용값이다.
- 홈은 공통 레이아웃을 사용하고 404는 독립 화면으로 유지한다. 아직 연결할 페이지가 없는 메뉴는 비활성 상태로 둔다.

## 2. 콘텐츠와 공통 컴포넌트

### 이미지와 텍스트

개발 기본 서체는 한글·영문·숫자 모두 **Pretendard Variable**로 통일한다. Figma의 Noto Sans KR 시안은 유지한다. 구현 시 기존 크기·굵기·행간을 우선 적용하고 영화 제목 줄바꿈과 시간표 잘림을 확인한다.

| 콘텐츠                       | 표시 기준                                                  |
| ---------------------------- | ---------------------------------------------------------- |
| 영화 포스터                  | 2:3. 확보한 관람등급은 왼쪽 위, 찜 버튼은 오른쪽 위에 배치 |
| 스틸컷                       | 16:9. 이미지가 없으면 섹션 숨김                            |
| 인물 프로필                  | 1:1 원형                                                   |
| 기획전 이미지                | 16:9를 초기 디자인 기준으로 사용                           |
| 카드 제목·감독명·시간표 제목 | 최대 2줄 후 말줄임                                         |
| 상세 제목                    | 줄바꿈 허용, 전체 제목 표시                                |
| 줄거리·감독 소개             | 최대 3줄과 더보기                                          |

이미지 영역을 미리 확보하고 비율이 다르면 `object-fit: cover`를 사용한다. 이미지 누락·로딩 실패에 대비한 대체 표시를 제공한다. 화면 밖 이미지는 지연 로딩한다.

### 공통 버튼과 배지

| 컴포넌트                                       | 용도                            | 기준                                                      |
| ---------------------------------------------- | ------------------------------- | --------------------------------------------------------- |
| [Button](../src/components/Button.tsx)         | 주요 행동과 필터                | 기본 `primary` 최소 높이 52px, `filter` 최소 높이 40px    |
| [IconButton](../src/components/IconButton.tsx) | 헤더 아이콘 동작                | 버튼 36px, 아이콘 20px. `aria-label` 필수                 |
| [Badge](../src/components/Badge.tsx)           | 캘린더의 GV·재상영 등 상태 표시 | 기본 `subtle` 또는 강조 `strong`. 12px Medium, 모서리 2px |

버튼의 기본 타입은 `button`이다. 폼 제출은 `type="submit"`으로 지정한다. 토글은 호출하는 화면에서 `aria-pressed`와 클릭 동작을 관리한다. 선택한 필터는 굵은 글씨, 선택한 아이콘 버튼은 하단 표시로 구분한다. 일시적인 누름 효과는 선택 상태와 별개다. 배지는 조작 기능이 없는 텍스트다.

### 상태와 동작

- 버튼·카드·배지·목록은 공통 컴포넌트로 구성하고 내용과 상태 차이는 Variant로 관리한다.
- 공통 상태는 Default / Hover / Focus / Pressed / Disabled / Selected다. 누르는 동안의 Pressed와 선택이 유지되는 Selected를 구분한다.
- 영화 카드의 찜 버튼과 영화 상세의 상영 소식 받기는 같은 상태를 사용한다. 데스크톱에서 찜하지 않은 영화는 Hover 또는 Focus 시 하트를 표시한다. 찜한 영화와 모바일에서는 항상 표시한다.
- 필터·칩·토글은 같은 선택 상태를 사용한다. 지역·영화관 선택은 즉시 적용하고 복수 선택 중에는 목록을 유지한다.
- 시작한 회차는 캘린더에 남겨 비활성화하고 예매 바텀시트에서는 제외한다. 판매 준비 또는 매진이 확인된 회차는 비활성화한다.

### 오버레이

| 유형     | 용도                           | 배경 처리                 | 닫기 버튼 |
| -------- | ------------------------------ | ------------------------- | --------- |
| 모달     | 회원 탈퇴 등 확인              | 딤 처리, 배경 스크롤 제한 | 제공      |
| 바텀시트 | 상영 일정 선택, 모바일 필터    | 딤 처리, 배경 스크롤 제한 | 제공      |
| 드롭다운 | 데스크톱 지역·영화관·정렬·필터 | 배경 스크롤 허용          | 생략      |

외부 클릭이나 ESC로 닫을 수 있다. 닫은 뒤 기존 화면 상태와 스크롤 위치를 유지하고 포커스를 복원한다.

## 3. 로딩과 피드백

| 상황                        | 표시 원칙                                                             |
| --------------------------- | --------------------------------------------------------------------- |
| 최초 조회                   | 콘텐츠 구조에 맞춘 스켈레톤                                           |
| 추가 조회                   | 목록 끝에 로딩 표시                                                   |
| 필터·정렬 변경              | 기존 레이아웃을 유지하며 결과 갱신                                    |
| 조회 성공 후 결과 없음      | 이유와 가능한 다음 행동 안내. 맞춤 섹션은 HOME-01 예외 적용           |
| 조회 실패                   | 실패한 영역에 오류와 재시도 표시. 기존 정상 데이터와 사용자 선택 유지 |
| 찜·관심·알림 설정 변경 실패 | 이전 상태 복원 및 오류 토스트                                         |

접근성 기준은 [공통 UI 정책 5절의 11번 항목](./PROJECT_SPEC.md#11-accessibility)을 따른다.

## 4. 미확정 항목

- 데스크톱·태블릿 그리드 열 수, 중앙 본문과 입력 화면의 최대 너비, 모바일·태블릿 여백 및 화면별 세부 간격
- 입력 안내 문구 색상, 바텀시트 최대 너비, 개별 컴포넌트 상태별 스타일
- 모든 회차가 매진이거나 판매 상태를 알 수 없을 때 영화 상세 하단 버튼의 우선순위

## 5. M2 디자인 토큰 비교

[Figma 원본](https://www.figma.com/design/ejsmB4faWubewQQ0OyHZPo/?node-id=0-1)의 Cinema Foundations에서 기본색 13개, 역할별 색상 16개, 치수 24개, 텍스트 스타일 12개를 확인했다. 29CM Audit 변수는 제외했다. 아래 값은 데스크톱 시안에서 확인한 표본이다. 스타일이 직접 연결되지 않은 레이어는 용도를 기준으로 대조했다.

### M2 구현 기준

[토큰 정의](../src/styles/tokens.css)의 Tailwind 테마 변수를 사용한다. [전역 스타일](../src/styles/globals.css)에서 Pretendard Variable을 로컬로 제공하고 기본 본문 스타일을 적용한다.

| 역할                  | Tailwind 클래스                              | 적용값                          |
| --------------------- | -------------------------------------------- | ------------------------------- |
| 페이지와 기본 글자    | `bg-page`, `text-primary`, `text-secondary`  | 흰색, #1F1F1F, #6A6A6A          |
| 주요 행동과 선택 상태 | `bg-action`, `text-on-action`, `bg-selected` | #1F1F1F 배경, 흰색 글자         |
| 딤                    | `bg-scrim`                                   | 검정 50%                        |
| 페이지·상세·섹션 제목 | `text-heading`                               | 24px, 700, 행간 136%            |
| 본문·영화 카드 제목   | `text-body`, 카드 제목에는 `font-bold` 추가  | 14px, 행간 140%                 |
| 보조 정보             | `text-caption`                               | 12px, 행간 136%                 |
| 홈 섹션 사이와 내부   | `gap-section`, `gap-section-inner`           | 56px, 16px                      |
| 넓은 화면의 콘텐츠    | `max-w-wide`, `lg:px-gutter-desktop`         | 최대 1600px, 데스크톱 좌우 48px |
| 필터·주요 버튼 높이   | `h-filter`, `h-cta`                          | 40px, 52px                      |
| 일반 버튼 모서리      | `rounded-control`                            | 4px                             |

글자 크기는 기본 16px 환경에서의 환산값이며 코드에는 rem을 쓴다. 아래 비교표는 결정 당시의 Figma 기록으로 유지한다. 4절의 보류 항목은 토큰에서 제외한다.

### 시안과 일치하는 값

- [HOME-01](https://www.figma.com/design/ejsmB4faWubewQQ0OyHZPo/?node-id=107-12850)의 페이지 배경은 `#FFFFFF`, 기본 글자는 `#1F1F1F`다. 섹션 내부 간격은 약 16px이며 지역 선택 버튼의 모서리 반경은 4px이다.
- [DTL-01](https://www.figma.com/design/ejsmB4faWubewQQ0OyHZPo/?node-id=107-7707)의 하단 버튼은 높이 52px, 모서리 반경 4px이다.

### 등록값과 실제 화면의 차이

| 위치                                                                                                        | Cinema Foundations 등록값                  | 시안에서 관찰한 값                                |
| ----------------------------------------------------------------------------------------------------------- | ------------------------------------------ | ------------------------------------------------- |
| 홈 보조 정보                                                                                                | `text/secondary` #595959                   | #6A6A6A                                           |
| 캘린더 검색·닉네임 입력 안내                                                                                | `text/placeholder` #6E6E6E                 | #D4D4D4                                           |
| 상세 하단 버튼·홈 선택 필터 배경                                                                            | `action/primary`, `state/selected` #292929 | #1F1F1F                                           |
| 홈 섹션 제목 크기 / 행간                                                                                    | `Heading/Section` 24 / 32px                | 24 / 32.64px                                      |
| 영화 상세 제목 크기 / 행간                                                                                  | `Heading/Detail` 38 / 48px                 | 24 / 32.64px                                      |
| 캘린더 페이지 제목 크기 / 행간                                                                              | `Heading/Page` 32 / 43px                   | 24 / 32.64px                                      |
| 홈 필터 높이                                                                                                | `size/filter-control-height` 39px          | 40px                                              |
| 홈 좌우 여백 / 섹션 간격                                                                                    | 공통 간격에 48·56px 없음                   | 48 / 56px                                         |
| 영화 상세 본문                                                                                              | `layout/content` 1000px                    | 1280px 화면에서 컨테이너 960px, 내부 콘텐츠 896px |
| [SCH-01](https://www.figma.com/design/ejsmB4faWubewQQ0OyHZPo/?node-id=107-7833) 대화상자 너비 / 딤 불투명도 | `layout/sheet` 920px, `overlay/scrim` 43%  | 1280px 화면에서 640px, 50%                        |

시안에서 측정한 너비는 해당 프레임의 실제 너비다. 이를 전체 화면의 최대 너비나 반응형 분기점으로 사용하지 않는다. 모바일·태블릿에 적용할 값은 별도 검증한다.

---

## 부록. 레퍼런스 메인 화면 분석

아래 기록의 ‘메인 페이지’, ‘원본’, 파일 경로는 분석 대상인 커머스 화면을 가리킨다. 541px 분기, 44:56 피드, 하단 탭 5개, 검색 오버레이 등은 해당 화면의 관찰 결과다. CSS 초안과 운영 제안도 같은 범위에 해당한다.

<details>
<summary>원본 분석 보기 — 시각 원칙, 토큰, 컴포넌트, 상태, CSS 초안과 출처</summary>

> 분석 범위: 저장소의 `index.html` 메인 페이지와 해당 페이지가 로드하는 CSS  
> 분석 기준: 정적 DOM/CSS에 실제로 나타난 값. 번들에만 존재하고 메인 페이지에서 사용되지 않는 컴포넌트는 제외했다.  
> 기준 단위: `px`. 색상은 실제 적용 유틸리티를 우선하며, CSS의 Ruler 토큰은 의미 체계를 확인하는 보조 자료로 사용했다.

---

### 0. Executive summary

- **디자인 방향:** 흰 배경, 검정 중심의 높은 대비, 이미지 중심의 에디토리얼 커머스 UI.
- **기본 폰트:** `Pretendard Variable` 기반 시스템 폰트 폴백.
- **기본 간격 체계:** `2 / 4 / 6 / 8 / 10 / 12 / 16 / 20 / 24 / 30 / 32 / 40 / 48 / 56`.
- **기본 Radius:** `2 / 4 / 8 / 9999`.
- **기본 Border:** `1px solid #DDD`; 검색창 강조선은 `4px solid #000`.
- **Elevation:** 카드에 그림자를 사용하지 않고 경계선, 배경색, 이미지 비율로 계층을 만든다.
- **핵심 분기:** `541px`에서 피드 구조가 바뀌며, 데스크톱 내비게이션은 포인터 조건을 포함한 `1025px` 또는 `1280px`부터 활성화된다.
- **메인 피드:** 넓은 화면에서 `44% / 56%` 비대칭 분할, 우측 영역은 2열 카드 그리드.
- **상태 표현:** Hover는 색상/배경 변화, Active는 좋아요 아이콘 축소, Focus는 파란색 1px 아웃라인 또는 보더.

---

### 1. UI Audit

#### 1.1 정보 구조

| 영역                | 구성                                    | 주요 특징                        |
| ------------------- | --------------------------------------- | -------------------------------- |
| App banner          | 앱 아이콘, 혜택 문구, CTA               | 모바일 전용, 높이 50             |
| Global header       | 로고, 사용자/좋아요/장바구니, 로그아웃  | Sticky, 흰 배경                  |
| Primary navigation  | Special-Order, Showcase, PT, 29Magazine | 데스크톱 전용, 30→40px 대형 타입 |
| Category navigation | BEST, WOMEN, MEN 등                     | 12→16px, 가로 흐름               |
| Search overlay      | 닫기, 검색 input, 검색 버튼             | 최대 너비 800, 배경 98% 불투명   |
| Editorial feed      | 대형 이미지 스트림                      | 전체 피드의 44%                  |
| Curation feed       | 에디토리얼 카드 + 상품 3개              | 전체 피드의 56%, 내부 2열        |
| Load more           | 더보기 버튼                             | 160×52                           |
| Footer              | 고객센터, 소셜, 링크 그룹, 법적 정보    | 데스크톱 확장형 / 모바일 축약형  |
| Mobile tab bar      | 홈, 카테고리, 검색, 좋아요, 마이페이지  | 하단 고정, 반투명+블러           |

#### 1.2 시각적 원칙

1. **콘텐츠가 장식보다 우선한다.** 흰색 캔버스와 얇은 구분선을 사용하고 이미지 자체를 주 시각 요소로 둔다.
2. **검정과 회색으로 계층을 만든다.** 포인트 컬러는 할인/프로모션의 오렌지와 접근성 포커스의 블루로 제한한다.
3. **그림자보다 선을 사용한다.** 카드 그림자는 없고 `#DDD` 구분선과 `#F7F7F7` 이미지 배경으로 레이어를 나눈다.
4. **비대칭 에디토리얼 레이아웃을 사용한다.** 데스크톱 피드는 `44 / 56`으로 분할하고, 세로 구분선이 구조를 강조한다.
5. **모바일 내비게이션은 항상 접근 가능하다.** 하단 탭 바는 고정되고 안전 영역을 포함한다.

#### 1.3 발견된 일관성 및 예외

- 토큰 원본에는 Primary text가 `#000`으로 정의되어 있으나, 현재 페이지의 적용 유틸리티는 주로 `#1F1F1F`를 사용한다. **구현 재현 시 적용값 `#1F1F1F`를 우선**한다.
- 원본 spacing scale은 2 또는 4 단위 중심이나 `3px`, `14px`, `26px`, `30px` 예외값도 사용한다.
- 검색 input은 공통 인풋 컴포넌트가 아니라 오버레이 전용 대형 필드다. 메인 페이지에서 일반적인 40/48px input 규격은 확인되지 않는다.
- CSS 번들에는 다양한 shadow와 AI/모달 모션이 있으나 현재 메인 DOM에서 사용되지 않으므로 본 명세의 메인 패턴에서 제외했다.

---

### 2. Design Token Extraction

#### 2.1 Color

##### Semantic color

| 권장 토큰                   |        값 | 실제 용도                                |
| --------------------------- | --------: | ---------------------------------------- |
| `color.bg.default`          | `#FFFFFF` | 페이지, 헤더, 버튼 기본 배경             |
| `color.bg.low`              | `#F7F7F7` | 이미지 플레이스홀더/상품 이미지 오버레이 |
| `color.bg.subtle`           | `#F4F4F4` | 배지, 비활성 표면                        |
| `color.bg.footer`           | `#E4E4E4` | 모바일 푸터 배경                         |
| `color.bg.primary`          | `#1F1F1F` | 앱 배너, 강한 배지                       |
| `color.text.primary`        | `#1F1F1F` | 제목, 본문, 아이콘                       |
| `color.text.secondary`      | `#6A6A6A` | 비활성 탭, 보조 정보                     |
| `color.text.tertiary`       | `#8A8A8A` | 좋아요 비활성, 낮은 우선순위             |
| `color.text.disabled`       | `#C4C4C4` | Disabled                                 |
| `color.text.onColor`        | `#FFFFFF` | 어두운 배경 위 텍스트                    |
| `color.accent`              | `#FF4800` | 할인율, 프로모션 CTA                     |
| `color.interactive`         | `#375FFF` | Focus outline/border                     |
| `color.border.line`         | `#DDDDDD` | 카드/열/버튼 구분선                      |
| `color.border.subtle`       | `#E4E4E4` | 약한 구분선                              |
| `color.border.strong`       | `#000000` | 검색창 하단선                            |
| `color.state.hoverBg`       | `#F0F0F0` | Silent button Hover/Pressed              |
| `color.state.hoverText`     | `#474747` | Primary text Hover/Pressed               |
| `color.state.tertiaryHover` | `#C4C4C4` | 좋아요 Hover/Pressed                     |

##### Primitive palette

```css
--gray-00: #ffffff;
--gray-100: #f4f4f4;
--gray-200: #e4e4e4;
--gray-300: #c4c4c4;
--gray-400: #a0a0a0;
--gray-500: #5d5d5d;
--gray-600: #474747;
--gray-700: #303030;
--gray-800: #27272a;
--gray-900: #19191a;
--gray-950: #000000;

--orange-500: #ff4800;
--blue-500: #375fff;
```

#### 2.2 Typography

##### Font family

```css
font-family:
  'Pretendard Variable',
  Pretendard,
  -apple-system,
  BlinkMacSystemFont,
  system-ui,
  Roboto,
  'Helvetica Neue',
  'Segoe UI',
  'Apple SD Gothic Neo',
  'Noto Sans KR',
  'Malgun Gothic',
  sans-serif;
```

##### Type scale used on the main page

| 토큰              | Size |  Weight | Line height | Letter spacing | 용도                    |
| ----------------- | ---: | ------: | ----------: | -------------: | ----------------------- |
| `display.nav.lg`  |   40 |     700 |      normal |              0 | XL primary nav          |
| `display.nav.md`  |   30 |     700 |        48px |              0 | Desktop primary nav     |
| `search.input`    |   36 |     600 |     inherit |              0 | Search overlay          |
| `title.l.bold`    |   24 |     700 |        136% |              0 | Search placeholder 기준 |
| `title.m.bold`    |   22 |     700 |        136% |         미기재 | Curation card title     |
| `text.xl`         |   15 |     400 |        150% |         미기재 | Card description        |
| `text.xl.bold`    |   15 |     700 |        150% |         미기재 | 고객센터                |
| `text.l`          |   14 |     400 |        140% |         미기재 | Button                  |
| `text.l.bold`     |   14 |     700 |        140% |         미기재 | Load-more CTA           |
| `text.m.bold`     |   13 |     700 |        140% |         미기재 | 가격, Footer heading    |
| `text.s`          |   12 |     400 |        136% |         미기재 | 상품명, Footer link     |
| `text.s.medium`   |   12 |     500 |        136% |         미기재 | 좋아요 수, 보조 정보    |
| `text.s.bold`     |   12 |     700 |        136% |         미기재 | 앱 배너 문구            |
| `text.xs`         |   11 |     400 |        136% |         미기재 | 작은 버튼               |
| `text.xs.bold`    |   11 |     700 |        136% |         미기재 | 브랜드명                |
| `text.xxs.medium` |   10 |     500 |        120% |         미기재 | 배지, 작은 CTA          |
| `tab.label`       |    9 | 500/700 |     inherit |         미기재 | 모바일 탭 바            |

##### Weight scale

`200 / 300 / 400 / 500 / 600 / 700 / 800`이 지원되며 메인 페이지의 주 사용값은 `400 / 500 / 600 / 700`이다.

#### 2.3 Spacing

##### Core scale

| 토큰       |  값 | 대표 사용                       |
| ---------- | --: | ------------------------------- |
| `space.0`  |   0 | Reset                           |
| `space.1`  |   2 | 아이콘-텍스트 초소형 gap        |
| `space.2`  |   4 | 가격/아이콘 내부 gap            |
| `space.3`  |   6 | 배지 padding, 탭 padding        |
| `space.4`  |   8 | Header, Footer, 소셜 gap        |
| `space.5`  |  10 | 상품 카드 텍스트 inset          |
| `space.6`  |  12 | 카드 내부 그룹 gap              |
| `space.8`  |  16 | 모바일 좌우 gutter, nav gap     |
| `space.10` |  20 | CTA padding, footer top         |
| `space.12` |  24 | 카드 가로 padding, 검색 overlay |
| `space.15` |  30 | Load-more section gap           |
| `space.16` |  32 | Curation card 세로 padding      |
| `space.20` |  40 | Desktop header top, overlay top |
| `space.24` |  48 | Desktop page gutter             |
| `space.28` |  56 | Footer major-column gap         |

##### Page-level spacing

- **Mobile horizontal gutter:** `16`
- **Curation card horizontal padding:** `24`
- **Curation card vertical padding:** `32`
- **Desktop header/footer horizontal gutter:** `48`
- **Header category gap:** `16`, XL `20`
- **카드 콘텐츠 간격:** `10 / 12`
- **상품 리스트 row 간격:** `10` + 각 row의 `1px` top border

##### Exceptions

- 상품 텍스트 그룹: `3px`
- Footer 법적 정보: `14px`
- 데스크톱 nav 그룹: `26px`
- Feed의 좌측 영역 보정 gutter: `2%`

#### 2.4 Radius

| 토큰          |   값 | 용도                               |
| ------------- | ---: | ---------------------------------- |
| `radius.none` |    0 | 이미지 위 강한 배지                |
| `radius.xs`   |    2 | 에디토리얼 이미지, 배지, 버튼 base |
| `radius.sm`   |    4 | 상품 썸네일, 버튼, 좋아요 hit area |
| `radius.md`   |    8 | 앱 아이콘                          |
| `radius.full` | 9999 | 앱 CTA, 카운트, 소셜 버튼          |

#### 2.5 Elevation

메인 페이지의 카드/헤더에는 명시적 Drop Shadow 또는 Box Shadow를 사용하지 않는다.

| 레벨                | 값                                        | 용도                         |
| ------------------- | ----------------------------------------- | ---------------------------- |
| `elevation.0`       | `none`                                    | 카드, 헤더, 버튼             |
| `elevation.overlay` | Shadow 대신 `z-index + dim/backdrop blur` | 검색 overlay, mobile tab bar |

> CSS 번들에는 `0 1px 3px rgba(0,0,0,.1)` 등의 범용 shadow가 있으나 현재 메인 DOM에서는 사용되지 않는다.

#### 2.6 Border

| 토큰             | 값                                | 용도                      |
| ---------------- | --------------------------------- | ------------------------- |
| `border.default` | `1px solid #DDDDDD`               | 버튼, 리스트, 그리드 구분 |
| `border.subtle`  | `1px solid #E4E4E4`               | Footer divider            |
| `border.strong`  | `4px solid #000000`               | Search input underline    |
| `border.focus`   | `1px solid #375FFF`               | 좋아요 버튼 Focus         |
| `outline.focus`  | `1px solid #375FFF`, offset `2px` | 일반 버튼 Focus Visible   |

#### 2.7 Layout

##### Responsive layout

```text
0–540
└─ Mobile header
└─ Mobile feed
└─ Fixed 5-item bottom tab

541+
└─ Feed: 44% editorial / 56% curation
   ├─ vertical divider at 44%
   └─ curation area: 2 columns, divider at page right 28%

Desktop condition
└─ ((min-width: 1025px) and (pointer: fine)) or (min-width: 1280px)
   └─ Expanded GNB and desktop footer

1280+
└─ XL nav typography and spacing
```

##### Grid / column / gutter

| 항목                         | 값                                              |
| ---------------------------- | ----------------------------------------------- |
| Main split                   | `44% / 56%`                                     |
| Main divider                 | `1px #DDD`                                      |
| Right feed columns           | 2 equal columns                                 |
| Observed right cell width    | 443px (현재 정적 캡처 기준)                     |
| Curation card padding        | `24px 24px / 32px 0`                            |
| Left feed inner gutter       | right `2%`                                      |
| Content max width            | 메인 피드는 별도 max-width 없이 viewport를 사용 |
| Search overlay max width     | `800px`                                         |
| Footer legal block max width | `1000px`                                        |

##### Image ratios

| 콘텐츠                | 비율         |
| --------------------- | ------------ |
| Editorial stream      | `5:6`        |
| Curation hero         | `3:2`        |
| Product thumbnail     | `1:1`, 70×70 |
| Large curation banner | `1000:1800`  |

#### 2.8 Sizing

##### Buttons

| 컴포넌트            | 높이 | 너비/최소 너비 | Padding |
| ------------------- | ---: | -------------: | ------- |
| App CTA             |   24 |           auto | `0 12`  |
| Header logout       |   28 |         min 60 | `6 10`  |
| Load more           |   52 |   160 / min 88 | `16 20` |
| Like count hit area |   52 |             52 | 0       |
| Social button       |   30 |             30 | 6       |

##### Input

| 컴포넌트             |        높이 | 텍스트 | 특징                                     |
| -------------------- | ----------: | ------ | ---------------------------------------- |
| Search overlay input | 콘텐츠 기반 | 36/600 | 하단 `4px` border, placeholder `#D4D4D4` |

일반 폼 input의 공통 높이는 메인 페이지에서 관찰되지 않았다.

##### Icons

| 크기 | 용도                                       |
| ---: | ------------------------------------------ |
|   18 | 데스크톱 header utility, load-more postfix |
|   24 | 상품 좋아요, 모바일 탭, 장바구니           |
|   28 | 앱 아이콘 container                        |
|   30 | 소셜 원형 버튼                             |
|   44 | XL 검색 버튼                               |
|   48 | Search overlay close/search                |

#### 2.9 Breakpoints

| 이름      | 조건                                    | 메인 페이지 변화                      |
| --------- | --------------------------------------- | ------------------------------------- |
| `mobile`  | `< 541px`                               | 단일 흐름, 모바일 header/tab          |
| `md`      | `≥ 541px`                               | `44/56` 피드 분할과 세로 divider      |
| `desktop` | `(≥1025px and fine pointer) or ≥1280px` | 확장 GNB, desktop footer, 48px gutter |
| `xl`      | `≥ 1280px`                              | Primary nav 40px, gap 20, label 확장  |

> CSS에는 다른 화면용 보조 분기(`320`, `380`, `390`, `447`, `448`, `1584` 등)도 존재하지만 현재 메인 DOM의 핵심 레이아웃 분기는 위 네 단계다.

#### 2.10 Motion

| 토큰                  | 값                             | 용도                      |
| --------------------- | ------------------------------ | ------------------------- |
| `motion.fast`         | `150ms`                        | 좋아요 아이콘 상태 전환   |
| `motion.standard`     | `300ms`                        | 앱 배너 transform/opacity |
| `easing.standard`     | `cubic-bezier(0.4, 0, 0.2, 1)` | 공통 ease-in-out          |
| `motion.like.pressed` | `24px → 22px`, 150ms           | Like active feedback      |

보조 로딩 표현:

- Spinner: `1.6s ease-in-out infinite`
- Skeleton 번들 규칙: `1.44s ease-out infinite`이나 현재 정적 메인 DOM에서는 사용 확인되지 않음
- `prefers-reduced-motion: reduce` 대응 규칙이 번들에 존재함

#### 2.11 Opacity and dim

| 토큰                     |     값 | 용도                            |
| ------------------------ | -----: | ------------------------------- |
| `opacity.overlay.search` | `0.98` | Search overlay white background |
| `opacity.overlay.dim`    | `0.50` | 시스템 dim semantic token       |
| `opacity.mobileTab`      | `0.75` | Mobile bottom tab background    |
| `opacity.socialIcon`     | `0.90` | Footer social glyph             |
| `opacity.skeleton.min`   | `0.60` | Skeleton pulse 최저점           |

Mobile tab은 `rgba(255,255,255,.75)`에 `backdrop-blur(25px)`와 blend mode를 함께 사용한다.

---

### 3. UI Inventory

#### 3.1 Component inventory

| 분류         | 컴포넌트              | 수량/반복 | 주요 Variant                           |
| ------------ | --------------------- | --------: | -------------------------------------- |
| Navigation   | App install banner    |         1 | mobile                                 |
| Navigation   | Global header         |         1 | mobile / desktop                       |
| Navigation   | Primary nav item      |         4 | default / hover underline              |
| Navigation   | Category nav item     |       16+ | category / italic utility              |
| Navigation   | Mobile bottom tab     |         5 | active / inactive                      |
| Overlay      | Search overlay        |         1 | hidden / open                          |
| Button       | Button                |         2 | small outline / large outline          |
| Button       | LikeCountButton       |        12 | default / hover / active / focus       |
| Content      | Editorial image tile  |       30+ | 5:6 image                              |
| Content      | Curation card         |         4 | image + title + description + products |
| Content      | ProductHorizontalCard |        12 | optional promotional badge             |
| Data display | Badge                 |        26 | subtle / strong / edge-aligned         |
| Feedback     | Spinner               |         1 | pending                                |
| Footer       | Footer link group     |         5 | heading + links                        |
| Footer       | Social icon button    |         4 | circular                               |

`data-ruler` 기준 실제 식별 수량:

```text
Badge                  26
ProductHorizontalCard  12
LikeCountButton        12
Button                  2
Icon                    2
Spinner                 1
```

#### 3.2 Component specification

##### Button / silent outline

```text
Base
- display: inline-flex
- align: center
- border: 1px solid #DDD
- background: #FFF
- color: #1F1F1F
- radius: 4

Small
- height: 28
- min-width: 60
- padding: 6 10
- type: 11/400

Large
- height: 52
- width: 160
- padding: 16 20
- type: 14/700
- postfix icon: 18
```

##### Badge

```text
- min-height/min-width: 16
- padding: 2 4
- gap: 2
- radius: 2
- type: 10/500, line-height 120%

Subtle: background gray-alpha / text primary
Strong: background primary / text white
Edge badge: radius 0, absolute bottom-left
```

##### ProductHorizontalCard

```text
- display: flex
- min-height: 70
- min-width: 212
- thumbnail: 70×70, radius 4
- content left padding: 10
- content vertical gap: 3
- brand: 11/700
- product name: 12/400, single-line truncate
- price: 13/700
- discount: #FF4800
- like hit area: 52×52
```

##### CurationCard

```text
- outer padding: 32px 24px
- section gap: 12
- hero image: 3:2, radius 2
- title: 22/700, line-height 136%
- description: 15/400, line-height 150%
- title-description gap: 10
- product list: 3 rows
- row separator: 1px solid #DDD
```

##### Mobile bottom tab

```text
- position: fixed bottom
- columns: 5 equal-width items
- item: column, center, padding-y 6, gap 2
- icon: 24
- label: 9
- active: 700 / primary
- inactive: 500 / secondary
- surface: white 75% + backdrop blur 25
- safe-area bottom padding applied
```

##### Search overlay

```text
- viewport fixed layer
- surface: white at 98% opacity
- inner max-width: 800
- inner horizontal padding: 24 mobile, 48 desktop
- top padding: 40
- close icon: 48
- form gap: 16
- underline: 4px solid black
- input: 36/600
- placeholder: #D4D4D4
```

---

### 4. Interaction Specification

#### 4.1 State matrix

| Component     | Default             | Hover                        | Focus                            | Active/Pressed               | Disabled                            |
| ------------- | ------------------- | ---------------------------- | -------------------------------- | ---------------------------- | ----------------------------------- |
| Silent button | white / `#1F1F1F`   | bg `#F0F0F0`, text `#474747` | blue 1px outline, offset 2       | bg `#F0F0F0`, text `#474747` | cursor default; 공통 색상 `#C4C4C4` |
| Like button   | icon/text `#8A8A8A` | fill/text `#C4C4C4`          | blue 1px border                  | icon 24→22, text `#C4C4C4`   | 별도 DOM 상태 미관찰                |
| Primary nav   | black text          | bottom underline 6px         | 브라우저/링크 기본 정책          | 링크 이동                    | N/A                                 |
| Mobile tab    | secondary / 500     | 별도 hover 없음              | 링크 기본 정책                   | active route: primary / 700  | N/A                                 |
| Search input  | black text          | N/A                          | outline 제거, 4px underline 유지 | typing                       | N/A                                 |

#### 4.2 Pointer policy

- Hover 스타일은 `@media (hover: hover) and (pointer: fine)`에서만 적용한다.
- Touch 환경에서는 Hover 의존 상태를 만들지 않는다.
- 데스크톱 레이아웃 자체도 fine pointer 조건을 일부 포함한다.

#### 4.3 Accessibility notes

- 일반 버튼은 `focus-visible` 아웃라인을 제공한다.
- 좋아요 버튼은 52×52 hit area로 최소 터치 영역을 확보한다.
- 아이콘만 있는 Footer 버튼은 `aria-label`을 사용한다.
- 로딩 spinner는 스크린리더용 “피드를 불러오는 중” 텍스트를 제공한다.
- 모션 구현 시 기존 `prefers-reduced-motion` 정책을 유지해야 한다.

---

### 5. Implementation-ready token draft

```css
:root {
  /* Color */
  --ds-bg-default: #fff;
  --ds-bg-low: #f7f7f7;
  --ds-bg-subtle: #f4f4f4;
  --ds-bg-primary: #1f1f1f;
  --ds-text-primary: #1f1f1f;
  --ds-text-secondary: #6a6a6a;
  --ds-text-tertiary: #8a8a8a;
  --ds-text-disabled: #c4c4c4;
  --ds-text-on-color: #fff;
  --ds-accent: #ff4800;
  --ds-interactive: #375fff;
  --ds-border-line: #ddd;
  --ds-border-subtle: #e4e4e4;

  /* Spacing */
  --ds-space-1: 2px;
  --ds-space-2: 4px;
  --ds-space-3: 6px;
  --ds-space-4: 8px;
  --ds-space-5: 10px;
  --ds-space-6: 12px;
  --ds-space-8: 16px;
  --ds-space-10: 20px;
  --ds-space-12: 24px;
  --ds-space-15: 30px;
  --ds-space-16: 32px;
  --ds-space-20: 40px;
  --ds-space-24: 48px;
  --ds-space-28: 56px;

  /* Radius */
  --ds-radius-xs: 2px;
  --ds-radius-sm: 4px;
  --ds-radius-md: 8px;
  --ds-radius-full: 9999px;

  /* Motion */
  --ds-duration-fast: 150ms;
  --ds-duration-standard: 300ms;
  --ds-easing-standard: cubic-bezier(0.4, 0, 0.2, 1);

  /* Layout */
  --ds-gutter-mobile: 16px;
  --ds-gutter-desktop: 48px;
  --ds-breakpoint-md: 541px;
  --ds-breakpoint-desktop: 1025px;
  --ds-breakpoint-xl: 1280px;
}
```

---

### 6. Recommended governance

1. **적용 색상과 원본 토큰 차이를 정리한다.** `#1F1F1F`와 `#000` 중 Primary 기준값을 하나로 고정한다.
2. **예외 spacing을 제한한다.** `3 / 14 / 26 / 30`은 이름 있는 컴포넌트 토큰으로만 허용한다.
3. **Input 체계를 별도로 정의한다.** 현재 메인에는 검색 전용 필드만 있어 일반 form field의 높이/오류/disabled 규칙이 비어 있다.
4. **상태 누락을 보완한다.** Badge와 tab의 Disabled, product card의 keyboard focus 규칙을 추가로 정의한다.
5. **Breakpoint 이름을 조건과 함께 문서화한다.** 특히 `desktop`은 단순 width가 아니라 pointer 조건을 포함한다.
6. **Elevation은 의도적으로 0을 유지한다.** 새 카드에 임의 shadow를 추가하기보다 border와 surface token을 우선한다.

---

### Source map

- DOM/UI inventory: `index.html`
- Utility/layout styles: `assets/css/2bedb6d5ea66b43b.css`
- Ruler primitive/semantic tokens: `assets/css/2e38271ba5b3608e.css`
- Page motion modules: `assets/css/3eef64d2ca06334c.css`, `assets/css/6a22d1d3bf2cb5d7.css`
- Feed restore behavior: `assets/css/resource-56.css`

</details>
