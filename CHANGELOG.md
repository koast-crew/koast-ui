# Changelog

## [Unreleased]

### Added

- `Legend` 추가. KOAST 해양기상 공통 범례(유의파고 · 풍속 · 해수면온도)를 가로·세로, default·compact, card·bare, stepped·continuous 로 그립니다. 색과 구간은 `scale` 이 정하며 소비자가 지정할 수 없습니다. 경계값 숫자는 색 구간의 경계에 놓입니다
- `MapLegend` 에 `legendType="marine"` 추가. 레이어마다 `{ scale: 'waveHeight' }` 처럼 데이터 종류만 넘기면 `Legend` 로 그립니다. 기존 `bar` · `circle` 은 그대로입니다

## [1.1.0] - 2026-09-29

### Changed

- `Checkbox` 모서리 2px, `TextArea` 보조 문구 14px
- **(breaking)** `FolderTree` → `Tree`. `data` → `defaultData`, `type` 은 `group` · `item`, `onSelectedChange` → `onSelect`, `indentPixels` · `initOpenStatus` 제거
- `Tree` 드래그 이동 위치 표시, group 이 항상 item 앞에 오도록 고정
- **(breaking)** `TimeLine` 배속 기능(`speeds` · `speed` · `onSpeedChange`) 제거. `animationSpeed` → `stepInterval`, `type` → `mode`, `initialDate` → `defaultDate`, `onChange` 의 `step` → `index`
- **(breaking)** `Table` 의 `isLoading` · `isError` → `loading` · `error`
- **(breaking)** `Toast` 의 `type` → `actionPlacement`. 액션 버튼은 `actionLabel` 이 있을 때 표시
- **(breaking)** `Badge` 의 `type` → `shape`, `status="information"` → `"info"`
- **(breaking)** `Label` 의 `type` → `indicator`, `Switch` 의 `icon` → `showIcon`
- **(breaking)** `Spinner` 의 `label` → `aria-label`, `variant` → `color`
- **(breaking)** `Select` · `TextField` · `TextArea` 의 `helpText` → `helperText`, `TextField` 의 `trailingIcon` → `endIcon`
- **(breaking)** `Progressbar` · `Slider` 의 `ariaLabel` → `aria-label`
- **(breaking)** `Modal` 의 `showCloseButton` → `closable`, `MapLegend` 의 `visible` → `open`
- **(breaking)** `Alert` · `StatusChip` 의 `variant="filled"` → `"contained"`
- **(breaking)** 타입 이름 변경: `SpinnerVariant` → `SpinnerColor`, `BadgeType` → `BadgeShape`, `LabelType` → `LabelIndicator`, `ToastType` → `ToastActionPlacement`, `TimeLineType` → `TimeLineMode`. `ProgressbarTone` · `TimeLineLayout` 은 내보내지 않음

### Fixed

- `Tree` 의 `onSelect` 에 인라인 콜백을 넘기면 무한 렌더되던 문제
- `Tree` 이름 편집을 Escape 로 취소해도 저장되던 문제, 삭제·이동 뒤 선택이 다른 노드로 옮겨 가던 문제

### Added

- `Tree` 에 `onNodeAdd` · `onNodeRename` · `onNodeDelete` · `onNodeMove` · `icons` 추가

## [1.0.28] - 2026-09-29

### Added

- `Table` 컴포넌트 추가

## [1.0.27] - 2026-09-16

### Fixed

- `Badge` 의 `variant="primary"` 라벨이 다크 모드에서 면과 겹쳐 보이지 않던 문제.
  채운 면의 라벨은 면 색을 따라 반전되는 토큰을 써야 하는데 Badge 만 흰색 고정 토큰을
  쓰고 있었음. 라이트 모드는 값이 같아 변화 없고, 다크 모드만 바뀜
  (neutral 대비 1.04 → 16.97, success 1.40 → 12.62)

### Changed

- 배포된 Storybook 이 Pretendard Variable 로 렌더됨. 라이브러리 배포물은 그대로이며
  `dist/style.css` 에는 여전히 `@font-face` 가 없음

## [1.0.26] - 2026-09-15

### Added

- `Label` 을 공개 API 로 내보냄. 문서에는 있었지만 배럴에서 빠져 있었음. 컴포넌트 28종이 됨
- `MapLegend` 의 `ToolbarButton` · `BarLegendData` · `CircleLegendData` 타입을 내보냄
- `TextField` · `TextArea` · `Select` 가 `ref` 를 받음.
  `Modal` 의 `initialFocusRef`, 검증 실패 시 `focus()`, react-hook-form 의 `register()` 에 쓸 수 있음
- `lucide-react` 를 optional peerDependency 로 선언함. 내부 아이콘은 번들돼 있어 설치는 선택임

### Changed

- `npx @koast/ui init-skills` 가 기존 설치를 덮어씀. 손으로 만든 폴더는 `--force` 가 필요함
- 문서에 `html { font-size: 16px }` 기준을 명시함. 적혀 있던 px 치수는 실제로 `rem` 임
- README 에 Node ESM 환경(Vitest · Jest)에서 `.css` 를 처리하는 방법을 적음

### Fixed

- `TextField` · `TextArea` 의 포커스 링이 다크 모드에서 흰 띠를 먼저 그리던 문제.
  `ring-offset` 을 `outline-offset` 으로 바꿈
- `Alert` · `Toast` 의 `status="brand"` 가 주입한 brand 램프를 따라가지 않던 문제.
  라이트 테마는 픽셀이 그대로이고, 다크에서는 대비가 2.37 에서 4.07 로 오름
- 심링크를 못 만드는 환경(개발자 모드가 꺼진 Windows)에서 복사로 설치된 스킬을
  다시 설치할 수 없던 문제
- `MapLegend` 의 `toolbarButtons` JSDoc 이 실제 타입과 달랐던 문제

## [1.0.25] - 2026-09-15

### Added

- Claude Code 스킬을 패키지에 동봉함. 컴포넌트별 props · 예제와 색 토큰 규칙이 담겨 있음
- `npx @koast/ui init-skills` — `.claude/skills/koast-ui` 를 패키지 안 스킬로 심링크함.
  `npm update` 하면 스킬도 함께 갱신됨. 심링크를 못 만들면 복사로 대체함
- `npm run skill-docs` — `src/components` 의 JSDoc 을 파싱해 레퍼런스를 생성함 (기여자용)

### Changed

- `bin` 이 가리키던 `add-tailwind-config.js` 를 `cli.mjs` 로 교체함.
  기존 안내 문구는 인자 없이 실행하면 그대로 나옴
- `postinstall` 이 스킬 설치 안내를 출력함. 파일은 건드리지 않음

### Fixed

- `files` 가 `dist` 만 담고 있어 `bin` 이 배포본에 포함되지 않던 문제 수정.
  `npx @koast/ui` 가 파일을 찾지 못하고 실패했음

## [1.0.24] - 2026-09-15

> ⚠️ 화면이 달라지는 patch 릴리스임. `Alert` 에 닫기 버튼이 기본으로 생기고
> `Button` 의 `color="danger"` 가 `variant` 를 무시함. API 는 그대로임.

### Added

- `Alert` 에 `closable` 추가 (기본 `true`). `onClose` 없이도 스스로 닫힘
- `Link` 에 `paddingLeft` / `paddingRight` 추가 (px 지정)
- `FolderTree` · `MapLegend` 에 컴포넌트 JSDoc 추가

### Changed

- `Alert` 닫기 버튼이 기본 표시됨. 숨기려면 `closable={false}`
- `Button` 의 `danger` 는 항상 filled. 디자인 시스템에 다른 면이 없음
- 포커스 링을 `outline` 으로 통일. 요소에서 2px 떨어짐
- 테두리를 안쪽으로 넣음. `Alert` · `Badge` · `StatusChip` · `Toast` 는 inset ring,
  `Button` outlined 는 inset shadow. 바깥 치수가 안 늘어남
- `Breadcrumbs` — 라벨 14px, 항목 간격 4px, 구분자 16px, 조상 항목 70% 불투명도
- `Pagination` — 번호 칸 26×26 (세 자리부터 32px)
- `StatusChip` — 아이콘 20px
- `Badge` — `type="number"` 좌우 여백 8px
- `Tabs` — 선택 탭을 아래 2px 선으로. 선이 탭 폭만큼만 그려짐
- `Select` — 선택 옵션을 연한 면 · 브랜드 색 · 굵은 글자로 표시
- 스크롤바를 공용 규칙으로 통일. 트랙 없이 얇은 썸만 보임
- 내부 아이콘을 `lucide-react` v1 로 올림

### Fixed

- `Radio` 가 형제에게 선택을 뺏길 때 `onChange` 를 호출하지 않던 문제. `name` 이 없으면 경고함
- `Select` 를 마우스로 열면 첫 옵션이 선택된 것처럼 보이던 문제
- `Modal` 본문에 내용이 짧아도 스크롤바가 생기던 문제
- `Toast` 의 `longAction` 버튼 행 정렬과, 제목만 있을 때 닫기 버튼의 세로 중심
- `Alert` · `Toast` 의 제목 · 본문이 공백 없는 긴 문자열에서 넘치던 문제
- `Pagination` 의 화살표와 숫자 중심이 어긋나던 문제
- `Select` 트리거에 포커스 표시가 없던 문제
- Storybook 액션 스파이 때문에 `Modal` 취소 버튼이 닫히지 않던 문제

## [1.0.23] - 2026-09-11

> ⚠️ **Breaking change 가 포함된 patch 릴리스입니다.**
> `ButtonGroup` 과 `TimeSlider` 의 export 가 사라졌고, `Select` · `TimeLine` 의 일부 prop 이 제거됐습니다.
> `^1.0.22` 로 받고 있던 소비자는 이 업데이트에서 빌드가 깨질 수 있습니다. 아래 `Removed` 절을 먼저 확인하세요.
> `TimeSlider` → `TimeLine`, `ButtonGroup` → `Button` 직접 배치로 교체해야 합니다.

### Added

- 신규 컴포넌트 22종 추가 (Figma `KOAST Design System (new)` 실측 기준)
  - 폼 컨트롤: Checkbox, Radio, Switch, ControlGroup
  - 텍스트 입력: TextField, TextArea (라벨·보조 문구·오류 표시 크롬을 Select 와 공유)
  - 값 조절: Slider (단일 / 범위, sm·md·lg)
  - 표시: Accordion, Badge, StatusChip, Tooltip
  - 피드백: Alert, Toast, Progressbar, Spinner, Skeleton, Modal
  - 입력·내비게이션: IconButton, Link, Breadcrumbs, Tabs, Pagination
- Accordion 펼침/접힘에 높이 전환 애니메이션 추가 (200ms, 화살표 회전 포함). `prefers-reduced-motion: reduce` 에서는 즉시 전환
- Select 에 `label` / `helpText` / `visibleOptions` prop 추가
- TimeLine 에 `type` / `interval` / `loading` / `disabled` 와 재생 속도 제어(`speed`, `speeds`, `onSpeedChange`) 추가
- Storybook 사이드바 정렬과 Light / Dark 테마 토글 설정

### Changed

- **TimeSlider 를 TimeLine 으로 이름 변경** 하고 디자인 시스템 스펙에 맞춤
- Select 를 디자인 시스템 스펙에 맞춰 재작성
- Button 치수와 상태 색을 디자인 시스템 실측에 맞춤

### Removed

- **ButtonGroup 컴포넌트 제거**
- **TimeSlider export 제거** (TimeLine 으로 대체)
- Select 의 `bgClassName` / `selectedItemClassName` / `variant` / `errorText` prop 제거 (색 지정 통로를 닫고 보조 문구는 `helpText` + `error` 로 통합)
- TimeLine 의 `size` / `theme` prop 제거

### Fixed

- Button 이 네이티브 속성과 ref 를 전달하지 않던 문제 수정
- Select 의 폼 연동과 비활성 옵션 검증 누락 수정
- TimeLine 의 입력값 검증과 인덱스 보정 누락 수정
- FolderTree 의 노드 이동 오류와 접근성 문제 수정
- tsconfig 가 `.storybook` 폴더를 포함하지 않던 문제 수정

## [1.0.22] - 2026-09-08

### Fixed

- 배포된 Storybook 이 무한 로딩되던 문제 수정. 라이브러리 CSS 주입 플러그인이 Storybook 빌드까지 적용돼 없는 파일을 import 하고 있었음

## [1.0.21] - 2026-09-08

### Changed

- Button 스토리를 디자인 시스템의 변형 축(Type/Style/State/Size)으로 재구성
- eslint 설정을 @stylistic 공식 프리셋으로 정리하고 Prettier 를 배제

### Fixed

- Storybook 에 토큰 변수가 주입되지 않아 버튼이 흑백으로 보이던 문제 수정
- koast- 접두사 클래스의 twMerge 충돌 해소가 동작하지 않던 문제 수정

## [1.0.20] - 2026-09-07

### Changed

- Button 컴포넌트를 디자인 시스템 스펙에 맞춤 (color/size 축소, 치수 변경)
- brand secondary 램프를 zinc 로, 비활성 텍스트를 zinc-500 으로 변경

### Fixed

- 비활성 버튼 금지 커서 표시 수정

## [1.0.19] - 2026-09-07

### Changed

- 배포 CSS 의 모든 유틸리티 클래스에 `koast-` 접두사 적용 (소비자 Tailwind 와 클래스 충돌 제거)
- 색상 클래스의 중복 `koast` 키 제거 (`bg-koast-danger-subtle` -> `koast-bg-danger-subtle`)
- `tailwindcss`, `tailwind-merge` 를 peerDependencies 에서 devDependencies 로 이동
- `autoprefixer`, `postcss` 를 dependencies 에서 devDependencies 로 이동
- 소비자 설치 패키지 78개 -> 1개로 감소

### Fixed

- Tailwind 4 프로젝트에서 `ERESOLVE` 로 설치가 실패하던 문제 수정
- content 스캐너가 주석·변수명을 클래스로 오인해 생성하던 죽은 CSS 규칙 8개 제거

## [1.0.18] - 2026-09-07

### Added

- 시맨틱 컬러 토큰 74종 도입 (`semantic-color-tokens.csv` 가 단일 원본)
- `npm run tokens` 로 CSS 변수 / Tailwind theme / 타입 메타데이터 생성 (빌드 시 자동 실행)
- 라이트/다크 테마 지원 (`data-koast-theme` 속성으로 하위 트리 단위 지정)
- brand 색상 주입 API `createBrandThemeCss()`, `createBrandThemeStyle()` 추가
- Button `neutral` intent 및 `focus-visible` 포커스 링 추가
- Storybook `Design System / Color Tokens` 팔레트 문서 추가

### Changed

- 패키지 import 만으로 스타일 적용 (별도 CSS import 및 tailwind.config 설정 불필요, `@koast/ui/styles.css` 통로는 유지)
- Button `color` 를 시맨틱 intent 유니온으로 제한 (`error`, `gray` 는 deprecated 별칭으로 유지)
- Button `customStyle` prop 제거
- Button 색상을 raw 팔레트에서 시맨틱 토큰으로 교체
- 배포 CSS 에서 Tailwind preflight 제거, 명시도 0 의 최소 리셋으로 대체
- `npx @koast/ui add-tailwind-config` 는 설정을 수정하지 않고 안내만 출력

### Fixed

- 정의되지 않은 `color` 값 전달 시 발생하던 런타임 크래시 수정
- Button 이 `<a>` 태그에 `disabled` 를 전달해 React 경고가 발생하던 문제 수정
- `focus:outline-none` 으로 포커스 표시가 사라지던 접근성 문제 수정
- 비활성 상태를 `opacity-50` 대신 disabled 토큰으로 처리

## [1.0.17] - 2026-02-10

### Fixed

- NPM Token 갱신
- TimeSlider 초기 렌더링 시 선택된 툴팁 위치가 잘못 표시되는 버그 수정

## [1.0.16] - 2026-02-10

### Changed

- TimeSlider 컴포넌트 레이아웃 개선 (Play 버튼 왼쪽, Prev/Next 버튼 오른쪽 배치)
- TimeSlider Play/Stop 버튼을 SVG 아이콘으로 변경 및 중앙 정렬 수정
- TimeSlider 버튼 크기 증가 및 hover/active 애니메이션 추가
- TimeSlider 테마 색상 전면 리뉴얼 (그라데이션 및 shadow 효과 적용)
- TimeSlider 선택된 툴팁 위치를 플레이바 오른쪽 끝 기준으로 변경

### Added

- TimeSlider 마지막 스텝에서 Next/Play 시 처음으로 되돌아가는 기능 추가

### Fixed

- TimeSlider Storybook에 min-width decorator 추가하여 레이아웃 깨짐 방지

## [1.0.15] - 2025-08-12

### Added

- Select 컴포넌트 시멘틱 클래스명 추가

### Fixed

- Select 컴포넌트 `value` 속성 제네릭 타입 정보 유지

## [1.0.14] - 2025-08-07

### Added

- Select 컴포넌트 시멘틱 클래스명 추가

### Fixed

- Select 컴포넌트 fullWidth 속석 제거 및 selectedItemClassName 추가

## [1.0.13] - 2025-07-15

### Added

- Select 컴포넌트 bgClassName 추가

## [1.0.12] - 2025-07-14

### Fixed

- 전체 컴포넌트 clsx -> tailwind-merge 변경
- clsx 의존성 제거

## [1.0.11] - 2025-07-11

### Test

- tailwind-merge 테스트(Button 컴포넌트)

## [1.0.10] - 2025-07-11

### Fixed

- 1.0.9 버전 롤백
- add-tailwind-config.js 수정(tailwind.config.ts 에서도 동작)

## [1.0.9] - 2025-07-11

### Test

- Tailwind prefix 추가 및 ClassName 충돌 테스트

## [1.0.8] - 2025-04-29

### Test

- 빌드 테스트

## [1.0.7] - 2025-04-29

### Fixed

- 빌드 entry 파일 이름 변경

## [1.0.6] - 2025-04-29

### Test

- production 빌드 테스트

## [1.0.5] - 2025-04-29

### Test

- vite minify 설정 테스트

## [1.0.4] - 2025-04-29

### Test

- 빌드 package, vite 설정 테스트

## [1.0.3] - 2025-04-29

### Added

- 빌드 시 불필요한 폴더 제거

## [1.0.2] - 2025-04-28

### Test

- Publish 실패로 access: "public" 추가 후 배포 테스트

### Added

- README github pages 주소 수정

## [1.0.1] - 2025-04-28

### Fixed

- 설정 중 koast-ui 라이브러리 이름을 @koast/ui로 변경

### Test

- storybook github pages 배포 테스트

## [1.0.0] - 2025-04-28

### Added

- 1.0.0 버전 Release
- 이전 버전은 judahwon 개인 라이브러리(https://www.npmjs.com/package/koast-ui)에서 확인 가능
