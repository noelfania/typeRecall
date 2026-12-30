import type { LexiconTrack } from '../data/lexiconLessonTypes';

export const lexiconTracks: LexiconTrack[] = [
  {
    "id": "terms-architecture",
    "label": "아키텍처",
    "folderName": "architecture",
    "lessons": [
      {
        "id": "knowledge-terms-architecture",
        "title": "아키텍처·구조 용어",
        "fileName": "architecture-terms.yaml",
        "sourcePath": "assets/raw/knowledge/terms/architecture-terms.yaml",
        "parts": [
          {
            "id": "arch-layered",
            "title": "계층형 아키텍처",
            "section": "구조",
            "prompt": "요청 처리·비즈니스·데이터 접근처럼 역할을 층으로 나누는 구조.",
            "answer": "Layered architecture",
            "displayAnswer": "Layered architecture",
            "aliases": [],
            "example": "예: 계층형 아키텍처[Layered architecture]에서 Controller는 Service만 호출한다.",
            "diagram": "flowchart TD\n  R([요청]) --> C[Controller · 요청 처리]\n  C --> S[Service · 비즈니스]\n  S --> P[Repository · 데이터 접근]\n  P --> D[(DB)]",
            "relatedDrills": []
          },
          {
            "id": "arch-feature-based",
            "title": "기능 단위 구조",
            "section": "구조",
            "prompt": "user·order처럼 도메인(기능)별로 폴더를 묶어 관련 코드를 한곳에 두는 방식.",
            "answer": "Feature-based structure",
            "displayAnswer": "Feature-based structure",
            "aliases": [],
            "example": "예: 기능 단위 구조[Feature-based structure]면 payment 관련 파일이 한 폴더에 모인다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__초기-제품의-배포-단위",
                "title": "초기 제품의 배포 단위"
              }
            ]
          },
          {
            "id": "arch-monolith",
            "title": "모놀리스",
            "section": "구조",
            "prompt": "한 배포 단위에 UI·API·비즈니스·DB 접근이 함께 묶인 단일 애플리케이션.",
            "answer": "Monolith",
            "displayAnswer": "Monolith",
            "aliases": [
              "Monolithic architecture"
            ],
            "example": "예: 초기는 모놀리스[Monolith]로 빠르게 만들고, 필요하면 서비스를 나눈다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__초기-제품의-배포-단위",
                "title": "초기 제품의 배포 단위"
              }
            ]
          },
          {
            "id": "arch-modular-monolith",
            "title": "모듈러 모놀리스",
            "section": "구조",
            "prompt": "배포는 하나지만 도메인 모듈 경계를 강하게 나눠 나중에 분리하기 쉽게 만든 구조.",
            "answer": "Modular monolith",
            "displayAnswer": "Modular monolith",
            "aliases": [],
            "example": "예: 모듈러 모놀리스[Modular monolith]는 모듈 간 직접 DB 공유를 피한다.",
            "diagram": "flowchart LR\n  subgraph ONE[배포 단위 1개]\n    U[user 모듈] -->|공개 API만| O[order 모듈]\n    O -->|공개 API만| P[payment 모듈]\n  end\n  ONE --> D[(DB · 모듈별 스키마)]",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__초기-제품의-배포-단위",
                "title": "초기 제품의 배포 단위"
              }
            ]
          },
          {
            "id": "arch-microservice",
            "title": "마이크로서비스",
            "section": "구조",
            "prompt": "기능을 독립 배포 가능한 작은 서비스로 나누고 API·메시지로 연동하는 구조.",
            "answer": "Microservice",
            "displayAnswer": "Microservice",
            "aliases": [
              "Microservices",
              "MSA"
            ],
            "example": "예: 결제만 따로 배포하려면 마이크로서비스[Microservice]로 분리한다.",
            "diagram": "flowchart LR\n  C[클라이언트] --> U[회원 서비스]\n  C --> O[주문 서비스]\n  O -->|API·메시지| P[결제 서비스]\n  U --- DU[(회원 DB)]\n  O --- DO[(주문 DB)]\n  P --- DP[(결제 DB)]",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__bff와-api-gateway-중-어디를-둘까",
                "title": "BFF와 API Gateway 중 어디를 둘까"
              },
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__초기-제품의-배포-단위",
                "title": "초기 제품의 배포 단위"
              }
            ]
          },
          {
            "id": "arch-serverless",
            "title": "서버리스",
            "section": "구조",
            "prompt": "서버를 직접 운영하지 않고, 함수·관리형 서비스가 요청·이벤트에 따라 실행되는 방식.",
            "answer": "Serverless",
            "displayAnswer": "Serverless",
            "aliases": [],
            "example": "예: 야간 배치를 서버리스[Serverless] 함수로 두면 유휴 서버 비용이 없다.",
            "relatedDrills": []
          },
          {
            "id": "arch-headless",
            "title": "헤드리스",
            "section": "구조",
            "prompt": "화면(프레젠테이션) 없이 API만 제공하는 백엔드·CMS. 프론트는 별도 클라이언트가 담당한다.",
            "answer": "Headless",
            "displayAnswer": "Headless",
            "aliases": [
              "Headless architecture",
              "Headless CMS"
            ],
            "example": "예: 헤드리스[Headless] CMS면 웹·앱이 같은 콘텐츠 API를 공유한다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__콘텐츠를-headless로-둘까",
                "title": "콘텐츠를 Headless로 둘까"
              }
            ]
          },
          {
            "id": "arch-bff",
            "title": "BFF",
            "section": "연동·경계",
            "prompt": "웹·앱처럼 특정 클라이언트에 맞춰 API를 모아 주고 응답 형태를 맞추는 전용 백엔드.",
            "answer": "BFF",
            "displayAnswer": "BFF",
            "aliases": [
              "Backend For Frontend"
            ],
            "example": "예: 모바일 화면용 필드를 한 번에 받으려면 BFF[Backend For Frontend]에서 조합한다.",
            "diagram": "flowchart LR\n  W[웹] --> X1[? 웹 전용]\n  A[앱] --> X2[? 앱 전용]\n  X1 --> S1[상품 API]\n  X1 --> S2[리뷰 API]\n  X2 --> S1\n  X2 --> S2",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__클라이언트-워터폴을-서버에서-묶기",
                "title": "클라이언트 워터폴을 서버에서 묶기"
              },
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__bff와-api-gateway-중-어디를-둘까",
                "title": "BFF와 API Gateway 중 어디를 둘까"
              },
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__schema-federation이-필요한가",
                "title": "Schema Federation이 필요한가"
              }
            ]
          },
          {
            "id": "arch-api-gateway",
            "title": "API 게이트웨이",
            "section": "연동·경계",
            "prompt": "여러 서비스 앞단의 공통 진입점. 라우팅·인증·제한 등을 한곳에서 처리한다.",
            "answer": "API Gateway",
            "displayAnswer": "API Gateway",
            "aliases": [],
            "example": "예: API 게이트웨이[API Gateway]가 `/users`는 user 서비스로 넘긴다.",
            "diagram": "flowchart LR\n  W[웹] --> X{{? 공통 진입<br/>인증·라우팅·제한}}\n  A[앱] --> X\n  X --> S1[주문 서비스]\n  X --> S2[회원 서비스]\n  X --> S3[상품 서비스]",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__bff와-api-gateway-중-어디를-둘까",
                "title": "BFF와 API Gateway 중 어디를 둘까"
              }
            ]
          },
          {
            "id": "arch-reverse-proxy",
            "title": "리버스 프록시",
            "section": "연동·경계",
            "prompt": "클라이언트 요청을 받아 뒤쪽 앱·정적 서버로 대신 전달하는 중계 서버.",
            "answer": "Reverse proxy",
            "displayAnswer": "Reverse proxy",
            "aliases": [],
            "example": "예: nginx 리버스 프록시[Reverse proxy]로 `/api`는 백엔드, 나머지는 SPA로 보낸다.",
            "diagram": "flowchart LR\n  C[클라이언트] -->|example.com| X[? 중계 서버]\n  X -->|/api| APP[앱 서버 :8080]\n  X -->|/static| ST[정적 파일 서버]",
            "relatedDrills": []
          },
          {
            "id": "arch-middleware",
            "title": "미들웨어",
            "section": "연동·경계",
            "prompt": "요청·응답 파이프라인에서 인증·로깅처럼 공통 처리를 끼워 넣는 계층.",
            "answer": "Middleware",
            "displayAnswer": "Middleware",
            "aliases": [],
            "example": "예: 인증 미들웨어[Middleware]를 컨트롤러보다 먼저 실행한다.",
            "diagram": "flowchart LR\n  R([요청]) --> M1[? 인증] --> M2[? 로깅] --> H[핸들러]\n  H --> RS([응답])",
            "relatedDrills": []
          },
          {
            "id": "arch-controller",
            "title": "컨트롤러",
            "section": "백엔드 계층",
            "prompt": "HTTP 요청을 받아 응답하는 진입점. 비즈니스 로직은 두지 않는다.",
            "answer": "Controller",
            "displayAnswer": "Controller",
            "aliases": [],
            "example": "예: 컨트롤러[Controller]는 입력 검증 후 Service를 호출한다.",
            "relatedDrills": []
          },
          {
            "id": "arch-service",
            "title": "서비스",
            "section": "백엔드 계층",
            "prompt": "비즈니스 규칙과 흐름을 담당하는 계층.",
            "answer": "Service",
            "displayAnswer": "Service",
            "aliases": [],
            "example": "예: 주문 취소 규칙은 서비스[Service]에 둔다.",
            "relatedDrills": []
          },
          {
            "id": "arch-repository",
            "title": "리포지토리",
            "section": "백엔드 계층",
            "prompt": "DB 조회·저장을 추상화하는 데이터 접근 계층.",
            "answer": "Repository",
            "displayAnswer": "Repository",
            "aliases": [],
            "example": "예: 리포지토리[Repository]에서만 SQL·ORM 호출을 한다.",
            "relatedDrills": []
          },
          {
            "id": "arch-dto",
            "title": "전송 객체",
            "section": "백엔드 계층",
            "prompt": "API·계층 간에 데이터를 전달하기 위한 전송용 객체. Entity와 분리한다.",
            "answer": "DTO",
            "displayAnswer": "DTO",
            "aliases": [],
            "example": "예: 로그인 요청 바디는 전송 객체[DTO]로 받고 Entity를 그대로 노출하지 않는다.",
            "relatedDrills": []
          },
          {
            "id": "arch-entity",
            "title": "엔티티",
            "section": "백엔드 계층",
            "prompt": "DB 테이블에 대응하는 영속·도메인 모델.",
            "answer": "Entity",
            "displayAnswer": "Entity",
            "aliases": [],
            "example": "예: User 엔티티[Entity]는 users 테이블과 매핑된다.",
            "relatedDrills": []
          },
          {
            "id": "arch-mapper",
            "title": "매퍼",
            "section": "백엔드 계층",
            "prompt": "Entity와 DTO처럼 서로 다른 모델 사이를 변환하는 계층·유틸.",
            "answer": "Mapper",
            "displayAnswer": "Mapper",
            "aliases": [],
            "example": "예: 매퍼[Mapper]로 UserEntity를 UserResponse DTO로 바꾼다.",
            "relatedDrills": []
          },
          {
            "id": "arch-mvc",
            "title": "MVC",
            "section": "표현 패턴",
            "prompt": "Model·View·Controller로 데이터·화면·입력을 나누는 고전 구조.",
            "answer": "MVC",
            "displayAnswer": "MVC",
            "aliases": [
              "Model-View-Controller"
            ],
            "example": "예: MVC[Model-View-Controller]에서 Controller는 View에 넣을 데이터를 준비한다.",
            "relatedDrills": []
          },
          {
            "id": "arch-hexagonal",
            "title": "헥사고날 아키텍처",
            "section": "표현 패턴",
            "prompt": "핵심 도메인을 가운데 두고, 외부 I/O는 포트·어댑터로 연결하는 구조.",
            "answer": "Hexagonal architecture",
            "displayAnswer": "Hexagonal architecture",
            "aliases": [
              "Ports and Adapters"
            ],
            "example": "예: 헥사고날 아키텍처[Hexagonal architecture]면 DB를 바꿔도 도메인 코드는 그대로다.",
            "diagram": "flowchart LR\n  WEB[웹 컨트롤러] -->|입력 포트| CORE((도메인 핵심))\n  CLI[배치·CLI] -->|입력 포트| CORE\n  CORE -->|출력 포트| DB[DB 어댑터]\n  CORE -->|출력 포트| MAIL[메일 어댑터]",
            "relatedDrills": []
          },
          {
            "id": "arch-event-driven",
            "title": "이벤트 기반 아키텍처",
            "section": "표현 패턴",
            "prompt": "서비스가 직접 호출하기보다 이벤트 발행·구독으로 느슨하게 연동하는 방식.",
            "answer": "Event-driven architecture",
            "displayAnswer": "Event-driven architecture",
            "aliases": [
              "EDA"
            ],
            "example": "예: 주문 완료 후 메일 발송은 이벤트 기반 아키텍처[Event-driven architecture]로 분리한다.",
            "diagram": "flowchart LR\n  O[주문 서비스] -->|주문완료 발행| BUS[[이벤트 버스]]\n  BUS -->|구독| P[포인트 서비스]\n  BUS -->|구독| N[알림 서비스]\n  BUS -->|구독| S[배송 서비스]",
            "relatedDrills": []
          },
          {
            "id": "arch-graphql",
            "title": "GraphQL",
            "section": "GraphQL·조회",
            "prompt": "클라이언트가 필요한 필드를 쿼리로 골라, 한 요청에 맞춰 받는 API 쿼리 언어·런타임.",
            "answer": "GraphQL",
            "displayAnswer": "GraphQL",
            "aliases": [],
            "example": "예: REST 여러 번 대신 GraphQL[GraphQL] 한 번으로 화면 데이터를 받는다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__schema-federation이-필요한가",
                "title": "Schema Federation이 필요한가"
              }
            ]
          },
          {
            "id": "arch-request-waterfall",
            "title": "요청 워터폴",
            "section": "조회·연동",
            "prompt": "앞 응답에 의존한 다음 요청이 이어져, 대기 시간이 계단처럼 쌓이는 현상.",
            "answer": "Request Waterfall",
            "displayAnswer": "Request Waterfall",
            "aliases": [
              "Waterfall"
            ],
            "example": "예: user 후 posts를 또 부르면 요청 워터폴[Request Waterfall]이 생긴다.",
            "diagram": "sequenceDiagram\n  participant F as 프론트\n  participant A as API\n  F->>A: 주문\n  A-->>F: id\n  F->>A: 상품(id)\n  A-->>F: 상품\n  F->>A: 배송(id)\n  A-->>F: 배송\n  Note over F: 대기가 계단처럼 쌓임",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__클라이언트-워터폴을-서버에서-묶기",
                "title": "클라이언트 워터폴을 서버에서 묶기"
              }
            ]
          },
          {
            "id": "arch-nested-query",
            "title": "중첩 쿼리",
            "section": "조회·연동",
            "prompt": "연관 데이터를 한 질의 안에서 깊게 이어 조회해, 연쇄 호출 없이 한 번에 묶어 받는 쿼리.",
            "answer": "Nested Query",
            "displayAnswer": "Nested Query",
            "aliases": [
              "Nested Queries",
              "Relational Query"
            ],
            "example": "예: 중첩 쿼리[Nested Query]로 주문과 주문상품·배송지를 한 번에 조회한다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__클라이언트-워터폴을-서버에서-묶기",
                "title": "클라이언트 워터폴을 서버에서 묶기"
              }
            ]
          },
          {
            "id": "arch-schema-federation",
            "title": "스키마 페더레이션",
            "section": "GraphQL·조회",
            "prompt": "서비스별 스키마는 독립 유지하되, 게이트웨이가 하나의 연합 스키마로 묶어 체이닝 조회를 가능하게 하는 구조.",
            "answer": "Schema Federation",
            "displayAnswer": "Schema Federation",
            "aliases": [
              "Federation",
              "Apollo Federation"
            ],
            "example": "예: 스키마 페더레이션[Schema Federation]으로 user·order 서비스를 한 그래프에 묶는다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__schema-federation이-필요한가",
                "title": "Schema Federation이 필요한가"
              }
            ]
          },
          {
            "id": "arch-resolver",
            "title": "리졸버",
            "section": "GraphQL·조회",
            "prompt": "스키마 필드 값을 실제로 조회·계산해 채우는 백엔드 함수.",
            "answer": "Resolver",
            "displayAnswer": "Resolver",
            "aliases": [],
            "example": "예: User.email 리졸버[Resolver]가 DB에서 이메일을 읽는다.",
            "relatedDrills": []
          },
          {
            "id": "arch-nested-resolver",
            "title": "중첩 리졸버",
            "section": "GraphQL·조회",
            "prompt": "부모 결과를 이어받아 하위 필드의 연관 데이터를 조회·조합하는 리졸버.",
            "answer": "Nested Resolver",
            "displayAnswer": "Nested Resolver",
            "aliases": [
              "Field Resolver"
            ],
            "example": "예: Post.author 중첩 리졸버[Nested Resolver]가 user 서비스에 이어서 조회한다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__schema-federation이-필요한가",
                "title": "Schema Federation이 필요한가"
              }
            ]
          },
          {
            "id": "arch-bounded-context",
            "title": "바운디드 컨텍스트",
            "section": "도메인·경계",
            "prompt": "같은 용어라도 의미가 통하는 범위로 도메인 모델을 나누는 경계. 서비스·모듈 분할의 기준이 된다.",
            "answer": "Bounded Context",
            "displayAnswer": "Bounded Context",
            "aliases": [],
            "example": "예: 주문과 재고의 '상품' 의미가 다르면 바운디드 컨텍스트[Bounded Context]를 나눈다.",
            "relatedDrills": []
          },
          {
            "id": "arch-strangler-fig",
            "title": "교살무화과 패턴",
            "section": "도메인·경계",
            "prompt": "레거시를 한 번에 교체하지 않고, 새 시스템으로 기능을 조금씩 가로채며 갈아타는 마이그레이션 방식.",
            "answer": "Strangler Fig",
            "displayAnswer": "Strangler Fig",
            "aliases": [
              "Strangler Fig Pattern",
              "Strangler Pattern"
            ],
            "example": "예: 결제만 새 서비스로 빼며 교살무화과 패턴[Strangler Fig]으로 이관한다.",
            "diagram": "flowchart LR\n  C[클라이언트] --> R{라우팅}\n  R -->|/orders 옮김| NEW[새 시스템]\n  R -->|나머지| OLD[레거시]\n  NEW -.->|기능을 하나씩 가져옴| OLD",
            "relatedDrills": []
          },
          {
            "id": "arch-n-plus-one",
            "title": "N+1 문제",
            "section": "데이터·일관성",
            "prompt": "목록 1번 조회 뒤 각 행마다 연관 조회가 나가, 호출이 1+N번으로 폭증하는 성능 문제.",
            "answer": "N+1 Problem",
            "displayAnswer": "N+1 Problem",
            "aliases": [
              "N+1"
            ],
            "example": "예: 게시글 목록 후 작성자를 행마다 부르면 N+1 문제[N+1 Problem]다.",
            "diagram": "sequenceDiagram\n  participant S as 서버\n  participant D as DB\n  S->>D: SELECT 주문 목록 (1번)\n  D-->>S: 주문 3건\n  S->>D: 주문1의 항목\n  S->>D: 주문2의 항목\n  S->>D: 주문3의 항목\n  Note over S,D: 목록 1번 + 행마다 1번씩",
            "relatedDrills": []
          },
          {
            "id": "arch-eventual-consistency",
            "title": "최종 일관성",
            "section": "데이터·일관성",
            "prompt": "당장 모든 복제본이 같지 않아도, 시간이 지나면 같은 상태가 되는 일관성 모델.",
            "answer": "Eventual Consistency",
            "displayAnswer": "Eventual Consistency",
            "aliases": [],
            "example": "예: 주문 후 재고 반영이 약간 늦어도 최종 일관성[Eventual Consistency]이면 허용한다.",
            "relatedDrills": []
          },
          {
            "id": "arch-cqrs",
            "title": "CQRS",
            "section": "데이터·일관성",
            "prompt": "명령을 쓰는 모델과 조회를 읽는 모델을 분리해, 쓰기·읽기 각각에 맞게 최적화하는 패턴.",
            "answer": "CQRS",
            "displayAnswer": "CQRS",
            "aliases": [
              "Command Query Responsibility Segregation"
            ],
            "example": "예: 복잡한 대시보드 조회는 CQRS[CQRS]로 읽기 모델을 따로 둔다.",
            "diagram": "flowchart LR\n  U[사용자] -->|쓰기 명령| W[쓰기 모델] --> WD[(쓰기 DB)]\n  WD -.->|동기화| RD[(읽기 DB)]\n  U -->|조회| R[읽기 모델] --> RD",
            "relatedDrills": []
          },
          {
            "id": "arch-caching",
            "title": "캐싱",
            "section": "데이터·일관성",
            "prompt": "자주 쓰는 데이터를 빠른 저장소에 잠시 두어 원본 조회를 줄이는 기법.",
            "answer": "Caching",
            "displayAnswer": "Caching",
            "aliases": [
              "Cache"
            ],
            "example": "예: 상품 상세는 캐싱[Caching]으로 DB 부하를 줄인다.",
            "diagram": "sequenceDiagram\n  participant A as 앱\n  participant C as 빠른 저장소(Redis)\n  participant D as DB\n  A->>C: 있나?\n  alt 있음\n    C-->>A: 바로 반환\n  else 없음\n    A->>D: 원본 조회\n    D-->>A: 데이터\n    A->>C: 잠시 보관\n  end",
            "relatedDrills": []
          },
          {
            "id": "arch-message-queue",
            "title": "메시지 큐",
            "section": "연동·신뢰성",
            "prompt": "생산자가 메시지를 넣고 소비자가 나중에 꺼내 처리하는 비동기 전달 버퍼.",
            "answer": "Message Queue",
            "displayAnswer": "Message Queue",
            "aliases": [
              "MQ"
            ],
            "example": "예: 메일 발송은 메시지 큐[Message Queue]에 넣고 API는 바로 응답한다.",
            "diagram": "flowchart LR\n  P[생산자<br/>주문 서비스] -->|넣기| Q[[? 버퍼<br/>메시지 대기열]]\n  Q -->|나중에 꺼냄| C1[소비자 1]\n  Q -->|나중에 꺼냄| C2[소비자 2]",
            "relatedDrills": []
          },
          {
            "id": "arch-circuit-breaker",
            "title": "서킷 브레이커",
            "section": "연동·신뢰성",
            "prompt": "장애 난 의존 호출을 잠시 끊어, 연쇄 실패와 대기 폭주를 막는 패턴.",
            "answer": "Circuit Breaker",
            "displayAnswer": "Circuit Breaker",
            "aliases": [],
            "example": "예: 결제 연동이 죽으면 서킷 브레이커[Circuit Breaker]로 빠르게 실패한다.",
            "diagram": "stateDiagram-v2\n  [*] --> 닫힘\n  닫힘 --> 열림: 실패율이 기준 넘음\n  열림 --> 반열림: 대기 시간 지남\n  반열림 --> 닫힘: 시험 호출 성공\n  반열림 --> 열림: 시험 호출 실패\n  note right of 열림: 호출하지 않고 바로 실패 반환",
            "relatedDrills": []
          },
          {
            "id": "arch-webhook",
            "title": "웹훅",
            "section": "연동·신뢰성",
            "prompt": "사건이 나면 상대 시스템이 등록해 둔 URL로 HTTP 콜백을 보내는 연동 방식.",
            "answer": "Webhook",
            "displayAnswer": "Webhook",
            "aliases": [],
            "example": "예: 결제 완료 시 웹훅[Webhook]으로 주문 서비스에 알린다.",
            "diagram": "sequenceDiagram\n  participant M as 내 서버\n  participant P as 결제사\n  M->>P: 콜백 URL 등록 (한 번)\n  Note over P: 결제 완료 사건 발생\n  P->>M: POST /callbacks/payment\n  M-->>P: 200",
            "relatedDrills": []
          },
          {
            "id": "arch-rate-limiting",
            "title": "레이트 리미팅",
            "section": "연동·신뢰성",
            "prompt": "단위 시간당 요청 수를 제한해 남용·과부하로부터 API를 지키는 기법.",
            "answer": "Rate Limiting",
            "displayAnswer": "Rate Limiting",
            "aliases": [
              "Rate Limit"
            ],
            "example": "예: 로그인 API에 레이트 리미팅[Rate Limiting]을 건다.",
            "relatedDrills": []
          },
          {
            "id": "arch-async-communication",
            "title": "비동기 통신",
            "section": "연동·신뢰성",
            "prompt": "호출자가 즉시 응답을 기다리지 않고, 큐·이벤트 등으로 나중에 결과를 이어받는 통신.",
            "answer": "Asynchronous communication",
            "displayAnswer": "Asynchronous communication",
            "aliases": [
              "Async",
              "Asynchronous"
            ],
            "example": "예: 정산은 비동기 통신[Asynchronous communication]으로 배치에 맡긴다.",
            "relatedDrills": []
          },
          {
            "id": "arch-observability",
            "title": "관측 가능성",
            "section": "관측·배포",
            "prompt": "로그·메트릭·트레이스로 시스템 상태를 밖에서 파악할 수 있게 하는 능력.",
            "answer": "Observability",
            "displayAnswer": "Observability",
            "aliases": [],
            "example": "예: 지연 원인을 보려면 관측 가능성[Observability]으로 트레이스를 본다.",
            "relatedDrills": []
          },
          {
            "id": "arch-canary-deployment",
            "title": "카나리 배포",
            "section": "관측·배포",
            "prompt": "새 버전을 일부 트래픽에만 먼저 보내 위험을 줄인 뒤 전체를 전환하는 배포 방식.",
            "answer": "Canary Deployment",
            "displayAnswer": "Canary Deployment",
            "aliases": [
              "Canary Release"
            ],
            "example": "예: 결제 변경은 카나리 배포[Canary Deployment]로 1%만 먼저 본다.",
            "diagram": "flowchart LR\n  U[트래픽 100%] --> LB{분배}\n  LB -->|95%| V1[기존 v1]\n  LB -->|5%| V2[새 v2]\n  V2 -.->|지표 괜찮으면 비율 확대| LB",
            "relatedDrills": []
          },
          {
            "id": "arch-feature-flag",
            "title": "피처 플래그",
            "section": "관측·배포",
            "prompt": "코드 배포와 기능 노출을 분리해, 설정으로 기능을 켜고 끄는 스위치.",
            "answer": "Feature Flag",
            "displayAnswer": "Feature Flag",
            "aliases": [
              "Feature Toggle"
            ],
            "example": "예: 새 결제 UI는 피처 플래그[Feature Flag]로 내부만 켠다.",
            "relatedDrills": []
          }
        ]
      }
    ]
  },
  {
    "id": "terms-dev",
    "label": "개발 용어",
    "folderName": "dev",
    "lessons": [
      {
        "id": "rule-dev-terms-readme-terms-dev",
        "title": "개발 실무 어휘",
        "fileName": "dev-terms.yaml",
        "sourcePath": "assets/raw/knowledge/terms/dev-terms.yaml",
        "parts": [
          {
            "id": "rule-dev-terms-readme-terms-dev-term-1",
            "title": "스캐폴딩",
            "section": "프로젝트 시작 / 구조",
            "prompt": "프로젝트의 기본 뼈대나 초기 코드 구조를 자동으로 만들어 주는 작업.",
            "answer": "Scaffolding",
            "displayAnswer": "스캐폴딩[Scaffolding / Scaffold]",
            "aliases": [
              "Scaffold"
            ],
            "example": "예: 새 관리자 페이지는 CLI로 scaffold부터 해두자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-2",
            "title": "보일러플레이트",
            "section": "프로젝트 시작 / 구조",
            "prompt": "프로젝트를 시작할 때 반복해서 쓰는 기본 템플릿 코드.",
            "answer": "Boilerplate",
            "displayAnswer": "보일러플레이트[Boilerplate]",
            "aliases": [],
            "example": "예: 인증 로직은 팀 boilerplate를 가져와서 시작했다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-3",
            "title": "블루프린트",
            "section": "프로젝트 시작 / 구조",
            "prompt": "설계 단계에서 전체 구조나 구성 방향을 잡아 둔 청사진.",
            "answer": "Blueprint",
            "displayAnswer": "블루프린트[Blueprint]",
            "aliases": [],
            "example": "예: 구현 전에 페이지 흐름 blueprint를 먼저 그렸다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-4",
            "title": "스켈레톤 화면",
            "section": "프로젝트 시작 / 구조",
            "prompt": "실제 콘텐츠 대신 회색 플레이스홀더로 레이아웃 뼈대를 먼저 보여 주는 로딩 UI. 스피너보다 최종 화면 구조를 미리 보여 준다.",
            "answer": "Skeleton",
            "displayAnswer": "스켈레톤 화면[Skeleton / Loading Skeleton]",
            "aliases": [
              "Skeleton Screen",
              "Loading Skeleton"
            ],
            "example": "예: API 응답을 기다리는 동안 loading skeleton으로 카드 자리를 먼저 잡자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-5",
            "title": "스텁",
            "section": "프로젝트 시작 / 구조",
            "prompt": "실제 동작 대신 임시로 넣는 간단한 구현물이나 반환값.",
            "answer": "Stub",
            "displayAnswer": "스텁[Stub]",
            "aliases": [],
            "example": "예: 백엔드가 아직 없어서 지금은 stub만 붙여뒀다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-6",
            "title": "목",
            "section": "프로젝트 시작 / 구조",
            "prompt": "테스트나 개발 중에 진짜 객체 대신 흉내 내는 가짜 객체나 데이터.",
            "answer": "Mock",
            "displayAnswer": "목[Mock]",
            "aliases": [],
            "example": "예: 외부 결제 모듈은 mock으로 대체해서 테스트했다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-7",
            "title": "포팅",
            "section": "배포 / 환경 / 인프라",
            "prompt": "한 환경의 프로그램을 다른 환경으로 옮겨 동작하게 만드는 작업.",
            "answer": "Porting",
            "displayAnswer": "포팅[Porting / Port]",
            "aliases": [
              "Port"
            ],
            "example": "예: 이 라이브러리는 ARM 환경으로 porting이 필요하다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-8",
            "title": "배포",
            "section": "배포 / 환경 / 인프라",
            "prompt": "개발한 결과물을 실제 서버나 사용자 환경에 올리는 과정.",
            "answer": "Deployment",
            "displayAnswer": "배포[Deployment / Deploy]",
            "aliases": [
              "Deploy"
            ],
            "example": "예: 오늘 저녁에 운영 서버로 deploy할 예정이다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-9",
            "title": "컨테이너화",
            "section": "배포 / 환경 / 인프라",
            "prompt": "애플리케이션을 컨테이너 기반으로 실행 가능하게 포장하는 작업.",
            "answer": "Containerize",
            "displayAnswer": "컨테이너화[Containerize / Containerization]",
            "aliases": [
              "Containerization"
            ],
            "example": "예: 배포 단순화를 위해 앱을 먼저 containerize했다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-10",
            "title": "프로비저닝",
            "section": "배포 / 환경 / 인프라",
            "prompt": "서버, 네트워크, 클라우드 자원을 자동으로 준비하고 설정하는 작업.",
            "answer": "Provisioning",
            "displayAnswer": "프로비저닝[Provisioning]",
            "aliases": [],
            "example": "예: Terraform으로 staging 서버 provisioning을 자동화했다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-11",
            "title": "지속적 통합·배포",
            "section": "배포 / 환경 / 인프라",
            "prompt": "코드 통합과 배포를 자동화하는 파이프라인 개념.",
            "answer": "CI",
            "displayAnswer": "지속적 통합·배포[CI/CD]",
            "aliases": [
              "CD"
            ],
            "example": "예: 이 저장소는 CI/CD가 붙어 있어서 머지 후 자동 배포된다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-12",
            "title": "스케일링",
            "section": "배포 / 환경 / 인프라",
            "prompt": "서비스가 늘어나는 트래픽을 감당하도록 확장하는 작업.",
            "answer": "Scaling",
            "displayAnswer": "스케일링[Scaling / Scale Out / Scale Up]",
            "aliases": [
              "Scale Out",
              "Scale Up"
            ],
            "example": "예: 트래픽이 늘면 우선 scale out부터 검토하자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-13",
            "title": "로드 밸런서",
            "section": "배포 / 환경 / 인프라",
            "prompt": "요청을 여러 서버로 분산시키는 구성 요소.",
            "answer": "Load Balancer",
            "displayAnswer": "로드 밸런서[Load Balancer]",
            "aliases": [],
            "example": "예: 앞단에 load balancer를 두고 요청을 분산했다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-14",
            "title": "리팩터링",
            "section": "코드 구조 / 설계",
            "prompt": "기능은 유지한 채 코드 구조만 더 좋게 정리하는 작업.",
            "answer": "Refactor",
            "displayAnswer": "리팩터링[Refactor / Refactoring]",
            "aliases": [
              "Refactoring"
            ],
            "example": "예: 이번 PR은 기능 추가보다 refactoring 비중이 더 크다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-15",
            "title": "추상화",
            "section": "코드 구조 / 설계",
            "prompt": "복잡한 내부를 숨기고 필요한 개념만 드러내는 설계 방식.",
            "answer": "Abstraction",
            "displayAnswer": "추상화[Abstraction / Abstract]",
            "aliases": [
              "Abstract"
            ],
            "example": "예: 공통 API 호출부를 abstraction해서 중복을 줄였다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-16",
            "title": "캡슐화",
            "section": "코드 구조 / 설계",
            "prompt": "데이터와 동작을 하나로 묶고 외부 접근을 제한하는 설계 방식.",
            "answer": "Encapsulation",
            "displayAnswer": "캡슐화[Encapsulation / Encapsulate]",
            "aliases": [
              "Encapsulate"
            ],
            "example": "예: 상태 변경 로직은 클래스 내부로 encapsulate했다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-17",
            "title": "디커플링",
            "section": "코드 구조 / 설계",
            "prompt": "모듈 사이의 의존성을 줄여 서로 덜 얽히게 만드는 설계 방향.",
            "answer": "Decouple",
            "displayAnswer": "디커플링[Decouple / Loose Coupling]",
            "aliases": [
              "Loose Coupling"
            ],
            "example": "예: UI와 비즈니스 로직을 decouple하는 게 이번 작업의 핵심이다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-18",
            "title": "의존성 주입",
            "section": "코드 구조 / 설계",
            "prompt": "필요한 의존 객체를 내부에서 직접 만들지 않고 외부에서 넣어주는 방식.",
            "answer": "Dependency Injection",
            "displayAnswer": "의존성 주입[Dependency Injection / DI]",
            "aliases": [
              "DI"
            ],
            "example": "예: 테스트 편의를 위해 서비스 인스턴스는 DI로 주입한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-19",
            "title": "래퍼",
            "section": "코드 구조 / 설계",
            "prompt": "다른 함수나 객체를 감싸서 사용성을 바꾸거나 기능을 추가하는 래퍼.",
            "answer": "Wrapper",
            "displayAnswer": "래퍼[Wrapper]",
            "aliases": [],
            "example": "예: fetch wrapper를 만들어 공통 에러 처리를 넣었다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-20",
            "title": "어댑터",
            "section": "코드 구조 / 설계",
            "prompt": "서로 다른 인터페이스를 이어 붙여 호환되게 만드는 중간 계층.",
            "answer": "Adapter",
            "displayAnswer": "어댑터[Adapter]",
            "aliases": [],
            "example": "예: 레거시 응답 형식은 adapter로 한 번 변환해서 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-21",
            "title": "브리지",
            "section": "코드 구조 / 설계",
            "prompt": "서로 다른 계층이나 구현을 느슨하게 연결하는 구조 패턴.",
            "answer": "Bridge",
            "displayAnswer": "브리지[Bridge]",
            "aliases": [],
            "example": "예: 렌더러와 컨트롤러를 bridge 패턴처럼 분리했다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-22",
            "title": "컴파일",
            "section": "빌드 / 런타임 / 성능",
            "prompt": "소스 코드를 다른 언어나 실행 가능한 형태로 변환하는 과정.",
            "answer": "Compile",
            "displayAnswer": "컴파일[Compile / Compilation]",
            "aliases": [
              "Compilation"
            ],
            "example": "예: 배포 전에 타입스크립트 compile 단계가 먼저 돈다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-23",
            "title": "트랜스파일",
            "section": "빌드 / 런타임 / 성능",
            "prompt": "한 언어를 비슷한 다른 언어 수준으로 변환하는 과정.",
            "answer": "Transpile",
            "displayAnswer": "트랜스파일[Transpile / Transpilation]",
            "aliases": [
              "Transpilation"
            ],
            "example": "예: 최신 문법은 Babel이 구형 브라우저용으로 transpile한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-24",
            "title": "번들링",
            "section": "빌드 / 런타임 / 성능",
            "prompt": "여러 파일을 묶어 배포 단위로 만드는 작업.",
            "answer": "Bundle",
            "displayAnswer": "번들링[Bundle / Bundling]",
            "aliases": [
              "Bundling"
            ],
            "example": "예: 초기 로딩 속도를 위해 bundling 결과물을 쪼개자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-25",
            "title": "압축",
            "section": "빌드 / 런타임 / 성능",
            "prompt": "코드 용량을 줄이기 위해 공백과 이름 등을 압축하는 작업.",
            "answer": "Minify",
            "displayAnswer": "압축[Minify / Minification]",
            "aliases": [
              "Minification"
            ],
            "example": "예: 운영 빌드에서는 minification이 자동 적용된다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-26",
            "title": "핫 리로드",
            "section": "빌드 / 런타임 / 성능",
            "prompt": "코드 수정 사항이 즉시 반영되도록 다시 불러오는 개발 기능.",
            "answer": "Hot Reload",
            "displayAnswer": "핫 리로드[Hot Reload / HMR]",
            "aliases": [
              "HMR"
            ],
            "example": "예: 스타일 수정은 HMR 덕분에 바로 확인할 수 있다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-27",
            "title": "벤치마크",
            "section": "빌드 / 런타임 / 성능",
            "prompt": "성능을 수치로 측정하고 비교하는 작업.",
            "answer": "Benchmark",
            "displayAnswer": "벤치마크[Benchmark / Benchmarking]",
            "aliases": [
              "Benchmarking"
            ],
            "example": "예: 캐시 적용 전후를 benchmark로 비교해보자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-28",
            "title": "스로틀링",
            "section": "빌드 / 런타임 / 성능",
            "prompt": "짧은 시간에 너무 많이 호출되는 이벤트를 일정 간격으로 제한하는 기법.",
            "answer": "Throttling",
            "displayAnswer": "스로틀링[Throttling / Throttle]",
            "aliases": [
              "Throttle"
            ],
            "example": "예: 스크롤 이벤트는 throttle을 걸어야 부담이 적다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-29",
            "title": "디바운스",
            "section": "빌드 / 런타임 / 성능",
            "prompt": "연속 호출이 멈춘 뒤 마지막 한 번만 실행하게 만드는 기법.",
            "answer": "Debounce",
            "displayAnswer": "디바운스[Debounce / Debouncing]",
            "aliases": [
              "Debouncing"
            ],
            "example": "예: 검색 입력창은 debounce를 넣는 편이 일반적이다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-30",
            "title": "프로파일링",
            "section": "빌드 / 런타임 / 성능",
            "prompt": "병목 지점을 찾기 위해 실행 시간과 자원 사용을 분석하는 작업.",
            "answer": "Profiling",
            "displayAnswer": "프로파일링[Profiling / Profile]",
            "aliases": [
              "Profile"
            ],
            "example": "예: 느린 원인을 찾으려고 먼저 profiling부터 했다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-31",
            "title": "단위 테스트",
            "section": "테스트 / 품질",
            "prompt": "가장 작은 단위의 기능을 독립적으로 검증하는 테스트.",
            "answer": "Unit Test",
            "displayAnswer": "단위 테스트[Unit Test]",
            "aliases": [],
            "example": "예: 유틸 함수는 unit test로 빠르게 검증할 수 있다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-32",
            "title": "통합 테스트",
            "section": "테스트 / 품질",
            "prompt": "여러 모듈이 함께 동작하는 흐름을 검증하는 테스트.",
            "answer": "Integration Test",
            "displayAnswer": "통합 테스트[Integration Test]",
            "aliases": [],
            "example": "예: 로그인 플로우는 integration test가 더 적합하다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-33",
            "title": "회귀 오류",
            "section": "테스트 / 품질",
            "prompt": "수정 후에 기존 기능이 깨지는 문제나 그 현상 자체.",
            "answer": "Regression",
            "displayAnswer": "회귀 오류[Regression]",
            "aliases": [],
            "example": "예: 이번 수정 때문에 검색 기능에 regression이 생겼다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-34",
            "title": "스모크 테스트",
            "section": "테스트 / 품질",
            "prompt": "시스템이 최소한 실행 가능한지만 빠르게 확인하는 테스트.",
            "answer": "Smoke Test",
            "displayAnswer": "스모크 테스트[Smoke Test]",
            "aliases": [],
            "example": "예: 배포 직후 smoke test만이라도 꼭 돌리자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-35",
            "title": "새니티 체크",
            "section": "테스트 / 품질",
            "prompt": "상식적인 수준에서 큰 이상이 없는지 빠르게 점검하는 확인 작업.",
            "answer": "Sanity Check",
            "displayAnswer": "새니티 체크[Sanity Check]",
            "aliases": [],
            "example": "예: 머지 전에 라우팅만 sanity check 해도 사고를 줄일 수 있다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-36",
            "title": "플래키 테스트",
            "section": "테스트 / 품질",
            "prompt": "테스트가 환경이나 타이밍에 따라 들쭉날쭉하게 실패하는 상태.",
            "answer": "Flaky Test",
            "displayAnswer": "플래키 테스트[Flaky Test]",
            "aliases": [],
            "example": "예: 그 테스트는 flaky test라서 다시 돌리면 통과하기도 한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-37",
            "title": "진행 중 작업",
            "section": "협업 / 커뮤니케이션",
            "prompt": "아직 끝나지 않고 진행 중인 작업 상태.",
            "answer": "WIP",
            "displayAnswer": "진행 중 작업[WIP]",
            "aliases": [],
            "example": "예: 이 브랜치는 아직 WIP라서 리뷰 요청 전이다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-38",
            "title": "예상 완료 시간",
            "section": "협업 / 커뮤니케이션",
            "prompt": "예상 완료 시점이나 예상 소요 시간을 묻는 표현.",
            "answer": "ETA",
            "displayAnswer": "예상 완료 시간[ETA]",
            "aliases": [],
            "example": "예: 이 이슈 ETA를 오늘 안으로 공유해줄 수 있을까?",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-41",
            "title": "요약",
            "section": "협업 / 커뮤니케이션",
            "prompt": "긴 내용을 아주 짧게 요약해서 보여줄 때 붙이는 표시.",
            "answer": "TL;DR",
            "displayAnswer": "요약[TL;DR]",
            "aliases": [],
            "example": "예: TL;DR, 원인은 캐시 키 충돌이고 수정은 이미 끝났다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-42",
            "title": "핸드오프",
            "section": "협업 / 커뮤니케이션",
            "prompt": "작업이나 문서, 책임을 다른 사람이나 다음 단계로 넘기는 과정.",
            "answer": "Handoff",
            "displayAnswer": "핸드오프[Handoff]",
            "aliases": [],
            "example": "예: 디자인 handoff가 끝나야 개발 일정도 확정된다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-43",
            "title": "싱크업",
            "section": "협업 / 커뮤니케이션",
            "prompt": "서로 생각이나 방향을 맞추기 위해 짧게 회의하거나 조율하는 것.",
            "answer": "Sync Up",
            "displayAnswer": "싱크업[Sync Up / Align]",
            "aliases": [
              "Align"
            ],
            "example": "예: 이건 먼저 PM이랑 sync up 한 뒤에 진행하자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-44",
            "title": "레거시",
            "section": "개발 문화 / 실무 맥락",
            "prompt": "오래되어 유지보수가 어렵거나 구조가 낡은 기존 코드나 시스템.",
            "answer": "Legacy",
            "displayAnswer": "레거시[Legacy]",
            "aliases": [],
            "example": "예: 이 모듈은 legacy 코드라 건드릴 때 주의가 필요하다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-45",
            "title": "그린필드",
            "section": "개발 문화 / 실무 맥락",
            "prompt": "아무것도 없는 상태에서 새로 시작하는 프로젝트.",
            "answer": "Greenfield",
            "displayAnswer": "그린필드[Greenfield]",
            "aliases": [],
            "example": "예: 이번 서비스는 완전한 greenfield 프로젝트에 가깝다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-46",
            "title": "브라운필드",
            "section": "개발 문화 / 실무 맥락",
            "prompt": "이미 있는 시스템을 기반으로 개선하거나 확장하는 프로젝트.",
            "answer": "Brownfield",
            "displayAnswer": "브라운필드[Brownfield]",
            "aliases": [],
            "example": "예: 기존 ERP 위에 얹는 작업이라 brownfield 성격이 강하다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-47",
            "title": "기술 부채",
            "section": "개발 문화 / 실무 맥락",
            "prompt": "지금은 빠르게 만들었지만 나중에 비용으로 돌아올 구조적 문제.",
            "answer": "Tech Debt",
            "displayAnswer": "기술 부채[Tech Debt / Technical Debt]",
            "aliases": [
              "Technical Debt"
            ],
            "example": "예: 급하게 넣은 예외 처리 때문에 tech debt가 꽤 쌓였다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-48",
            "title": "스파이크",
            "section": "개발 문화 / 실무 맥락",
            "prompt": "짧은 시간 안에 기술 가능성을 검증하기 위해 만드는 실험용 작업.",
            "answer": "Spike",
            "displayAnswer": "스파이크[Spike]",
            "aliases": [],
            "example": "예: 본개발 전에 하루짜리 spike로 라이브러리를 검토했다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-49",
            "title": "개념 검증",
            "section": "개발 문화 / 실무 맥락",
            "prompt": "아이디어 가능성만 빠르게 확인하는 작은 검증용 결과물.",
            "answer": "POC",
            "displayAnswer": "개념 검증[POC / Proof of Concept]",
            "aliases": [
              "Proof of Concept"
            ],
            "example": "예: 고객 설득용으로 간단한 POC를 먼저 만들었다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-dev-term-50",
            "title": "도그푸딩",
            "section": "개발 문화 / 실무 맥락",
            "prompt": "자사 제품을 내부 팀이 직접 사용하면서 문제를 발견하고 개선하는 문화.",
            "answer": "Dogfooding",
            "displayAnswer": "도그푸딩[Dogfooding]",
            "aliases": [],
            "example": "예: 정식 출시 전에 내부 팀이 dogfooding부터 시작했다.",
            "relatedDrills": []
          },
          {
            "id": "dev-extra-degrade",
            "title": "성능 저하",
            "section": "품질 / 안정성",
            "prompt": "수정이나 부하 때문에 원래보다 성능이나 품질이 나빠지는 현상.",
            "answer": "Degrade",
            "displayAnswer": "Degrade",
            "aliases": [
              "Degradation"
            ],
            "example": "예: 캐시를 끄자 응답 속도가 눈에 띄게 degrade됐다.",
            "relatedDrills": []
          },
          {
            "id": "dev-extra-deprecate",
            "title": "사용 중단 예정",
            "section": "품질 / 안정성",
            "prompt": "아직 동작은 하지만 더 이상 사용을 권장하지 않고 제거가 예정된 상태.",
            "answer": "Deprecate",
            "displayAnswer": "Deprecate",
            "aliases": [
              "Deprecated"
            ],
            "example": "예: 이 API는 deprecated라서 새 코드에서는 쓰지 말자.",
            "relatedDrills": []
          },
          {
            "id": "dev-extra-full-stack",
            "title": "풀스택",
            "section": "역할 / 구조",
            "prompt": "프론트엔드, API, DB까지 전 영역을 다루는 개발 범위나 개발자.",
            "answer": "Full Stack",
            "displayAnswer": "Full Stack",
            "aliases": [],
            "example": "예: 이번 프로젝트는 혼자라서 full stack으로 개발했다.",
            "relatedDrills": []
          },
          {
            "id": "dev-extra-tech-stack",
            "title": "기술 스택",
            "section": "역할 / 구조",
            "prompt": "프로젝트에 사용하는 언어, 프레임워크, 인프라 기술의 조합.",
            "answer": "Tech Stack",
            "displayAnswer": "Tech Stack",
            "aliases": [
              "Stack"
            ],
            "example": "예: 우리 tech stack은 React, Node, Postgres다.",
            "relatedDrills": []
          },
          {
            "id": "dev-extra-staging",
            "title": "스테이징 환경",
            "section": "배포 / 환경",
            "prompt": "운영 배포 전에 실제와 같은 조건으로 검증하는 중간 환경.",
            "answer": "Staging",
            "displayAnswer": "Staging",
            "aliases": [],
            "example": "예: 먼저 staging에 배포해서 확인한 뒤 prod로 올리자.",
            "relatedDrills": []
          },
          {
            "id": "dev-extra-production",
            "title": "운영 환경",
            "section": "배포 / 환경",
            "prompt": "실제 사용자가 쓰는 서비스 환경. 줄여서 prod라고 부른다.",
            "answer": "Production",
            "displayAnswer": "Production",
            "aliases": [
              "prod"
            ],
            "example": "예: production 장애라서 최우선으로 대응해야 한다.",
            "relatedDrills": []
          },
          {
            "id": "dev-extra-static-hosting",
            "title": "정적 호스팅",
            "section": "배포 / 환경",
            "prompt": "빌드된 HTML·JS·CSS 파일만 올려 서비스하는 호스팅 방식. GitHub Pages가 대표적이다.",
            "answer": "Static Hosting",
            "displayAnswer": "Static Hosting",
            "aliases": [],
            "example": "예: 프론트만 있는 앱이라 GitHub Pages 같은 static hosting이면 충분하다.",
            "relatedDrills": []
          },
          {
            "id": "dev-basic-closure",
            "title": "클로저",
            "section": "프로그래밍 기초",
            "prompt": "함수가 선언될 때의 바깥 변수를 기억해 계속 쓰는 동작.",
            "answer": "Closure",
            "displayAnswer": "클로저[Closure]",
            "aliases": [],
            "example": "예: 클로저[Closure]로 카운터 값을 숨겼다.",
            "relatedDrills": []
          },
          {
            "id": "dev-basic-callback",
            "title": "콜백",
            "section": "프로그래밍 기초",
            "prompt": "다른 함수에 인자로 넘겨 나중에 호출되게 하는 함수.",
            "answer": "Callback",
            "displayAnswer": "콜백[Callback]",
            "aliases": [],
            "example": "예: 완료되면 콜백[Callback]을 호출한다.",
            "relatedDrills": []
          },
          {
            "id": "dev-basic-pure-function",
            "title": "순수 함수",
            "section": "프로그래밍 기초",
            "prompt": "입력이 같으면 결과가 같고 바깥 상태를 바꾸지 않는 함수.",
            "answer": "Pure Function",
            "displayAnswer": "순수 함수[Pure Function]",
            "aliases": [],
            "example": "예: 계산 로직은 순수 함수[Pure Function]로 빼서 테스트하자.",
            "relatedDrills": []
          },
          {
            "id": "dev-basic-side-effect",
            "title": "부수 효과",
            "section": "프로그래밍 기초",
            "prompt": "함수가 결과 반환 외에 바깥 상태나 외부 시스템을 바꾸는 일.",
            "answer": "Side Effect",
            "displayAnswer": "부수 효과[Side Effect]",
            "aliases": [],
            "example": "예: API 호출 같은 부수 효과[Side Effect]는 한곳에 모으자.",
            "relatedDrills": []
          },
          {
            "id": "dev-basic-immutable",
            "title": "불변",
            "section": "프로그래밍 기초",
            "prompt": "한 번 만든 값을 고치지 않고 새 값을 만들어 쓰는 성질.",
            "answer": "Immutable",
            "displayAnswer": "불변[Immutable]",
            "aliases": [],
            "example": "예: 상태는 불변[Immutable]으로 다뤄야 변경 감지가 쉽다.",
            "relatedDrills": []
          },
          {
            "id": "dev-basic-generic",
            "title": "제네릭",
            "section": "프로그래밍 기초",
            "prompt": "타입을 매개변수로 받아 여러 타입에 재사용하는 문법.",
            "answer": "Generic",
            "displayAnswer": "제네릭[Generic]",
            "aliases": [],
            "example": "예: 응답 타입은 제네릭[Generic]으로 받자.",
            "relatedDrills": []
          },
          {
            "id": "dev-basic-inheritance",
            "title": "상속",
            "section": "프로그래밍 기초",
            "prompt": "부모 클래스의 속성과 동작을 자식 클래스가 물려받는 것.",
            "answer": "Inheritance",
            "displayAnswer": "상속[Inheritance]",
            "aliases": [],
            "example": "예: 상속[Inheritance]보다 조합을 먼저 검토하자.",
            "relatedDrills": []
          },
          {
            "id": "dev-basic-polymorphism",
            "title": "다형성",
            "section": "프로그래밍 기초",
            "prompt": "같은 호출이 객체 종류에 따라 다르게 동작하는 성질.",
            "answer": "Polymorphism",
            "displayAnswer": "다형성[Polymorphism]",
            "aliases": [],
            "example": "예: 다형성[Polymorphism]으로 결제 수단별 분기를 없앴다.",
            "relatedDrills": []
          },
          {
            "id": "dev-concurrency-concurrency",
            "title": "동시성",
            "section": "동시성 / 메모리",
            "prompt": "여러 작업을 번갈아 또는 겹쳐 진행하도록 다루는 방식.",
            "answer": "Concurrency",
            "displayAnswer": "동시성[Concurrency]",
            "aliases": [],
            "example": "예: 요청이 몰리면 동시성[Concurrency] 문제가 드러난다.",
            "relatedDrills": []
          },
          {
            "id": "dev-concurrency-thread",
            "title": "스레드",
            "section": "동시성 / 메모리",
            "prompt": "한 프로세스 안에서 실행 흐름을 이루는 단위.",
            "answer": "Thread",
            "displayAnswer": "스레드[Thread]",
            "aliases": [],
            "example": "예: 메인 스레드[Thread]를 막으면 화면이 멈춘다.",
            "relatedDrills": []
          },
          {
            "id": "dev-concurrency-race-condition",
            "title": "경쟁 상태",
            "section": "동시성 / 메모리",
            "prompt": "실행 순서에 따라 결과가 달라지는 동시성 버그.",
            "answer": "Race Condition",
            "displayAnswer": "경쟁 상태[Race Condition]",
            "aliases": [],
            "example": "예: 늦게 온 응답이 덮어쓰는 경쟁 상태[Race Condition]가 있다.",
            "relatedDrills": []
          },
          {
            "id": "dev-concurrency-deadlock",
            "title": "교착 상태",
            "section": "동시성 / 메모리",
            "prompt": "서로가 가진 자원을 기다리며 영원히 멈추는 상태.",
            "answer": "Deadlock",
            "displayAnswer": "교착 상태[Deadlock]",
            "aliases": [],
            "example": "예: 락 순서가 달라 교착 상태[Deadlock]가 났다.",
            "relatedDrills": []
          },
          {
            "id": "dev-concurrency-memory-leak",
            "title": "메모리 누수",
            "section": "동시성 / 메모리",
            "prompt": "더 이상 안 쓰는 메모리가 해제되지 않고 쌓이는 문제.",
            "answer": "Memory Leak",
            "displayAnswer": "메모리 누수[Memory Leak]",
            "aliases": [],
            "example": "예: 리스너를 안 지워서 메모리 누수[Memory Leak]가 생겼다.",
            "relatedDrills": []
          },
          {
            "id": "dev-design-solid",
            "title": "솔리드 원칙",
            "section": "설계 원칙",
            "prompt": "객체지향 설계의 다섯 원칙을 묶어 부르는 이름.",
            "answer": "SOLID",
            "displayAnswer": "솔리드 원칙[SOLID]",
            "aliases": [],
            "example": "예: 이 클래스는 SOLID 원칙[SOLID] 중 단일 책임을 어긴다.",
            "relatedDrills": []
          },
          {
            "id": "dev-design-dry",
            "title": "중복 금지 원칙",
            "section": "설계 원칙",
            "prompt": "같은 지식을 여러 곳에 반복하지 말라는 원칙.",
            "answer": "DRY",
            "displayAnswer": "중복 금지 원칙[DRY]",
            "aliases": [],
            "example": "예: DRY[DRY]도 좋지만 성급한 추상화는 피하자.",
            "relatedDrills": []
          },
          {
            "id": "dev-design-soc",
            "title": "관심사 분리",
            "section": "설계 원칙",
            "prompt": "서로 다른 책임을 다른 모듈로 나누는 설계 원칙.",
            "answer": "Separation of Concerns",
            "displayAnswer": "관심사 분리[Separation of Concerns]",
            "aliases": [],
            "example": "예: 관심사 분리[Separation of Concerns]로 UI와 조회 로직을 나눴다.",
            "relatedDrills": []
          },
          {
            "id": "dev-design-cohesion",
            "title": "응집도",
            "section": "설계 원칙",
            "prompt": "한 모듈 안의 요소들이 같은 목적으로 묶인 정도.",
            "answer": "Cohesion",
            "displayAnswer": "응집도[Cohesion]",
            "aliases": [],
            "example": "예: 응집도[Cohesion]가 낮으니 기능별로 파일을 나누자.",
            "relatedDrills": []
          },
          {
            "id": "dev-design-singleton",
            "title": "싱글턴",
            "section": "설계 원칙",
            "prompt": "인스턴스를 하나만 만들어 공유하는 패턴.",
            "answer": "Singleton",
            "displayAnswer": "싱글턴[Singleton]",
            "aliases": [],
            "example": "예: DB 커넥션 풀은 싱글턴[Singleton]으로 둔다.",
            "relatedDrills": []
          },
          {
            "id": "dev-design-observer",
            "title": "옵저버",
            "section": "설계 원칙",
            "prompt": "상태가 바뀌면 구독자들에게 알려 주는 패턴.",
            "answer": "Observer",
            "displayAnswer": "옵저버[Observer]",
            "aliases": [],
            "example": "예: 이벤트 구독은 옵저버[Observer] 패턴이다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-pull-request",
            "title": "풀 리퀘스트",
            "section": "협업 / 품질",
            "prompt": "브랜치 변경을 리뷰받고 합쳐 달라고 올리는 요청.",
            "answer": "Pull Request",
            "displayAnswer": "풀 리퀘스트[Pull Request]",
            "aliases": [],
            "example": "예: 풀 리퀘스트[Pull Request]는 작게 나눠 올리자.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-code-review",
            "title": "코드 리뷰",
            "section": "협업 / 품질",
            "prompt": "머지 전에 동료가 변경 내용을 읽고 의견을 주는 과정.",
            "answer": "Code Review",
            "displayAnswer": "코드 리뷰[Code Review]",
            "aliases": [],
            "example": "예: 코드 리뷰[Code Review]에서 예외 처리 누락을 잡았다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-merge-conflict",
            "title": "머지 충돌",
            "section": "협업 / 품질",
            "prompt": "같은 곳을 다르게 고쳐 자동으로 합치지 못하는 상태.",
            "answer": "Merge Conflict",
            "displayAnswer": "머지 충돌[Merge Conflict]",
            "aliases": [],
            "example": "예: 머지 충돌[Merge Conflict]을 풀고 다시 푸시했다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-linter",
            "title": "린터",
            "section": "협업 / 품질",
            "prompt": "코드의 오류 가능성과 규칙 위반을 자동으로 잡는 도구.",
            "answer": "Linter",
            "displayAnswer": "린터[Linter]",
            "aliases": [],
            "example": "예: CI에서 린터[Linter]를 통과해야 머지된다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-semver",
            "title": "유의적 버전",
            "section": "협업 / 품질",
            "prompt": "MAJOR.MINOR.PATCH로 변경의 성격을 나타내는 버전 규칙.",
            "answer": "Semantic Versioning",
            "displayAnswer": "유의적 버전[Semantic Versioning]",
            "aliases": [],
            "example": "예: 유의적 버전[Semantic Versioning]상 깨지는 변경은 메이저를 올린다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-monorepo",
            "title": "모노레포",
            "section": "협업 / 품질",
            "prompt": "여러 프로젝트를 한 저장소에서 관리하는 방식.",
            "answer": "Monorepo",
            "displayAnswer": "모노레포[Monorepo]",
            "aliases": [],
            "example": "예: 공통 UI 때문에 모노레포[Monorepo]로 합쳤다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-tdd",
            "title": "테스트 주도 개발",
            "section": "협업 / 품질",
            "prompt": "실패하는 테스트를 먼저 쓰고 구현하는 개발 방식.",
            "answer": "TDD",
            "displayAnswer": "테스트 주도 개발[TDD]",
            "aliases": [],
            "example": "예: 계산 로직은 테스트 주도 개발[TDD]로 짰다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-e2e",
            "title": "종단 간 테스트",
            "section": "협업 / 품질",
            "prompt": "실제 사용자처럼 화면부터 서버까지 흐름 전체를 검증하는 테스트.",
            "answer": "E2E Test",
            "displayAnswer": "종단 간 테스트[E2E Test]",
            "aliases": [],
            "example": "예: 결제 흐름은 종단 간 테스트[E2E Test]로 지킨다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-edge-case",
            "title": "엣지 케이스",
            "section": "협업 / 품질",
            "prompt": "드물지만 경계에서 일어나는 입력이나 상황.",
            "answer": "Edge Case",
            "displayAnswer": "엣지 케이스[Edge Case]",
            "aliases": [],
            "example": "예: 빈 배열 같은 엣지 케이스[Edge Case]도 확인했나요?",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-bottleneck",
            "title": "병목",
            "section": "협업 / 품질",
            "prompt": "전체 처리 속도를 제한하는 가장 느린 지점.",
            "answer": "Bottleneck",
            "displayAnswer": "병목[Bottleneck]",
            "aliases": [],
            "example": "예: 병목[Bottleneck]은 이미지 변환 단계였다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-trade-off",
            "title": "트레이드오프",
            "section": "협업 / 품질",
            "prompt": "하나를 얻으려면 다른 하나를 내줘야 하는 관계.",
            "answer": "Trade-off",
            "displayAnswer": "트레이드오프[Trade-off]",
            "aliases": [],
            "example": "예: 캐시는 속도와 정합성의 트레이드오프[Trade-off]다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-latency",
            "title": "지연 시간",
            "section": "협업 / 품질",
            "prompt": "요청을 보내고 응답을 받기까지 걸리는 시간.",
            "answer": "Latency",
            "displayAnswer": "지연 시간[Latency]",
            "aliases": [],
            "example": "예: p95 지연 시간[Latency]이 1초를 넘었다.",
            "relatedDrills": []
          },
          {
            "id": "dev-collab-throughput",
            "title": "처리량",
            "section": "협업 / 품질",
            "prompt": "단위 시간에 처리하는 요청이나 데이터의 양.",
            "answer": "Throughput",
            "displayAnswer": "처리량[Throughput]",
            "aliases": [],
            "example": "예: 인스턴스를 늘려 처리량[Throughput]을 높였다.",
            "relatedDrills": []
          },
          {
            "id": "dev-ops-docker",
            "title": "도커",
            "section": "운영 / 신뢰성",
            "prompt": "앱과 실행 환경을 컨테이너로 묶어 실행하는 도구.",
            "answer": "Docker",
            "displayAnswer": "도커[Docker]",
            "aliases": [],
            "example": "예: 로컬 DB는 도커[Docker]로 띄우자.",
            "relatedDrills": []
          },
          {
            "id": "dev-ops-kubernetes",
            "title": "쿠버네티스",
            "section": "운영 / 신뢰성",
            "prompt": "여러 컨테이너의 배포와 확장, 복구를 자동화하는 플랫폼.",
            "answer": "Kubernetes",
            "displayAnswer": "쿠버네티스[Kubernetes]",
            "aliases": [],
            "example": "예: 서비스는 쿠버네티스[Kubernetes]에 배포된다.",
            "relatedDrills": []
          },
          {
            "id": "dev-ops-rollback",
            "title": "롤백",
            "section": "운영 / 신뢰성",
            "prompt": "문제가 생긴 배포나 변경을 이전 상태로 되돌리는 것.",
            "answer": "Rollback",
            "displayAnswer": "롤백[Rollback]",
            "aliases": [],
            "example": "예: 에러율이 올라 바로 롤백[Rollback]했다.",
            "relatedDrills": []
          },
          {
            "id": "dev-ops-hotfix",
            "title": "핫픽스",
            "section": "운영 / 신뢰성",
            "prompt": "운영 장애를 막기 위해 급히 내보내는 수정.",
            "answer": "Hotfix",
            "displayAnswer": "핫픽스[Hotfix]",
            "aliases": [],
            "example": "예: 결제 오류는 핫픽스[Hotfix]로 먼저 막았다.",
            "relatedDrills": []
          },
          {
            "id": "dev-ops-env-var",
            "title": "환경 변수",
            "section": "운영 / 신뢰성",
            "prompt": "코드 밖에서 설정값을 넘기는 변수.",
            "answer": "Environment Variable",
            "displayAnswer": "환경 변수[Environment Variable]",
            "aliases": [],
            "example": "예: API 키는 환경 변수[Environment Variable]로 뺀다.",
            "relatedDrills": []
          },
          {
            "id": "dev-ops-monitoring",
            "title": "모니터링",
            "section": "운영 / 신뢰성",
            "prompt": "서비스 상태와 지표를 지켜보고 이상을 감지하는 일.",
            "answer": "Monitoring",
            "displayAnswer": "모니터링[Monitoring]",
            "aliases": [],
            "example": "예: 모니터링[Monitoring] 알림이 먼저 울렸다.",
            "relatedDrills": []
          },
          {
            "id": "dev-ops-sla",
            "title": "서비스 수준 협약",
            "section": "운영 / 신뢰성",
            "prompt": "가용성 같은 서비스 품질을 고객과 약속한 기준.",
            "answer": "SLA",
            "displayAnswer": "서비스 수준 협약[SLA]",
            "aliases": [],
            "example": "예: 서비스 수준 협약[SLA]은 가용성 99.9%다.",
            "relatedDrills": []
          },
          {
            "id": "dev-ops-health-check",
            "title": "헬스 체크",
            "section": "운영 / 신뢰성",
            "prompt": "서버가 요청을 받을 수 있는지 주기적으로 확인하는 것.",
            "answer": "Health Check",
            "displayAnswer": "헬스 체크[Health Check]",
            "aliases": [],
            "example": "예: 헬스 체크[Health Check]에 실패한 인스턴스는 빠진다.",
            "relatedDrills": []
          },
          {
            "id": "dev-ops-timeout",
            "title": "타임아웃",
            "section": "운영 / 신뢰성",
            "prompt": "정해진 시간 안에 응답이 없으면 실패로 처리하는 제한.",
            "answer": "Timeout",
            "displayAnswer": "타임아웃[Timeout]",
            "aliases": [],
            "example": "예: 외부 API 호출에는 타임아웃[Timeout]을 꼭 건다.",
            "relatedDrills": []
          },
          {
            "id": "dev-ops-retry",
            "title": "재시도",
            "section": "운영 / 신뢰성",
            "prompt": "일시적으로 실패한 작업을 다시 시도하는 것.",
            "answer": "Retry",
            "displayAnswer": "재시도[Retry]",
            "aliases": [],
            "example": "예: 멱등한 요청만 재시도[Retry]한다.",
            "relatedDrills": []
          },
          {
            "id": "dev-spring-bean",
            "title": "스프링 빈",
            "section": "Spring / 빌드",
            "prompt": "스프링 컨테이너가 만들고 관리하는 객체.",
            "answer": "Spring Bean",
            "displayAnswer": "스프링 빈[Spring Bean]",
            "aliases": [],
            "example": "예: 서비스 클래스는 스프링 빈[Spring Bean]으로 등록된다.",
            "relatedDrills": []
          },
          {
            "id": "dev-spring-ioc",
            "title": "IoC 컨테이너",
            "section": "Spring / 빌드",
            "prompt": "객체 생성과 연결을 대신 맡아 주는 스프링의 핵심.",
            "answer": "IoC Container",
            "displayAnswer": "IoC 컨테이너[IoC Container]",
            "aliases": [],
            "example": "예: IoC 컨테이너[IoC Container]가 의존성을 주입해 준다.",
            "relatedDrills": []
          },
          {
            "id": "dev-spring-aop",
            "title": "관점 지향 프로그래밍",
            "section": "Spring / 빌드",
            "prompt": "트랜잭션·로깅처럼 여러 곳에 걸친 기능을 분리하는 기법.",
            "answer": "AOP",
            "displayAnswer": "관점 지향 프로그래밍[AOP]",
            "aliases": [],
            "example": "예: @Transactional도 AOP[AOP]로 동작한다.",
            "relatedDrills": []
          },
          {
            "id": "dev-spring-jpa",
            "title": "JPA",
            "section": "Spring / 빌드",
            "prompt": "자바 객체와 DB 테이블을 연결하는 표준 ORM 명세.",
            "answer": "JPA",
            "displayAnswer": "JPA[JPA]",
            "aliases": [],
            "example": "예: JPA[JPA]의 구현체로 보통 Hibernate를 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "dev-spring-persistence-context",
            "title": "영속성 컨텍스트",
            "section": "Spring / 빌드",
            "prompt": "JPA가 조회한 엔티티를 트랜잭션 동안 관리하는 공간. 변경 감지의 기반.",
            "answer": "Persistence Context",
            "displayAnswer": "영속성 컨텍스트[Persistence Context]",
            "aliases": [],
            "example": "예: 영속성 컨텍스트[Persistence Context]에 있는 엔티티는 변경이 자동 반영된다.",
            "relatedDrills": []
          },
          {
            "id": "dev-spring-fetch-type",
            "title": "지연 조회",
            "section": "Spring / 빌드",
            "prompt": "연관 엔티티를 실제로 쓰는 시점에 조회하는 JPA 전략. 프론트의 Lazy Loading과 구분.",
            "answer": "FetchType.LAZY",
            "displayAnswer": "지연 조회[FetchType.LAZY]",
            "aliases": [],
            "example": "예: 지연 조회[FetchType.LAZY]를 반복문에서 건드리면 N+1 문제가 난다.",
            "relatedDrills": []
          },
          {
            "id": "dev-spring-build-tool",
            "title": "빌드 도구",
            "section": "Spring / 빌드",
            "prompt": "의존성 관리, 컴파일, 테스트, 패키징을 자동화하는 도구.",
            "answer": "Build Tool",
            "displayAnswer": "빌드 도구[Build Tool]",
            "aliases": [],
            "example": "예: Gradle은 자바 진영의 대표적인 빌드 도구[Build Tool]다.",
            "relatedDrills": []
          },
          {
            "id": "dev-spring-gradle-wrapper",
            "title": "그래들 래퍼",
            "section": "Spring / 빌드",
            "prompt": "프로젝트에 고정된 버전의 Gradle을 내려받아 실행하는 스크립트.",
            "answer": "Gradle Wrapper",
            "displayAnswer": "그래들 래퍼[Gradle Wrapper]",
            "aliases": [],
            "example": "예: CI에서도 그래들 래퍼[Gradle Wrapper]로 같은 버전을 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-cluster",
            "title": "클러스터",
            "section": "쿠버네티스",
            "prompt": "여러 서버를 묶어 하나처럼 쓰는 쿠버네티스 전체.",
            "answer": "Cluster",
            "displayAnswer": "클러스터[Cluster]",
            "aliases": [],
            "example": "예: 개발용과 운영용 클러스터[Cluster]가 따로 있다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-node",
            "title": "노드",
            "section": "쿠버네티스",
            "prompt": "클러스터를 이루는 서버 한 대. 파드가 이 위에서 돈다.",
            "answer": "Node",
            "displayAnswer": "노드[Node]",
            "aliases": [],
            "example": "예: 노드[Node]에 남은 메모리가 없어 파드가 뜨지 못했다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-pod",
            "title": "파드",
            "section": "쿠버네티스",
            "prompt": "컨테이너를 담아 실행하는 쿠버네티스의 가장 작은 단위.",
            "answer": "Pod",
            "displayAnswer": "파드[Pod]",
            "aliases": [],
            "example": "예: 주문 서버 파드[Pod] 하나가 계속 재시작된다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-deployment",
            "title": "디플로이먼트",
            "section": "쿠버네티스",
            "prompt": "파드를 몇 개, 어떤 버전으로 띄울지 적어 두면 그대로 유지하는 쿠버네티스 설정.",
            "answer": "Deployment",
            "displayAnswer": "디플로이먼트[Deployment]",
            "aliases": [],
            "example": "예: 디플로이먼트[Deployment]의 이미지 버전만 바꿔 배포했다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-service",
            "title": "쿠버네티스 서비스",
            "section": "쿠버네티스",
            "prompt": "바뀌는 파드들 앞에 두는 고정 이름. 요청을 파드에 나눠 준다.",
            "answer": "Service",
            "displayAnswer": "쿠버네티스 서비스[Service]",
            "aliases": [],
            "example": "예: 다른 앱은 파드 IP가 아니라 서비스[Service] 이름으로 부른다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-ingress",
            "title": "인그레스",
            "section": "쿠버네티스",
            "prompt": "클러스터 밖에서 온 요청을 도메인과 경로에 따라 서비스로 보내는 입구.",
            "answer": "Ingress",
            "displayAnswer": "인그레스[Ingress]",
            "aliases": [],
            "example": "예: 인그레스[Ingress]에 /api 경로를 추가했다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-configmap",
            "title": "컨피그맵",
            "section": "쿠버네티스",
            "prompt": "비밀이 아닌 설정값을 앱과 따로 담아 두는 쿠버네티스 자원.",
            "answer": "ConfigMap",
            "displayAnswer": "컨피그맵[ConfigMap]",
            "aliases": [],
            "example": "예: 로그 레벨은 컨피그맵[ConfigMap]에서 바꾼다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-secret",
            "title": "시크릿",
            "section": "쿠버네티스",
            "prompt": "비밀번호나 키를 담는 쿠버네티스 자원. 값은 base64로 적을 뿐 암호화한 것이 아니다.",
            "answer": "Secret",
            "displayAnswer": "시크릿[Secret]",
            "aliases": [],
            "example": "예: DB 비밀번호는 시크릿[Secret]에서 읽어 온다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-namespace",
            "title": "네임스페이스",
            "section": "쿠버네티스",
            "prompt": "클러스터 안을 팀이나 용도별로 나눈 칸.",
            "answer": "Namespace",
            "displayAnswer": "네임스페이스[Namespace]",
            "aliases": [],
            "example": "예: 네임스페이스[Namespace]를 안 적어서 빈 목록이 나왔다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-replica",
            "title": "레플리카",
            "section": "쿠버네티스",
            "prompt": "똑같이 띄워 둔 파드 하나하나. 개수를 늘려 요청을 나눠 받는다.",
            "answer": "Replica",
            "displayAnswer": "레플리카[Replica]",
            "aliases": [],
            "example": "예: 행사 전에 레플리카[Replica]를 3개에서 5개로 늘렸다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-rolling-update",
            "title": "롤링 업데이트",
            "section": "쿠버네티스",
            "prompt": "새 버전을 조금씩 띄우고 옛 버전을 내려, 멈추지 않고 교체하는 배포 방식.",
            "answer": "Rolling Update",
            "displayAnswer": "롤링 업데이트[Rolling Update]",
            "aliases": [],
            "example": "예: 롤링 업데이트[Rolling Update] 중에는 두 버전이 함께 돈다.",
            "relatedDrills": []
          },
          {
            "id": "dev-k8s-helm",
            "title": "헬름",
            "section": "쿠버네티스",
            "prompt": "쿠버네티스 YAML 묶음에 값을 끼워 설치하고 버전을 관리하는 도구.",
            "answer": "Helm",
            "displayAnswer": "헬름[Helm]",
            "aliases": [],
            "example": "예: 모니터링 도구는 헬름[Helm]으로 설치했다.",
            "relatedDrills": []
          }
        ]
      }
    ]
  },
  {
    "id": "terms-frontend",
    "label": "프론트엔드",
    "folderName": "frontend",
    "lessons": [
      {
        "id": "knowledge-terms-frontend",
        "title": "프론트엔드 개발 어휘",
        "fileName": "frontend-terms.yaml",
        "sourcePath": "assets/raw/knowledge/terms/frontend-terms.yaml",
        "parts": [
          {
            "id": "web-convention",
            "title": "컨벤션",
            "section": "네이밍 컨벤션",
            "prompt": "코드·문서·스타일에서 팀이나 업계가 공통으로 쓰는 이름 규칙과 약속된 표현.",
            "answer": "Convention",
            "displayAnswer": "Convention",
            "aliases": [],
            "example": "예: 클래스 이름을 마음대로 짓지 말고 팀 convention을 따르자.",
            "relatedDrills": []
          },
          {
            "id": "web-semantic-html",
            "title": "시맨틱 HTML",
            "section": "네이밍 컨벤션",
            "prompt": "header, nav, main, section, article, footer처럼 의미에 맞는 HTML 태그로 구조를 표현하는 방식.",
            "answer": "Semantic HTML",
            "displayAnswer": "Semantic HTML",
            "aliases": [
              "Semantic Tags"
            ],
            "example": "예: div만 쓰지 말고 semantic HTML로 구역을 나눠 보자.",
            "relatedDrills": []
          },
          {
            "id": "web-bem",
            "title": "BEM",
            "section": "네이밍 컨벤션",
            "prompt": "Block__Element--Modifier 형태로 CSS 클래스 이름을 짓는 네이밍 패턴.",
            "answer": "BEM",
            "displayAnswer": "BEM",
            "aliases": [
              "Block Element Modifier"
            ],
            "example": "예: card__title--large처럼 BEM으로 상태를 표현한다.",
            "relatedDrills": []
          },
          {
            "id": "web-container",
            "title": "컨테이너",
            "section": "네이밍 컨벤션",
            "prompt": "콘텐츠 폭을 가운데로 제한하는 레이아웃용 래퍼. CSS 클래스명으로도 자주 쓴다.",
            "answer": "Container",
            "displayAnswer": "Container",
            "aliases": [],
            "example": "예: 본문은 max-width가 있는 container 안에 넣자.",
            "relatedDrills": []
          },
          {
            "id": "web-wrapper",
            "title": "래퍼",
            "section": "네이밍 컨벤션",
            "prompt": "여러 요소를 묶어 배치·스타일을 주기 위한 바깥 감싸개. container와 비슷하게 쓰이지만 더 일반적이다.",
            "answer": "Wrapper",
            "displayAnswer": "Wrapper",
            "aliases": [],
            "example": "예: 카드들을 한 덩어리로 묶을 때 wrapper를 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-layout-classes",
            "title": "레이아웃 클래스",
            "section": "네이밍 컨벤션",
            "prompt": "row, col, grid, flex, gap처럼 배치·반응형을 나타내는 흔한 클래스·유틸 이름.",
            "answer": "Layout Classes",
            "displayAnswer": "Layout Classes",
            "aliases": [
              "Utility Classes"
            ],
            "example": "예: flex와 gap으로 카드 간격을 맞추는 layout classes를 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "web-state-class",
            "title": "상태 클래스",
            "section": "네이밍 컨벤션",
            "prompt": "is-active, is-hidden, disabled, error, success처럼 UI 상태를 나타내는 클래스·속성 이름.",
            "answer": "State Class",
            "displayAnswer": "State Class",
            "aliases": [
              "is-active"
            ],
            "example": "예: 열린 탭에 is-active state class를 붙인다.",
            "relatedDrills": []
          },
          {
            "id": "web-boolean-naming",
            "title": "불리언 네이밍",
            "section": "네이밍 컨벤션",
            "prompt": "isOpen, hasError, canSubmit처럼 true/false 변수에 is·has·can 접두를 쓰는 이름 규칙.",
            "answer": "Boolean Naming",
            "displayAnswer": "Boolean Naming",
            "aliases": [],
            "example": "예: open 대신 isOpen처럼 boolean naming을 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "web-handler-naming",
            "title": "핸들러 네이밍",
            "section": "네이밍 컨벤션",
            "prompt": "handleClick, onSubmit, fetchData, renderItem처럼 이벤트·데이터·렌더 함수에 쓰는 관례적 이름.",
            "answer": "Handler Naming",
            "displayAnswer": "Handler Naming",
            "aliases": [
              "Event Handler Naming"
            ],
            "example": "예: 클릭 처리는 handleClick으로 handler naming을 맞춘다.",
            "relatedDrills": []
          },
          {
            "id": "web-react-file-convention",
            "title": "React 파일 컨벤션",
            "section": "네이밍 컨벤션",
            "prompt": "components/Button.tsx, hooks/useFetch.ts처럼 폴더·파일·훅 이름(use*)을 역할에 맞게 나누는 규칙.",
            "answer": "React File Convention",
            "displayAnswer": "React File Convention",
            "aliases": [],
            "example": "예: 커스텀 훅은 hooks/에 use로 시작하는 React file convention을 따른다.",
            "relatedDrills": []
          },
          {
            "id": "web-server-state",
            "title": "서버 상태",
            "section": "프론트 아키텍처",
            "prompt": "API에서 가져와 캐시·동기화하는 원격 데이터 상태. 목록·상세·권한 정보가 해당한다.",
            "answer": "Server State",
            "displayAnswer": "서버 상태[Server State]",
            "aliases": [],
            "example": "예: 주문 목록은 Server State라서 캐시 무효화로 갱신한다.",
            "relatedDrills": []
          },
          {
            "id": "web-client-state",
            "title": "클라이언트 상태",
            "section": "프론트 아키텍처",
            "prompt": "모달 열림·탭 선택·입력 초안처럼 브라우저 UI에만 존재하는 로컬 상태.",
            "answer": "Client State",
            "displayAnswer": "클라이언트 상태[Client State]",
            "aliases": [],
            "example": "예: isOpen 같은 모달 플래그는 Client State로 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-container-presentational",
            "title": "컨테이너 프레젠테이셔널 패턴",
            "section": "프론트 아키텍처",
            "prompt": "데이터·로직은 Container, 표시만 Presentational로 나누는 컴포넌트 분리 패턴.",
            "answer": "Container Presentational",
            "displayAnswer": "컨테이너/프레젠테이셔널[Container Presentational]",
            "aliases": [
              "Container/Presentational",
              "Smart Dumb Components"
            ],
            "example": "예: fetch는 Container에, 카드 마크업은 Presentational에 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-code-splitting",
            "title": "코드 분할",
            "section": "프론트 아키텍처",
            "prompt": "번들을 여러 조각으로 나눠 필요한 시점에만 내려받게 하는 최적화 기법.",
            "answer": "Code Splitting",
            "displayAnswer": "코드 분할[Code Splitting]",
            "aliases": [],
            "example": "예: 관리자 라우트는 Code Splitting으로 첫 로드에서 뺀다.",
            "relatedDrills": []
          },
          {
            "id": "web-lazy-loading",
            "title": "지연 로딩",
            "section": "프론트 아키텍처",
            "prompt": "컴포넌트·이미지·라우트를 당장 쓰지 않을 때 나중에 불러오는 기법.",
            "answer": "Lazy Loading",
            "displayAnswer": "지연 로딩[Lazy Loading]",
            "aliases": [],
            "example": "예: 아래쪽 차트는 Lazy Loading으로 뷰포트 진입 시 로드한다.",
            "relatedDrills": []
          },
          {
            "id": "web-virtualization",
            "title": "가상화",
            "section": "프론트 아키텍처",
            "prompt": "긴 목록에서 보이는 행만 DOM에 그려 스크롤 성능을 유지하는 기법.",
            "answer": "Virtualization",
            "displayAnswer": "가상화[Virtualization]",
            "aliases": [
              "Windowing",
              "Virtual List"
            ],
            "example": "예: 수천 행 테이블은 Virtualization으로 렌더 비용을 줄인다.",
            "relatedDrills": []
          },
          {
            "id": "dev-extra-headless-ui",
            "title": "헤드리스 UI",
            "section": "프론트 라이브러리",
            "prompt": "동작과 접근성 로직만 제공하고 스타일은 사용자가 입히는 UI 라이브러리 방식.",
            "answer": "Headless UI",
            "displayAnswer": "Headless UI",
            "aliases": [],
            "example": "예: 디자인 자유도가 필요해서 headless UI 컴포넌트를 골랐다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__콘텐츠를-headless로-둘까",
                "title": "콘텐츠를 Headless로 둘까"
              }
            ]
          },
          {
            "id": "fe-spa",
            "title": "SPA",
            "section": "렌더링",
            "prompt": "한 번 받은 앱 셸에서 페이지 전환을 클라이언트 라우팅으로 처리하는 단일 페이지 애플리케이션.",
            "answer": "SPA",
            "displayAnswer": "SPA",
            "aliases": [
              "Single Page Application"
            ],
            "example": "예: 관리자 콘솔은 SPA[SPA]로 화면 전환을 부드럽게 한다.",
            "relatedDrills": []
          },
          {
            "id": "fe-ssr",
            "title": "SSR",
            "section": "렌더링",
            "prompt": "서버가 HTML을 만들어 내려보내, 첫 화면과 SEO에 유리한 렌더링 방식.",
            "answer": "SSR",
            "displayAnswer": "SSR",
            "aliases": [
              "Server-Side Rendering"
            ],
            "example": "예: 마케팅 랜딩은 SSR[Server-Side Rendering]로 첫 페인트와 검색 노출을 챙긴다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__상품-상세를-어디서-그릴까",
                "title": "상품 상세를 어디서 그릴까"
              }
            ]
          },
          {
            "id": "fe-csr",
            "title": "클라이언트 사이드 렌더링",
            "section": "렌더링 / 컴포넌트",
            "prompt": "브라우저가 자바스크립트를 실행해 화면을 그리는 방식.",
            "answer": "CSR",
            "displayAnswer": "클라이언트 사이드 렌더링[CSR]",
            "aliases": [],
            "example": "예: 관리자 화면은 클라이언트 사이드 렌더링[CSR]으로 충분하다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__상품-상세를-어디서-그릴까",
                "title": "상품 상세를 어디서 그릴까"
              }
            ]
          },
          {
            "id": "fe-ssg",
            "title": "정적 사이트 생성",
            "section": "렌더링 / 컴포넌트",
            "prompt": "빌드할 때 페이지를 미리 HTML로 만들어 두는 방식.",
            "answer": "SSG",
            "displayAnswer": "정적 사이트 생성[SSG]",
            "aliases": [],
            "example": "예: 문서 사이트는 정적 사이트 생성[SSG]으로 배포한다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__상품-상세를-어디서-그릴까",
                "title": "상품 상세를 어디서 그릴까"
              }
            ]
          },
          {
            "id": "fe-hydration",
            "title": "하이드레이션",
            "section": "렌더링 / 컴포넌트",
            "prompt": "서버가 보낸 HTML에 이벤트와 상태를 연결하는 과정.",
            "answer": "Hydration",
            "displayAnswer": "하이드레이션[Hydration]",
            "aliases": [],
            "example": "예: 서버와 값이 달라 하이드레이션[Hydration] 경고가 났다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__상품-상세를-어디서-그릴까",
                "title": "상품 상세를 어디서 그릴까"
              }
            ]
          },
          {
            "id": "fe-component",
            "title": "컴포넌트",
            "section": "렌더링 / 컴포넌트",
            "prompt": "화면을 이루는 재사용 가능한 UI 단위.",
            "answer": "Component",
            "displayAnswer": "컴포넌트[Component]",
            "aliases": [],
            "example": "예: 버튼을 공통 컴포넌트[Component]로 뺐다.",
            "relatedDrills": []
          },
          {
            "id": "fe-props",
            "title": "프롭스",
            "section": "렌더링 / 컴포넌트",
            "prompt": "부모 컴포넌트가 자식에게 넘기는 값.",
            "answer": "Props",
            "displayAnswer": "프롭스[Props]",
            "aliases": [],
            "example": "예: 프롭스[Props]가 너무 많으면 컴포넌트를 나누자.",
            "relatedDrills": []
          },
          {
            "id": "fe-hook",
            "title": "훅",
            "section": "렌더링 / 컴포넌트",
            "prompt": "함수 컴포넌트에서 상태와 생명주기 기능을 쓰게 하는 함수.",
            "answer": "Hook",
            "displayAnswer": "훅[Hook]",
            "aliases": [],
            "example": "예: 조회 로직은 커스텀 훅[Hook]으로 뺐다.",
            "relatedDrills": []
          },
          {
            "id": "fe-prop-drilling",
            "title": "프롭 드릴링",
            "section": "렌더링 / 컴포넌트",
            "prompt": "값을 쓰지 않는 중간 컴포넌트까지 거쳐 계속 넘기는 일.",
            "answer": "Prop Drilling",
            "displayAnswer": "프롭 드릴링[Prop Drilling]",
            "aliases": [],
            "example": "예: 프롭 드릴링[Prop Drilling]이 깊어 컨텍스트로 바꿨다.",
            "relatedDrills": []
          },
          {
            "id": "fe-memoization",
            "title": "메모이제이션",
            "section": "렌더링 / 컴포넌트",
            "prompt": "계산 결과를 기억해 같은 입력에 다시 계산하지 않는 기법.",
            "answer": "Memoization",
            "displayAnswer": "메모이제이션[Memoization]",
            "aliases": [],
            "example": "예: 무거운 목록 계산은 메모이제이션[Memoization]을 쓰자.",
            "relatedDrills": []
          },
          {
            "id": "fe-optimistic-update",
            "title": "낙관적 업데이트",
            "section": "렌더링 / 컴포넌트",
            "prompt": "서버 응답 전에 성공을 가정해 화면을 먼저 바꾸는 방식.",
            "answer": "Optimistic Update",
            "displayAnswer": "낙관적 업데이트[Optimistic Update]",
            "aliases": [],
            "example": "예: 좋아요는 낙관적 업데이트[Optimistic Update]로 처리한다.",
            "relatedDrills": []
          },
          {
            "id": "fe-tree-shaking",
            "title": "트리 셰이킹",
            "section": "렌더링 / 컴포넌트",
            "prompt": "번들에서 쓰지 않는 코드를 제거하는 최적화.",
            "answer": "Tree Shaking",
            "displayAnswer": "트리 셰이킹[Tree Shaking]",
            "aliases": [],
            "example": "예: 트리 셰이킹[Tree Shaking]이 되도록 ESM으로 가져오자.",
            "relatedDrills": []
          },
          {
            "id": "fe-polyfill",
            "title": "폴리필",
            "section": "렌더링 / 컴포넌트",
            "prompt": "구형 브라우저에 없는 기능을 코드로 채워 주는 것.",
            "answer": "Polyfill",
            "displayAnswer": "폴리필[Polyfill]",
            "aliases": [],
            "example": "예: 구형 브라우저용 폴리필[Polyfill]을 넣었다.",
            "relatedDrills": []
          },
          {
            "id": "fe-accessibility",
            "title": "접근성",
            "section": "렌더링 / 컴포넌트",
            "prompt": "장애가 있어도 누구나 쓸 수 있게 만드는 품질.",
            "answer": "Accessibility",
            "displayAnswer": "접근성[Accessibility]",
            "aliases": [],
            "example": "예: 모달은 접근성[Accessibility]상 포커스 이동이 필요하다.",
            "relatedDrills": []
          },
          {
            "id": "fe-responsive",
            "title": "반응형",
            "section": "렌더링 / 컴포넌트",
            "prompt": "화면 크기에 맞춰 레이아웃이 바뀌는 설계.",
            "answer": "Responsive",
            "displayAnswer": "반응형[Responsive]",
            "aliases": [],
            "example": "예: 표는 반응형[Responsive]에서 카드로 바뀐다.",
            "relatedDrills": []
          }
        ]
      }
    ]
  },
  {
    "id": "terms-web",
    "label": "웹 UX·UI",
    "folderName": "web",
    "lessons": [
      {
        "id": "rule-dev-terms-readme-terms-web",
        "title": "웹 UX·UI 어휘",
        "fileName": "web-terms.yaml",
        "sourcePath": "assets/raw/knowledge/terms/web-terms.yaml",
        "parts": [
          {
            "id": "rule-dev-terms-readme-terms-web-term-2",
            "title": "히어로 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "페이지 최상단에 크게 배치되는 대표 소개 영역.",
            "answer": "Hero Sections",
            "displayAnswer": "히어로 섹션[Hero Sections]",
            "aliases": [],
            "example": "예: 첫 화면은 히어로 섹션[Hero Sections]에서 메시지를 강하게 보여줘야 한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-3",
            "title": "기능 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "제품이나 서비스의 핵심 기능[feature]을 나열하는 섹션.",
            "answer": "Feature Sections",
            "displayAnswer": "기능 섹션[Feature Sections]",
            "aliases": [],
            "example": "예: 제품의 장점은 기능 섹션[Feature Sections]에서 카드 형태로 정리한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-4",
            "title": "행동 유도 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "사용자에게 가입, 구매, 다운로드 같은 행동[action]을 유도하는 섹션.",
            "answer": "CTA Sections",
            "displayAnswer": "행동 유도 섹션[CTA Sections]",
            "aliases": [],
            "example": "예: 가격표 아래에 행동 유도 섹션[CTA Sections]을 한 번 더 넣자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-16",
            "title": "자주 묻는 질문 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "자주 묻는 질문과 답변을 모아 둔 섹션.",
            "answer": "FAQs",
            "displayAnswer": "자주 묻는 질문 섹션[FAQs]",
            "aliases": [],
            "example": "예: 문의가 많은 서비스라면 자주 묻는 질문 섹션[FAQs]이 꼭 필요하다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-17",
            "title": "푸터",
            "section": "페이지 / 섹션 명칭",
            "prompt": "페이지 맨 아래에 회사 정보, 링크, 저작권 등을 넣는 하단 영역.",
            "answer": "Footers",
            "displayAnswer": "푸터[Footers]",
            "aliases": [],
            "example": "예: 푸터[Footers]에는 개인정보처리방침 링크를 넣어야 한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-19",
            "title": "헤더",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "상단 네비게이션 컴포넌트 자체를 가리키는 이름.",
            "answer": "Headers",
            "displayAnswer": "헤더[Headers]",
            "aliases": [],
            "example": "예: 모바일에서는 헤더[Headers]를 더 단순하게 만드는 편이다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-20",
            "title": "플라이아웃 메뉴",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "호버나 클릭 시 옆이나 아래로 펼쳐지는 확장 메뉴.",
            "answer": "Flyout Menus",
            "displayAnswer": "플라이아웃 메뉴[Flyout Menus]",
            "aliases": [],
            "example": "예: 카테고리 목록은 플라이아웃 메뉴[Flyout Menus]로 처리할 수 있다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-21",
            "title": "배너",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "공지, 할인, 이벤트 같은 메시지를 띠 형태로 보여주는 UI.",
            "answer": "Banners",
            "displayAnswer": "배너[Banners]",
            "aliases": [],
            "example": "예: 이벤트 안내는 상단 배너[Banners] 한 줄로 처리하자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-23",
            "title": "404 페이지",
            "section": "전체 페이지 명칭",
            "prompt": "페이지를 찾지 못했을 때 보여주는 오류 안내 페이지.",
            "answer": "404 Pages",
            "displayAnswer": "404 페이지[404 Pages]",
            "aliases": [],
            "example": "예: 잘 만든 404 페이지[404 Pages]는 이탈을 줄이는 데 도움이 된다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-25",
            "title": "랜딩 페이지",
            "section": "전체 페이지 명칭",
            "prompt": "제품 소개와 전환[conversion] 유도에 집중한 단일 목적 페이지.",
            "answer": "Landing Pages",
            "displayAnswer": "랜딩 페이지[Landing Pages]",
            "aliases": [],
            "example": "예: 광고 유입은 보통 전용 랜딩 페이지[Landing Pages]로 받는다.",
            "relatedDrills": []
          },
          {
            "id": "web-extra-toast",
            "title": "토스트",
            "section": "오버레이 / 알림",
            "prompt": "화면 상단이나 하단에서 잠깐 나타났다 사라지는 가벼운 알림창. \"저장되었습니다\" 같은 상태 변화를 알린다.",
            "answer": "Toast",
            "displayAnswer": "Toast",
            "aliases": [
              "Snackbar",
              "Notifications"
            ],
            "example": "예: 장바구니에 담기면 toast로 짧게 알려주자.",
            "relatedDrills": []
          },
          {
            "id": "web-extra-drawer",
            "title": "드로어",
            "section": "오버레이 / 알림",
            "prompt": "화면 옆에서 서랍처럼 밀려 나오는 패널. 모바일 메뉴나 상세 설정에 자주 쓴다.",
            "answer": "Drawer",
            "displayAnswer": "Drawer",
            "aliases": [
              "Drawers"
            ],
            "example": "예: 모바일에서는 네비게이션을 drawer로 접어 두자.",
            "relatedDrills": []
          },
          {
            "id": "web-extra-modal",
            "title": "모달",
            "section": "오버레이 / 알림",
            "prompt": "화면 위에 떠서 사용자의 응답을 요구하는 대화 상자. 닫기 전에는 뒤 화면을 조작할 수 없다.",
            "answer": "Modal Dialog",
            "displayAnswer": "Modal Dialog",
            "aliases": [
              "Modal",
              "Dialog",
              "Modal Dialogs"
            ],
            "example": "예: 삭제 확인은 modal dialog로 한 번 더 물어보자.",
            "relatedDrills": []
          },
          {
            "id": "web-sidebar",
            "title": "사이드바",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "화면 옆쪽에 두는 보조 네비게이션이나 패널 영역.",
            "answer": "Sidebar",
            "displayAnswer": "Sidebar",
            "aliases": [
              "Sidebar Navigation"
            ],
            "example": "예: 설정 메뉴는 sidebar에 모아 두자.",
            "relatedDrills": []
          },
          {
            "id": "web-dashboard",
            "title": "대시보드",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "지표·목록·요약 카드를 한눈에 보는 관리·현황 화면.",
            "answer": "Dashboard",
            "displayAnswer": "Dashboard",
            "aliases": [],
            "example": "예: 관리자용 dashboard에 오늘 주문 수를 올렸다.",
            "relatedDrills": []
          },
          {
            "id": "web-breadcrumb",
            "title": "브레드크럼",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "현재 위치가 어디인지 경로로 보여주는 탐색 보조 UI. 홈 > 카테고리 > 상품처럼 쓴다.",
            "answer": "Breadcrumb",
            "displayAnswer": "Breadcrumb",
            "aliases": [
              "Breadcrumbs"
            ],
            "example": "예: 깊은 카테고리에는 breadcrumb이 필요하다.",
            "relatedDrills": []
          },
          {
            "id": "web-tabs",
            "title": "탭",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "같은 영역 안에서 여러 패널을 전환해 보여주는 네비게이션 UI.",
            "answer": "Tabs",
            "displayAnswer": "Tabs",
            "aliases": [],
            "example": "예: 상세/리뷰/문의는 tabs로 나누자.",
            "relatedDrills": []
          },
          {
            "id": "web-accordion",
            "title": "아코디언",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "클릭하면 펼쳐지고 접히는 FAQ형 콘텐츠 UI.",
            "answer": "Accordion",
            "displayAnswer": "Accordion",
            "aliases": [
              "Disclosure"
            ],
            "example": "예: FAQ는 accordion으로 구현하는 경우가 많다.",
            "relatedDrills": []
          },
          {
            "id": "web-carousel",
            "title": "캐러셀",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "이미지·카드를 좌우로 넘겨 보는 슬라이드 UI.",
            "answer": "Carousel",
            "displayAnswer": "Carousel",
            "aliases": [
              "Slider"
            ],
            "example": "예: 메인 배너는 carousel로 돌린다.",
            "relatedDrills": []
          },
          {
            "id": "web-navigation",
            "title": "네비게이션",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "메뉴 링크 묶음. 헤더·사이드바·탭 등에서 화면 이동을 담당한다.",
            "answer": "Navigation",
            "displayAnswer": "Navigation",
            "aliases": [
              "Nav",
              "Navbar"
            ],
            "example": "예: 주요 페이지 링크는 header navigation에 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-badge",
            "title": "뱃지",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "상태·개수·라벨을 작게 표시하는 UI. New, 3, Sale 같은 표시에 쓴다.",
            "answer": "Badge",
            "displayAnswer": "Badge",
            "aliases": [
              "Badges"
            ],
            "example": "예: 읽지 않은 알림 개수는 badge로 보여 주자.",
            "relatedDrills": []
          },
          {
            "id": "web-card",
            "title": "카드",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "관련 정보를 하나의 블록으로 묶은 UI 단위. 기능·상품·후기 목록에 자주 쓴다.",
            "answer": "Card",
            "displayAnswer": "Card",
            "aliases": [
              "Cards"
            ],
            "example": "예: Feature 목록은 card 그리드로 배치한다.",
            "relatedDrills": []
          },
          {
            "id": "web-design-system",
            "title": "디자인 시스템",
            "section": "화면 상태·디자인 체계",
            "prompt": "재사용 UI 컴포넌트·토큰·사용 규칙을 묶어 제품 전반의 일관성을 유지하는 체계.",
            "answer": "Design System",
            "displayAnswer": "디자인 시스템[Design System]",
            "aliases": [],
            "example": "예: 새 화면은 Design System 버튼부터 쓰고 예외만 커스텀한다.",
            "relatedDrills": []
          },
          {
            "id": "web-design-token",
            "title": "디자인 토큰",
            "section": "화면 상태·디자인 체계",
            "prompt": "색·간격·타이포·그림자 같은 디자인 값을 이름 있는 변수로 관리하는 단위.",
            "answer": "Design Token",
            "displayAnswer": "디자인 토큰[Design Token]",
            "aliases": [
              "Design Tokens"
            ],
            "example": "예: primary 색은 hex 대신 Design Token으로 참조한다.",
            "relatedDrills": []
          },
          {
            "id": "web-empty-state",
            "title": "빈 상태",
            "section": "화면 상태·디자인 체계",
            "prompt": "데이터가 없을 때 보여주는 안내 UI. 목록이 비었을 때 행동 유도 문구·버튼을 둔다.",
            "answer": "Empty State",
            "displayAnswer": "빈 상태[Empty State]",
            "aliases": [
              "Empty States"
            ],
            "example": "예: 검색 결과가 없으면 Empty State에 다시 검색 CTA를 넣는다.",
            "relatedDrills": []
          },
          {
            "id": "web-loading-state",
            "title": "로딩 상태",
            "section": "화면 상태·디자인 체계",
            "prompt": "데이터를 기다리는 동안의 UI 상태. 스피너·스켈레톤·비활성 버튼으로 표현한다.",
            "answer": "Loading State",
            "displayAnswer": "로딩 상태[Loading State]",
            "aliases": [],
            "example": "예: 첫 진입은 Loading State로 스켈레톤을 보여 준다.",
            "relatedDrills": []
          },
          {
            "id": "web-error-state",
            "title": "에러 상태",
            "section": "화면 상태·디자인 체계",
            "prompt": "요청 실패·권한 오류 등 실패를 사용자에게 알리고 재시도를 유도하는 UI 상태.",
            "answer": "Error State",
            "displayAnswer": "에러 상태[Error State]",
            "aliases": [],
            "example": "예: 500이면 Error State에 재시도 버튼을 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-autocomplete",
            "title": "오토컴플리트",
            "section": "입력",
            "prompt": "입력하며 후보 목록을 좁혀 고르는 검색형 입력 UI.",
            "answer": "Autocomplete",
            "displayAnswer": "Autocomplete",
            "aliases": [],
            "example": "예: 도시 검색은 autocomplete로 후보를 띄운다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-switch",
            "title": "스위치",
            "section": "입력",
            "prompt": "켜짐/꺼짐 두 상태를 토글하는 스위치형 입력.",
            "answer": "Switch",
            "displayAnswer": "Switch",
            "aliases": [
              "Toggle",
              "Toggles"
            ],
            "example": "예: 알림 수신 여부는 switch로 바꾼다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-avatar",
            "title": "아바타",
            "section": "데이터 표시",
            "prompt": "사용자나 엔티티를 나타내는 원형·사각 프로필 이미지 UI.",
            "answer": "Avatar",
            "displayAnswer": "Avatar",
            "aliases": [
              "Avatars"
            ],
            "example": "예: 댓글 작성자는 avatar와 닉네임을 함께 보여 준다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-chip",
            "title": "칩",
            "section": "데이터 표시",
            "prompt": "태그·필터·선택을 작은 알약 형태로 보여 주는 UI.",
            "answer": "Chip",
            "displayAnswer": "Chip",
            "aliases": [
              "Tag"
            ],
            "example": "예: 선택된 필터는 chip으로 표시하고 개별 삭제한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-divider",
            "title": "디바이더",
            "section": "데이터 표시",
            "prompt": "구역을 가로·세로 선으로 나누는 구분선 UI.",
            "answer": "Divider",
            "displayAnswer": "Divider",
            "aliases": [
              "Dividers"
            ],
            "example": "예: 메뉴 항목 그룹 사이에 divider를 넣는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-tooltip",
            "title": "툴팁",
            "section": "데이터 표시",
            "prompt": "호버·포커스 시 짧게 떠서 부가 설명을 보여 주는 UI.",
            "answer": "Tooltip",
            "displayAnswer": "Tooltip",
            "aliases": [],
            "example": "예: 아이콘 버튼에는 tooltip으로 이름을 붙인다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-typography",
            "title": "타이포그래피",
            "section": "데이터 표시",
            "prompt": "제목·본문·캡션 등 텍스트 위계를 맞추는 타이포 컴포넌트·체계.",
            "answer": "Typography",
            "displayAnswer": "Typography",
            "aliases": [
              "Text"
            ],
            "example": "예: 페이지 제목은 Typography의 h1 스타일로 통일한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-alert",
            "title": "알림 배너",
            "section": "피드백",
            "prompt": "성공·경고·오류 메시지를 페이지 안에 고정해 보여 주는 피드백 UI.",
            "answer": "Alert",
            "displayAnswer": "Alert",
            "aliases": [
              "Alerts"
            ],
            "example": "예: 저장 실패는 alert로 원인을 보여 준다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-progress",
            "title": "진행 표시",
            "section": "피드백",
            "prompt": "작업·로딩 진행률을 막대나 원형으로 보여 주는 UI.",
            "answer": "Progress Bar",
            "displayAnswer": "Progress Bar",
            "aliases": [
              "Progress",
              "Circular Progress",
              "Progress Bars"
            ],
            "example": "예: 파일 업로드는 progress bar로 진행률을 표시한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-app-bar",
            "title": "앱 바",
            "section": "서피스",
            "prompt": "화면 상단에 고정되는 앱용 헤더 바. 로고·메뉴·액션을 담는다.",
            "answer": "App Bar",
            "displayAnswer": "App Bar",
            "aliases": [
              "AppBar",
              "Navbar",
              "Navbars"
            ],
            "example": "예: 대시보드 상단은 app bar에 검색과 프로필을 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-bottom-nav",
            "title": "하단 네비게이션",
            "section": "네비게이션",
            "prompt": "모바일 화면 하단에 주요 탭을 고정하는 네비게이션.",
            "answer": "Bottom Navigation",
            "displayAnswer": "Bottom Navigation",
            "aliases": [],
            "example": "예: 홈·검색·마이페이지는 bottom navigation으로 전환한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-menu",
            "title": "메뉴",
            "section": "네비게이션",
            "prompt": "클릭 시 항목 목록이 펼쳐지는 드롭다운형 선택 UI.",
            "answer": "Menu",
            "displayAnswer": "Menu",
            "aliases": [
              "Dropdown Menu",
              "Dropdown",
              "Dropdowns"
            ],
            "example": "예: 계정 설정은 아바타 옆 menu로 연다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-stepper",
            "title": "스테퍼",
            "section": "네비게이션",
            "prompt": "다단계 절차의 현재 단계를 순서대로 보여 주는 네비게이션.",
            "answer": "Stepper",
            "displayAnswer": "Stepper",
            "aliases": [],
            "example": "예: 가입 흐름은 stepper로 1·2·3단계를 표시한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-popover",
            "title": "팝오버",
            "section": "오버레이 / 알림",
            "prompt": "앵커 요소 옆에 떠서 추가 내용·액션을 보여 주는 오버레이.",
            "answer": "Popover",
            "displayAnswer": "Popover",
            "aliases": [],
            "example": "예: 필터 상세는 버튼 옆 popover로 연다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-data-grid",
            "title": "데이터 그리드",
            "section": "데이터 표시",
            "prompt": "정렬·필터·페이징이 있는 표 형태의 대용량 데이터 UI.",
            "answer": "Data Grid",
            "displayAnswer": "Data Grid",
            "aliases": [],
            "example": "예: 주문 목록 관리는 data grid로 구현한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-date-picker",
            "title": "날짜 선택",
            "section": "입력",
            "prompt": "달력 UI로 날짜·기간을 고르는 입력 컴포넌트.",
            "answer": "Date Picker",
            "displayAnswer": "Date Picker",
            "aliases": [],
            "example": "예: 예약일은 date picker로 고르게 한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-combobox",
            "title": "콤보박스",
            "section": "입력",
            "prompt": "입력과 목록 선택을 합친 검색 가능 선택 UI. 헤드리스 UI에서 자주 쓴다.",
            "answer": "Combobox",
            "displayAnswer": "Combobox",
            "aliases": [
              "Comboboxes"
            ],
            "example": "예: 담당자 지정은 combobox로 검색해 고른다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-primary-button",
            "title": "프라이머리 버튼",
            "section": "실무 패턴",
            "prompt": "화면에서 가장 중요한 행동을 강조하는 기본(강조) 버튼.",
            "answer": "Primary Button",
            "displayAnswer": "Primary Button",
            "aliases": [],
            "example": "예: 저장은 primary button, 취소는 텍스트 버튼으로 둔다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-1",
            "title": "페이지 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "웹페이지를 구성하는 여러 구역을 통틀어 부르는 일반 명칭.",
            "answer": "Page Sections",
            "displayAnswer": "페이지 섹션[Page Sections]",
            "aliases": [],
            "example": "예: 이 랜딩 페이지는 5개의 페이지 섹션[Page Sections]으로 나뉜다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-5",
            "title": "벤토 그리드",
            "section": "페이지 / 섹션 명칭",
            "prompt": "카드 크기를 다르게 섞어 배치하는 격자형 레이아웃.",
            "answer": "Bento Grids",
            "displayAnswer": "벤토 그리드[Bento Grids]",
            "aliases": [],
            "example": "예: 대시보드 소개는 벤토 그리드[Bento Grids]가 잘 어울린다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-6",
            "title": "가격 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "요금제나 플랜을 비교해서 보여주는 섹션.",
            "answer": "Pricing Sections",
            "displayAnswer": "가격 섹션[Pricing Sections]",
            "aliases": [],
            "example": "예: SaaS 사이트에서는 가격 섹션[Pricing Sections]이 전환율에 큰 영향을 준다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-7",
            "title": "헤더 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "페이지 상단에 로고, 메뉴, 버튼 등이 들어가는 머리 영역.",
            "answer": "Header Sections",
            "displayAnswer": "헤더 섹션[Header Sections]",
            "aliases": [],
            "example": "예: 헤더 섹션[Header Sections]에는 로고와 네비게이션을 넣는다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-8",
            "title": "뉴스레터 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "이메일 구독을 유도하는 뉴스레터 신청 영역.",
            "answer": "Newsletter Sections",
            "displayAnswer": "뉴스레터 섹션[Newsletter Sections]",
            "aliases": [],
            "example": "예: 푸터 위에 뉴스레터 섹션[Newsletter Sections]을 배치해 보자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-9",
            "title": "통계 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "숫자 지표로 성과나 규모를 강조하는 섹션.",
            "answer": "Stats",
            "displayAnswer": "통계 섹션[Stats]",
            "aliases": [],
            "example": "예: 사용자 수와 전환율은 통계 섹션[Stats]에서 강조한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-10",
            "title": "후기 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "사용자 후기나 고객 리뷰를 보여주는 신뢰 확보 섹션.",
            "answer": "Testimonials",
            "displayAnswer": "후기 섹션[Testimonials]",
            "aliases": [],
            "example": "예: B2B 서비스는 후기 섹션[Testimonials]이 신뢰 형성에 중요하다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-11",
            "title": "블로그 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "최신 글이나 추천 글 목록을 보여주는 블로그 영역.",
            "answer": "Blog Sections",
            "displayAnswer": "블로그 섹션[Blog Sections]",
            "aliases": [],
            "example": "예: 메인 하단에 블로그 섹션[Blog Sections]을 두면 SEO에 도움 된다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-12",
            "title": "문의 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "문의 폼, 이메일, 전화번호 같은 연락 수단을 모아둔 섹션.",
            "answer": "Contact Sections",
            "displayAnswer": "문의 섹션[Contact Sections]",
            "aliases": [],
            "example": "예: 마지막 구역은 문의 섹션[Contact Sections]으로 마무리하자.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-13",
            "title": "팀 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "팀원 소개를 위한 구성원 안내 섹션.",
            "answer": "Team Sections",
            "displayAnswer": "팀 섹션[Team Sections]",
            "aliases": [],
            "example": "예: 회사 소개 페이지에는 팀 섹션[Team Sections]이 자주 들어간다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-14",
            "title": "콘텐츠 섹션",
            "section": "페이지 / 섹션 명칭",
            "prompt": "설명문, 가이드, 문서성 텍스트를 담는 일반 콘텐츠 영역.",
            "answer": "Content Sections",
            "displayAnswer": "콘텐츠 섹션[Content Sections]",
            "aliases": [],
            "example": "예: 긴 설명은 콘텐츠 섹션[Content Sections]으로 따로 빼는 편이 좋다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-15",
            "title": "로고 클라우드",
            "section": "페이지 / 섹션 명칭",
            "prompt": "고객사, 파트너사, 협업사 로고를 모아 보여주는 영역.",
            "answer": "Logo Clouds",
            "displayAnswer": "로고 클라우드[Logo Clouds]",
            "aliases": [],
            "example": "예: 협업사를 보여줄 때는 로고 클라우드[Logo Clouds]를 많이 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-18",
            "title": "요소",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "버튼, 카드, 입력창처럼 페이지를 구성하는 작은 단위 요소.",
            "answer": "Elements",
            "displayAnswer": "요소[Elements]",
            "aliases": [],
            "example": "예: 버튼과 입력창은 가장 기본적인 요소[Elements]다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-22",
            "title": "피드백",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "사용자 의견을 받기 위한 별점, 설문, 의견 입력 UI.",
            "answer": "Feedback",
            "displayAnswer": "피드백[Feedback]",
            "aliases": [],
            "example": "예: 결제 완료 후 피드백[Feedback] 팝업을 띄울 수 있다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-24",
            "title": "페이지 예시",
            "section": "전체 페이지 명칭",
            "prompt": "완성된 페이지 템플릿이나 샘플 화면을 모아 둔 카테고리.",
            "answer": "Page Examples",
            "displayAnswer": "페이지 예시[Page Examples]",
            "aliases": [],
            "example": "예: 디자인 방향을 잡을 때 페이지 예시[Page Examples]를 먼저 본다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-26",
            "title": "가격 페이지",
            "section": "전체 페이지 명칭",
            "prompt": "가격 정책과 플랜 비교를 중심으로 구성한 전용 페이지.",
            "answer": "Pricing Pages",
            "displayAnswer": "가격 페이지[Pricing Pages]",
            "aliases": [],
            "example": "예: 가격 정책이 복잡하면 가격 페이지[Pricing Pages]를 따로 만드는 편이 낫다.",
            "relatedDrills": []
          },
          {
            "id": "rule-dev-terms-readme-terms-web-term-27",
            "title": "소개 페이지",
            "section": "전체 페이지 명칭",
            "prompt": "회사, 팀, 미션, 연혁을 소개하는 페이지.",
            "answer": "About Pages",
            "displayAnswer": "소개 페이지[About Pages]",
            "aliases": [],
            "example": "예: 회사 철학은 소개 페이지[About Pages]에서 자연스럽게 풀어낸다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-rating",
            "title": "평점",
            "section": "입력",
            "prompt": "별점처럼 점수를 고르거나 표시하는 입력·표시 UI.",
            "answer": "Rating",
            "displayAnswer": "Rating",
            "aliases": [],
            "example": "예: 리뷰 작성 시 rating으로 점수를 받는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-paper",
            "title": "페이퍼",
            "section": "서피스",
            "prompt": "배경 위에 살짝 떠 보이는 면 컨테이너. 카드·패널의 기본 표면으로 쓴다.",
            "answer": "Paper",
            "displayAnswer": "Paper",
            "aliases": [],
            "example": "예: 설정 패널은 paper 위에 폼을 올린다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-stack",
            "title": "스택",
            "section": "레이아웃",
            "prompt": "자식 요소를 세로·가로로 일정한 간격 두고 쌓는 레이아웃 헬퍼.",
            "answer": "Stack",
            "displayAnswer": "Stack",
            "aliases": [],
            "example": "예: 폼 필드는 stack으로 세로 간격을 맞춘다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-link",
            "title": "링크",
            "section": "네비게이션",
            "prompt": "다른 페이지·앵커로 이동하는 텍스트·인라인 내비게이션 요소.",
            "answer": "Link",
            "displayAnswer": "Link",
            "aliases": [],
            "example": "예: 약관 문구 안의 link로 상세 페이지를 연다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-button-group",
            "title": "버튼 그룹",
            "section": "입력",
            "prompt": "관련 버튼을 한 묶음으로 붙여 배치하는 UI.",
            "answer": "Button Group",
            "displayAnswer": "Button Group",
            "aliases": [
              "Button Groups"
            ],
            "example": "예: 정렬 옵션은 button group으로 묶는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-card-layout",
            "title": "카드 레이아웃",
            "section": "실무 패턴",
            "prompt": "카드 단위로 콘텐츠를 격자·목록 배치하는 화면 구성 방식.",
            "answer": "Card Layout",
            "displayAnswer": "Card Layout",
            "aliases": [],
            "example": "예: 기능 소개는 card layout으로 3열 배치한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-cta-button",
            "title": "행동 유도 버튼",
            "section": "실무 패턴",
            "prompt": "가입·구매·문의처럼 전환을 유도하는 핵심 클릭 버튼.",
            "answer": "Call-to-action Button",
            "displayAnswer": "Call-to-action Button",
            "aliases": [
              "CTA Button"
            ],
            "example": "예: 히어로에는 call-to-action button을 하나만 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-toggle-button",
            "title": "토글 버튼",
            "section": "입력",
            "prompt": "눌린/안 눌린 상태를 유지하는 버튼. 정렬·필터처럼 선택 상태를 보여 줄 때 쓴다.",
            "answer": "Toggle Button",
            "displayAnswer": "Toggle Button",
            "aliases": [],
            "example": "예: 그리드/리스트 전환은 toggle button으로 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-listbox",
            "title": "리스트박스",
            "section": "입력",
            "prompt": "목록에서 하나 또는 여러 항목을 고르는 선택 UI.",
            "answer": "Listbox",
            "displayAnswer": "Listbox",
            "aliases": [],
            "example": "예: 권한 목록은 listbox로 다중 선택한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-fieldset",
            "title": "필드셋",
            "section": "입력",
            "prompt": "관련 폼 컨트롤을 하나의 그룹으로 묶는 HTML·UI 단위.",
            "answer": "Fieldset",
            "displayAnswer": "Fieldset",
            "aliases": [],
            "example": "예: 배송 주소 입력은 fieldset으로 묶는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-signup-form",
            "title": "회원가입 폼",
            "section": "실무 패턴",
            "prompt": "계정 생성을 위한 가입 입력 폼. 이메일·비밀번호·약관 동의가 흔하다.",
            "answer": "Sign-up Form",
            "displayAnswer": "Sign-up Form",
            "aliases": [
              "Signup Form",
              "Registration Form"
            ],
            "example": "예: 랜딩 CTA는 sign-up form으로 연결한다.",
            "relatedDrills": []
          },
          {
            "id": "web-button",
            "title": "버튼",
            "section": "컴포넌트 / UI 명칭",
            "prompt": "클릭으로 행동을 실행하는 기본 UI. CTA, 제출, 취소에 쓴다.",
            "answer": "Button",
            "displayAnswer": "Button",
            "aliases": [
              "btn",
              "Buttons"
            ],
            "example": "예: 가입 CTA는 큰 primary button으로 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-application-shell",
            "title": "앱 셸",
            "section": "앱 화면 레이아웃",
            "prompt": "로그인 후 앱 화면의 뼈대. 내비게이션·헤더·본문 자리를 정한 틀.",
            "answer": "Application Shell",
            "displayAnswer": "Application Shell",
            "aliases": [
              "Application Shells",
              "App Shell"
            ],
            "example": "예: 관리자 화면은 사이드바형 application shell로 시작한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-stacked-layout",
            "title": "스택형 레이아웃",
            "section": "앱 화면 레이아웃",
            "prompt": "상단 내비게이션 아래에 본문을 위아래로 쌓는 앱 셸.",
            "answer": "Stacked Layout",
            "displayAnswer": "Stacked Layout",
            "aliases": [
              "Stacked Layouts"
            ],
            "example": "예: 메뉴가 적으면 stacked layout이 단순하다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-sidebar-layout",
            "title": "사이드바 레이아웃",
            "section": "앱 화면 레이아웃",
            "prompt": "왼쪽 세로 내비게이션 + 오른쪽 본문으로 나눈 앱 셸.",
            "answer": "Sidebar Layout",
            "displayAnswer": "Sidebar Layout",
            "aliases": [
              "Sidebar Layouts"
            ],
            "example": "예: 메뉴가 많은 대시보드는 sidebar layout으로 간다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-multi-column-layout",
            "title": "다단 레이아웃",
            "section": "앱 화면 레이아웃",
            "prompt": "내비·목록·상세를 여러 열로 나란히 둔 앱 셸. 메일 앱처럼.",
            "answer": "Multi-Column Layout",
            "displayAnswer": "Multi-Column Layout",
            "aliases": [
              "Multi-Column Layouts"
            ],
            "example": "예: 받은편지함은 multi-column layout으로 목록과 본문을 같이 본다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-auth-layout",
            "title": "인증 레이아웃",
            "section": "앱 화면 레이아웃",
            "prompt": "로그인·가입 폼만 가운데 두는 단순한 페이지 틀.",
            "answer": "Auth Layout",
            "displayAnswer": "Auth Layout",
            "aliases": [
              "Auth Layouts"
            ],
            "example": "예: 로그인 화면은 auth layout을 공통으로 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-container",
            "title": "컨테이너",
            "section": "앱 화면 레이아웃",
            "prompt": "내용의 최대 폭과 좌우 여백을 잡아 주는 감싸개.",
            "answer": "Container",
            "displayAnswer": "Container",
            "aliases": [
              "Containers"
            ],
            "example": "예: 본문은 container 안에 넣어 너무 넓어지지 않게 한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-list-container",
            "title": "목록 컨테이너",
            "section": "앱 화면 레이아웃",
            "prompt": "목록 항목들을 테두리·카드로 한데 묶어 담는 틀.",
            "answer": "List Container",
            "displayAnswer": "List Container",
            "aliases": [
              "List Containers"
            ],
            "example": "예: 설정 항목은 list container 하나에 담아 구분선으로 나눈다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-media-object",
            "title": "미디어 오브젝트",
            "section": "앱 화면 레이아웃",
            "prompt": "이미지(아바타·썸네일) 옆에 제목·설명 텍스트를 붙이는 배치 패턴.",
            "answer": "Media Object",
            "displayAnswer": "Media Object",
            "aliases": [
              "Media Objects"
            ],
            "example": "예: 댓글 한 줄은 media object 패턴으로 만든다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-heading",
            "title": "제목 컴포넌트",
            "section": "제목·텍스트",
            "prompt": "제목 텍스트를 단계(h1~h6)에 맞는 크기·굵기로 보여 주는 컴포넌트.",
            "answer": "Heading",
            "displayAnswer": "Heading",
            "aliases": [
              "Headings"
            ],
            "example": "예: 섹션 제목은 heading 컴포넌트로 통일한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-page-heading",
            "title": "페이지 제목 영역",
            "section": "제목·텍스트",
            "prompt": "페이지 맨 위 제목 + 메타 정보 + 주요 버튼을 묶은 영역.",
            "answer": "Page Heading",
            "displayAnswer": "Page Heading",
            "aliases": [
              "Page Headings"
            ],
            "example": "예: 상세 화면 page heading 오른쪽에 수정 버튼을 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-section-heading",
            "title": "섹션 제목 영역",
            "section": "제목·텍스트",
            "prompt": "페이지 안 구역마다 붙는 제목 줄. 오른쪽에 작은 액션을 두기도 한다.",
            "answer": "Section Heading",
            "displayAnswer": "Section Heading",
            "aliases": [
              "Section Headings"
            ],
            "example": "예: 최근 주문 section heading 옆에 전체 보기 링크를 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-card-heading",
            "title": "카드 제목 영역",
            "section": "제목·텍스트",
            "prompt": "카드 맨 위 제목 줄. 설명·버튼을 함께 둔다.",
            "answer": "Card Heading",
            "displayAnswer": "Card Heading",
            "aliases": [
              "Card Headings"
            ],
            "example": "예: 카드마다 card heading에 새로고침 버튼을 넣는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-description-list",
            "title": "설명 목록",
            "section": "데이터 표시",
            "prompt": "라벨-값 쌍을 줄지어 보여 주는 상세 정보 목록 (dl/dt/dd).",
            "answer": "Description List",
            "displayAnswer": "Description List",
            "aliases": [
              "Description Lists"
            ],
            "example": "예: 회원 상세는 description list로 이름·이메일·가입일을 보여 준다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-calendar",
            "title": "캘린더",
            "section": "데이터 표시",
            "prompt": "월·주·일 단위로 일정을 칸에 배치해 보여 주는 UI.",
            "answer": "Calendar",
            "displayAnswer": "Calendar",
            "aliases": [
              "Calendars"
            ],
            "example": "예: 예약 현황은 calendar로 한눈에 본다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-stacked-list",
            "title": "스택 목록",
            "section": "데이터 표시",
            "prompt": "항목을 한 줄씩 위아래로 쌓은 기본 목록.",
            "answer": "Stacked List",
            "displayAnswer": "Stacked List",
            "aliases": [
              "Stacked Lists"
            ],
            "example": "예: 팀원 목록은 stacked list에 아바타와 역할을 넣는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-grid-list",
            "title": "그리드 목록",
            "section": "데이터 표시",
            "prompt": "항목을 카드 타일처럼 격자로 늘어놓은 목록.",
            "answer": "Grid List",
            "displayAnswer": "Grid List",
            "aliases": [
              "Grid Lists"
            ],
            "example": "예: 프로젝트는 grid list로 썸네일과 함께 보여 준다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-feed",
            "title": "피드",
            "section": "데이터 표시",
            "prompt": "누가 언제 무엇을 했는지 시간순으로 쌓는 활동 기록 목록.",
            "answer": "Feed",
            "displayAnswer": "Feed",
            "aliases": [
              "Feeds",
              "Activity Feed"
            ],
            "example": "예: 이슈 상세 아래 feed에 변경 이력을 보여 준다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-table",
            "title": "표",
            "section": "데이터 표시",
            "prompt": "행과 열로 데이터를 정리해 보여 주는 기본 표. 정렬·필터까지 붙으면 data grid.",
            "answer": "Table",
            "displayAnswer": "Table",
            "aliases": [
              "Tables"
            ],
            "example": "예: 간단한 목록은 table로 충분하다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-skeleton",
            "title": "스켈레톤",
            "section": "데이터 표시",
            "prompt": "로딩 중 실제 내용 자리에 미리 보여 주는 회색 블록.",
            "answer": "Skeleton",
            "displayAnswer": "Skeleton",
            "aliases": [
              "Skeleton Loader"
            ],
            "example": "예: 목록을 불러오는 동안 skeleton을 보여 준다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-form-layout",
            "title": "폼 레이아웃",
            "section": "입력",
            "prompt": "라벨·입력칸·도움말·버튼을 섹션별로 배치한 폼 틀.",
            "answer": "Form Layout",
            "displayAnswer": "Form Layout",
            "aliases": [
              "Form Layouts"
            ],
            "example": "예: 설정 화면 form layout은 왼쪽 설명, 오른쪽 입력칸으로 나눈다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-input",
            "title": "입력칸",
            "section": "입력",
            "prompt": "한 줄 텍스트를 입력받는 기본 칸.",
            "answer": "Input",
            "displayAnswer": "Input",
            "aliases": [
              "Text Field",
              "Text Input"
            ],
            "example": "예: 이메일은 type이 email인 input으로 받는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-input-group",
            "title": "입력 그룹",
            "section": "입력",
            "prompt": "입력칸 앞뒤에 아이콘·단위·버튼을 붙여 한 덩어리로 만든 것.",
            "answer": "Input Group",
            "displayAnswer": "Input Group",
            "aliases": [
              "Input Groups"
            ],
            "example": "예: 금액 입력은 원 단위를 붙인 input group으로 만든다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-select",
            "title": "선택 상자",
            "section": "입력",
            "prompt": "정해진 목록에서 하나를 고르는 드롭다운 입력.",
            "answer": "Select",
            "displayAnswer": "Select",
            "aliases": [
              "Select Menu",
              "Select Menus"
            ],
            "example": "예: 지역은 select로 고르게 한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-textarea",
            "title": "여러 줄 입력칸",
            "section": "입력",
            "prompt": "여러 줄 텍스트를 입력받는 칸.",
            "answer": "Textarea",
            "displayAnswer": "Textarea",
            "aliases": [
              "Textareas"
            ],
            "example": "예: 문의 내용은 textarea로 받는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-radio-group",
            "title": "라디오 그룹",
            "section": "입력",
            "prompt": "여러 선택지 중 하나만 고르게 하는 동그라미 버튼 묶음.",
            "answer": "Radio Group",
            "displayAnswer": "Radio Group",
            "aliases": [
              "Radio Groups"
            ],
            "example": "예: 배송 방법은 radio group으로 하나만 고르게 한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-checkbox",
            "title": "체크박스",
            "section": "입력",
            "prompt": "켜고 끄거나 여러 개를 함께 고르는 네모 선택 칸.",
            "answer": "Checkbox",
            "displayAnswer": "Checkbox",
            "aliases": [
              "Checkboxes"
            ],
            "example": "예: 약관 동의는 checkbox로 받는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-action-panel",
            "title": "액션 패널",
            "section": "입력",
            "prompt": "설명 문구와 버튼 하나를 담은 설정용 상자. 계정 삭제 같은 단일 행동.",
            "answer": "Action Panel",
            "displayAnswer": "Action Panel",
            "aliases": [
              "Action Panels"
            ],
            "example": "예: 계정 삭제는 빨간 버튼이 있는 action panel로 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-sign-in-form",
            "title": "로그인 폼",
            "section": "입력",
            "prompt": "아이디·비밀번호 입력과 로그인 버튼, 가입 링크를 묶은 폼.",
            "answer": "Sign-in Form",
            "displayAnswer": "Sign-in Form",
            "aliases": [
              "Sign-in and Registration",
              "Login Form"
            ],
            "example": "예: sign-in form 아래에 소셜 로그인 버튼을 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-copy-button",
            "title": "복사 버튼",
            "section": "입력",
            "prompt": "누르면 옆의 값(코드·링크)을 클립보드에 복사하는 작은 버튼.",
            "answer": "Copy Button",
            "displayAnswer": "Copy Button",
            "aliases": [],
            "example": "예: API 키 옆에 copy button을 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-disclosure",
            "title": "디스클로저",
            "section": "입력",
            "prompt": "버튼 하나로 내용 한 덩어리를 펼치고 접는 헤드리스 UI 부품. 여러 개를 묶으면 accordion.",
            "answer": "Disclosure",
            "displayAnswer": "Disclosure",
            "aliases": [],
            "example": "예: 고급 옵션은 disclosure로 접어 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-pagination",
            "title": "페이지네이션",
            "section": "네비게이션",
            "prompt": "긴 목록을 페이지로 나누고 번호·이전·다음으로 이동하게 하는 UI.",
            "answer": "Pagination",
            "displayAnswer": "Pagination",
            "aliases": [],
            "example": "예: 검색 결과 아래에 pagination을 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-vertical-navigation",
            "title": "세로 내비게이션",
            "section": "네비게이션",
            "prompt": "메뉴 항목을 위아래로 세운 내비게이션. 설정 화면 왼쪽 메뉴 등.",
            "answer": "Vertical Navigation",
            "displayAnswer": "Vertical Navigation",
            "aliases": [],
            "example": "예: 설정 하위 메뉴는 vertical navigation으로 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-command-palette",
            "title": "명령 팔레트",
            "section": "네비게이션",
            "prompt": "단축키로 띄워 검색어로 페이지·명령을 바로 실행하는 검색창.",
            "answer": "Command Palette",
            "displayAnswer": "Command Palette",
            "aliases": [
              "Command Palettes"
            ],
            "example": "예: Ctrl+K를 누르면 command palette가 뜬다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-overlay",
            "title": "오버레이",
            "section": "오버레이 / 알림",
            "prompt": "본문 위에 떠서 화면 일부·전체를 덮는 UI를 통틀어 부르는 말 (모달·드로어·팝오버).",
            "answer": "Overlay",
            "displayAnswer": "Overlay",
            "aliases": [
              "Overlays"
            ],
            "example": "예: 확인 창은 overlay로 띄우고 뒤는 어둡게 한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-home-screen",
            "title": "홈 화면",
            "section": "전체 페이지 명칭",
            "prompt": "로그인 후 처음 보는 앱의 첫 화면. 요약·바로가기를 모아 둔다.",
            "answer": "Home Screen",
            "displayAnswer": "Home Screen",
            "aliases": [
              "Home Screens"
            ],
            "example": "예: home screen에는 오늘 할 일 요약을 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-detail-screen",
            "title": "상세 화면",
            "section": "전체 페이지 명칭",
            "prompt": "목록에서 하나를 골라 들어간 항목 하나의 상세 화면.",
            "answer": "Detail Screen",
            "displayAnswer": "Detail Screen",
            "aliases": [
              "Detail Screens"
            ],
            "example": "예: 주문을 누르면 detail screen으로 간다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-settings-screen",
            "title": "설정 화면",
            "section": "전체 페이지 명칭",
            "prompt": "계정·알림·결제 등 설정 항목을 모은 화면.",
            "answer": "Settings Screen",
            "displayAnswer": "Settings Screen",
            "aliases": [
              "Settings Screens"
            ],
            "example": "예: settings screen은 왼쪽 세로 메뉴로 나눈다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-product-overview",
            "title": "상품 개요",
            "section": "이커머스 컴포넌트",
            "prompt": "상품 이미지·이름·가격·옵션·구매 버튼을 모은 상품 상세 상단 영역.",
            "answer": "Product Overview",
            "displayAnswer": "Product Overview",
            "aliases": [
              "Product Overviews"
            ],
            "example": "예: product overview에서 색상 옵션을 고른다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-product-list",
            "title": "상품 목록",
            "section": "이커머스 컴포넌트",
            "prompt": "상품 카드를 격자로 늘어놓은 목록.",
            "answer": "Product List",
            "displayAnswer": "Product List",
            "aliases": [
              "Product Lists"
            ],
            "example": "예: 카테고리 페이지의 product list는 4열로 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-category-preview",
            "title": "카테고리 미리보기",
            "section": "이커머스 컴포넌트",
            "prompt": "대표 이미지로 카테고리들을 보여 주고 들어가게 하는 섹션.",
            "answer": "Category Preview",
            "displayAnswer": "Category Preview",
            "aliases": [
              "Category Previews"
            ],
            "example": "예: 메인에 category preview로 신상품·세일을 보여 준다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-shopping-cart",
            "title": "장바구니",
            "section": "이커머스 컴포넌트",
            "prompt": "담은 상품·수량·합계를 보여 주는 장바구니 UI.",
            "answer": "Shopping Cart",
            "displayAnswer": "Shopping Cart",
            "aliases": [
              "Shopping Carts",
              "Cart"
            ],
            "example": "예: shopping cart는 드로어로 열어 바로 결제로 간다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-category-filter",
            "title": "카테고리 필터",
            "section": "이커머스 컴포넌트",
            "prompt": "색상·가격·사이즈 등으로 상품 목록을 좁히는 필터 UI.",
            "answer": "Category Filter",
            "displayAnswer": "Category Filter",
            "aliases": [
              "Category Filters"
            ],
            "example": "예: 모바일에서는 category filter를 드로어에 넣는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-product-quickview",
            "title": "상품 퀵뷰",
            "section": "이커머스 컴포넌트",
            "prompt": "목록에서 페이지 이동 없이 모달로 상품 정보를 빠르게 보는 UI.",
            "answer": "Product Quickview",
            "displayAnswer": "Product Quickview",
            "aliases": [
              "Product Quickviews",
              "Quick View"
            ],
            "example": "예: product quickview에서 바로 장바구니에 담는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-product-features",
            "title": "상품 특징",
            "section": "이커머스 컴포넌트",
            "prompt": "상품의 소재·기능·사양을 이미지와 함께 설명하는 섹션.",
            "answer": "Product Features",
            "displayAnswer": "Product Features",
            "aliases": [
              "Product Feature"
            ],
            "example": "예: product features 섹션에 방수 기능을 강조한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-store-navigation",
            "title": "쇼핑몰 내비게이션",
            "section": "이커머스 컴포넌트",
            "prompt": "카테고리 메가 메뉴·검색·장바구니 아이콘을 담은 쇼핑몰 상단 내비게이션.",
            "answer": "Store Navigation",
            "displayAnswer": "Store Navigation",
            "aliases": [],
            "example": "예: store navigation에 장바구니 개수 배지를 붙인다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-promo-section",
            "title": "프로모션 섹션",
            "section": "이커머스 컴포넌트",
            "prompt": "할인·기획전을 크게 알리는 홍보 구역.",
            "answer": "Promo Section",
            "displayAnswer": "Promo Section",
            "aliases": [
              "Promo Sections"
            ],
            "example": "예: 블랙프라이데이 promo section을 메인 상단에 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-checkout-form",
            "title": "결제 폼",
            "section": "이커머스 컴포넌트",
            "prompt": "배송지·결제 수단·주문 요약을 입력하고 확정하는 폼.",
            "answer": "Checkout Form",
            "displayAnswer": "Checkout Form",
            "aliases": [
              "Checkout Forms"
            ],
            "example": "예: checkout form은 단계를 줄여 이탈을 막는다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-reviews",
            "title": "리뷰",
            "section": "이커머스 컴포넌트",
            "prompt": "별점 분포와 구매자 후기를 보여 주는 섹션.",
            "answer": "Reviews",
            "displayAnswer": "Reviews",
            "aliases": [
              "Review"
            ],
            "example": "예: 상품 상세 아래 reviews에 사진 후기를 먼저 보여 준다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-order-summary",
            "title": "주문 요약",
            "section": "이커머스 컴포넌트",
            "prompt": "상품·배송비·할인·합계를 정리한 주문 요약 상자.",
            "answer": "Order Summary",
            "displayAnswer": "Order Summary",
            "aliases": [
              "Order Summaries"
            ],
            "example": "예: 결제 화면 오른쪽에 order summary를 고정한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-order-history",
            "title": "주문 내역",
            "section": "이커머스 컴포넌트",
            "prompt": "지난 주문들을 날짜·상태별로 보여 주는 목록.",
            "answer": "Order History",
            "displayAnswer": "Order History",
            "aliases": [],
            "example": "예: 마이페이지 order history에서 배송 조회를 누른다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-incentives",
            "title": "혜택 안내",
            "section": "이커머스 컴포넌트",
            "prompt": "무료 배송·반품 보장 같은 구매 혜택을 아이콘과 함께 늘어놓은 띠.",
            "answer": "Incentives",
            "displayAnswer": "Incentives",
            "aliases": [
              "Incentive"
            ],
            "example": "예: 상품 목록 위에 incentives 띠로 무료 배송을 알린다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-storefront-page",
            "title": "스토어 메인 페이지",
            "section": "이커머스 페이지",
            "prompt": "쇼핑몰 첫 화면. 프로모션·카테고리·추천 상품을 모은다.",
            "answer": "Storefront Page",
            "displayAnswer": "Storefront Page",
            "aliases": [
              "Storefront Pages"
            ],
            "example": "예: storefront page 첫 화면에 기획전 배너를 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-product-page",
            "title": "상품 페이지",
            "section": "이커머스 페이지",
            "prompt": "상품 하나의 상세 페이지 (개요·특징·리뷰).",
            "answer": "Product Page",
            "displayAnswer": "Product Page",
            "aliases": [
              "Product Pages"
            ],
            "example": "예: product page에서 옵션을 고르고 구매한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-category-page",
            "title": "카테고리 페이지",
            "section": "이커머스 페이지",
            "prompt": "한 카테고리의 상품 목록 + 필터 페이지.",
            "answer": "Category Page",
            "displayAnswer": "Category Page",
            "aliases": [
              "Category Pages"
            ],
            "example": "예: category page 왼쪽에 필터를 둔다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-shopping-cart-page",
            "title": "장바구니 페이지",
            "section": "이커머스 페이지",
            "prompt": "장바구니 내용을 전체 화면으로 보고 수량을 고치는 페이지.",
            "answer": "Shopping Cart Page",
            "displayAnswer": "Shopping Cart Page",
            "aliases": [
              "Shopping Cart Pages",
              "Cart Page"
            ],
            "example": "예: shopping cart page에서 쿠폰을 적용한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-checkout-page",
            "title": "결제 페이지",
            "section": "이커머스 페이지",
            "prompt": "결제 폼과 주문 요약이 있는 주문 확정 페이지.",
            "answer": "Checkout Page",
            "displayAnswer": "Checkout Page",
            "aliases": [
              "Checkout Pages"
            ],
            "example": "예: checkout page는 헤더 메뉴를 숨겨 집중시킨다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-order-detail-page",
            "title": "주문 상세 페이지",
            "section": "이커머스 페이지",
            "prompt": "주문 하나의 상품·배송 상태·결제 정보를 보여 주는 페이지.",
            "answer": "Order Detail Page",
            "displayAnswer": "Order Detail Page",
            "aliases": [
              "Order Detail Pages"
            ],
            "example": "예: order detail page에서 반품을 신청한다.",
            "relatedDrills": []
          },
          {
            "id": "web-ui-order-history-page",
            "title": "주문 내역 페이지",
            "section": "이커머스 페이지",
            "prompt": "지난 주문 목록 전체를 보는 페이지.",
            "answer": "Order History Page",
            "displayAnswer": "Order History Page",
            "aliases": [
              "Order History Pages"
            ],
            "example": "예: order history page는 기간 필터를 둔다.",
            "relatedDrills": []
          }
        ]
      }
    ]
  },
  {
    "id": "terms-rest",
    "label": "REST",
    "folderName": "rest",
    "lessons": [
      {
        "id": "rule-rest-readme-rest",
        "title": "REST 실무 용어",
        "fileName": "rest-terms.yaml",
        "sourcePath": "assets/raw/knowledge/terms/rest-terms.yaml",
        "parts": [
          {
            "id": "rule-rest-readme-rest-term-1",
            "title": "요청",
            "section": "HTTP 기본",
            "prompt": "클라이언트가 서버에 보내는 요청 전체.",
            "answer": "Request",
            "displayAnswer": "요청[Request]",
            "aliases": [],
            "example": "예: 로그인 요청[Request]에는 보통 헤더와 바디가 함께 들어간다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-2",
            "title": "응답",
            "section": "HTTP 기본",
            "prompt": "서버가 클라이언트에게 돌려주는 응답 전체.",
            "answer": "Response",
            "displayAnswer": "응답[Response]",
            "aliases": [],
            "example": "예: 성공 시 응답[Response] 바디에 사용자 정보를 내려준다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-3",
            "title": "헤더",
            "section": "HTTP 기본",
            "prompt": "요청이나 응답의 부가 정보를 담는 메타데이터 영역.",
            "answer": "Header",
            "displayAnswer": "헤더[Header]",
            "aliases": [],
            "example": "예: `Authorization`은 대표적인 요청 헤더[Header]다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-4",
            "title": "바디",
            "section": "HTTP 기본",
            "prompt": "실제 데이터 본문을 담는 영역.",
            "answer": "Body",
            "displayAnswer": "바디[Body]",
            "aliases": [],
            "example": "예: POST 요청의 바디[Body]에는 JSON 데이터를 넣는다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-5",
            "title": "상태 코드",
            "section": "HTTP 기본",
            "prompt": "응답 결과를 숫자로 표현하는 규약.",
            "answer": "Status Code",
            "displayAnswer": "상태 코드[Status Code]",
            "aliases": [],
            "example": "예: 정상 조회면 `200`, 생성 성공이면 `201`을 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-6",
            "title": "엔드포인트",
            "section": "HTTP 기본",
            "prompt": "서버 자원을 식별하는 주소.",
            "answer": "Endpoint",
            "displayAnswer": "엔드포인트[Endpoint]",
            "aliases": [],
            "example": "예: 사용자 목록 엔드포인트[Endpoint]는 `/users`일 수 있다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__긴-목록을-어떻게-나눠-받을까",
                "title": "긴 목록을 어떻게 나눠 받을까"
              }
            ]
          },
          {
            "id": "rule-rest-readme-rest-term-7",
            "title": "조회",
            "section": "HTTP 메서드",
            "prompt": "데이터를 조회할 때 쓰는 메서드.",
            "answer": "GET",
            "displayAnswer": "조회[GET]",
            "aliases": [],
            "example": "예: 사용자 목록 조회[GET]는 보통 `/users`로 요청한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-8",
            "title": "생성",
            "section": "HTTP 메서드",
            "prompt": "새 데이터를 만들 때 쓰는 메서드.",
            "answer": "POST",
            "displayAnswer": "생성[POST]",
            "aliases": [],
            "example": "예: 회원 가입 생성[POST] 요청은 `/users`로 보낼 수 있다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-9",
            "title": "수정",
            "section": "HTTP 메서드",
            "prompt": "기존 데이터를 전체 수정할 때 자주 쓰는 메서드.",
            "answer": "PUT",
            "displayAnswer": "수정[PUT]",
            "aliases": [],
            "example": "예: 프로필 전체 수정[PUT]은 전체 필드를 보내는 편이다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-10",
            "title": "부분 수정",
            "section": "HTTP 메서드",
            "prompt": "기존 데이터를 일부 수정할 때 자주 쓰는 메서드.",
            "answer": "PATCH",
            "displayAnswer": "부분 수정[PATCH]",
            "aliases": [],
            "example": "예: 닉네임만 바꿀 때는 부분 수정[PATCH]가 자연스럽다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-11",
            "title": "삭제",
            "section": "HTTP 메서드",
            "prompt": "데이터를 삭제할 때 쓰는 메서드.",
            "answer": "DELETE",
            "displayAnswer": "삭제[DELETE]",
            "aliases": [],
            "example": "예: 계정 삭제[DELETE] 요청은 `/users/1`처럼 보낼 수 있다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-12",
            "title": "성공",
            "section": "자주 보는 상태 코드",
            "prompt": "요청이 정상적으로 처리되었음을 뜻하는 코드.",
            "answer": "200 OK",
            "displayAnswer": "성공[200 OK]",
            "aliases": [],
            "example": "예: 목록 조회 성공이면 `200 OK`를 반환한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-13",
            "title": "생성 완료",
            "section": "자주 보는 상태 코드",
            "prompt": "새 리소스가 생성되었음을 뜻하는 코드.",
            "answer": "201 Created",
            "displayAnswer": "생성 완료[201 Created]",
            "aliases": [],
            "example": "예: 게시글 작성 성공 후 `201 Created`를 내려준다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-14",
            "title": "잘못된 요청",
            "section": "자주 보는 상태 코드",
            "prompt": "잘못된 요청 형식이나 유효성 오류를 뜻하는 코드.",
            "answer": "400 Bad Request",
            "displayAnswer": "잘못된 요청[400 Bad Request]",
            "aliases": [],
            "example": "예: 필수 값이 빠지면 `400 Bad Request`를 반환한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-15",
            "title": "인증 실패",
            "section": "자주 보는 상태 코드",
            "prompt": "인증 정보가 없거나 잘못된 상태를 뜻하는 코드.",
            "answer": "401 Unauthorized",
            "displayAnswer": "인증 실패[401 Unauthorized]",
            "aliases": [],
            "example": "예: 토큰이 없으면 `401 Unauthorized`를 내려준다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-16",
            "title": "권한 없음",
            "section": "자주 보는 상태 코드",
            "prompt": "누구인지는 확인됐지만 그 작업을 할 권한이 없음을 뜻하는 코드.",
            "answer": "403 Forbidden",
            "displayAnswer": "권한 없음[403 Forbidden]",
            "aliases": [],
            "example": "예: 일반 유저가 관리자 API를 호출하면 `403 Forbidden`이다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-17",
            "title": "찾을 수 없음",
            "section": "자주 보는 상태 코드",
            "prompt": "요청한 자원이 존재하지 않음을 뜻하는 코드.",
            "answer": "404 Not Found",
            "displayAnswer": "찾을 수 없음[404 Not Found]",
            "aliases": [],
            "example": "예: 없는 게시글 ID면 `404 Not Found`를 반환한다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-18",
            "title": "서버 오류",
            "section": "자주 보는 상태 코드",
            "prompt": "서버 내부 오류를 뜻하는 코드.",
            "answer": "500 Internal Server Error",
            "displayAnswer": "서버 오류[500 Internal Server Error]",
            "aliases": [],
            "example": "예: 처리 중 예외가 나면 `500 Internal Server Error`가 날 수 있다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-19",
            "title": "쿠키",
            "section": "인증 / 세션 / 토큰",
            "prompt": "브라우저에 저장되고 요청마다 자동으로 전송될 수 있는 작은 데이터 조각.",
            "answer": "Cookie",
            "displayAnswer": "쿠키[Cookie]",
            "aliases": [],
            "example": "예: 세션 기반 로그인에서는 쿠키[Cookie]에 세션 식별자를 담는다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-20",
            "title": "세션",
            "section": "인증 / 세션 / 토큰",
            "prompt": "서버가 사용자 로그인 상태를 저장해 두는 방식.",
            "answer": "Session",
            "displayAnswer": "세션[Session]",
            "aliases": [],
            "example": "예: 서버는 세션[Session] 저장소에서 로그인 상태를 확인한다.",
            "diagram": "sequenceDiagram\n  participant B as 브라우저\n  participant S as 서버\n  participant R as 저장소\n  B->>S: 로그인\n  S->>R: sid=abc → kim 저장\n  S-->>B: 쿠키 sid=abc\n  B->>S: 다음 요청 (sid=abc)\n  S->>R: abc는 누구?\n  R-->>S: kim (로그인 상태)",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__로그인을-무엇으로-유지할까",
                "title": "로그인을 무엇으로 유지할까"
              }
            ]
          },
          {
            "id": "rule-rest-readme-rest-term-21",
            "title": "토큰 인증",
            "section": "인증 / 세션 / 토큰",
            "prompt": "서버가 상태를 저장하지 않고, 클라이언트가 토큰을 보관하는 방식.",
            "answer": "Token Authentication",
            "displayAnswer": "토큰 인증[Token Authentication]",
            "aliases": [],
            "example": "예: 모바일 앱은 토큰 인증[Token Authentication]을 많이 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-22",
            "title": "제이더블유티",
            "section": "인증 / 세션 / 토큰",
            "prompt": "JSON 형태로 서명된 토큰을 이용하는 인증 방식.",
            "answer": "JWT",
            "displayAnswer": "제이더블유티[JWT]",
            "aliases": [],
            "example": "예: 로그인 성공 후 JWT를 발급해서 API 호출에 사용한다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__로그인을-무엇으로-유지할까",
                "title": "로그인을 무엇으로 유지할까"
              }
            ]
          },
          {
            "id": "rule-rest-readme-rest-term-23",
            "title": "베어러 토큰",
            "section": "인증 / 세션 / 토큰",
            "prompt": "인증 정보를 요청 헤더에 넣어 보내는 방식.",
            "answer": "Bearer Token",
            "displayAnswer": "베어러 토큰[Bearer Token]",
            "aliases": [],
            "example": "예: `Authorization: Bearer <token>` 형식으로 보낸다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-24",
            "title": "동일 출처 정책",
            "section": "CORS / 브라우저 보안",
            "prompt": "브라우저가 다른 출처 간 요청을 제한하는 보안 정책.",
            "answer": "Same-Origin Policy",
            "displayAnswer": "동일 출처 정책[Same-Origin Policy]",
            "aliases": [],
            "example": "예: 포트가 다르면 동일 출처 정책[Same-Origin Policy]에 걸릴 수 있다.",
            "diagram": "flowchart LR\n  P[페이지<br/>a.com] -->|같은 출처 a.com| OK[허용]\n  P -->|다른 출처 b.com| BL[브라우저가 응답 읽기 차단<br/>CORS 허용 시만 통과]",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-25",
            "title": "교차 출처 리소스 공유",
            "section": "CORS / 브라우저 보안",
            "prompt": "다른 출처 요청을 허용할지 정하는 브라우저 보안 규칙.",
            "answer": "CORS",
            "displayAnswer": "교차 출처 리소스 공유[CORS]",
            "aliases": [],
            "example": "예: 프론트와 API 서버 도메인이 다르면 CORS 설정이 필요하다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-26",
            "title": "프리플라이트 요청",
            "section": "CORS / 브라우저 보안",
            "prompt": "본 요청 전에 브라우저가 미리 보내는 사전 확인 요청.",
            "answer": "Preflight Request",
            "displayAnswer": "프리플라이트 요청[Preflight Request]",
            "aliases": [],
            "example": "예: `OPTIONS` 메서드로 프리플라이트 요청[Preflight Request]이 먼저 간다.",
            "diagram": "sequenceDiagram\n  participant B as 브라우저\n  participant S as 다른 출처 API\n  B->>S: OPTIONS /orders (? 사전 확인)\n  S-->>B: 허용 출처·메서드·헤더\n  B->>S: POST /orders (본 요청)\n  S-->>B: 201",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-27",
            "title": "출처 허용 헤더",
            "section": "CORS / 브라우저 보안",
            "prompt": "서버가 어떤 출처를 허용하는지 알려주는 응답 헤더.",
            "answer": "Access-Control-Allow-Origin",
            "displayAnswer": "출처 허용 헤더[Access-Control-Allow-Origin]",
            "aliases": [],
            "example": "예: 개발 환경에서는 `http://localhost:3000`만 허용할 수 있다.",
            "relatedDrills": []
          },
          {
            "id": "rule-rest-readme-rest-term-31",
            "title": "페이지네이션",
            "section": "실무 패턴",
            "prompt": "페이지 목록을 여러 조각으로 나눠서 조회하는 패턴.",
            "answer": "Pagination",
            "displayAnswer": "페이지네이션[Pagination]",
            "aliases": [],
            "example": "예: `/posts?page=2&limit=20`처럼 페이지네이션을 건다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__긴-목록을-어떻게-나눠-받을까",
                "title": "긴 목록을 어떻게 나눠 받을까"
              }
            ]
          },
          {
            "id": "rule-rest-readme-rest-term-32",
            "title": "멱등성",
            "section": "실무 패턴",
            "prompt": "같은 요청을 여러 번 보내도 결과가 같아야 하는 성질.",
            "answer": "Idempotency",
            "displayAnswer": "멱등성[Idempotency]",
            "aliases": [],
            "example": "예: 같은 삭제 요청을 두 번 보내도 최종 상태는 같아야 한다.",
            "diagram": "flowchart LR\n  A[PUT /users/1 name=kim] -->|1번| R[name=kim]\n  A -->|3번 반복| R\n  B[POST /orders] -->|1번| R1[주문 1건]\n  B -->|3번 반복| R3[주문 3건]",
            "relatedDrills": []
          },
          {
            "id": "rest-content-type",
            "title": "Content-Type",
            "section": "주요 헤더",
            "prompt": "요청·응답 바디의 데이터 형식을 알려 주는 헤더. JSON이면 application/json을 쓴다.",
            "answer": "Content-Type",
            "displayAnswer": "Content-Type",
            "aliases": [],
            "example": "예: POST JSON을 보낼 때 Content-Type을 application/json으로 둔다.",
            "relatedDrills": []
          },
          {
            "id": "rest-authorization",
            "title": "Authorization",
            "section": "주요 헤더",
            "prompt": "로그인 토큰 등 인증 정보를 담는 요청 헤더. Bearer 토큰과 함께 자주 쓴다.",
            "answer": "Authorization",
            "displayAnswer": "Authorization",
            "aliases": [],
            "example": "예: Authorization 헤더에 Bearer 토큰을 넣어 API를 호출한다.",
            "relatedDrills": []
          },
          {
            "id": "rest-accept",
            "title": "Accept",
            "section": "주요 헤더",
            "prompt": "클라이언트가 받고 싶은 응답 형식을 서버에 알리는 헤더.",
            "answer": "Accept",
            "displayAnswer": "Accept",
            "aliases": [],
            "example": "예: Accept에 application/json을 넣으면 JSON 응답을 기대한다는 뜻이다.",
            "relatedDrills": []
          },
          {
            "id": "rest-header-cache-control",
            "title": "캐시 지시",
            "section": "주요 헤더",
            "prompt": "사본을 저장해도 되는지, 얼마 동안 써도 되는지 알려 주는 헤더. no-store · no-cache · max-age 값을 쓴다.",
            "answer": "Cache-Control",
            "displayAnswer": "Cache-Control",
            "aliases": [],
            "example": "예: 빌드된 JS 파일은 Cache-Control에 max-age를 길게 둔다.",
            "relatedDrills": []
          },
          {
            "id": "rest-header-etag",
            "title": "응답 버전 표",
            "section": "주요 헤더",
            "prompt": "응답 내용의 버전을 나타내는 응답 헤더. 다음 요청에서 이 값으로 바뀌었는지 묻는다.",
            "answer": "ETag",
            "displayAnswer": "ETag",
            "aliases": [],
            "example": "예: 응답의 ETag가 \"v7\"이면 다음엔 그 값으로 변경 여부를 묻는다.",
            "relatedDrills": []
          },
          {
            "id": "rest-header-if-none-match",
            "title": "버전 확인 요청",
            "section": "주요 헤더",
            "prompt": "내가 가진 사본의 버전을 보내 같으면 본문 없이 304를 받게 하는 요청 헤더.",
            "answer": "If-None-Match",
            "displayAnswer": "If-None-Match",
            "aliases": [],
            "example": "예: If-None-Match에 지난 ETag를 실으면 바뀌지 않았을 때 304가 온다.",
            "relatedDrills": []
          },
          {
            "id": "rest-header-set-cookie",
            "title": "쿠키 맡기기",
            "section": "주요 헤더",
            "prompt": "서버가 브라우저에 값을 저장하라고 보내는 응답 헤더. HttpOnly·Secure·SameSite 속성을 붙인다.",
            "answer": "Set-Cookie",
            "displayAnswer": "Set-Cookie",
            "aliases": [],
            "example": "예: 로그인 응답의 Set-Cookie로 세션 id를 맡긴다.",
            "relatedDrills": []
          },
          {
            "id": "rest-header-location",
            "title": "새 주소",
            "section": "주요 헤더",
            "prompt": "201 Created의 새 자원 주소나, 301·302 리다이렉트의 이동할 주소를 알려 주는 응답 헤더.",
            "answer": "Location",
            "displayAnswer": "Location",
            "aliases": [],
            "example": "예: 주문을 만들면 201과 함께 Location에 /orders/1024가 온다.",
            "relatedDrills": []
          },
          {
            "id": "rest-header-retry-after",
            "title": "재시도 대기",
            "section": "주요 헤더",
            "prompt": "429나 503 응답에서 몇 초 뒤에 다시 요청하라고 알려 주는 헤더.",
            "answer": "Retry-After",
            "displayAnswer": "Retry-After",
            "aliases": [],
            "example": "예: 429가 오면 Retry-After 초만큼 기다렸다가 다시 보낸다.",
            "relatedDrills": []
          },
          {
            "id": "rest-header-origin",
            "title": "요청 출처",
            "section": "주요 헤더",
            "prompt": "이 요청을 보낸 화면의 출처(스킴·도메인·포트)를 브라우저가 실어 보내는 요청 헤더. CORS 판단의 기준이다.",
            "answer": "Origin",
            "displayAnswer": "Origin",
            "aliases": [],
            "example": "예: shop.test 화면이 API를 부르면 Origin에 https://shop.test가 실린다.",
            "relatedDrills": []
          },
          {
            "id": "rest-header-range",
            "title": "범위 요청",
            "section": "주요 헤더",
            "prompt": "큰 파일의 일부 바이트만 달라고 하는 요청 헤더. 영상 재생·이어받기에 쓴다.",
            "answer": "Range",
            "displayAnswer": "Range",
            "aliases": [],
            "example": "예: 음악 앞부분만 받으려면 Range에 bytes=0-1023을 싣는다.",
            "relatedDrills": []
          },
          {
            "id": "rest-header-content-encoding",
            "title": "압축 방식",
            "section": "주요 헤더",
            "prompt": "응답 본문을 어떤 방식으로 압축했는지 알려 주는 응답 헤더. 요청의 Accept-Encoding에 대한 답이다.",
            "answer": "Content-Encoding",
            "displayAnswer": "Content-Encoding",
            "aliases": [],
            "example": "예: Content-Encoding이 gzip이면 브라우저가 풀어서 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "rest-status-206",
            "title": "부분 응답",
            "section": "자주 보는 상태 코드",
            "prompt": "Range 요청에 대해 파일의 일부만 보냈다는 상태 코드. Content-Range에 범위가 적힌다.",
            "answer": "206 Partial Content",
            "displayAnswer": "부분 응답[206 Partial Content]",
            "aliases": [],
            "example": "예: 영상 플레이어는 부분 응답[206 Partial Content]으로 조금씩 받는다.",
            "relatedDrills": []
          },
          {
            "id": "rest-application-json",
            "title": "JSON 바디",
            "section": "바디 전송 방식",
            "prompt": "본문을 JSON으로 보내는 가장 흔한 REST 방식. Content-Type은 application/json.",
            "answer": "application/json",
            "displayAnswer": "application/json",
            "aliases": [
              "JSON Body"
            ],
            "example": "예: 로그인 API는 보통 application/json으로 id와 pw를 보낸다.",
            "relatedDrills": []
          },
          {
            "id": "rest-form-urlencoded",
            "title": "폼 URL 인코딩",
            "section": "바디 전송 방식",
            "prompt": "HTML form처럼 key=value&... 형태로 바디를 보내는 방식.",
            "answer": "application/x-www-form-urlencoded",
            "displayAnswer": "application/x-www-form-urlencoded",
            "aliases": [
              "Form URL Encoded"
            ],
            "example": "예: 전통적인 로그인 form은 application/x-www-form-urlencoded를 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "rest-multipart",
            "title": "멀티파트",
            "section": "바디 전송 방식",
            "prompt": "파일 업로드처럼 텍스트와 바이너리를 한 요청에 섞어 보낼 때 쓰는 바디 형식.",
            "answer": "multipart/form-data",
            "displayAnswer": "multipart/form-data",
            "aliases": [
              "Multipart"
            ],
            "example": "예: 프로필 이미지 업로드는 multipart/form-data로 보낸다.",
            "relatedDrills": []
          },
          {
            "id": "rest-local-storage",
            "title": "로컬 스토리지",
            "section": "브라우저 저장소",
            "prompt": "브라우저에 장기 저장하는 키-값 저장소. 탭을 닫아도 남고, 요청에 자동으로 안 붙는다.",
            "answer": "localStorage",
            "displayAnswer": "localStorage",
            "aliases": [],
            "example": "예: JWT를 localStorage에 두고 Authorization 헤더에 직접 넣는다.",
            "relatedDrills": []
          },
          {
            "id": "rest-session-storage",
            "title": "세션 스토리지",
            "section": "브라우저 저장소",
            "prompt": "탭(세션)이 열려 있는 동안만 유지되는 브라우저 키-값 저장소.",
            "answer": "sessionStorage",
            "displayAnswer": "sessionStorage",
            "aliases": [],
            "example": "예: 임시 입력값은 sessionStorage에 두면 탭을 닫을 때 사라진다.",
            "relatedDrills": []
          },
          {
            "id": "rest-httponly",
            "title": "HttpOnly 쿠키",
            "section": "브라우저 저장소",
            "prompt": "JavaScript에서 읽지 못하게 막아 XSS로 토큰이 훔쳐지기 어렵게 하는 쿠키 옵션.",
            "answer": "HttpOnly",
            "displayAnswer": "HttpOnly",
            "aliases": [
              "httpOnly"
            ],
            "example": "예: 세션 쿠키는 httpOnly로 심어 document.cookie로 못 읽게 한다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__로그인을-무엇으로-유지할까",
                "title": "로그인을 무엇으로 유지할까"
              }
            ]
          },
          {
            "id": "rest-options",
            "title": "OPTIONS",
            "section": "HTTP 메서드",
            "prompt": "CORS 프리플라이트처럼 본 요청 전에 허용 여부를 묻는 데 쓰는 메서드.",
            "answer": "OPTIONS",
            "displayAnswer": "OPTIONS",
            "aliases": [],
            "example": "예: 브라우저가 먼저 OPTIONS로 서버 CORS 허용을 확인한다.",
            "relatedDrills": []
          },
          {
            "id": "rest-credentials",
            "title": "credentials",
            "section": "CORS / 브라우저 보안",
            "prompt": "교차 출처 요청에 쿠키를 포함할지 정하는 옵션. 서버도 Allow-Credentials를 허용해야 한다.",
            "answer": "credentials",
            "displayAnswer": "credentials",
            "aliases": [
              "Access-Control-Allow-Credentials"
            ],
            "example": "예: fetch에 credentials include와 서버 CORS credentials true를 맞춘다.",
            "relatedDrills": []
          },
          {
            "id": "rest-openapi",
            "title": "OpenAPI",
            "section": "API 계약",
            "prompt": "REST API의 경로·메서드·스키마·응답을 기계가 읽을 수 있게 기술하는 명세 표준. Swagger UI와 함께 쓴다.",
            "answer": "OpenAPI",
            "displayAnswer": "OpenAPI[OpenAPI / Swagger]",
            "aliases": [
              "Swagger",
              "OpenAPI Spec"
            ],
            "example": "예: 프론트는 OpenAPI 스키마로 타입과 목을 맞춘다.",
            "relatedDrills": []
          },
          {
            "id": "rest-api-contract",
            "title": "API 계약",
            "section": "API 계약",
            "prompt": "프론트와 백엔드가 합의한 요청·응답·에러 규칙. 명세가 바뀌면 양쪽이 같이 맞춘다.",
            "answer": "API Contract",
            "displayAnswer": "API 계약[API Contract]",
            "aliases": [
              "Contract"
            ],
            "example": "예: 필드명을 바꾸기 전에 API Contract를 먼저 갱신한다.",
            "relatedDrills": []
          },
          {
            "id": "rest-status-204",
            "title": "내용 없음",
            "section": "자주 보는 상태 코드",
            "prompt": "성공했지만 돌려줄 본문이 없다는 상태 코드.",
            "answer": "204 No Content",
            "displayAnswer": "내용 없음[204 No Content]",
            "aliases": [],
            "example": "예: 삭제 성공은 내용 없음[204 No Content]으로 응답한다.",
            "relatedDrills": []
          },
          {
            "id": "rest-status-304",
            "title": "변경 없음",
            "section": "자주 보는 상태 코드",
            "prompt": "캐시한 내용을 그대로 써도 된다는 상태 코드.",
            "answer": "304 Not Modified",
            "displayAnswer": "변경 없음[304 Not Modified]",
            "aliases": [],
            "example": "예: 변경 없음[304 Not Modified]이면 본문을 받지 않는다.",
            "diagram": "sequenceDiagram\n  participant B as 브라우저\n  participant S as 서버\n  B->>S: GET /logo.png\n  S-->>B: 200 + ETag: v7\n  B->>S: GET /logo.png (If-None-Match: v7)\n  S-->>B: 본문 없음 — 그대로 써라\n  Note over B: 저장해 둔 사본 사용",
            "relatedDrills": []
          },
          {
            "id": "rest-status-409",
            "title": "충돌",
            "section": "자주 보는 상태 코드",
            "prompt": "현재 자원 상태와 맞지 않아 처리할 수 없다는 상태 코드.",
            "answer": "409 Conflict",
            "displayAnswer": "충돌[409 Conflict]",
            "aliases": [],
            "example": "예: 이메일이 중복되면 충돌[409 Conflict]을 돌려준다.",
            "relatedDrills": []
          },
          {
            "id": "rest-status-422",
            "title": "처리 불가 내용",
            "section": "자주 보는 상태 코드",
            "prompt": "형식은 맞지만 값이 규칙에 어긋난다는 상태 코드.",
            "answer": "422 Unprocessable Entity",
            "displayAnswer": "처리 불가 내용[422 Unprocessable Entity]",
            "aliases": [],
            "example": "예: 검증 실패는 처리 불가 내용[422 Unprocessable Entity]으로 준다.",
            "relatedDrills": []
          },
          {
            "id": "rest-status-429",
            "title": "요청 과다",
            "section": "자주 보는 상태 코드",
            "prompt": "정해진 한도를 넘겨 요청했다는 상태 코드.",
            "answer": "429 Too Many Requests",
            "displayAnswer": "요청 과다[429 Too Many Requests]",
            "aliases": [],
            "example": "예: 요청 과다[429 Too Many Requests]면 잠시 뒤 재시도한다.",
            "relatedDrills": []
          },
          {
            "id": "rest-status-502",
            "title": "잘못된 게이트웨이",
            "section": "자주 보는 상태 코드",
            "prompt": "프록시가 상위 서버에서 잘못된 응답을 받았다는 상태 코드.",
            "answer": "502 Bad Gateway",
            "displayAnswer": "잘못된 게이트웨이[502 Bad Gateway]",
            "aliases": [],
            "example": "예: 앱 서버가 죽어 잘못된 게이트웨이[502 Bad Gateway]가 났다.",
            "relatedDrills": []
          },
          {
            "id": "rest-status-503",
            "title": "서비스 이용 불가",
            "section": "자주 보는 상태 코드",
            "prompt": "과부하나 점검으로 지금 처리할 수 없다는 상태 코드.",
            "answer": "503 Service Unavailable",
            "displayAnswer": "서비스 이용 불가[503 Service Unavailable]",
            "aliases": [],
            "example": "예: 점검 중에는 서비스 이용 불가[503 Service Unavailable]를 준다.",
            "relatedDrills": []
          },
          {
            "id": "rest-security-authentication",
            "title": "인증",
            "section": "보안",
            "prompt": "요청한 사람이 누구인지 확인하는 것. 실패하면 401.",
            "answer": "Authentication",
            "displayAnswer": "인증[Authentication]",
            "aliases": [],
            "example": "예: 토큰이 만료되면 인증[Authentication]부터 실패한다.",
            "relatedDrills": []
          },
          {
            "id": "rest-security-authorization",
            "title": "인가",
            "section": "보안",
            "prompt": "확인된 사용자가 그 일을 할 권한이 있는지 판단하는 것. 실패하면 403.",
            "answer": "Authorization",
            "displayAnswer": "인가[Authorization]",
            "aliases": [],
            "example": "예: 로그인했어도 인가[Authorization]가 없으면 403이다.",
            "relatedDrills": []
          },
          {
            "id": "rest-security-oauth",
            "title": "오어스",
            "section": "보안",
            "prompt": "비밀번호를 넘기지 않고 다른 서비스에 권한을 위임하는 표준.",
            "answer": "OAuth",
            "displayAnswer": "오어스[OAuth]",
            "aliases": [],
            "example": "예: 구글 로그인은 오어스[OAuth]로 연동한다.",
            "diagram": "sequenceDiagram\n  participant U as 사용자\n  participant A as 내 앱\n  participant G as 구글\n  U->>A: 구글로 로그인\n  A->>G: 권한 요청 (리다이렉트)\n  U->>G: 구글에서 로그인·동의\n  G-->>A: 인가 코드\n  A->>G: 코드 → 액세스 토큰 교환\n  Note over A: 비밀번호는 받지 않음",
            "relatedDrills": []
          },
          {
            "id": "rest-security-sso",
            "title": "통합 로그인",
            "section": "보안",
            "prompt": "한 번 로그인으로 여러 서비스를 쓰게 하는 방식.",
            "answer": "SSO",
            "displayAnswer": "통합 로그인[SSO]",
            "aliases": [],
            "example": "예: 사내 도구는 통합 로그인[SSO]으로 묶었다.",
            "diagram": "flowchart LR\n  U[사용자] -->|한 번 로그인| IDP[(통합 인증 서버)]\n  IDP -->|인증 확인| M[메일]\n  IDP -->|인증 확인| W[위키]\n  IDP -->|인증 확인| H[인사 시스템]",
            "relatedDrills": []
          },
          {
            "id": "rest-security-refresh-token",
            "title": "리프레시 토큰",
            "section": "보안",
            "prompt": "만료된 액세스 토큰을 다시 발급받는 데 쓰는 토큰.",
            "answer": "Refresh Token",
            "displayAnswer": "리프레시 토큰[Refresh Token]",
            "aliases": [],
            "example": "예: 리프레시 토큰[Refresh Token]은 HttpOnly 쿠키에 둔다.",
            "diagram": "sequenceDiagram\n  participant B as 브라우저\n  participant S as API\n  B->>S: 요청 + 액세스 토큰\n  S-->>B: 401 만료\n  B->>S: POST /token (? 긴 수명 토큰)\n  S-->>B: 새 액세스 토큰\n  B->>S: 원래 요청 재시도\n  S-->>B: 200",
            "relatedDrills": []
          },
          {
            "id": "rest-security-xss",
            "title": "교차 사이트 스크립팅",
            "section": "보안",
            "prompt": "공격자의 스크립트가 다른 사용자의 브라우저에서 실행되는 공격.",
            "answer": "XSS",
            "displayAnswer": "교차 사이트 스크립팅[XSS]",
            "aliases": [],
            "example": "예: 사용자 입력을 그대로 그리면 교차 사이트 스크립팅[XSS]에 뚫린다.",
            "relatedDrills": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__로그인을-무엇으로-유지할까",
                "title": "로그인을 무엇으로 유지할까"
              }
            ]
          },
          {
            "id": "rest-security-csrf",
            "title": "교차 사이트 요청 위조",
            "section": "보안",
            "prompt": "로그인된 사용자의 브라우저로 원치 않는 요청을 보내게 하는 공격.",
            "answer": "CSRF",
            "displayAnswer": "교차 사이트 요청 위조[CSRF]",
            "aliases": [],
            "example": "예: 쿠키 인증이면 교차 사이트 요청 위조[CSRF] 방어가 필요하다.",
            "diagram": "sequenceDiagram\n  participant U as 사용자 브라우저\n  participant E as 악성 사이트\n  participant B as 은행\n  Note over U,B: 은행에 로그인된 상태 (쿠키 있음)\n  U->>E: 악성 페이지 방문\n  E-->>U: 숨은 폼 자동 제출\n  U->>B: POST /transfer (쿠키 자동 첨부)\n  Note over B: 본인 요청인 줄 알고 처리",
            "relatedDrills": []
          },
          {
            "id": "rest-security-sql-injection",
            "title": "SQL 삽입",
            "section": "보안",
            "prompt": "입력값으로 쿼리 구조를 바꿔 DB를 조작하는 공격.",
            "answer": "SQL Injection",
            "displayAnswer": "SQL 삽입[SQL Injection]",
            "aliases": [],
            "example": "예: 파라미터 바인딩으로 SQL 삽입[SQL Injection]을 막는다.",
            "relatedDrills": []
          },
          {
            "id": "rest-security-hashing",
            "title": "해싱",
            "section": "보안",
            "prompt": "원문을 되돌릴 수 없는 고정 길이 값으로 바꾸는 것.",
            "answer": "Hashing",
            "displayAnswer": "해싱[Hashing]",
            "aliases": [],
            "example": "예: 비밀번호는 암호화가 아니라 해싱[Hashing]해서 저장한다.",
            "relatedDrills": []
          },
          {
            "id": "rest-network-https",
            "title": "보안 HTTP",
            "section": "네트워크",
            "prompt": "TLS로 통신 내용을 암호화한 HTTP.",
            "answer": "HTTPS",
            "displayAnswer": "보안 HTTP[HTTPS]",
            "aliases": [],
            "example": "예: 쿠키의 Secure 옵션은 보안 HTTP[HTTPS]에서만 전송된다.",
            "relatedDrills": []
          },
          {
            "id": "rest-network-dns",
            "title": "도메인 이름 시스템",
            "section": "네트워크",
            "prompt": "도메인 이름을 IP 주소로 바꿔 주는 시스템.",
            "answer": "DNS",
            "displayAnswer": "도메인 이름 시스템[DNS]",
            "aliases": [],
            "example": "예: 도메인을 옮긴 뒤 도메인 이름 시스템[DNS] 전파를 기다렸다.",
            "diagram": "sequenceDiagram\n  participant B as 브라우저\n  participant R as 이름 서버\n  participant S as 웹 서버\n  B->>R: example.com 주소는?\n  R-->>B: 93.184.216.34\n  B->>S: 93.184.216.34로 접속",
            "relatedDrills": []
          },
          {
            "id": "rest-network-cdn",
            "title": "콘텐츠 전송 네트워크",
            "section": "네트워크",
            "prompt": "사용자와 가까운 서버에서 정적 파일을 내려 주는 네트워크.",
            "answer": "CDN",
            "displayAnswer": "콘텐츠 전송 네트워크[CDN]",
            "aliases": [],
            "example": "예: 이미지는 콘텐츠 전송 네트워크[CDN]로 서빙한다.",
            "relatedDrills": []
          },
          {
            "id": "rest-network-websocket",
            "title": "웹소켓",
            "section": "네트워크",
            "prompt": "서버와 클라이언트가 연결을 유지하며 양방향으로 통신하는 프로토콜.",
            "answer": "WebSocket",
            "displayAnswer": "웹소켓[WebSocket]",
            "aliases": [],
            "example": "예: 채팅은 웹소켓[WebSocket]으로 구현했다.",
            "relatedDrills": []
          },
          {
            "id": "rest-network-polling",
            "title": "폴링",
            "section": "네트워크",
            "prompt": "변경이 있는지 일정 간격으로 서버에 계속 묻는 방식.",
            "answer": "Polling",
            "displayAnswer": "폴링[Polling]",
            "aliases": [],
            "example": "예: 처리 상태는 5초 폴링[Polling]으로 확인한다.",
            "relatedDrills": []
          }
        ]
      }
    ]
  },
  {
    "id": "terms-sql",
    "label": "SQL·DB",
    "folderName": "sql",
    "lessons": [
      {
        "id": "knowledge-terms-sql",
        "title": "SQL·DB 실무 용어",
        "fileName": "sql-terms.yaml",
        "sourcePath": "assets/raw/knowledge/terms/sql-terms.yaml",
        "parts": [
          {
            "id": "sql-rdb",
            "title": "관계형 데이터베이스",
            "section": "데이터 모델",
            "prompt": "데이터를 표(테이블)로 나누고, 키로 관계를 맺어 저장·조회하는 데이터베이스. MySQL, PostgreSQL, Oracle이 대표적이다.",
            "answer": "RDB",
            "displayAnswer": "RDB",
            "aliases": [
              "Relational Database",
              "RDBMS"
            ],
            "example": "예: 주문·회원처럼 관계가 분명한 도메인은 RDB가 잘 맞는다.",
            "relatedDrills": []
          },
          {
            "id": "sql-pk",
            "title": "기본 키",
            "section": "키 / 제약",
            "prompt": "테이블에서 각 행을 유일하게 식별하는 컬럼(또는 컬럼 조합). null을 허용하지 않는다.",
            "answer": "PK",
            "displayAnswer": "PK",
            "aliases": [
              "Primary Key"
            ],
            "example": "예: users 테이블의 user_id를 PK로 잡았다.",
            "relatedDrills": []
          },
          {
            "id": "sql-fk",
            "title": "외래 키",
            "section": "키 / 제약",
            "prompt": "다른 테이블의 기본 키를 참조해 두 테이블의 관계를 강제하는 키.",
            "answer": "FK",
            "displayAnswer": "FK",
            "aliases": [
              "Foreign Key"
            ],
            "example": "예: orders.user_id는 users.user_id를 가리키는 FK다.",
            "relatedDrills": []
          },
          {
            "id": "sql-uk",
            "title": "유니크 키",
            "section": "키 / 제약",
            "prompt": "테이블 안에서 값이 중복되지 않도록 막는 제약. 기본 키가 아니어도 쓸 수 있다.",
            "answer": "UK",
            "displayAnswer": "UK",
            "aliases": [
              "Unique Key",
              "Unique Constraint"
            ],
            "example": "예: 이메일은 로그인 식별자라서 UK로 걸었다.",
            "relatedDrills": []
          },
          {
            "id": "sql-ddl",
            "title": "데이터 정의 언어",
            "section": "SQL 분류",
            "prompt": "테이블·인덱스·제약 같은 구조(스키마)를 정의하거나 변경하는 SQL 분류. CREATE, ALTER, DROP이 여기에 속한다.",
            "answer": "DDL",
            "displayAnswer": "DDL",
            "aliases": [
              "Data Definition Language"
            ],
            "example": "예: 컬럼 추가는 DDL이라 배포 전에 마이그레이션으로 돌린다.",
            "relatedDrills": []
          },
          {
            "id": "sql-dml",
            "title": "데이터 조작 언어",
            "section": "SQL 분류",
            "prompt": "테이블의 실제 데이터를 조회·추가·수정·삭제하는 SQL 분류. SELECT, INSERT, UPDATE, DELETE가 여기에 속한다.",
            "answer": "DML",
            "displayAnswer": "DML",
            "aliases": [
              "Data Manipulation Language"
            ],
            "example": "예: 주문 상태 변경은 DML이라 트랜잭션으로 묶는 편이 안전하다.",
            "relatedDrills": []
          },
          {
            "id": "sql-schema",
            "title": "스키마",
            "section": "데이터 모델",
            "prompt": "테이블, 컬럼, 타입, 제약 등 데이터베이스 구조의 설계·정의.",
            "answer": "Schema",
            "displayAnswer": "Schema",
            "aliases": [],
            "example": "예: 스키마를 먼저 잡고 나서 애플리케이션 코드를 맞췄다.",
            "relatedDrills": []
          },
          {
            "id": "sql-index",
            "title": "인덱스",
            "section": "성능 / 구조",
            "prompt": "특정 컬럼 조회를 빠르게 하기 위해 미리 만들어 두는 검색용 자료구조. 쓰기가 조금 느려질 수 있다.",
            "answer": "Index",
            "displayAnswer": "Index",
            "aliases": [],
            "example": "예: WHERE email = ?가 잦아서 email에 index를 걸었다.",
            "relatedDrills": []
          },
          {
            "id": "sql-constraint",
            "title": "제약 조건",
            "section": "키 / 제약",
            "prompt": "PK, FK, UK, NOT NULL처럼 데이터가 지켜야 할 규칙을 데이터베이스가 강제하는 장치.",
            "answer": "Constraint",
            "displayAnswer": "Constraint",
            "aliases": [],
            "example": "예: 음수 재고를 막으려면 check constraint를 검토한다.",
            "relatedDrills": []
          },
          {
            "id": "sql-normalization",
            "title": "정규화",
            "section": "데이터 모델",
            "prompt": "중복을 줄이고 이상(anomaly)을 막기 위해 테이블을 논리적으로 나누는 설계 과정.",
            "answer": "Normalization",
            "displayAnswer": "Normalization",
            "aliases": [],
            "example": "예: 주소가 여러 곳에 중복되어 정규화로 분리했다.",
            "relatedDrills": []
          },
          {
            "id": "sql-transaction",
            "title": "트랜잭션",
            "section": "트랜잭션",
            "prompt": "여러 쿼리를 하나의 작업 단위로 묶어 전부 성공하거나 전부 취소되게 하는 개념.",
            "answer": "Transaction",
            "displayAnswer": "Transaction",
            "aliases": [],
            "example": "예: 이체 로직은 transaction으로 묶어야 중간 실패를 막는다.",
            "relatedDrills": []
          },
          {
            "id": "sql-acid",
            "title": "ACID",
            "section": "트랜잭션",
            "prompt": "트랜잭션이 보장해야 할 네 성질. 원자성[Atomicity], 일관성[Consistency], 격리[Isolation], 지속성[Durability].",
            "answer": "ACID",
            "displayAnswer": "ACID",
            "aliases": [],
            "example": "예: 결제 DB는 ACID를 강하게 보장하는 쪽을 고른다.",
            "relatedDrills": []
          },
          {
            "id": "sql-orm",
            "title": "객체 관계 매핑",
            "section": "도구",
            "prompt": "Prisma, TypeORM처럼 테이블을 객체로 다루게 해 SQL을 직접 쓰지 않아도 되게 하는 기법.",
            "answer": "ORM",
            "displayAnswer": "ORM",
            "aliases": [
              "Object-Relational Mapping"
            ],
            "example": "예: Prisma 같은 ORM을 쓰면 쿼리를 코드로 작성할 수 있다.",
            "relatedDrills": []
          },
          {
            "id": "sql-extra-join",
            "title": "조인",
            "section": "운영 / 확장",
            "prompt": "여러 테이블의 행을 연결 조건으로 합쳐 조회하는 것.",
            "answer": "Join",
            "displayAnswer": "조인[Join]",
            "aliases": [],
            "example": "예: 주문과 사용자를 조인[Join]해서 내려 주자.",
            "relatedDrills": []
          },
          {
            "id": "sql-extra-migration",
            "title": "마이그레이션",
            "section": "운영 / 확장",
            "prompt": "스키마 변경을 버전으로 관리해 적용하는 작업.",
            "answer": "Migration",
            "displayAnswer": "마이그레이션[Migration]",
            "aliases": [],
            "example": "예: 컬럼 추가는 마이그레이션[Migration] 파일로 남긴다.",
            "relatedDrills": []
          },
          {
            "id": "sql-extra-replication",
            "title": "복제",
            "section": "운영 / 확장",
            "prompt": "데이터를 여러 DB 서버에 복사해 두는 구성.",
            "answer": "Replication",
            "displayAnswer": "복제[Replication]",
            "aliases": [],
            "example": "예: 읽기 부하는 복제[Replication] 서버로 분산한다.",
            "relatedDrills": []
          },
          {
            "id": "sql-extra-sharding",
            "title": "샤딩",
            "section": "운영 / 확장",
            "prompt": "데이터를 기준값에 따라 여러 DB로 나눠 저장하는 방식.",
            "answer": "Sharding",
            "displayAnswer": "샤딩[Sharding]",
            "aliases": [],
            "example": "예: 테이블이 너무 커져 샤딩[Sharding]을 검토한다.",
            "relatedDrills": []
          },
          {
            "id": "sql-extra-nosql",
            "title": "비관계형 DB",
            "section": "운영 / 확장",
            "prompt": "테이블 관계 대신 문서나 키-값 등으로 저장하는 DB.",
            "answer": "NoSQL",
            "displayAnswer": "비관계형 DB[NoSQL]",
            "aliases": [],
            "example": "예: 세션 저장은 비관계형 DB[NoSQL]가 어울린다.",
            "relatedDrills": []
          },
          {
            "id": "sql-extra-isolation-level",
            "title": "격리 수준",
            "section": "운영 / 확장",
            "prompt": "동시에 도는 트랜잭션이 서로의 변경을 얼마나 보는지 정한 단계.",
            "answer": "Isolation Level",
            "displayAnswer": "격리 수준[Isolation Level]",
            "aliases": [],
            "example": "예: 격리 수준[Isolation Level]을 올리면 동시 처리량이 줄어든다.",
            "relatedDrills": []
          },
          {
            "id": "sql-extra-connection-pool",
            "title": "커넥션 풀",
            "section": "운영 / 확장",
            "prompt": "DB 연결을 미리 만들어 두고 재사용하는 묶음.",
            "answer": "Connection Pool",
            "displayAnswer": "커넥션 풀[Connection Pool]",
            "aliases": [],
            "example": "예: 커넥션 풀[Connection Pool]이 고갈돼 요청이 밀렸다.",
            "relatedDrills": []
          },
          {
            "id": "sql-extra-soft-delete",
            "title": "소프트 삭제",
            "section": "운영 / 확장",
            "prompt": "행을 지우지 않고 삭제 표시만 남기는 방식.",
            "answer": "Soft Delete",
            "displayAnswer": "소프트 삭제[Soft Delete]",
            "aliases": [],
            "example": "예: 주문은 소프트 삭제[Soft Delete]로 이력을 남긴다.",
            "relatedDrills": []
          }
        ]
      }
    ]
  },
  {
    "id": "terms-symbol",
    "label": "기호·영문",
    "folderName": "symbol",
    "lessons": [
      {
        "id": "rule-dev-terms-symbol-english",
        "title": "기호·영문 명칭",
        "fileName": "symbol-terms.yaml",
        "sourcePath": "assets/raw/knowledge/terms/symbol-terms.yaml",
        "parts": [
          {
            "id": "symbol-parentheses",
            "title": "소괄호",
            "section": "괄호류",
            "prompt": "( ) — 함수 인자[argument]를 감싸는 괄호.",
            "answer": "parentheses",
            "displayAnswer": "parentheses",
            "aliases": [],
            "example": "예: 함수 호출은 parentheses 안에 인자를 넣는다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-square-brackets",
            "title": "대괄호",
            "section": "괄호류",
            "prompt": "[ ] — 배열 인덱스[index]에 쓰는 괄호.",
            "answer": "square brackets",
            "displayAnswer": "square brackets",
            "aliases": [],
            "example": "예: 배열 접근은 square brackets로 한다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-curly-brackets",
            "title": "중괄호",
            "section": "괄호류",
            "prompt": "{ } — 코드 블록[code block]을 감싸는 괄호.",
            "answer": "curly brackets",
            "displayAnswer": "curly brackets",
            "aliases": [],
            "example": "예: 함수 본문은 curly brackets로 감싼다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-angle-brackets",
            "title": "꺾쇠괄호",
            "section": "괄호류",
            "prompt": "< > — 태그[tag]나 제네릭에 쓰는 괄호. 단독으로는 less than / greater than.",
            "answer": "angle brackets",
            "displayAnswer": "angle brackets",
            "aliases": [],
            "example": "예: HTML 태그는 angle brackets로 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-hash",
            "title": "샵",
            "section": "기호",
            "prompt": "# — 번호나 해시태그, URL 조각[fragment]에 쓰는 기호.",
            "answer": "number sign",
            "displayAnswer": "number sign",
            "aliases": [
              "pound",
              "hash"
            ],
            "example": "예: URL 뒤의",
            "relatedDrills": []
          },
          {
            "id": "symbol-at",
            "title": "골뱅이",
            "section": "기호",
            "prompt": "@ — 이메일 주소나 데코레이터에 쓰는 기호.",
            "answer": "at sign",
            "displayAnswer": "at sign",
            "aliases": [],
            "example": "예: 이메일 주소는 at sign으로 도메인을 구분한다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-percent",
            "title": "퍼센트",
            "section": "기호",
            "prompt": "% — 백분율이나 나머지 연산에 쓰는 기호.",
            "answer": "percent sign",
            "displayAnswer": "percent sign",
            "aliases": [],
            "example": "예: 나머지 연산자도 percent sign을 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-asterisk",
            "title": "별표",
            "section": "기호",
            "prompt": "* — 곱셈이나 전체 선택[wildcard]에 쓰는 기호.",
            "answer": "asterisk",
            "displayAnswer": "asterisk",
            "aliases": [
              "star",
              "wildcard"
            ],
            "example": "예: 모든 파일을 뜻할 때 asterisk를 wildcard로 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-caret",
            "title": "캐럿",
            "section": "기호",
            "prompt": "^ — 문자열 시작이나 거듭제곱 표기에 쓰는 기호.",
            "answer": "caret",
            "displayAnswer": "caret",
            "aliases": [
              "circumflex"
            ],
            "example": "예: 정규식에서 caret은 문자열 시작을 뜻한다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-dollar",
            "title": "달러",
            "section": "기호",
            "prompt": "$ — 문자열 끝(정규식)이나 변수 표기에 쓰는 기호.",
            "answer": "dollar sign",
            "displayAnswer": "dollar sign",
            "aliases": [],
            "example": "예: 정규식에서 dollar sign은 문자열 끝을 뜻한다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-exclamation",
            "title": "느낌표",
            "section": "기호",
            "prompt": "! — 부정[not]에 쓰는 기호.",
            "answer": "exclamation mark",
            "displayAnswer": "exclamation mark",
            "aliases": [],
            "example": "예: 논리 부정은 exclamation mark로 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-question",
            "title": "물음표",
            "section": "기호",
            "prompt": "? — 삼항 연산자나 옵셔널에 쓰는 기호.",
            "answer": "question mark",
            "displayAnswer": "question mark",
            "aliases": [],
            "example": "예: 옵셔널 체이닝은 question mark와 dot을 붙여 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-colon",
            "title": "콜론",
            "section": "기호",
            "prompt": ": — 키와 값, 타입 표기를 구분하는 기호.",
            "answer": "colon",
            "displayAnswer": "colon",
            "aliases": [],
            "example": "예: 객체의 키와 값은 colon으로 구분한다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-semicolon",
            "title": "세미콜론",
            "section": "기호",
            "prompt": "; — 문장 끝을 표시하는 기호.",
            "answer": "semicolon",
            "displayAnswer": "semicolon",
            "aliases": [],
            "example": "예: 문장 끝에는 semicolon을 붙인다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-comma",
            "title": "쉼표",
            "section": "기호",
            "prompt": ", — 값이나 요소를 나누는 기호.",
            "answer": "comma",
            "displayAnswer": "comma",
            "aliases": [],
            "example": "예: 배열 요소는 comma로 나눈다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-period",
            "title": "마침표",
            "section": "기호",
            "prompt": ". — 속성 접근이나 파일 확장자에 쓰는 기호.",
            "answer": "period",
            "displayAnswer": "period",
            "aliases": [
              "dot"
            ],
            "example": "예: 객체 속성은 dot으로 접근한다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-hyphen",
            "title": "하이픈",
            "section": "기호",
            "prompt": "- — 복합어[compound word]나 CLI 옵션에 쓰는 기호.",
            "answer": "hyphen",
            "displayAnswer": "hyphen",
            "aliases": [
              "dash"
            ],
            "example": "예: CSS 속성 이름은 hyphen으로 잇는다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-underscore",
            "title": "밑줄",
            "section": "기호",
            "prompt": "_ — 변수 이름 연결이나 private 관례에 쓰는 기호.",
            "answer": "underscore",
            "displayAnswer": "underscore",
            "aliases": [],
            "example": "예: _private처럼 underscore로 내부용을 표시하기도 한다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-plus",
            "title": "더하기",
            "section": "기호",
            "prompt": "+ — 덧셈이나 문자열 연결에 쓰는 기호.",
            "answer": "plus sign",
            "displayAnswer": "plus sign",
            "aliases": [],
            "example": "예: 문자열 연결에도 plus sign을 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-equal",
            "title": "등호",
            "section": "기호",
            "prompt": "= — 값 할당[assign]에 쓰는 기호.",
            "answer": "equal sign",
            "displayAnswer": "equal sign",
            "aliases": [],
            "example": "예: 변수 할당은 equal sign으로 한다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-backslash",
            "title": "역슬래시",
            "section": "기호",
            "prompt": "\\ — 윈도우 파일 경로나 이스케이프에 쓰는 기호.",
            "answer": "backslash",
            "displayAnswer": "backslash",
            "aliases": [],
            "example": "예: 윈도우 경로 구분자는 backslash다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-forward-slash",
            "title": "슬래시",
            "section": "기호",
            "prompt": "/ — 유닉스 파일 경로나 나눗셈에 쓰는 기호.",
            "answer": "forward slash",
            "displayAnswer": "forward slash",
            "aliases": [],
            "example": "예: URL 경로는 forward slash로 나눈다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-backtick",
            "title": "백틱",
            "section": "기호",
            "prompt": "` — 템플릿 문자열[template string]을 감싸는 기호.",
            "answer": "backtick",
            "displayAnswer": "backtick",
            "aliases": [
              "grave accent"
            ],
            "example": "예: 템플릿 문자열은 backtick으로 감싼다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-double-quote",
            "title": "큰따옴표",
            "section": "기호",
            "prompt": "\" — 문자열을 감싸는 두 줄 따옴표.",
            "answer": "double quotation marks",
            "displayAnswer": "double quotation marks",
            "aliases": [],
            "example": "예: JSON 키는 double quotation marks만 허용한다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-single-quote",
            "title": "작은따옴표",
            "section": "기호",
            "prompt": "' — 문자열을 감싸는 한 줄 따옴표.",
            "answer": "single quotation marks",
            "displayAnswer": "single quotation marks",
            "aliases": [],
            "example": "예: JS에서는 single quotation marks도 흔히 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-pipe",
            "title": "파이프",
            "section": "기호",
            "prompt": "| — 명령 출력을 다음 명령으로 넘기거나 OR에 쓰는 기호.",
            "answer": "pipe",
            "displayAnswer": "pipe",
            "aliases": [
              "vertical bar"
            ],
            "example": "예: 셸에서 pipe로 명령을 연결한다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-ampersand",
            "title": "앰퍼샌드",
            "section": "기호",
            "prompt": "& — AND 연산이나 백그라운드 실행에 쓰는 기호.",
            "answer": "ampersand",
            "displayAnswer": "ampersand",
            "aliases": [
              "and sign"
            ],
            "example": "예: 논리 AND는 ampersand 두 개로 쓴다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-tilde",
            "title": "물결",
            "section": "기호",
            "prompt": "~ — 홈 디렉터리[home directory]를 뜻하는 기호.",
            "answer": "tilde",
            "displayAnswer": "tilde",
            "aliases": [],
            "example": "예: 셸에서 tilde는 홈 디렉터리를 가리킨다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-delimiter",
            "title": "구분자",
            "section": "개념",
            "prompt": "쉼표, 세미콜론, 탭, 공백, 파이프처럼 데이터를 나누는 문자를 통칭하는 말.",
            "answer": "delimiter",
            "displayAnswer": "delimiter",
            "aliases": [],
            "example": "예: CSV의 delimiter는 comma다.",
            "relatedDrills": []
          },
          {
            "id": "symbol-parameter-argument",
            "title": "매개변수와 인자",
            "section": "개념",
            "prompt": "함수 정의에 쓰는 변수 이름과, 호출할 때 실제로 넘기는 값을 구분하는 용어.",
            "answer": "parameter / argument",
            "displayAnswer": "parameter / argument",
            "aliases": [],
            "example": "예: 정의에 있는 것은 parameter, 호출할 때 넘기는 것은 argument다.",
            "relatedDrills": []
          }
        ]
      }
    ]
  },
  {
    "id": "terms-camera",
    "label": "촬영",
    "folderName": "camera",
    "lessons": [
      {
        "id": "knowledge-terms-camera",
        "title": "촬영 실무 어휘",
        "fileName": "camera-terms.yaml",
        "sourcePath": "assets/raw/knowledge/terms/camera-terms.yaml",
        "parts": [
          {
            "id": "camera-headspace",
            "title": "헤드스페이스",
            "section": "사진",
            "prompt": "피사체가 바라보는 방향에 여백을 두어 시선의 흐름과 여유를 연출하는 구도.",
            "answer": "Headspace",
            "displayAnswer": "Headspace",
            "aliases": [],
            "example": "예: 인물이 오른쪽을 보면 오른쪽에 헤드스페이스[Headspace]를 남긴다.",
            "sketch": "+----------------------+\n|                      |\n|   O  -->             |\n|  /|\\      . . . . .  |\n|  / \\      . . . . .  |\n|                      |\n+----------------------+\nO = 오른쪽을 보는 인물\n. = 시선 앞에 남긴 여백 (헤드스페이스)",
            "relatedDrills": []
          },
          {
            "id": "camera-rule-of-thirds",
            "title": "룰 오브 써드",
            "section": "사진",
            "prompt": "화면을 3×3으로 나누어 주요 피사체나 수평선을 교차점·선 위에 배치하는 구도.",
            "answer": "Rule of Thirds",
            "displayAnswer": "Rule of Thirds",
            "aliases": [],
            "example": "예: 수평선은 룰 오브 써드[Rule of Thirds] 위쪽 선에 맞춘다.",
            "sketch": "+-----------------------+\n|       |       |       |\n|-------+-------+-------|\n|       |       |       |\n|-------+-------O-------|\n|       |       |       |\n+-----------------------+\n3x3으로 나눈 선, O = 선이 만나는 점에 둔 피사체",
            "relatedDrills": []
          },
          {
            "id": "camera-leading-lines",
            "title": "리딩 라인",
            "section": "사진",
            "prompt": "선이나 형태를 이용해 시선을 자연스럽게 피사체로 유도하는 기법.",
            "answer": "Leading Lines",
            "displayAnswer": "Leading Lines",
            "aliases": [],
            "example": "예: 도로의 리딩 라인[Leading Lines]으로 시선을 건물로 이끈다.",
            "sketch": "+----------------------+\n|         [##]         |\n|         /  \\         |\n|        /    \\        |\n|       /      \\       |\n|      /        \\      |\n|     /          \\     |\n+----------------------+\n[##] = 건물, 양쪽 길(/ \\)이 시선을 건물로 모은다",
            "relatedDrills": []
          },
          {
            "id": "camera-symmetry",
            "title": "대칭 구도",
            "section": "사진",
            "prompt": "좌우 대칭을 활용해 안정감·질서·강한 인상을 연출하는 구도.",
            "answer": "Symmetry",
            "displayAnswer": "Symmetry",
            "aliases": [],
            "example": "예: 반사된 호수로 대칭 구도[Symmetry]를 잡았다.",
            "sketch": "+---------------------+\n|          |          |\n|    /\\    |    /\\    |\n|   /  \\   |   /  \\   |\n|   |[]|   |   |[]|   |\n|   |  |   |   |  |   |\n+---------------------+\n가운데 선(|)을 기준으로 좌우가 거울처럼 같다",
            "relatedDrills": []
          },
          {
            "id": "camera-framing",
            "title": "프레이밍",
            "section": "사진",
            "prompt": "주변 요소를 액자처럼 활용해 피사체를 강조하고 집중도를 높이는 기법.",
            "answer": "Framing",
            "displayAnswer": "Framing",
            "aliases": [],
            "example": "예: 아치로 피사체를 프레이밍[Framing]했다.",
            "sketch": "+----------------------+\n|######################|\n|###                ###|\n|###       O        ###|\n|###      /|\\       ###|\n|###      / \\       ###|\n|######################|\n+----------------------+\n# = 문틀·창틀 같은 앞 요소가 액자가 된다",
            "relatedDrills": []
          },
          {
            "id": "camera-foreground",
            "title": "전경 활용",
            "section": "사진",
            "prompt": "전경을 포함해 깊이감과 공간감을 표현하는 기법.",
            "answer": "Foreground",
            "displayAnswer": "Foreground",
            "aliases": [],
            "example": "예: 나뭇가지를 전경[Foreground]에 넣어 깊이감을 살렸다.",
            "sketch": "+----------------------+\n|           /\\         |\n|      /\\  /  \\   /\\   |\n|  ___/  \\/    \\_/  \\__|\n|                      |\n| @@               @@@ |\n|@@@@             @@@@@|\n+----------------------+\n@ = 가까운 꽃·바위 (전경)\n/\\ = 먼 산 (배경) — 앞뒤가 겹쳐 깊이가 생긴다",
            "relatedDrills": []
          },
          {
            "id": "camera-shallow-dof",
            "title": "얕은 심도",
            "section": "사진",
            "prompt": "조리개를 열어 배경을 흐리게 하여 피사체를 돋보이게 하는 심도 표현.",
            "answer": "Shallow DOF",
            "displayAnswer": "Shallow DOF",
            "aliases": [
              "Shallow Depth of Field"
            ],
            "example": "예: 인물 촬영은 얕은 심도[Shallow DOF]로 배경을 날린다.",
            "sketch": "+----------------------+\n| ~ ~ ~ ~ ~ ~ ~ ~ ~ ~  |\n|  ~ ~ ~    O    ~ ~ ~ |\n| ~ ~ ~    /|\\    ~ ~  |\n|  ~ ~ ~   / \\   ~ ~ ~ |\n| ~ ~ ~ ~ ~ ~ ~ ~ ~ ~  |\n+----------------------+\nO = 선명한 피사체, ~ = 흐려진 배경\n조리개를 연다 (f/1.8 쪽)",
            "relatedDrills": []
          },
          {
            "id": "camera-deep-dof",
            "title": "깊은 심도",
            "section": "사진",
            "prompt": "조리개를 조여 전경부터 배경까지 모두 선명하게 표현하는 심도.",
            "answer": "Deep DOF",
            "displayAnswer": "Deep DOF",
            "aliases": [
              "Deep Depth of Field"
            ],
            "example": "예: 풍경은 깊은 심도[Deep DOF]로 전경·배경을 함께 살린다.",
            "sketch": "+----------------------+\n|  /\\     [##]    /\\   |\n| /  \\    [##]   /  \\  |\n|                      |\n|   O               *  |\n|  /|\\             *** |\n|  / \\            *****|\n+----------------------+\n앞사람부터 뒤 건물·산까지 모두 선명\n조리개를 조인다 (f/11 쪽)",
            "relatedDrills": []
          },
          {
            "id": "camera-negative-space",
            "title": "네거티브 스페이스",
            "section": "사진",
            "prompt": "여백을 적극 활용해 단순함과 메시지의 여운을 강조하는 구도.",
            "answer": "Negative Space",
            "displayAnswer": "Negative Space",
            "aliases": [],
            "example": "예: 하늘 여백으로 네거티브 스페이스[Negative Space]를 크게 잡았다.",
            "sketch": "+----------------------+\n|                      |\n|                      |\n|                      |\n|                  o   |\n|                 /|   |\n|                      |\n+----------------------+\n작은 피사체 하나, 나머지는 일부러 비운 공간",
            "relatedDrills": []
          },
          {
            "id": "camera-close-up",
            "title": "클로즈업",
            "section": "사진",
            "prompt": "피사체를 가까이 촬영해 디테일·질감·감정을 강조하는 샷.",
            "answer": "Close-up",
            "displayAnswer": "Close-up",
            "aliases": [],
            "example": "예: 손의 질감은 클로즈업[Close-up]으로 보여 준다.",
            "sketch": "+----------------------+\n|   .--------------.   |\n|  /   __     __    \\  |\n| |   (o)    (o)     | |\n| |        <         | |\n|  \\    \\______/    /  |\n|   '--------------'   |\n+----------------------+\n얼굴이 화면을 꽉 채운다 — 표정·질감이 보인다",
            "relatedDrills": []
          },
          {
            "id": "camera-long-shot",
            "title": "롱 샷",
            "section": "사진",
            "prompt": "넓은 배경을 포함해 피사체와 환경의 관계를 강조하는 샷.",
            "answer": "Long Shot",
            "displayAnswer": "Long Shot",
            "aliases": [],
            "example": "예: 도시와 인물의 관계는 롱 샷[Long Shot]으로 잡는다.",
            "sketch": "+-----------------------+\n|   /\\      /\\/\\    /\\  |\n|  /  \\    /    \\  /  \\ |\n| /    \\__/      \\/    \\|\n|            o          |\n|  _________/|\\________ |\n+-----------------------+\no = 작게 보이는 사람, 화면 대부분은 주변 환경",
            "relatedDrills": []
          },
          {
            "id": "camera-high-angle",
            "title": "하이 앵글",
            "section": "사진",
            "prompt": "피사체를 위에서 내려다보는 구도. 작고 약한 느낌이나 전개를 표현한다.",
            "answer": "High Angle",
            "displayAnswer": "High Angle",
            "aliases": [],
            "example": "예: 하이 앵글[High Angle]로 피사체를 작게 보이게 했다.",
            "sketch": "  [C]        <- 카메라가 높은 곳\n     \\\n      \\\n       v\n        o\n       /|\\\n  ===========\n위에서 내려다본다 → 피사체가 작고 약해 보인다",
            "relatedDrills": []
          },
          {
            "id": "camera-low-angle",
            "title": "로우 앵글",
            "section": "사진",
            "prompt": "피사체를 아래에서 올려다보는 구도. 크고 강한 느낌·위엄을 표현한다.",
            "answer": "Low Angle",
            "displayAnswer": "Low Angle",
            "aliases": [],
            "example": "예: 로우 앵글[Low Angle]로 건물의 위엄을 살렸다.",
            "sketch": "          O\n         /|\\\n          |\n     ^   / \\\n    /\n  [C]        <- 카메라가 바닥 가까이\n  ===========\n아래에서 올려다본다 → 피사체가 크고 강해 보인다",
            "relatedDrills": []
          },
          {
            "id": "camera-golden-ratio",
            "title": "골든 비율",
            "section": "사진",
            "prompt": "황금비율(1:1.618)을 활용해 조화롭고 자연스러운 구도를 연출하는 기법.",
            "answer": "Golden Ratio",
            "displayAnswer": "Golden Ratio",
            "aliases": [],
            "example": "예: 주 피사체를 골든 비율[Golden Ratio] 곡선 위에 놓았다.",
            "sketch": "+-------------+--------+\n|             |        |\n|             |   O    |\n|             +---+----+\n|             |   |    |\n+-------------+---+----+\n|<--- 1.618 ->|<-- 1 ->|\n1 : 1.618로 나눈 칸 안에서 다시 나눈다\nO = 작아지는 칸 쪽(소용돌이 중심)에 둔 피사체",
            "relatedDrills": []
          },
          {
            "id": "camera-pattern",
            "title": "패턴",
            "section": "사진",
            "prompt": "반복되는 형태나 패턴을 활용해 리듬감과 통일감을 강조하는 구도.",
            "answer": "Pattern",
            "displayAnswer": "Pattern",
            "aliases": [],
            "example": "예: 창문의 반복 패턴[Pattern]으로 리듬을 만들었다.",
            "sketch": "+----------------------+\n| [] [] [] [] [] [] [] |\n| [] [] [] [] [] [] [] |\n| [] [] [] () [] [] [] |\n| [] [] [] [] [] [] [] |\n+----------------------+\n같은 모양이 반복되면 리듬이 생긴다\n() = 하나만 다르면 그게 시선의 중심",
            "relatedDrills": []
          },
          {
            "id": "camera-contrast",
            "title": "대비",
            "section": "사진",
            "prompt": "명암·색상·크기 등의 대비로 강렬한 인상과 주목도를 높이는 기법.",
            "answer": "Contrast",
            "displayAnswer": "Contrast",
            "aliases": [],
            "example": "예: 밝은 피사체와 어두운 배경의 대비[Contrast]를 살렸다.",
            "sketch": "+----------------------+\n|######################|\n|#######        #######|\n|#######   O    #######|\n|#######  /|\\   #######|\n|#######  / \\   #######|\n|######################|\n+----------------------+\n어두운 배경(#) 속 밝은 피사체 — 대비가 시선을 잡는다",
            "relatedDrills": []
          },
          {
            "id": "camera-silhouette",
            "title": "실루엣",
            "section": "사진",
            "prompt": "역광을 활용해 실루엣으로 촬영해 형태와 분위기를 강조하는 기법.",
            "answer": "Silhouette",
            "displayAnswer": "Silhouette",
            "aliases": [],
            "example": "예: 석양 앞 인물을 실루엣[Silhouette]으로 담았다.",
            "sketch": "+----------------------+\n|        \\ | /         |\n|      -- (#) --       |\n|        /###\\         |\n|       # ### #        |\n|         # #          |\n|_________#_#__________|\n+----------------------+\n해(밝은 배경)를 등진 사람\n# = 속은 까맣고 윤곽만 남는다",
            "relatedDrills": []
          },
          {
            "id": "camera-backlight",
            "title": "역광",
            "section": "사진",
            "prompt": "빛을 뒤에서 비춰 피사체에 빛의 윤곽과 분위기를 더하는 조명.",
            "answer": "Backlight",
            "displayAnswer": "Backlight",
            "aliases": [],
            "example": "예: 역광[Backlight]으로 머리카락에 윤곽광을 만들었다.",
            "sketch": "+----------------------+\n|       \\  |  /        |\n|        * * *         |\n|       :  O  :        |\n|        :/|\\:         |\n|         / \\          |\n|                      |\n+----------------------+\n* = 피사체 뒤에서 오는 빛\n: = 머리·어깨 가장자리에 생기는 빛 테두리",
            "relatedDrills": []
          },
          {
            "id": "camera-motion-blur",
            "title": "모션 블러",
            "section": "사진",
            "prompt": "느린 셔터속도로 움직임을 흐리게 표현해 속도감과 역동성을 연출하는 기법.",
            "answer": "Motion Blur",
            "displayAnswer": "Motion Blur",
            "aliases": [],
            "example": "예: 달리는 차를 모션 블러[Motion Blur]로 표현했다.",
            "sketch": "+----------------------+\n|                      |\n|  -  --  ----  ==  O  |\n| -  --  ----  ==  /|\\_|\n|  -  --  ----  == _/ \\|\n|                      |\n+----------------------+\n느린 셔터 → 움직이는 쪽이 뒤로 길게 번진다 (- =)",
            "relatedDrills": []
          },
          {
            "id": "camera-panorama",
            "title": "파노라마",
            "section": "사진",
            "prompt": "가로로 넓게 촬영해 광활한 풍경과 스케일을 표현하는 기법.",
            "answer": "Panorama",
            "displayAnswer": "Panorama",
            "aliases": [],
            "example": "예: 능선 전체를 파노라마[Panorama]로 이어 찍었다.",
            "sketch": "+----------------------------------------+\n|   /\\       /\\/\\        /\\      /\\      |\n|  /  \\  /\\  /    \\  /\\   /  \\    /  \\   |\n|_/    \\/  \\/      \\/  \\_/    \\__/    \\_ |\n+----------------------------------------+\n세로는 그대로, 가로만 아주 긴 화면\n여러 장을 이어 붙여 만들기도 한다",
            "relatedDrills": []
          },
          {
            "id": "camera-crane-up",
            "title": "크레인 업",
            "section": "영상",
            "prompt": "카메라가 위로 올라가며 넓은 시야를 보여주는 무브. 공간의 확장·웅장함을 준다.",
            "answer": "Crane Up",
            "displayAnswer": "Crane Up",
            "aliases": [],
            "example": "예: 엔딩은 크레인 업[Crane Up]으로 공간을 넓힌다.",
            "sketch": "  [C]      <- 끝: 높은 곳, 넓게 보인다\n   ^\n   |\n   |\n  [C]      <- 시작: 눈높이\n            O\n           /|\\\n  ==============\n카메라 자체가 수직으로 올라간다",
            "relatedDrills": []
          },
          {
            "id": "camera-crane-down",
            "title": "크레인 다운",
            "section": "영상",
            "prompt": "카메라가 아래로 내려오며 피사체를 점차 부각하는 무브. 긴장·집중을 만든다.",
            "answer": "Crane Down",
            "displayAnswer": "Crane Down",
            "aliases": [],
            "example": "예: 크레인 다운[Crane Down]으로 주인공에게 시선을 모은다.",
            "sketch": "  [C]      <- 시작: 높은 곳, 전체\n   |\n   |\n   v\n  [C]      <- 끝: 눈높이, 피사체\n            O\n           /|\\\n  ==============\n카메라 자체가 수직으로 내려온다",
            "relatedDrills": []
          },
          {
            "id": "camera-jib-up",
            "title": "지브 업",
            "section": "영상",
            "prompt": "지브(긴 암)로 카메라를 위로 올리는 무브. 스케일과 입체감을 강조한다.",
            "answer": "Jib Up",
            "displayAnswer": "Jib Up",
            "aliases": [],
            "example": "예: 지브 업[Jib Up]으로 세트 전체 스케일을 보여 준다.",
            "sketch": "                [C]  <- 끝: 암 끝이 높이\n               /\n              /\n             +       <- 받침 축\n            /|\n         [w] |       <- 무게추를 누른다\n  ===========+=====\n긴 암이 시소처럼 축을 돌며 카메라를 띄운다",
            "relatedDrills": []
          },
          {
            "id": "camera-jib-down",
            "title": "지브 다운",
            "section": "영상",
            "prompt": "지브로 카메라를 아래로 내리는 무브. 압박감 있는 상황을 표현한다.",
            "answer": "Jib Down",
            "displayAnswer": "Jib Down",
            "aliases": [],
            "example": "예: 지브 다운[Jib Down]으로 압박감을 실었다.",
            "sketch": "         [w]        <- 무게추를 든다\n            \\\n             +       <- 받침 축\n             |\\\n             | \\\n             |  [C]  <- 끝: 낮게 깔린 시점\n  ===========+=====\n암 끝을 내려 카메라를 낮춘다",
            "relatedDrills": []
          },
          {
            "id": "camera-dolly-in",
            "title": "달리 인",
            "section": "영상",
            "prompt": "카메라가 피사체를 향해 앞으로 다가가는 무브. 몰입·긴장·감정 고조를 만든다.",
            "answer": "Dolly In",
            "displayAnswer": "Dolly In",
            "aliases": [],
            "example": "예: 대화 클라이맥스는 달리 인[Dolly In]으로 다가간다.",
            "sketch": "   [C] ----->          O\n   o-o                /|\\\n  ====================/ \\==\n레일 위에서 카메라 자체가 피사체로 다가간다",
            "relatedDrills": []
          },
          {
            "id": "camera-dolly-out",
            "title": "달리 아웃",
            "section": "영상",
            "prompt": "카메라가 피사체에서 물러나는 무브. 상황 정리·감정의 거리를 표현한다.",
            "answer": "Dolly Out",
            "displayAnswer": "Dolly Out",
            "aliases": [],
            "example": "예: 장면 마무리는 달리 아웃[Dolly Out]으로 거리를 둔다.",
            "sketch": "   <----- [C]          O\n          o-o         /|\\\n  ====================/ \\==\n레일 위에서 카메라 자체가 뒤로 물러난다",
            "relatedDrills": []
          },
          {
            "id": "camera-dolly-left",
            "title": "달리 레프트",
            "section": "영상",
            "prompt": "카메라가 좌로 이동하는 무브. 시선 이동·관계 변화를 표현한다.",
            "answer": "Dolly Left",
            "displayAnswer": "Dolly Left",
            "aliases": [],
            "example": "예: 달리 레프트[Dolly Left]로 옆 인물에게 시선을 옮긴다.",
            "sketch": "     A      B      C    <- 피사체 (위에서 본 모습)\n\n  <-------- [C]\n  =====================  <- 레일\n카메라가 옆으로(왼쪽) 미끄러진다 — 보이는 대상이 바뀐다",
            "relatedDrills": []
          },
          {
            "id": "camera-dolly-right",
            "title": "달리 라이트",
            "section": "영상",
            "prompt": "카메라가 우로 이동하는 무브. 시선 이동·관계 변화를 표현한다.",
            "answer": "Dolly Right",
            "displayAnswer": "Dolly Right",
            "aliases": [],
            "example": "예: 달리 라이트[Dolly Right]로 관계의 전환을 보여 준다.",
            "sketch": "     A      B      C    <- 피사체 (위에서 본 모습)\n\n         [C] -------->\n  =====================  <- 레일\n카메라가 옆으로(오른쪽) 미끄러진다 — 보이는 대상이 바뀐다",
            "relatedDrills": []
          },
          {
            "id": "camera-zoom-in",
            "title": "줌 인",
            "section": "영상",
            "prompt": "화각을 좁혀 피사체를 키우는 무브. 강조·집중·긴장을 만든다.",
            "answer": "Zoom In",
            "displayAnswer": "Zoom In",
            "aliases": [],
            "example": "예: 표정에 줌 인[Zoom In]해 감정을 강조한다.",
            "sketch": "+----------------------+\n|  \\                /  |\n|   +--------------+   |\n|   |      O       |   |\n|   |     /|\\      |   |\n|   +--------------+   |\n|  /                \\  |\n+----------------------+\n바깥 틀 → 안쪽 틀로 화면이 좁혀진다\n카메라는 제자리, 렌즈만 당긴다",
            "relatedDrills": []
          },
          {
            "id": "camera-zoom-out",
            "title": "줌 아웃",
            "section": "영상",
            "prompt": "화각을 넓혀 피사체를 작게 보이게 하는 무브. 상황 설명·여유·위축감을 준다.",
            "answer": "Zoom Out",
            "displayAnswer": "Zoom Out",
            "aliases": [],
            "example": "예: 줌 아웃[Zoom Out]으로 주변 상황을 드러낸다.",
            "sketch": "+----------------------+\n|  ^                ^  |\n|   +--------------+   |\n|   |      O       |   |\n|   |     /|\\      |   |\n|   +--------------+   |\n|  v                v  |\n+----------------------+\n안쪽 틀 → 바깥 틀로 화면이 넓어진다\n카메라는 제자리, 렌즈만 민다",
            "relatedDrills": []
          },
          {
            "id": "camera-crash-zoom-in",
            "title": "크래시 줌 인",
            "section": "영상",
            "prompt": "줌과 전진을 빠르게 동시에 쓰는 무브. 충격·놀람·극적 강조를 만든다.",
            "answer": "Crash Zoom In",
            "displayAnswer": "Crash Zoom In",
            "aliases": [],
            "example": "예: 반전 순간은 크래시 줌 인[Crash Zoom In]으로 충격을 준다.",
            "sketch": "+----------------------+\n| >>>  +--------+  <<< |\n| >>>  |   O !  |  <<< |\n| >>>  |  /|\\   |  <<< |\n| >>>  +--------+  <<< |\n+----------------------+\n순식간에 확 당겨 꽂힌다 — 놀람·충격",
            "relatedDrills": []
          },
          {
            "id": "camera-crash-zoom-out",
            "title": "크래시 줌 아웃",
            "section": "영상",
            "prompt": "줌과 후진을 빠르게 동시에 쓰는 무브. 충격·혼란·극적 전환을 만든다.",
            "answer": "Crash Zoom Out",
            "displayAnswer": "Crash Zoom Out",
            "aliases": [],
            "example": "예: 크래시 줌 아웃[Crash Zoom Out]으로 장면이 급전환된다.",
            "sketch": "+----------------------+\n| <<<  +--------+  >>> |\n| <<<  |   O ?  |  >>> |\n| <<<  |  /|\\   |  >>> |\n| <<<  +--------+  >>> |\n+----------------------+\n순식간에 확 빠져 주변이 드러난다 — 혼란·전환",
            "relatedDrills": []
          },
          {
            "id": "camera-tilt-up",
            "title": "틸트 업",
            "section": "영상",
            "prompt": "카메라 각도를 위로 기울이는 무브. 피사체의 키·웅장함을 강조한다.",
            "answer": "Tilt Up",
            "displayAnswer": "Tilt Up",
            "aliases": [],
            "example": "예: 틸트 업[Tilt Up]으로 건물 높이를 보여 준다.",
            "sketch": "              /    [##]\n             /     [##]\n            /      [##]\n     [C] ------>   [##]\n     /|\\           [##]\n  ======================\n----> 시작 시선 → / 끝 시선 (위로)\n카메라는 제자리, 고개만 위로 든다",
            "relatedDrills": []
          },
          {
            "id": "camera-tilt-down",
            "title": "틸트 다운",
            "section": "영상",
            "prompt": "카메라 각도를 아래로 기울이는 무브. 상황 파악·압박감을 표현한다.",
            "answer": "Tilt Down",
            "displayAnswer": "Tilt Down",
            "aliases": [],
            "example": "예: 틸트 다운[Tilt Down]으로 바닥에 놓인 소품을 드러낸다.",
            "sketch": "     [C] ------>\n     /|\\  \\\n           \\\n            \\     O\n             v   /|\\\n  ======================\n----> 시작 시선 → \\ 끝 시선 (아래로)\n카메라는 제자리, 고개만 아래로 숙인다",
            "relatedDrills": []
          },
          {
            "id": "camera-overhead",
            "title": "오버헤드",
            "section": "영상",
            "prompt": "피사체를 바로 위에서 내려다보며 촬영. 전체 상황 파악·관계 드러내기에 쓴다.",
            "answer": "Overhead",
            "displayAnswer": "Overhead",
            "aliases": [],
            "example": "예: 오버헤드[Overhead]로 테이블 위 배치를 한눈에 보여 준다.",
            "sketch": "             [C]\n              |\n              v\n      +-------------+\n      |  o       o  |\n      |     [  ]    |  <- 위에서 본 테이블과 사람들\n      |  o       o  |\n      +-------------+\n바로 위에서 수직으로 내려다본다 — 배치·관계가 한눈에",
            "relatedDrills": []
          },
          {
            "id": "camera-static",
            "title": "스태틱",
            "section": "영상",
            "prompt": "카메라를 고정하고 촬영하는 방식. 안정감과 관찰자 시점의 시선이 된다.",
            "answer": "Static",
            "displayAnswer": "Static",
            "aliases": [
              "Lock-off",
              "Static Lock-off"
            ],
            "example": "예: 대화 신은 스태틱[Static]으로 안정감을 유지한다.",
            "sketch": "     [C] - - - - >    O\n     /|\\             /|\\\n    / | \\            / \\\n  ========================\n삼각대에 고정 — 카메라는 움직이지 않는다",
            "relatedDrills": []
          },
          {
            "id": "camera-handheld",
            "title": "핸드헬드",
            "section": "영상",
            "prompt": "손으로 카메라를 들고 촬영. 사실감·긴장·생동감을 만든다.",
            "answer": "Handheld",
            "displayAnswer": "Handheld",
            "aliases": [],
            "example": "예: 추격 신은 핸드헬드[Handheld]로 긴장감을 살린다.",
            "sketch": "   ~ [C] ~ - - >       O\n  ~   o   ~            /|\\\n     /|\\               / \\\n     / \\\n  ========================\n~ = 손으로 든 흔들림이 화면에 그대로 남는다",
            "relatedDrills": []
          },
          {
            "id": "camera-car-chasing",
            "title": "카 체이싱",
            "section": "영상",
            "prompt": "차량을 이용해 추격 장면을 촬영. 속도·긴박·액션을 강조한다.",
            "answer": "Car Chasing",
            "displayAnswer": "Car Chasing",
            "aliases": [],
            "example": "예: 고속도로 추격은 카 체이싱[Car Chasing]으로 찍는다.",
            "sketch": "      [C]\n   ____|___  >>         ____  >>\n  |  _   _ \\           |_  _\\\n  '-(o)-(o)-'          '(o)(o)'\n  ================================\n왼쪽: 카메라를 단 촬영 차량\n오른쪽: 쫓기는 차 — 같은 속도로 나란히 달린다",
            "relatedDrills": []
          },
          {
            "id": "camera-lazy-susan",
            "title": "레이지 수잔",
            "section": "영상",
            "prompt": "카메라(또는 피사체)를 수평으로 회전시키는 무브. 관계 변화·긴장·탐색을 표현한다.",
            "answer": "Lazy Susan",
            "displayAnswer": "Lazy Susan",
            "aliases": [],
            "example": "예: 레이지 수잔[Lazy Susan]으로 인물 관계를 천천히 드러낸다.",
            "sketch": "        .--->---.\n      /           \\\n     ^    O   O    v\n      \\    [C]    /\n        '---<---'\n회전판처럼 가운데를 축으로 빙 돈다\n배경이 흘러가며 인물 사이 관계가 바뀌어 보인다",
            "relatedDrills": []
          }
        ]
      }
    ]
  }
] as LexiconTrack[];
