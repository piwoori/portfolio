export type Project = {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  slug: string;
  image: string;

  period: string;
  role: string[];
  overview: string;
  features: string[];
  problems: {
    problem: string;
    cause: string;
    solution: string;
    result: string;
  }[];
  result: string[];
  retrospective: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "LOTIFY",
    subtitle: "Illegal Parking Detection System",
    description: "AI 기반 불법 주차 탐지 시스템",
    techStack: ["Spring Boot", "Python", "YOLO"],
    slug: "lotify",
    image: "/projects/lotify.png",

    period: "202X.XX - 202X.XX",
    role: ["Team Leader", "Backend", "AI"],
    overview:
      "불법 주차 문제를 해결하기 위해 AI 기반 객체 탐지 기술을 활용한 프로젝트입니다.",
    features: [
      "불법 주차 차량 탐지",
      "탐지 결과 서버 전달",
      "탐지 데이터 관리",
    ],
    problems: [
      {
        problem: "탐지 결과를 안정적으로 서버에 전달해야 했습니다.",
        cause: "AI 처리 결과와 백엔드 데이터 흐름이 분리되어 있었습니다.",
        solution: "탐지 결과 전달 구조를 정리하고 API 흐름을 재설계했습니다.",
        result: "AI와 백엔드 간 데이터 전달 과정을 안정화했습니다.",
      },
    ],
    result: ["프로젝트 수상", "논문 작성"],
    retrospective:
      "AI 모델과 백엔드 시스템을 함께 설계하면서 서비스 전체 흐름을 이해할 수 있었습니다.",
  },

  {
    id: 2,
    title: "SAP",
    subtitle: "Secure Access Platform",
    description: "인증과 인가를 중심으로 설계한 보안 플랫폼",
    techStack: ["Spring Boot", "Redis", "JWT"],
    slug: "sap",
    image: "/projects/sap.png",

    period: "2026",
    role: ["Backend"],
    overview:
      "JWT 기반 인증 구조와 Redis를 활용한 토큰 관리 방식을 직접 구현한 프로젝트입니다.",
    features: [
      "Access / Refresh Token 발급",
      "Refresh Token Rotation",
      "Redis 기반 토큰 관리",
      "RBAC 권한 관리",
      "로그인 실패 횟수 제한",
      "Audit Log",
    ],
    problems: [
      {
        problem: "Refresh Token이 재사용될 수 있는 문제가 있었습니다.",
        cause: "기존 Refresh Token이 만료 전까지 계속 유효했기 때문입니다.",
        solution:
          "Refresh Token Rotation을 적용해 갱신 시 기존 토큰을 폐기하도록 구현했습니다.",
        result: "토큰 재사용 위험을 줄이고 토큰 생명주기를 명확하게 관리했습니다.",
      },
    ],
    result: ["JWT 인증 구조 구현", "Redis 기반 토큰 관리"],
    retrospective:
      "인증 시스템은 단순히 토큰을 발급하는 것이 아니라 토큰의 전체 생명주기를 관리하는 것이 중요하다는 점을 배웠습니다.",
  },

  {
    id: 3,
    title: "GROWLOG",
    subtitle: "AI Retrospective Service",
    description: "감정과 회고를 기록하는 AI 기반 서비스",
    techStack: ["Node.js", "FastAPI", "PostgreSQL"],
    slug: "growlog",
    image: "/projects/growlog.png",

    period: "202X",
    role: ["Backend", "AI"],
    overview:
      "사용자가 감정과 하루의 회고를 기록하고 AI 분석을 받을 수 있도록 구성한 개인 프로젝트입니다.",
    features: ["회고 작성", "감정 기록", "AI 분석"],
    problems: [
      {
        problem: "백엔드와 AI 기능의 역할이 섞이는 문제가 있었습니다.",
        cause: "서비스 로직과 AI 호출 코드가 한 영역에 집중되어 있었습니다.",
        solution: "백엔드 서비스 계층과 AI 모듈을 분리했습니다.",
        result: "코드 구조가 단순해지고 유지보수가 쉬워졌습니다.",
      },
    ],
    result: ["개인 프로젝트"],
    retrospective:
      "기능 구현뿐 아니라 코드의 책임을 분리하는 설계가 중요하다는 점을 배웠습니다.",
  },

  {
    id: 4,
    title: "RE-TREIVER",
    subtitle: "AI Recycling Assistant",
    description: "시각장애인을 위한 AI 재활용 보조 시스템",
    techStack: ["Python", "YOLOv5"],
    slug: "re-treiver",
    image: "/projects/re-treiver.png",

    period: "2024",
    role: ["Server Architecture", "Research"],
    overview:
      "시각장애인의 재활용 분리배출을 돕기 위해 객체 탐지 기술을 활용한 프로젝트입니다.",
    features: ["재활용 객체 탐지", "재활용 분류 정보 제공"],
    problems: [
      {
        problem: "AI 모델 결과를 서비스 구조와 연결해야 했습니다.",
        cause: "AI 모델 자체와 실제 사용자 서비스 구조 사이에 차이가 있었습니다.",
        solution: "서버 아키텍처와 데이터 전달 흐름을 설계했습니다.",
        result: "AI 모델을 실제 서비스 형태로 확장할 수 있는 구조를 만들었습니다.",
      },
    ],
    result: ["은상", "논문 작성"],
    retrospective:
      "AI 모델 자체뿐 아니라 실제 서비스로 연결하기 위한 서버 구조가 중요하다는 점을 경험했습니다.",
  },
];