# Pi Woori Portfolio

개발 프로젝트와 경험을 정리한 개인 포트폴리오 웹사이트입니다.

프로젝트의 결과물뿐만 아니라 **문제 정의, 담당 역할, 기술적 의사결정, 문제 해결 과정과 회고**를 함께 보여주는 것을 목표로 제작했습니다.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS

## Features

- 반응형 포트폴리오 웹사이트
- 프로젝트 목록 및 상세 페이지
- 프로젝트별 기술 스택
- 프로젝트 Architecture
- Problem & Solution
- 프로젝트 성과 및 회고
- GitHub / Email 연결

## Project Structure

```text
portfolio/
├── app/
│   ├── projects/
│   │   └── [slug]/
│   │       └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── About.tsx
│   ├── Contact.tsx
│   ├── Experience.tsx
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Projects.tsx
│   └── Skills.tsx
│
├── data/
│   └── projects.ts
│
└── public/
    └── projects/
```

프로젝트 정보는 `data/projects.ts`에서 관리하며, 프로젝트 상세 페이지는 Next.js Dynamic Route를 사용해 생성됩니다.

## Getting Started

저장소를 clone합니다.

```bash
git clone https://github.com/piwoori/portfolio.git
cd portfolio
```

패키지를 설치합니다.

```bash
npm install
```

개발 서버를 실행합니다.

```bash
npm run dev
```

브라우저에서 아래 주소로 접속합니다.

```text
http://localhost:3000
```

## Projects

포트폴리오에 포함할 프로젝트는 현재 정리 및 업데이트 중입니다.

각 프로젝트에서는 다음 내용을 확인할 수 있도록 구성하고 있습니다.

- Overview
- Role
- Tech Stack
- Architecture
- Key Features
- Problem & Solution
- Result
- Retrospective

## Deployment

배포 예정입니다.

배포 완료 후 포트폴리오 URL을 추가할 예정입니다.

## Contact

- GitHub: @piwoori
- Email: piwoori_@naver.com

---

© 2026 Woori Pi