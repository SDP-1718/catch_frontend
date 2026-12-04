# CATch Frontend

Next.js App Router, TypeScript, Tailwind CSS, Motion for React를 사용합니다.

## 로컬 실행

Node.js 24와 npm이 필요합니다.

```sh
npm ci
npm run dev
```

브라우저에서 http://localhost:3000을 엽니다.

## 구조

- `src/app/`에서 URL, 레이아웃, 페이지 진입점과 메타데이터를 관리합니다.
- `src/features/`에서 로그인, 위시리스트, 토너먼트, 리포트, 마이, 알림을 관리합니다.
- `src/shared/`에는 여러 기능에서 사용하는 UI와 API 코드를 둡니다.

## 협업

작업 브랜치는 `feat/24-tournament-match`처럼 만들고, 커밋과 PR 제목은 `feat(tournament): 대결 카드 전환 구현`처럼 작성합니다. 관련 이슈와 확인한 동작을 PR에 남기고, 리뷰와 CI 확인 후 squash merge를 기본으로 사용합니다.

```sh
npm run lint
npm run typecheck
npm run build
```
