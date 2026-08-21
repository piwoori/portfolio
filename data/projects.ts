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

  architectureImage?: string;
  architectureDescription?: string;

  problems: {
    problem: string;
    cause: string;
    solution: string;
    result: string;
  }[];

  result: {
    title: string;
    description: string;
  }[];
  retrospective: string;
};

export const projects: Project[] = [
  {
    id: 1,
    title: "LOTIFY",
    subtitle: "Smartphone-based AI Illegal Parking Detection System",
    description:
      "YOLOv8을 활용해 특별구역과 차량을 인식하고 불법 주차 여부를 판단하는 스마트폰 기반 AI 시스템",
    techStack: [
      "Python",
      "YOLOv8",
      "PyTorch",
      "OpenCV",
      "FastAPI"
    ],
    slug: "lotify",
    image: "/projects/lotify.png",
    architectureImage: "/projects/lotify-architecture.png",
    architectureDescription:
      "모바일 클라이언트와 API 서버, AI 추론 서버를 분리했습니다. FastAPI 기반 API 서버가 사용자 및 서비스 데이터를 처리하고, Python·YOLOv8·PyTorch 기반 AI 서버가 객체 탐지를 담당하는 구조입니다.",

    period: "2025.03 - 2025.06",

    role: [
      "Team Leader",
      "AI Model Development",
      "Research & Paper Writing"
    ],

    overview:
      "장애인 주차구역, 소화전, 어린이 보호구역 등 특별구역의 불법 주차 문제를 해결하기 위해 개발한 스마트폰 기반 AI 감지 시스템입니다. 팀장으로서 프로젝트 진행을 조율하고, AI 파트를 담당해 YOLOv8 기반 객체 탐지 모델과 불법 주차 판단 로직을 개발했습니다. 프로젝트 결과를 기반으로 논문 작성에도 참여했습니다.",

    features: [
      "YOLOv8 기반 특별구역 객체 탐지",
      "차량 객체 탐지",
      "차량과 특별구역의 위치 관계를 이용한 불법 주차 판단",
      "이미지 파일 및 Base64 기반 AI 탐지 API",
      "약 10,000장의 학습 데이터셋 구성",
      "LabelImg 기반 수작업 어노테이션",
      "회전·크기 변경·밝기 조절 기반 데이터 증강"
    ],

    problems: [
      {
        problem:
          "특별구역과 차량을 각각 탐지하는 것만으로는 실제 불법 주차 여부를 판단할 수 없었습니다.",

        cause:
          "객체 탐지 모델은 차량과 특별구역의 Bounding Box를 반환하지만, 두 객체가 한 이미지에 존재한다는 사실만으로는 차량이 해당 특별구역에 주차했다고 판단할 수 없었기 때문입니다.",

        solution:
          "차량과 특별구역 Bounding Box의 중심 좌표를 계산하고 두 중심점 사이의 거리를 비교하는 판단 로직을 구현했습니다. 이미지 크기에 따라 판단 기준이 달라지는 문제를 줄이기 위해 이미지 대각선 길이를 기준으로 거리 임계값을 계산하도록 구성했습니다.",

        result:
          "YOLO 객체 탐지 결과를 단순히 화면에 표시하는 수준에서 끝내지 않고, 차량과 특별구역의 공간적 관계를 분석해 불법 주차 여부를 판단하는 서비스 로직으로 확장했습니다."
      },

      {
        problem:
          "스마트폰으로 촬영되는 다양한 환경에서도 특별구역과 차량을 안정적으로 탐지해야 했습니다.",

        cause:
          "촬영 거리와 각도, 조명 등 실제 촬영 환경에 따라 객체의 형태와 밝기가 달라질 수 있고, 특정 클래스에 데이터가 편중되면 일반화 성능이 떨어질 수 있었습니다.",

        solution:
          "실제 촬영 이미지와 공개 교통 이미지 데이터를 활용해 약 10,000장의 데이터셋을 구성했습니다. LabelImg를 사용해 직접 어노테이션하고, 회전·크기 변경·밝기 조절 등의 데이터 증강을 적용했으며 데이터를 학습·검증·테스트 세트로 8:1:1 비율로 분리했습니다.",

        result:
          "다양한 촬영 환경을 고려한 학습 데이터셋을 구성하고 특별구역과 차량을 동시에 인식할 수 있는 YOLOv8 기반 객체 탐지 모델을 구축했습니다."
      }
    ],

    result: [
      {
        title: "우수논문상 동상",
        description:
          "2025 한국정보기술학회 하계종합학술대회 대학생 논문경진대회"
      },
      {
        title: "학술 논문 작성",
        description:
          "특별 구역 불법 주차 대응을 위한 스마트폰 기반 AI 감지 시스템 개발"
      },
      {
        title: "AI Detection System",
        description:
          "YOLOv8 기반 특별구역·차량 객체 탐지 및 불법 주차 판단"
      }
    ],

    retrospective:
      "AI 모델의 정확도만 높이는 것보다 탐지 결과를 실제 서비스의 판단 로직으로 연결하는 과정이 중요하다는 점을 경험했습니다. 또한 팀장으로서 AI, 백엔드, 프론트엔드 파트의 진행 상황을 조율했고, 프로젝트 결과를 논문으로 정리하면서 구현한 기술을 문제 정의와 실험 결과의 관점에서 설명하는 경험을 할 수 있었습니다."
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
    result: [
      {
        title: "JWT Authentication",
        description: "JWT 기반 인증 구조 구현"
      },
      {
        title: "Token Management",
        description: "Redis 기반 토큰 관리"
      }
    ],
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
    result: [
      {
        title: "추가 예정",
        description: "추가 예정"
      },
      {
        title: "추가 예정",
        description: "추가 예정"
      }
    ],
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
    result: [
      {
        title: "추가 예정",
        description: "추가 예정"
      },
      {
        title: "추가 예정",
        description: "추가 예정"
      }
    ],
    retrospective:
      "AI 모델 자체뿐 아니라 실제 서비스로 연결하기 위한 서버 구조가 중요하다는 점을 경험했습니다.",
  },
];