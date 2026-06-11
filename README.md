# Nexon Basic 1.0 — Stylebook

Figma `Nexon Basic 1.0v` 디자인 시스템을 기반으로 구축한 React 컴포넌트 스타일북입니다.
디자인 토큰은 Figma에서 직접 추출했고, 컴포넌트 API는 NXUI(`@nxui/core`) 명세를 참고해 구현했습니다.

## 스택

- React 19 + Vite 6 + TypeScript
- Storybook 8 (react-vite)

## 라이브 데모

GitHub Pages: https://sooyachoco.github.io/NXbasic1.0v/

## 실행

```bash
npm install
npm run storybook        # 개발 서버 (localhost:6006)
npm run build-storybook  # 정적 사이트 빌드
```

## 구성

- **Foundation** — Color, Typography, Icon (디자인 토큰)
- **Components** — Button, Badge, Tag, Link, Checkbox, Radio, Toggle, TextField, Search,
  Tab, Pagination, Tooltip, Dropdown, Dialog, Notification, Card, Table (18종)

## 디렉터리

```
src/
├── tokens/        # colors.css, typography.css, tokens.ts
├── styles/        # global.css
├── stories/       # Introduction, Foundation, docs.css
└── components/    # 컴포넌트별 .tsx / .css / .stories.tsx
```

## 참고

- Figma: `Nexon Basic 1.0v` (FOUNDATION / COMPONENT)
- 참고 Storybook: https://nxui.mgt.nexon.com/
