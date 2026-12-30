import type { NoteTrack } from '../data/noteLessonTypes';

export const noteTracks: NoteTrack[] = [
  {
    "id": "notes-rest",
    "label": "HTTP·REST 통신",
    "folderName": "rest",
    "lessons": [
      {
        "id": "knowledge-notes-web-request-journey",
        "title": "웹 요청의 여정 (주소 입력부터 화면까지)",
        "fileName": "web-request-journey.yaml",
        "sourcePath": "assets/raw/knowledge/notes/web-request-journey.yaml",
        "parts": [
          {
            "id": "knowledge-notes-web-request-journey__웹-요청의-여정-주소-입력부터-화면까지",
            "title": "웹 요청의 여정 (주소 입력부터 화면까지)",
            "blocks": [
              {
                "type": "prose",
                "text": "주소창에 주소를 치고 화면이 나올 때까지, 요청은 **여러 곳을 차례로 지나간다**.\n지나가는 순서를 알면 문제가 생겼을 때 어디서 멈췄는지 짚을 수 있다.\n쇼핑몰의 주문 목록 화면 `https://shop.test/orders`를 여는 경우로 따라가 본다."
              },
              {
                "type": "mermaid",
                "code": "sequenceDiagram\n  participant B as 브라우저\n  participant D as DNS\n  participant W as 웹 서버\n  participant A as API 서버\n  participant DB as DB\n  B->>D: shop.test의 IP 주소는?\n  D-->>B: 203.0.113.10\n  B->>W: 연결 후 GET /orders\n  W-->>B: HTML · CSS · JS\n  Note over B: JS가 실행되며 데이터를 요청\n  B->>A: GET /api/orders\n  A->>DB: SELECT ... FROM orders\n  DB-->>A: 주문 행\n  A-->>B: 200 + JSON\n  Note over B: 받은 데이터로 목록을 그림"
              },
              {
                "type": "prose",
                "text": "화면 한 번에 요청이 **최소 두 종류** 나간다. 먼저 화면 뼈대(HTML·CSS·JS)를 받고, 그다음 데이터(JSON)를 받는다.\n서버가 데이터까지 채운 HTML을 주는 방식도 있다. \"화면 그리는 방식\" 노트에서 비교한다."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-http-response",
                "partId": "knowledge-notes-http-response__http-통신-한-장-요청-응답-헤더",
                "title": "HTTP 통신 한 장 (요청 · 응답 · 헤더)"
              },
              {
                "kind": "note",
                "trackId": "notes-tools",
                "lessonId": "knowledge-notes-browser-devtools",
                "partId": "knowledge-notes-browser-devtools__개발자-도구로-원인-찾기-chrome-edge",
                "title": "개발자 도구로 원인 찾기 (Chrome · Edge)"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-1",
                "title": "요청"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-2",
                "title": "응답"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-network-dns",
                "title": "도메인 이름 시스템"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-network-https",
                "title": "보안 HTTP"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-network-cdn",
                "title": "콘텐츠 전송 네트워크"
              }
            ]
          },
          {
            "id": "knowledge-notes-web-request-journey__단계별로-하는-일",
            "title": "단계별로 하는 일",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "순서",
                  "단계",
                  "쉬운 말로",
                  "하는 일"
                ],
                "rows": [
                  [
                    "1",
                    "DNS 조회",
                    "전화번호부 찾기",
                    "도메인 이름 `shop.test`를 서버의 IP 주소로 바꾼다"
                  ],
                  [
                    "2",
                    "연결",
                    "전화 걸기",
                    "서버의 정해진 문(포트)에 연결한다. HTTPS는 443번"
                  ],
                  [
                    "3",
                    "암호화(HTTPS)",
                    "둘만 아는 말 정하기",
                    "중간에서 엿보거나 바꾸지 못하게 한다"
                  ],
                  [
                    "4",
                    "요청",
                    "주문서 보내기",
                    "`GET /orders`처럼 원하는 것을 적어 보낸다"
                  ],
                  [
                    "5",
                    "서버 처리",
                    "주방에서 만들기",
                    "누구인지 확인하고, 규칙을 검사하고, DB에서 꺼낸다"
                  ],
                  [
                    "6",
                    "응답",
                    "음식 받기",
                    "상태 코드와 내용물(HTML·JSON)을 돌려준다"
                  ],
                  [
                    "7",
                    "그리기",
                    "상 차리기",
                    "브라우저가 HTML과 데이터를 화면으로 바꾼다"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-web-request-journey__주요-등장인물",
            "title": "주요 등장인물",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "이름",
                  "하는 일",
                  "예"
                ],
                "rows": [
                  [
                    "브라우저 (클라이언트)",
                    "요청을 보내고 화면을 그린다",
                    "Chrome, Safari"
                  ],
                  [
                    "웹 서버",
                    "HTML·JS·이미지 같은 **파일**을 준다",
                    "Nginx"
                  ],
                  [
                    "API 서버 (백엔드)",
                    "규칙을 처리하고 **데이터**를 JSON으로 준다",
                    "Spring Boot, Express"
                  ],
                  [
                    "DB",
                    "데이터를 저장하고 찾아 준다",
                    "PostgreSQL"
                  ],
                  [
                    "CDN",
                    "사용자와 가까운 곳에서 파일 사본을 준다",
                    "Cloudflare"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "프론트엔드 개발자는 주로 브라우저에서 도는 코드를, 백엔드 개발자는 API 서버와 DB를 만든다.\n둘은 **API**(어떤 주소로 무엇을 보내면 무엇을 주는지에 대한 약속)로 만난다."
              }
            ]
          },
          {
            "id": "knowledge-notes-web-request-journey__어디서-멈췄나-증상으로-찾기",
            "title": "어디서 멈췄나 — 증상으로 찾기",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "멈춘 곳",
                  "보이는 증상",
                  "먼저 해 볼 것"
                ],
                "rows": [
                  [
                    "DNS",
                    "`ERR_NAME_NOT_RESOLVED`",
                    "주소 오타, 인터넷 연결"
                  ],
                  [
                    "연결",
                    "`ERR_CONNECTION_REFUSED`",
                    "서버가 켜져 있는지, 포트 번호가 맞는지"
                  ],
                  [
                    "암호화",
                    "`ERR_CERT_...`, \"연결이 비공개로 설정되어 있지 않습니다\"",
                    "인증서 만료, 도메인 이름"
                  ],
                  [
                    "요청",
                    "상태 코드 4xx",
                    "주소, 로그인 여부, 보낸 값"
                  ],
                  [
                    "서버 처리",
                    "상태 코드 5xx, 너무 오래 걸림",
                    "서버 로그, DB 쿼리"
                  ],
                  [
                    "그리기",
                    "응답은 200인데 빈 화면",
                    "콘솔의 빨간 오류"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-web-request-journey__자주-하는-오해",
            "title": "자주 하는 오해",
            "blocks": [
              {
                "type": "prose",
                "text": "- **\"서버가 화면을 보내 준다\"**: 서버는 글자(HTML·JSON)를 보낸다. 화면은 브라우저가 그린다.\n- **\"localhost는 어디서나 같은 서버다\"**: `localhost`는 \"지금 이 컴퓨터 자신\"이다. 내 PC의 `localhost:3000`은 동료의 PC에서 열리지 않는다.\n- **\"프론트 코드에 숨긴 값은 안전하다\"**: 브라우저가 받은 JS는 누구나 볼 수 있다. 비밀 키는 서버에만 둔다."
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-http-response",
        "title": "HTTP 통신 한 장 (요청 · 응답 · 헤더)",
        "fileName": "http-response.yaml",
        "sourcePath": "assets/raw/knowledge/notes/http-response.yaml",
        "parts": [
          {
            "id": "knowledge-notes-http-response__http-통신-한-장-요청-응답-헤더",
            "title": "HTTP 통신 한 장 (요청 · 응답 · 헤더)",
            "blocks": [
              {
                "type": "prose",
                "text": "화면은 필요한 것을 스스로 갖고 있지 않다. **서버에게 달라고 말하고, 답을 받는다.** 이때 쓰는 말의 형식이 HTTP다.\n카페에서 주문하는 것과 같다. 손님이 먼저 말하고, 점원이 답한다."
              },
              {
                "type": "mermaid",
                "code": "sequenceDiagram\n  participant B as 브라우저 (손님)\n  participant S as 서버 (점원)\n  B->>S: 1024번 주문 보여 주세요\n  S-->>B: 네, 여기 있습니다 (주문 내용)\n  B->>S: 9999번 주문 보여 주세요\n  S-->>B: 그런 주문은 없습니다"
              },
              {
                "type": "prose",
                "text": "- 손님이 하는 말이 **요청[Request]**, 점원의 답이 **응답[Response]** 이다.\n- 요청 하나에 응답 하나다. 서버가 먼저 말을 걸지 않는다.\n- 서버는 앞의 대화를 기억하지 않는다. 필요한 정보는 요청할 때마다 다시 말한다."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-web-request-journey",
                "partId": "knowledge-notes-web-request-journey__웹-요청의-여정-주소-입력부터-화면까지",
                "title": "웹 요청의 여정 (주소 입력부터 화면까지)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-rest-patterns",
                "partId": "knowledge-notes-rest-patterns__주소-짓기-rest의-기본",
                "title": "REST 통신 필수 패턴"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-3",
                "title": "헤더"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-4",
                "title": "바디"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-5",
                "title": "상태 코드"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-15",
                "title": "인증 실패"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-16",
                "title": "권한 없음"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-content-type",
                "title": "Content-Type"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-authorization",
                "title": "Authorization"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-32",
                "title": "멱등성"
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__가장-짧은-대화-사람-말과-http",
            "title": "가장 짧은 대화 — 사람 말과 HTTP",
            "blocks": [
              {
                "type": "prose",
                "text": "위의 첫 대화를 HTTP로 쓰면 이렇다. 요청은 두 줄이면 된다."
              },
              {
                "type": "pre",
                "text": "GET /orders/1024 HTTP/1.1\nHost: api.shop.test"
              },
              {
                "type": "table",
                "headers": [
                  "HTTP로 쓴 것",
                  "사람 말로"
                ],
                "rows": [
                  [
                    "`GET`",
                    "보여 주세요"
                  ],
                  [
                    "`/orders/1024`",
                    "1024번 주문을"
                  ],
                  [
                    "`HTTP/1.1`",
                    "(이 형식으로 말합니다)"
                  ],
                  [
                    "`Host: api.shop.test`",
                    "이 가게에 하는 말입니다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "서버의 답은 이렇다."
              },
              {
                "type": "pre",
                "text": "HTTP/1.1 200 OK\nContent-Type: application/json\n\n{ \"id\": 1024, \"menu\": \"커피\", \"status\": \"준비 중\" }"
              },
              {
                "type": "table",
                "headers": [
                  "HTTP로 쓴 것",
                  "사람 말로"
                ],
                "rows": [
                  [
                    "`200 OK`",
                    "네, 됐습니다"
                  ],
                  [
                    "`Content-Type: application/json`",
                    "내용은 JSON이라는 형식으로 적었습니다"
                  ],
                  [
                    "(빈 줄)",
                    "여기부터 내용입니다"
                  ],
                  [
                    "`{ \"id\": 1024, ... }`",
                    "주문 내용"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "**JSON**은 `\"이름\": 값`을 중괄호로 묶어 적는 글자 형식이다. 프로그램끼리 데이터를 주고받을 때 가장 많이 쓴다.\n\n이 글자들을 직접 쓸 일은 거의 없다. 브라우저와 `fetch`가 대신 써 준다. 하지만 문제가 생기면 이 글자를 읽어야 원인을 찾는다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__내용을-담아-보내기-주문하기",
            "title": "내용을 담아 보내기 — 주문하기",
            "blocks": [
              {
                "type": "prose",
                "text": "이번에는 새 주문을 넣는다. 보여 달라고만 할 때와 달리 **보낼 내용**이 있다."
              },
              {
                "type": "pre",
                "text": "POST /orders HTTP/1.1              ← 1) 시작줄: 주문을 새로 만들어 주세요\nHost: api.shop.test                ← 2) 헤더: 이 가게에\nContent-Type: application/json     ← 2) 헤더: 내용은 JSON입니다\n                                   ← 3) 빈 줄: 여기부터 내용\n{ \"menu\": \"커피\", \"count\": 2 }      ← 4) 본문: 커피 두 잔"
              },
              {
                "type": "pre",
                "text": "HTTP/1.1 201 Created               ← 1) 시작줄: 새로 만들었습니다\nLocation: /orders/1025             ← 2) 헤더: 새 주문은 여기 있습니다\nContent-Type: application/json     ← 2) 헤더: 내용은 JSON입니다\n                                   ← 3) 빈 줄\n{ \"id\": 1025, \"status\": \"접수\" }    ← 4) 본문: 만든 주문"
              },
              {
                "type": "prose",
                "text": "요청이든 응답이든 **늘 이 네 부분**이다. 편지에 비유하면 기억하기 쉽다."
              },
              {
                "type": "table",
                "headers": [
                  "부분",
                  "편지로 치면",
                  "요청에는",
                  "응답에는"
                ],
                "rows": [
                  [
                    "1) 시작줄",
                    "용건 한 줄",
                    "무엇을 해 달라",
                    "됐다 / 안 됐다"
                  ],
                  [
                    "2) 헤더",
                    "봉투 겉의 메모",
                    "내용의 형식, 내가 누구인지",
                    "내용의 형식, 다음에 할 일"
                  ],
                  [
                    "3) 빈 줄",
                    "봉투와 편지지의 경계",
                    "메모 끝",
                    "메모 끝"
                  ],
                  [
                    "4) 본문",
                    "편지 내용",
                    "보낼 데이터 (`GET`에는 보통 없다)",
                    "받을 데이터 (없을 수도 있다)"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__직접-해-보기-브라우저에서-3분",
            "title": "직접 해 보기 — 브라우저에서 3분",
            "blocks": [
              {
                "type": "prose",
                "text": "설치할 것은 없다. 연습용으로 공개된 서버에 진짜 요청을 보내 본다.\n\n1. 지금 이 페이지에서 `F12`를 누르고 **Network** 탭을 연다.\n2. 옆의 **Console** 탭으로 가서 아래 세 묶음을 **하나씩** 붙여 넣고 Enter를 누른다. 붙여넣기를 막는 경고가 나오면 안내대로 허용 문구를 직접 친다.\n3. Network 탭으로 돌아가 방금 생긴 줄을 눌러 본다."
              },
              {
                "type": "pre",
                "text": "// 1) 있는 것을 달라고 하기 → 200\nawait fetch('https://jsonplaceholder.typicode.com/todos/1').then((res) => res.json())"
              },
              {
                "type": "pre",
                "text": "// 2) 없는 것을 달라고 하기 → 404\nawait fetch('https://jsonplaceholder.typicode.com/todos/9999').then((res) => res.status)"
              },
              {
                "type": "pre",
                "text": "// 3) 새로 만들기 → 201 (연습용이라 실제로 저장되지는 않는다)\nawait fetch('https://jsonplaceholder.typicode.com/todos', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },\n  body: JSON.stringify({ title: '커피 사기' }),\n}).then((res) => res.status)"
              },
              {
                "type": "prose",
                "text": "Network 탭에서 찾아볼 것:"
              },
              {
                "type": "table",
                "headers": [
                  "배운 것",
                  "어디에 있나"
                ],
                "rows": [
                  [
                    "시작줄 (메서드 · 주소 · 상태 코드)",
                    "Headers 칸의 General"
                  ],
                  [
                    "요청 헤더 / 응답 헤더",
                    "Headers 칸의 Request Headers / Response Headers"
                  ],
                  [
                    "보낸 본문",
                    "Payload 칸 (3번에만 있다)"
                  ],
                  [
                    "받은 본문",
                    "Response 칸"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "3번을 보내면 `todos`가 두 줄 보일 수 있다. 하나는 브라우저가 먼저 \"보내도 되나요?\"라고 물어본 것이다. REST 노트의 CORS에서 다룬다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__주소-url-읽는-법",
            "title": "주소(URL) 읽는 법",
            "blocks": [
              {
                "type": "pre",
                "text": "https://api.shop.test:443/orders/1024?expand=items&page=2\n└─┬─┘   └─────┬─────┘└┬─┘└────┬─────┘└────────┬─────────┘\n 방식       도메인   포트    경로        쿼리 (물음표 뒤 조건)"
              },
              {
                "type": "table",
                "headers": [
                  "부분",
                  "뜻",
                  "기억할 점"
                ],
                "rows": [
                  [
                    "방식",
                    "암호화하면 `https`, 안 하면 `http`",
                    "실제 서비스는 `https`를 쓴다"
                  ],
                  [
                    "도메인",
                    "어느 서버인지",
                    "`api.shop.test`와 `shop.test`는 다른 도메인이다"
                  ],
                  [
                    "포트",
                    "서버의 몇 번 문인지",
                    "안 쓰면 `https`는 443, `http`는 80"
                  ],
                  [
                    "경로",
                    "무엇을",
                    "`/orders/1024`는 \"1024번 주문\""
                  ],
                  [
                    "쿼리",
                    "어떤 조건으로",
                    "`키=값`을 `&`로 잇는다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "방식 · 도메인 · 포트를 묶어 **출처[Origin]** 라고 한다. 셋 중 하나만 달라도 \"다른 출처\"다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__메서드-무엇을-해-달라는지",
            "title": "메서드 — 무엇을 해 달라는지",
            "blocks": [
              {
                "type": "prose",
                "text": "시작줄의 첫 단어다. 주소가 \"무엇을\"이면 메서드는 \"**어떻게 해 달라**\"다. 같은 주소라도 메서드가 다르면 다른 일이 된다."
              },
              {
                "type": "table",
                "headers": [
                  "메서드",
                  "사람 말로",
                  "예"
                ],
                "rows": [
                  [
                    "`GET`",
                    "보여 주세요",
                    "`GET /orders/1024` 주문 보기"
                  ],
                  [
                    "`POST`",
                    "새로 만들어 주세요",
                    "`POST /orders` 주문하기"
                  ],
                  [
                    "`PATCH`",
                    "이 부분만 고쳐 주세요",
                    "`PATCH /orders/1024` 배송지만 변경"
                  ],
                  [
                    "`PUT`",
                    "통째로 바꿔 주세요",
                    "`PUT /orders/1024` 전체 교체"
                  ],
                  [
                    "`DELETE`",
                    "지워 주세요",
                    "`DELETE /orders/1024` 주문 삭제"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "처음에는 `GET`과 `POST`만 확실히 알면 된다. 주소창에 주소를 치는 것은 언제나 `GET`이다.\n\n**같은 요청이 두 번 가면?** 인터넷이 느려 버튼을 두 번 누르는 일은 흔하다.\n- `GET`을 두 번 보내면 두 번 보여 줄 뿐이다. 괜찮다.\n- `DELETE`를 두 번 보내도 결국 지워진 상태다. 괜찮다.\n- `POST`를 두 번 보내면 **주문이 두 개 생길 수 있다.** 그래서 주문 버튼은 한 번 누르면 잠근다.\n\n여러 번 보내도 결과가 같은 성질을 **멱등성[Idempotency]** 이라고 한다. 말은 어렵지만 위의 이야기가 전부다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__상태-코드-첫-자리만-봐도-누구-문제인지-안다",
            "title": "상태 코드 첫 자리만 봐도 누구 문제인지 안다",
            "blocks": [
              {
                "type": "prose",
                "text": "응답의 시작줄에 있는 세 자리 숫자다. **첫 자리만** 먼저 본다."
              },
              {
                "type": "table",
                "headers": [
                  "첫 자리",
                  "점원의 말",
                  "누구 문제",
                  "먼저 볼 곳"
                ],
                "rows": [
                  [
                    "2xx",
                    "됐습니다",
                    "문제 없음",
                    "받은 내용"
                  ],
                  [
                    "3xx",
                    "다른 데로 가세요 / 갖고 계신 것 그대로예요",
                    "문제 없음",
                    "브라우저가 알아서 처리한다"
                  ],
                  [
                    "4xx",
                    "손님, **말씀하신 게** 이상해요",
                    "요청한 쪽",
                    "주소, 로그인, 보낸 값"
                  ],
                  [
                    "5xx",
                    "죄송합니다, **저희 쪽** 문제예요",
                    "서버",
                    "서버 로그"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "화면이 안 될 때 이 숫자부터 보면 내 코드를 볼지, 서버 담당자에게 물을지 바로 정할 수 있다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__자주-만나는-상태-코드",
            "title": "자주 만나는 상태 코드",
            "blocks": [
              {
                "type": "prose",
                "text": "먼저 이 여섯 개만 안다."
              },
              {
                "type": "table",
                "headers": [
                  "코드",
                  "뜻",
                  "주문 화면에서는"
                ],
                "rows": [
                  [
                    "200",
                    "됐다",
                    "주문을 보여 준다"
                  ],
                  [
                    "201",
                    "새로 만들었다",
                    "주문이 접수됐다"
                  ],
                  [
                    "400",
                    "보낸 값이 잘못됐다",
                    "수량에 글자를 넣었다"
                  ],
                  [
                    "401",
                    "**누구세요?**",
                    "로그인하지 않았거나 로그인이 풀렸다"
                  ],
                  [
                    "404",
                    "그런 것 없다",
                    "주문 번호나 주소가 틀렸다"
                  ],
                  [
                    "500",
                    "서버 코드에서 오류가 났다",
                    "서버 로그를 봐야 한다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "나머지는 만났을 때 찾아본다."
              },
              {
                "type": "table",
                "headers": [
                  "코드",
                  "뜻",
                  "주문 화면에서는"
                ],
                "rows": [
                  [
                    "204",
                    "됐고, 돌려줄 내용은 없다",
                    "주문을 지웠다. 본문이 없으니 `res.json()`을 부르면 오류가 난다"
                  ],
                  [
                    "304",
                    "갖고 있는 것 그대로 쓰면 된다",
                    "브라우저가 저장해 둔 사본을 쓴다"
                  ],
                  [
                    "403",
                    "**누군지는 알지만 안 됩니다**",
                    "일반 회원이 관리자 화면을 열었다"
                  ],
                  [
                    "409",
                    "지금 상태와 부딪힌다",
                    "이미 취소한 주문을 또 취소했다"
                  ],
                  [
                    "415",
                    "그 형식은 못 읽는다",
                    "`Content-Type`을 빼먹었다"
                  ],
                  [
                    "422",
                    "형식은 맞지만 규칙에 어긋난다",
                    "수량이 -1이다"
                  ],
                  [
                    "429",
                    "너무 자주 보냈다",
                    "잠시 뒤 다시 보낸다"
                  ],
                  [
                    "502 · 504",
                    "뒤쪽 서버가 이상한 답을 했다 · 답이 없다",
                    "뒤쪽 서버가 죽었거나 느리다"
                  ],
                  [
                    "503",
                    "지금은 받을 수 없다",
                    "점검 중이거나 손님이 너무 많다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "**401과 403**: 401은 신분증을 안 보여 준 것이라 로그인하면 풀린다. 403은 직원 전용 문이라 로그인해도 못 들어간다. 그래서 401은 로그인 화면으로 보내고, 403은 \"권한이 없습니다\"를 보여 준다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__헤더가-왜-필요한가",
            "title": "헤더가 왜 필요한가",
            "blocks": [
              {
                "type": "prose",
                "text": "본문만으로는 알 수 없는 것이 있다. 헤더는 그것을 적는 메모다. 메모가 없으면 이런 일이 생긴다."
              },
              {
                "type": "table",
                "headers": [
                  "빠진 메모",
                  "생기는 일"
                ],
                "rows": [
                  [
                    "내용의 형식 (`Content-Type`)",
                    "서버가 JSON인지 몰라 본문을 읽지 못한다 → 400이나 415"
                  ],
                  [
                    "내가 누구인지 (`Authorization` · `Cookie`)",
                    "내 주문을 달라고 해도 누구 것인지 모른다 → 401"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "모양은 늘 `이름: 값` 한 줄이다."
              },
              {
                "type": "pre",
                "text": "GET /me/orders HTTP/1.1\nHost: api.shop.test\nAuthorization: Bearer eyJhbGci...   ← 로그인할 때 받은 출입증을 보여 준다"
              },
              {
                "type": "prose",
                "text": "`/me/orders`는 \"내 주문 목록\"이다. \"나\"가 누구인지는 주소가 아니라 `Authorization` 메모가 알려 준다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__먼저-외울-헤더-6개",
            "title": "먼저 외울 헤더 6개",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "헤더",
                  "누가 쓰나",
                  "사람 말로"
                ],
                "rows": [
                  [
                    "`Content-Type`",
                    "둘 다",
                    "내용은 이 형식입니다"
                  ],
                  [
                    "`Accept`",
                    "요청",
                    "이 형식으로 주세요"
                  ],
                  [
                    "`Authorization`",
                    "요청",
                    "제 출입증입니다"
                  ],
                  [
                    "`Set-Cookie`",
                    "응답",
                    "이 번호표를 갖고 계세요"
                  ],
                  [
                    "`Cookie`",
                    "요청",
                    "아까 받은 번호표입니다"
                  ],
                  [
                    "`Cache-Control`",
                    "응답",
                    "이 답은 이만큼 저장해 두고 다시 쓰세요"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "`fetch`를 쓸 때 직접 적는 것은 보통 `Content-Type`과 `Authorization` 두 개다. `Cookie`는 브라우저가 알아서 붙인다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__스스로-확인하기",
            "title": "스스로 확인하기",
            "blocks": [
              {
                "type": "prose",
                "text": "아래 응답을 보고 답을 떠올린 다음 밑의 풀이와 맞춰 본다."
              },
              {
                "type": "pre",
                "text": "POST /orders HTTP/1.1\nHost: api.shop.test\nContent-Type: application/json\n\n{ \"menu\": \"커피\", \"count\": 2 }\n\nHTTP/1.1 401 Unauthorized\nContent-Type: application/json\n\n{ \"message\": \"로그인이 필요합니다\" }"
              },
              {
                "type": "prose",
                "text": "1. 무엇을 해 달라는 요청인가?\n2. 보낸 데이터는 무엇인가?\n3. 성공했나? 누구 쪽 문제인가?\n4. 요청에 무엇을 더하면 될까?\n\n**풀이**\n- 1번: 새 주문을 만들어 달라는 요청이다. `POST`와 `/orders`를 보면 안다.\n- 2번: 커피 두 잔. 빈 줄 아래가 본문이다.\n- 3번: 실패했다. 4로 시작하니 요청한 쪽 문제다.\n- 4번: 로그인하고 받은 출입증을 `Authorization` 헤더에 넣는다. 쿠키로 로그인하는 서비스라면 쿠키가 실렸는지 본다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__여기부터는-나중에",
            "title": "여기부터는 나중에",
            "blocks": [
              {
                "type": "prose",
                "text": "위의 내용만 알아도 화면을 만들고 오류를 찾는 데 충분하다.\n아래 카드 세 장은 모르는 헤더를 만났을 때 찾아보는 자료다. 지금 읽고 이해되지 않아도 괜찮다.\n\n다음에 읽을 것은 **REST 통신 필수 패턴** 노트다. 직접 쳐 보려면 언어 탭의 **HTTP** 트랙으로 간다. 요청을 한 줄씩 치면 옆 칸의 응답이 바뀐다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__한-번의-왕복-헤더는-길목마다-읽힌다",
            "title": "한 번의 왕복 — 헤더는 길목마다 읽힌다",
            "blocks": [
              {
                "type": "mermaid",
                "code": "sequenceDiagram\n  participant B as 브라우저\n  participant C as CDN 캐시\n  participant S as API 서버\n  B->>C: GET /products + Accept-Encoding · If-None-Match\n  Note over C: Cache-Control로 사본을 써도 되는지 판단\n  C->>S: 사본이 없거나 오래됨 → 원본에 묻기\n  Note over S: Host로 사이트 고르기<br/>Authorization · Cookie로 누구인지<br/>Content-Type으로 본문 읽기\n  S-->>C: 200 + ETag · Cache-Control\n  C-->>B: 200 + Content-Encoding: gzip\n  Note over B: Set-Cookie 저장<br/>CORS 헤더 보고 JS에 넘길지 결정"
              },
              {
                "type": "prose",
                "text": "헤더 이름을 외울 필요는 없다. **지나가는 곳마다 자기에게 필요한 메모만 읽는다**는 점만 보면 된다.\nCDN은 사용자와 가까운 곳에 사본을 두고 대신 답하는 서버다. 작은 서비스에는 없을 수도 있다."
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__헤더는-질문과-대답이-짝이다",
            "title": "헤더는 질문과 대답이 짝이다",
            "blocks": [
              {
                "type": "prose",
                "text": "요청이 묻고(왼쪽) 응답이 답한다(오른쪽). 짝으로 기억하면 헤더 이름이 왜 있는지 보인다.\n외우는 표가 아니다. 모르는 헤더를 만났을 때 찾아본다."
              },
              {
                "type": "table",
                "headers": [
                  "요청이 묻는다",
                  "응답이 답한다",
                  "무엇이 바뀌나"
                ],
                "rows": [
                  [
                    "`Accept`",
                    "`Content-Type`",
                    "본문 형식 (JSON ↔ HTML)"
                  ],
                  [
                    "`Content-Type` (보낼 때)",
                    "415 / 201",
                    "서버가 본문을 읽을 수 있나"
                  ],
                  [
                    "`Authorization`, `Cookie`",
                    "401 / 403 / 200",
                    "누구인지 · 권한이 있는지"
                  ],
                  [
                    "(로그인 응답)",
                    "`Set-Cookie`",
                    "다음 요청부터 브라우저가 `Cookie`로 실어 보냄"
                  ],
                  [
                    "`If-None-Match`",
                    "`ETag`, 304",
                    "같은 버전이면 본문 없이 끝"
                  ],
                  [
                    "`Cache-Control`",
                    "`Cache-Control`, `Age`",
                    "사본을 써도 되나, 얼마나 오래"
                  ],
                  [
                    "`Origin`",
                    "`Access-Control-Allow-Origin`",
                    "브라우저가 응답을 JS에 넘겨도 되나 (CORS)"
                  ],
                  [
                    "`Range`",
                    "206, `Content-Range`",
                    "큰 파일의 일부만"
                  ],
                  [
                    "`Accept-Encoding`",
                    "`Content-Encoding`",
                    "압축해서 작게"
                  ],
                  [
                    "`Accept-Language`",
                    "`Content-Language`",
                    "사용자 언어로"
                  ],
                  [
                    "(너무 잦은 요청)",
                    "429, `Retry-After`",
                    "몇 초 뒤에 다시"
                  ],
                  [
                    "`X-Request-Id`",
                    "`X-Request-Id`",
                    "요청 하나를 로그에서 끝까지 추적"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-http-response__실제로-읽어-보기-curl-i",
            "title": "실제로 읽어 보기 — curl -I",
            "blocks": [
              {
                "type": "prose",
                "text": "`curl`은 터미널에서 요청을 보내는 명령이다.\n`curl -I`는 본문 없이 응답의 첫 줄과 헤더만 받는다. `-v`는 내가 보낸 요청 헤더(`>`)와 받은 응답 헤더(`<`)를 같이 보여 준다."
              },
              {
                "type": "pre",
                "text": "curl -I http://localhost:3000/uploads/sample.mp3"
              },
              {
                "type": "pre",
                "text": "HTTP/1.1 404 Not Found\naccess-control-allow-origin: *\naccess-control-expose-headers: Retry-After,X-RateLimit-Limit,X-RateLimit-Remaining,X-RateLimit-Reset\ncontent-type: application/json\nDate: Tue, 30 Jun 2026 14:18:37 GMT\nConnection: keep-alive\nKeep-Alive: timeout=5"
              },
              {
                "type": "prose",
                "text": "읽는 법:\n- 첫 줄 `404 Not Found`: 4xx라서 요청 쪽 문제다. 경로(파일 이름)부터 의심한다.\n- `access-control-allow-origin: *`: 어느 출처의 화면이든 이 응답을 JS로 읽을 수 있다.\n- `access-control-expose-headers`: 브라우저 JS가 읽을 수 있게 따로 열어 준 헤더(요청 횟수 제한 정보)다. 기본으로 열려 있는 몇 개를 빼면, 여기 없는 헤더는 JS에서 보이지 않는다.\n- `content-type: application/json`: 404여도 에러 본문은 JSON이다.\n- `Connection: keep-alive` / `Keep-Alive: timeout=5`: 연결을 5초 동안 다음 요청에 다시 쓴다."
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-rest-patterns",
        "title": "REST 통신 필수 패턴",
        "fileName": "rest-patterns.yaml",
        "sourcePath": "assets/raw/knowledge/notes/rest-patterns.yaml",
        "parts": [
          {
            "id": "knowledge-notes-rest-patterns__주소-짓기-rest의-기본",
            "title": "주소 짓기 — REST의 기본",
            "blocks": [
              {
                "type": "prose",
                "text": "REST는 **주소에는 \"무엇을\", 메서드에는 \"어떻게\"를 적는** API 관례다. 주소만 봐도 하는 일을 짐작할 수 있다."
              },
              {
                "type": "table",
                "headers": [
                  "하고 싶은 일",
                  "좋은 예",
                  "피할 예"
                ],
                "rows": [
                  [
                    "주문 목록",
                    "`GET /orders`",
                    "`GET /getOrderList`"
                  ],
                  [
                    "주문 하나",
                    "`GET /orders/1024`",
                    "`GET /order?id=1024`"
                  ],
                  [
                    "주문하기",
                    "`POST /orders`",
                    "`POST /createOrder`"
                  ],
                  [
                    "배송지만 수정",
                    "`PATCH /orders/1024`",
                    "`POST /updateOrder`"
                  ],
                  [
                    "주문 삭제",
                    "`DELETE /orders/1024`",
                    "`GET /orders/1024/delete`"
                  ],
                  [
                    "그 주문의 상품들",
                    "`GET /orders/1024/items`",
                    "`GET /getItemsByOrder`"
                  ],
                  [
                    "배송 중인 것만",
                    "`GET /orders?status=SHIPPED`",
                    "`GET /shippedOrders`"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "- 이름은 명사, 여러 개를 다루므로 복수형(`orders`)으로 쓴다.\n- 하나를 가리키는 값은 경로에, 거르기·정렬 같은 조건은 `?` 뒤에 둔다.\n- `GET`으로 데이터를 바꾸지 않는다. 브라우저나 검색 로봇이 주소를 미리 열어 보기만 해도 삭제될 수 있다."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__긴-목록을-어떻게-나눠-받을까",
                "title": "판단: 긴 목록을 어떻게 나눠 받을까"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-http-response",
                "partId": "knowledge-notes-http-response__http-통신-한-장-요청-응답-헤더",
                "title": "HTTP 통신 한 장 (요청 · 응답 · 헤더)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-auth-session-vs-jwt",
                "partId": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
                "title": "로그인 유지 방식 (세션 · JWT)"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-6",
                "title": "엔드포인트"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-23",
                "title": "베어러 토큰"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-25",
                "title": "교차 출처 리소스 공유"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-26",
                "title": "프리플라이트 요청"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-31",
                "title": "페이지네이션"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-credentials",
                "title": "credentials"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-api-contract",
                "title": "API 계약"
              }
            ]
          },
          {
            "id": "knowledge-notes-rest-patterns__요청-보내기-fetch의-함정",
            "title": "요청 보내기 — fetch의 함정",
            "blocks": [
              {
                "type": "pre",
                "text": "async function getOrders() {\n  const res = await fetch('/api/orders');      // 응답의 첫 줄과 헤더가 도착할 때까지 기다린다\n  if (!res.ok) {                               // 4xx·5xx는 직접 확인해야 한다\n    throw new Error(`주문 조회 실패: ${res.status}`);\n  }\n  return res.json();                           // 본문을 JSON으로 읽는다\n}"
              },
              {
                "type": "prose",
                "text": "- **fetch는 404나 500을 받아도 실패로 처리하지 않는다.** 서버와 통신은 됐기 때문이다. `res.ok`(200~299면 `true`)를 꼭 확인한다.\n- `catch`로 바로 가는 것은 서버에 닿지 못했거나 CORS로 막힌 경우다.\n- 본문이 없는 204 응답에 `res.json()`을 부르면 오류가 난다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rest-patterns__에러-본문-약속한-모양으로-받기",
            "title": "에러 본문 — 약속한 모양으로 받기",
            "blocks": [
              {
                "type": "prose",
                "text": "상태 코드만으로는 \"무엇이\" 잘못됐는지 알 수 없다. 에러도 정해진 모양의 JSON으로 주고받는다."
              },
              {
                "type": "pre",
                "text": "{\n  \"code\": \"OUT_OF_STOCK\",\n  \"message\": \"재고가 부족합니다\",\n  \"fields\": { \"quantity\": \"최대 3개까지 주문할 수 있습니다\" }\n}"
              },
              {
                "type": "prose",
                "text": "- `code`는 프로그램이 구분하는 값이다. 화면 코드는 문장이 아니라 `code`로 나눈다.\n- `message`는 사람이 읽는 설명, `fields`는 입력 칸 옆에 보여 줄 내용이다.\n- 서버 내부 오류 내용(쿼리, 파일 경로)은 본문에 넣지 않는다. 공격의 단서가 된다.\n\n필드 이름은 팀마다 다르다. 프론트와 백엔드가 **한 가지로 정하는 것**이 중요하다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rest-patterns__목록-나눠-받기-페이지네이션",
            "title": "목록 나눠 받기 — 페이지네이션",
            "blocks": [
              {
                "type": "prose",
                "text": "주문이 10만 건이면 한 번에 다 받을 수 없다. 조금씩 나눠 받는다."
              },
              {
                "type": "table",
                "headers": [
                  "방식",
                  "요청",
                  "잘 맞는 화면",
                  "약점"
                ],
                "rows": [
                  [
                    "페이지 번호",
                    "`GET /orders?page=3&size=20`",
                    "관리자 표, 원하는 쪽으로 이동",
                    "뒤쪽일수록 느려지고, 보는 사이 새 글이 들어오면 항목이 겹친다"
                  ],
                  [
                    "커서",
                    "`GET /orders?cursor=1004&size=20`",
                    "무한 스크롤, 실시간 목록",
                    "5쪽으로 바로 갈 수 없다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "커서[cursor]는 \"여기까지 봤다\"는 책갈피다. 마지막으로 받은 항목의 값을 보내면 그다음부터 준다.\n응답에는 다음이 있는지 알려 주는 값을 함께 담는다. 예: `{ \"items\": [...], \"nextCursor\": 984 }`"
              }
            ]
          },
          {
            "id": "knowledge-notes-rest-patterns__패턴1-로그인-요청",
            "title": "패턴1 - 로그인 요청",
            "blocks": [
              {
                "type": "prose",
                "text": "아이디와 비밀번호를 보내고, 앞으로 \"나\"를 증명할 **출입증**을 받는다. 출입증은 토큰이거나 쿠키다."
              },
              {
                "type": "mermaid",
                "code": "sequenceDiagram\n  participant B as 브라우저\n  participant S as API 서버\n  B->>S: POST /login (Content-Type: application/json)\n  Note right of B: body { id, pw }\n  alt 아이디·비밀번호 맞음\n    S-->>B: 200 + token (또는 Set-Cookie)\n  else 틀림\n    S-->>B: 401 Unauthorized\n  end"
              },
              {
                "type": "pre",
                "text": "const res = await fetch('/api/login', {\n  method: 'POST',\n  headers: { 'Content-Type': 'application/json' },  // 본문이 JSON이라고 알린다\n  body: JSON.stringify({ id: 'test', pw: '1234' }), // 객체를 JSON 글자로 바꾼다\n});"
              },
              {
                "type": "prose",
                "text": "- **왜 GET이 아니라 POST인가**: `GET`은 값이 주소에 붙어 방문 기록과 서버 로그에 비밀번호가 남는다.\n- **왜 \"비밀번호가 틀렸습니다\"라고 하지 않나**: 아이디가 있다는 사실을 알려 주게 된다. \"아이디 또는 비밀번호가 맞지 않습니다\"로 쓴다.\n- 비밀번호는 반드시 HTTPS로 보낸다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rest-patterns__패턴2-토큰을-헤더에-넣어-api-호출",
            "title": "패턴2 - 토큰을 헤더에 넣어 API 호출",
            "blocks": [
              {
                "type": "prose",
                "text": "토큰은 **놀이공원 손목띠**와 같다. 놀이기구(API)마다 손목띠를 보여 준다. 서버는 띠가 진짜인지, 기간이 남았는지만 본다."
              },
              {
                "type": "mermaid",
                "code": "sequenceDiagram\n  participant B as 브라우저\n  participant S as API 서버\n  Note over B: 로그인 때 받은 token 보관\n  B->>S: GET /orders + Authorization: Bearer jwt\n  S->>S: 서명·만료 검사\n  alt 유효\n    S-->>B: 200 + 데이터\n  else 없음 또는 만료\n    S-->>B: 401\n    Note over B: 다시 로그인 (또는 토큰 갱신)\n  end"
              },
              {
                "type": "pre",
                "text": "const res = await fetch('/api/orders', {\n  headers: { Authorization: `Bearer ${token}` },    // Bearer 뒤에 한 칸 띄운다\n});\nif (res.status === 401) location.href = '/login';   // 없거나 만료됐으면 로그인 화면으로"
              },
              {
                "type": "prose",
                "text": "- `Bearer`는 \"이것을 가진 사람\"이라는 뜻이다. **주운 사람도 쓸 수 있으므로** 새어 나가지 않게 한다.\n- JWT는 내용에 서명을 붙인 토큰이다. 서명은 위조를 막을 뿐 **내용을 숨기지 않는다**. 비밀번호 같은 값을 넣지 않는다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rest-patterns__패턴3-쿠키-저장-후-자동-인증",
            "title": "패턴3 - 쿠키 저장 후 자동 인증",
            "blocks": [
              {
                "type": "prose",
                "text": "세션 쿠키는 **옷 보관소 번호표**와 같다. 번호표(sid)만 들고 있고, 진짜 정보는 서버가 보관한다."
              },
              {
                "type": "mermaid",
                "code": "sequenceDiagram\n  participant B as 브라우저\n  participant S as API 서버\n  participant R as 세션 저장소\n  B->>S: POST /login\n  S->>R: 세션 생성 (sid → 사용자)\n  S-->>B: 200 + Set-Cookie: sid (HttpOnly)\n  Note over B: 쿠키 저장 — JS로 못 읽음\n  B->>S: GET /me (Cookie: sid 자동 첨부)\n  S->>R: sid 조회\n  R-->>S: 로그인한 사용자\n  S-->>B: 200 + 내 정보"
              },
              {
                "type": "prose",
                "text": "화면과 API의 출처가 **같으면** 쿠키는 저절로 붙는다. 출처가 **다르면** 양쪽이 모두 허락해야 한다."
              },
              {
                "type": "pre",
                "text": "// 화면 localhost:3000 → API localhost:4000 (포트가 다르니 다른 출처)\nawait fetch('http://localhost:4000/me', { credentials: 'include' }); // 쿠키도 함께 보낸다"
              },
              {
                "type": "table",
                "headers": [
                  "어디에",
                  "필요한 것"
                ],
                "rows": [
                  [
                    "프론트",
                    "`credentials: 'include'`"
                  ],
                  [
                    "서버",
                    "`Access-Control-Allow-Credentials: true`와 **정확한** 출처. 이때 `*`는 쓸 수 없다"
                  ],
                  [
                    "쿠키",
                    "사이트가 아예 다르면(`shop.test` → `pay.example`) `SameSite=None; Secure`"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "쿠키에 붙이는 안전장치 세 가지:\n- `HttpOnly`: JS가 읽지 못하게 한다.\n- `Secure`: HTTPS에서만 보낸다.\n- `SameSite`: 다른 사이트에서 시작한 요청에 쿠키를 붙일지 정한다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rest-patterns__패턴4-다른-도메인-cors",
            "title": "패턴4 - 다른 도메인 + CORS",
            "blocks": [
              {
                "type": "prose",
                "text": "브라우저는 **다른 출처의 응답을 JS가 읽지 못하게** 막는다. CORS는 서버가 \"이 출처는 괜찮다\"고 허락하는 규칙이다.\n이 보호가 없으면, 내가 로그인해 둔 은행의 정보를 악성 사이트의 JS가 읽어 갈 수 있다."
              },
              {
                "type": "mermaid",
                "code": "sequenceDiagram\n  participant B as 브라우저 (localhost:3000)\n  participant S as API (localhost:4000)\n  Note over B,S: 출처(포트)가 다름 → CORS 검사\n  B->>S: OPTIONS /orders (Preflight)\n  S-->>B: 204 + Access-Control-Allow-Origin: localhost:3000\n  alt 허용된 출처\n    B->>S: POST /orders (실제 요청)\n    S-->>B: 201 + Allow-Origin\n  else 허용 안 됨\n    Note over B: 브라우저가 막음 (CORS 오류)\n  end"
              },
              {
                "type": "prose",
                "text": "**프리플라이트[Preflight]** 는 진짜 요청 전에 \"보내도 되나요?\"라고 묻는 `OPTIONS` 요청이다. 브라우저가 알아서 보낸다.\nJSON 본문을 보내거나, `Authorization` 헤더를 붙이거나, `PUT`·`PATCH`·`DELETE`를 쓰면 생긴다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rest-patterns__cors-오류가-났을-때",
            "title": "CORS 오류가 났을 때",
            "blocks": [
              {
                "type": "prose",
                "text": "1. 콘솔 오류에서 **막힌 출처**를 확인한다. `localhost`와 `127.0.0.1`도 서로 다른 출처다.\n2. Network 탭에서 그 요청의 상태 코드를 본다. 500이나 404면 CORS보다 그 오류가 먼저다. 에러 응답에 허용 헤더가 빠져 CORS 오류처럼 보이는 경우가 많다.\n3. `OPTIONS` 요청이 실패했다면, 서버의 로그인 검사가 `OPTIONS`까지 막고 있지 않은지 본다.\n4. **서버**의 허용 목록에 화면의 출처를 넣는다. 끝에 `/`를 붙이지 않는다.\n5. 개발 중에는 개발 서버의 프록시(대신 전달) 기능으로 같은 출처처럼 만들 수도 있다.\n\n- 프론트 코드만 고쳐서는 풀 수 없다. 요청에 `Access-Control-Allow-Origin`을 넣는 것은 소용없다. 응답에 있어야 하는 헤더다.\n- `mode: 'no-cors'`는 해결책이 아니다. 오류는 사라지지만 응답 내용을 읽을 수 없다.\n- Postman이나 `curl`에서는 잘 된다. CORS는 **브라우저만** 지키는 규칙이기 때문이다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rest-patterns__express-예시",
            "title": "Express 예시",
            "blocks": [
              {
                "type": "prose",
                "text": "위의 패턴들을 받는 서버 쪽 코드다. Express는 Node.js로 API 서버를 만드는 도구다."
              },
              {
                "type": "pre",
                "text": "import express from \"express\";\nimport cors from \"cors\";\n\nconst app = express();\napp.use(express.json());                       // JSON 본문을 읽어 req.body에 넣는다\napp.use(cors({                                 // 패턴4: 이 출처의 화면만 허락한다\n  origin: \"http://localhost:3000\",\n  credentials: true,                           // 패턴3: 쿠키를 주고받게 허락한다\n}));\n\napp.get(\"/set-cookie\", (req, res) => {         // 패턴3: 쿠키 맡기기\n  res.cookie(\"user\", \"kim\", { httpOnly: true });\n  res.send(\"쿠키 저장 완료\");\n});\n\napp.post(\"/login\", (req, res) => {             // 패턴1: 로그인\n  const { id, pw } = req.body;\n  if (id === \"test\" && pw === \"1234\") {        // 연습용. 실제로는 DB의 해시 값과 비교한다\n    return res.json({ message: \"로그인 성공\", token: \"demo-token\" });\n  }\n  res.status(401).json({ message: \"로그인 실패\" });\n});\n\napp.get(\"/orders\", (req, res) => {             // 패턴2: 토큰 확인\n  if (req.headers.authorization !== \"Bearer demo-token\") { // 연습용. 실제로는 서명·만료를 검사한다\n    return res.status(401).json({ message: \"로그인이 필요합니다\" });\n  }\n  res.json([{ id: 1024, status: \"SHIPPED\" }]);\n});\n\napp.listen(4000, () => console.log(\"Server running on 4000\"));"
              }
            ]
          },
          {
            "id": "knowledge-notes-rest-patterns__저장소-비교",
            "title": "저장소 비교",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "저장소",
                  "언제까지 남나",
                  "서버에 자동으로 가나",
                  "어울리는 값"
                ],
                "rows": [
                  [
                    "Cookie",
                    "정한 기한까지",
                    "간다",
                    "세션 ID (`HttpOnly`)"
                  ],
                  [
                    "localStorage",
                    "지울 때까지",
                    "안 간다",
                    "테마, 글자 크기 같은 설정"
                  ],
                  [
                    "sessionStorage",
                    "탭을 닫을 때까지",
                    "안 간다",
                    "작성 중인 입력"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "localStorage의 값은 그 페이지의 **모든 JS가 읽을 수 있다**. 토큰을 넣어도 되는지는 \"로그인 유지 방식\" 노트에서 비교한다."
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-auth-session-vs-jwt",
        "title": "로그인 유지 방식 (세션 · JWT)",
        "fileName": "auth-session-vs-jwt.yaml",
        "sourcePath": "assets/raw/knowledge/notes/auth-session-vs-jwt.yaml",
        "parts": [
          {
            "id": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
            "title": "로그인 유지 방식 (세션 · JWT)",
            "blocks": [
              {
                "type": "prose",
                "text": "HTTP는 **방금 한 대화를 기억하지 못한다.** 로그인에 성공해도 다음 요청이 오면 서버는 누구인지 모른다.\n그래서 요청마다 \"저 로그인한 사람입니다\"를 증명할 것을 함께 보낸다. 그 방법이 세션과 토큰이다."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__로그인을-무엇으로-유지할까",
                "title": "판단: 로그인을 무엇으로 유지할까"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-rest-patterns",
                "partId": "knowledge-notes-rest-patterns__주소-짓기-rest의-기본",
                "title": "REST 통신 필수 패턴"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-security-authentication",
                "title": "인증"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-security-authorization",
                "title": "인가"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-20",
                "title": "세션"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-22",
                "title": "제이더블유티"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-httponly",
                "title": "HttpOnly 쿠키"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-security-refresh-token",
                "title": "리프레시 토큰"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-security-xss",
                "title": "교차 사이트 스크립팅"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-security-csrf",
                "title": "교차 사이트 요청 위조"
              }
            ]
          },
          {
            "id": "knowledge-notes-auth-session-vs-jwt__인증과-인가",
            "title": "인증과 인가",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "말",
                  "묻는 것",
                  "실패하면",
                  "비유"
                ],
                "rows": [
                  [
                    "인증[Authentication]",
                    "당신은 누구인가?",
                    "401",
                    "신분증 확인"
                  ],
                  [
                    "인가[Authorization]",
                    "이 일을 해도 되는가?",
                    "403",
                    "직원 전용 문"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "순서는 늘 인증이 먼저다. 누구인지 알아야 무엇을 할 수 있는지 정할 수 있다.\n화면에서 관리자 버튼을 숨기는 것만으로는 부족하다. 주소를 아는 사람이 API를 직접 부를 수 있으니 **서버에서 꼭 다시 검사한다**."
              }
            ]
          },
          {
            "id": "knowledge-notes-auth-session-vs-jwt__두-방식-한눈에",
            "title": "두 방식 한눈에",
            "blocks": [
              {
                "type": "mermaid",
                "code": "flowchart TB\n  subgraph S1[\"세션 — 정보는 서버에\"]\n    A1[\"브라우저<br/>번호표 sid\"] -->|\"Cookie: sid\"| B1[서버]\n    B1 -->|\"이 번호 누구?\"| C1[(\"세션 저장소\")]\n  end\n  subgraph S2[\"JWT — 정보는 토큰에\"]\n    A2[\"브라우저<br/>서명된 토큰\"] -->|\"Bearer 토큰\"| B2[\"서버<br/>서명만 검사\"]\n  end\n  S1 ~~~ S2"
              },
              {
                "type": "table",
                "headers": [
                  "비교",
                  "세션",
                  "JWT"
                ],
                "rows": [
                  [
                    "비유",
                    "옷 보관소 번호표",
                    "도장 찍힌 출입증"
                  ],
                  [
                    "로그인 정보가 있는 곳",
                    "서버",
                    "토큰 안"
                  ],
                  [
                    "요청마다 하는 일",
                    "저장소에서 번호 찾기",
                    "서명과 만료 시각 확인"
                  ],
                  [
                    "바로 로그아웃시키기",
                    "쉽다. 서버에서 지우면 끝",
                    "어렵다. 만료될 때까지 쓸 수 있다"
                  ],
                  [
                    "서버가 여러 대면",
                    "저장소를 함께 써야 한다 (Redis 등)",
                    "같은 열쇠만 있으면 된다"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-auth-session-vs-jwt__어디에-보관하나",
            "title": "어디에 보관하나",
            "blocks": [
              {
                "type": "prose",
                "text": "토큰과 세션 ID를 브라우저의 어디에 두느냐에 따라 조심할 공격이 다르다."
              },
              {
                "type": "table",
                "headers": [
                  "보관 장소",
                  "약한 공격",
                  "막는 방법"
                ],
                "rows": [
                  [
                    "`localStorage`",
                    "XSS: 페이지에 끼어든 악성 JS가 토큰을 **훔쳐 간다**",
                    "근본 방지가 어렵다. 중요한 토큰은 두지 않는다"
                  ],
                  [
                    "`HttpOnly` 쿠키",
                    "CSRF: 다른 사이트가 내 브라우저를 시켜 **몰래 요청한다**",
                    "`SameSite=Lax` 이상, CSRF 토큰"
                  ],
                  [
                    "JS 변수(메모리)",
                    "새로고침하면 사라진다",
                    "리프레시 토큰으로 다시 받는다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "- **XSS**: 댓글에 `<script>`를 적었는데 그대로 실행되는 식의 공격이다. 사용자가 쓴 글을 HTML로 바로 넣지 않으면 대부분 막힌다. React는 기본으로 글자로 바꿔 주지만 `dangerouslySetInnerHTML`은 예외다.\n- **CSRF**: 쿠키가 자동으로 붙는 점을 노린다. 내가 로그인한 채로 악성 페이지를 열면 그 페이지가 송금 요청을 보내는 식이다.\n- `HttpOnly` 쿠키라도 XSS가 있으면 그 페이지에서 요청을 대신 보낼 수는 있다. 훔쳐 가지 못할 뿐이므로 XSS는 따로 막아야 한다."
              }
            ]
          },
          {
            "id": "knowledge-notes-auth-session-vs-jwt__토큰-두-개를-쓰는-이유",
            "title": "토큰 두 개를 쓰는 이유",
            "blocks": [
              {
                "type": "prose",
                "text": "JWT는 한번 나가면 거두기 어렵다. 그래서 자주 쓰는 토큰은 **짧게**, 다시 받는 토큰은 **길게** 둔다."
              },
              {
                "type": "mermaid",
                "code": "sequenceDiagram\n  participant B as 브라우저\n  participant S as API 서버\n  B->>S: GET /orders + 액세스 토큰\n  S-->>B: 401 (만료됨)\n  B->>S: POST /refresh (리프레시 토큰 쿠키)\n  S-->>B: 200 + 새 액세스 토큰\n  B->>S: GET /orders + 새 액세스 토큰\n  S-->>B: 200 + 주문 목록"
              },
              {
                "type": "table",
                "headers": [
                  "토큰",
                  "수명 (흔한 예)",
                  "쓰는 곳",
                  "보관"
                ],
                "rows": [
                  [
                    "액세스[Access Token]",
                    "몇 분 ~ 1시간",
                    "API를 부를 때마다",
                    "메모리"
                  ],
                  [
                    "리프레시[Refresh Token]",
                    "며칠 ~ 몇 주",
                    "새 액세스 토큰을 받을 때만",
                    "`HttpOnly` 쿠키"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "리프레시 토큰은 서버에 기록해 두고, 로그아웃하면 지운다. 그래야 더는 새 토큰을 받지 못한다."
              }
            ]
          },
          {
            "id": "knowledge-notes-auth-session-vs-jwt__고르는-기준",
            "title": "고르는 기준",
            "blocks": [
              {
                "type": "prose",
                "text": "1. 웹 화면 하나와 서버 하나라면 **세션 + HttpOnly 쿠키**로 시작한다. 단순하고 바로 로그아웃시킬 수 있다.\n2. 모바일 앱이나 여러 서비스가 같은 로그인을 써야 하면 **토큰**을 검토한다.\n3. 직접 만들기보다 프레임워크(Spring Security 등)나 검증된 로그인 서비스를 먼저 본다."
              }
            ]
          },
          {
            "id": "knowledge-notes-auth-session-vs-jwt__자주-하는-실수",
            "title": "자주 하는 실수",
            "blocks": [
              {
                "type": "prose",
                "text": "- 비밀번호를 그대로 DB에 저장한다 → `bcrypt` 같은 비밀번호 전용 해시로 바꿔 저장한다.\n- JWT 안에 개인정보를 넣는다 → 누구나 내용을 풀어 볼 수 있다. 사용자 번호 정도만 넣는다.\n- 로그아웃할 때 브라우저의 토큰만 지운다 → 서버의 세션이나 리프레시 토큰도 지운다.\n- 401과 403을 모두 로그인 화면으로 보낸다 → 403은 다시 로그인해도 풀리지 않는다."
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "notes-frontend",
    "label": "프론트엔드",
    "folderName": "frontend",
    "lessons": [
      {
        "id": "knowledge-notes-rendering-csr-ssr",
        "title": "화면 그리는 방식 (CSR · SSR · SSG)",
        "fileName": "rendering-csr-ssr.yaml",
        "sourcePath": "assets/raw/knowledge/notes/rendering-csr-ssr.yaml",
        "parts": [
          {
            "id": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
            "title": "화면 그리는 방식 (CSR · SSR · SSG)",
            "blocks": [
              {
                "type": "prose",
                "text": "세 방식의 차이는 하나다. **데이터가 채워진 HTML을 누가, 언제 만드는가.**"
              },
              {
                "type": "table",
                "headers": [
                  "방식",
                  "누가",
                  "언제",
                  "비유"
                ],
                "rows": [
                  [
                    "CSR",
                    "브라우저",
                    "사용자가 열 때",
                    "재료를 받아 집에서 요리"
                  ],
                  [
                    "SSR",
                    "서버",
                    "요청이 올 때마다",
                    "주문받고 바로 요리해 배달"
                  ],
                  [
                    "SSG",
                    "빌드 과정",
                    "배포하기 전에 미리",
                    "미리 만들어 둔 도시락"
                  ]
                ]
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__상품-상세를-어디서-그릴까",
                "title": "판단: 상품 상세를 어디서 그릴까"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-web-request-journey",
                "partId": "knowledge-notes-web-request-journey__웹-요청의-여정-주소-입력부터-화면까지",
                "title": "웹 요청의 여정 (주소 입력부터 화면까지)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-frontend-design-process",
                "partId": "knowledge-notes-frontend-design-process__개요",
                "title": "프론트엔드 화면 상세설계 방식"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-frontend",
                "lessonId": "knowledge-terms-frontend",
                "partId": "fe-csr",
                "title": "클라이언트 사이드 렌더링"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-frontend",
                "lessonId": "knowledge-terms-frontend",
                "partId": "fe-ssr",
                "title": "SSR"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-frontend",
                "lessonId": "knowledge-terms-frontend",
                "partId": "fe-ssg",
                "title": "정적 사이트 생성"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-frontend",
                "lessonId": "knowledge-terms-frontend",
                "partId": "fe-hydration",
                "title": "하이드레이션"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-frontend",
                "lessonId": "knowledge-terms-frontend",
                "partId": "fe-spa",
                "title": "SPA"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-frontend",
                "lessonId": "knowledge-terms-frontend",
                "partId": "web-code-splitting",
                "title": "코드 분할"
              }
            ]
          },
          {
            "id": "knowledge-notes-rendering-csr-ssr__첫-화면이-나오기까지",
            "title": "첫 화면이 나오기까지",
            "blocks": [
              {
                "type": "mermaid",
                "code": "sequenceDiagram\n  participant B as 브라우저\n  participant S as 서버\n  rect rgba(59, 130, 246, 0.12)\n    Note over B,S: CSR — 브라우저가 그린다\n    B->>S: 화면 요청\n    S-->>B: 거의 빈 HTML + JS\n    Note over B: JS 실행 (아직 빈 화면이나 로딩)\n    B->>S: 데이터 요청\n    S-->>B: JSON\n    Note over B: 내용이 보임\n  end\n  rect rgba(16, 185, 129, 0.12)\n    Note over B,S: SSR — 서버가 그려서 준다\n    B->>S: 화면 요청\n    Note over S: 데이터 조회 + HTML 만들기\n    S-->>B: 내용이 찬 HTML\n    Note over B: 내용이 보임 → JS 연결 → 클릭 가능\n  end"
              },
              {
                "type": "prose",
                "text": "SSG는 SSR과 받는 것이 같다. HTML을 **미리 만들어 둔 것**만 다르므로 가장 빨리 도착한다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rendering-csr-ssr__비교표",
            "title": "비교표",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "비교",
                  "CSR",
                  "SSR",
                  "SSG"
                ],
                "rows": [
                  [
                    "첫 내용이 보이는 속도",
                    "느린 편 (JS를 받은 뒤)",
                    "빠른 편",
                    "가장 빠름"
                  ],
                  [
                    "화면 이동",
                    "빠르다. 필요한 데이터만 받는다",
                    "프레임워크를 쓰면 CSR처럼 빠르다",
                    "같음"
                  ],
                  [
                    "검색 노출(SEO)",
                    "불리할 수 있다",
                    "유리",
                    "유리"
                  ],
                  [
                    "사용자마다 다른 내용",
                    "쉽다",
                    "가능",
                    "어렵다. 그 부분만 CSR로 채운다"
                  ],
                  [
                    "서버",
                    "파일만 주면 된다",
                    "요청마다 일하는 서버가 필요",
                    "파일만 주면 된다"
                  ],
                  [
                    "어울리는 화면",
                    "로그인 뒤 관리자·업무 화면",
                    "상품 상세처럼 자주 바뀌고 검색돼야 하는 화면",
                    "블로그 · 문서 · 회사 소개"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "한 서비스에서 **화면마다 다르게** 고를 수 있다. 상품 상세는 SSR, 이용 안내는 SSG, 내 주문은 CSR로 두는 식이다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rendering-csr-ssr__하이드레이션-그림에-생명을-넣기",
            "title": "하이드레이션 — 그림에 생명을 넣기",
            "blocks": [
              {
                "type": "prose",
                "text": "서버가 준 HTML은 처음에는 **눌러도 반응이 없는 그림**이다.\n브라우저가 JS를 받아 그 HTML에 클릭 같은 동작을 연결하는 과정을 **하이드레이션[Hydration]** 이라고 한다.\n\n서버가 만든 HTML과 브라우저가 처음 그린 결과가 다르면 **hydration mismatch** 경고가 난다. 흔한 원인:\n- 그릴 때마다 바뀌는 값: `new Date()`, `Math.random()`\n- 브라우저에만 있는 것: `window`, `localStorage`\n- 해결: 이런 값은 처음 그린 다음에 채운다. React에서는 `useEffect` 안에서 읽는다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rendering-csr-ssr__spa와-mpa",
            "title": "SPA와 MPA",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "말",
                  "뜻",
                  "화면을 옮길 때"
                ],
                "rows": [
                  [
                    "SPA",
                    "HTML 한 장으로 여러 화면을 바꿔 그리는 앱",
                    "새로고침 없이 바뀐 부분만"
                  ],
                  [
                    "MPA",
                    "화면마다 HTML이 따로 있는 사이트",
                    "새 HTML을 받는다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "SPA는 \"화면을 옮기는 방식\", CSR·SSR은 \"HTML을 만드는 곳\"이라 서로 다른 이야기다. SPA라도 첫 화면은 SSR로 줄 수 있다.\n\nSPA를 배포하면 **첫 화면은 되는데 /orders에서 새로고침하면 404**가 나는 일이 잦다. 서버에 `orders`라는 파일이 없기 때문이다. 모르는 주소에는 `index.html`을 주도록 서버를 설정한다."
              }
            ]
          },
          {
            "id": "knowledge-notes-rendering-csr-ssr__고르는-순서",
            "title": "고르는 순서",
            "blocks": [
              {
                "type": "prose",
                "text": "1. 로그인해야만 보는 화면인가? → **CSR**로 충분하다.\n2. 검색에 나와야 하고, 내용이 거의 안 바뀌는가? → **SSG**\n3. 검색에 나와야 하고, 내용이 자주 바뀌는가? → **SSR**"
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-frontend-design-process",
        "title": "프론트엔드 화면 상세설계 방식",
        "fileName": "frontend-design-process.yaml",
        "sourcePath": "assets/raw/knowledge/notes/frontend-design-process.yaml",
        "parts": [
          {
            "id": "knowledge-notes-frontend-design-process__개요",
            "title": "개요",
            "blocks": [
              {
                "type": "prose",
                "text": "화면 상세설계는 **코드를 쓰기 전에 \"이 화면이 어떤 경우에 무엇을 보여 주는지\"를 정하는 일**이다.\n두꺼운 문서를 쓰는 일이 아니다. 요즘은 디자인 파일, API 문서, 코드, 리뷰 기록이 곧 설계서다.\n글로는 코드만 봐서 알 수 없는 것을 짧게 남긴다. 왜 이렇게 정했는지, 누가 볼 수 있는지, 실패하면 어떻게 하는지다.\n\n네 가지를 정한다."
              },
              {
                "type": "table",
                "headers": [
                  "정하는 것",
                  "답하는 질문",
                  "주로 보는 곳"
                ],
                "rows": [
                  [
                    "화면 모습",
                    "무엇이 어디에 보이나?",
                    "Figma (화면 디자인 도구)"
                  ],
                  [
                    "API 명세",
                    "데이터를 어떤 모양으로 주고받나?",
                    "OpenAPI 문서"
                  ],
                  [
                    "프론트 기술설계",
                    "코드를 어떻게 나누고 상태를 어디에 두나?",
                    "코드, 리뷰"
                  ],
                  [
                    "디자인 시스템",
                    "이미 있는 부품으로 만들 수 있나?",
                    "공통 컴포넌트 목록"
                  ]
                ]
              },
              {
                "type": "mermaid",
                "code": "flowchart LR\n  UX[UX / Figma<br/>화면·플로우·상태별 화면] --> API[API 명세<br/>주고받을 데이터 약속]\n  UX --> FE[프론트 기술설계<br/>주소·상태·파일 나누기]\n  API --> FE\n  DS[Design System<br/>공통 부품·색·간격] --> UX\n  DS --> FE\n  FE --> PR[구현 코드 + 리뷰]"
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-rendering-csr-ssr",
                "partId": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
                "title": "화면 그리는 방식 (CSR · SSR · SSG)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-rest-patterns",
                "partId": "knowledge-notes-rest-patterns__주소-짓기-rest의-기본",
                "title": "REST 통신 필수 패턴"
              },
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-project-structure",
                "partId": "knowledge-notes-project-structure__개요",
                "title": "백엔드·프론트엔드 프로젝트 폴더 구조"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-frontend",
                "lessonId": "knowledge-terms-frontend",
                "partId": "web-server-state",
                "title": "서버 상태"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-frontend",
                "lessonId": "knowledge-terms-frontend",
                "partId": "web-client-state",
                "title": "클라이언트 상태"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-web",
                "lessonId": "rule-dev-terms-readme-terms-web",
                "partId": "web-empty-state",
                "title": "빈 상태"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-web",
                "lessonId": "rule-dev-terms-readme-terms-web",
                "partId": "web-loading-state",
                "title": "로딩 상태"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-web",
                "lessonId": "rule-dev-terms-readme-terms-web",
                "partId": "web-ui-skeleton",
                "title": "스켈레톤"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-web",
                "lessonId": "rule-dev-terms-readme-terms-web",
                "partId": "web-design-system",
                "title": "디자인 시스템"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-web",
                "lessonId": "rule-dev-terms-readme-terms-web",
                "partId": "web-design-token",
                "title": "디자인 토큰"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rest-openapi",
                "title": "OpenAPI"
              }
            ]
          },
          {
            "id": "knowledge-notes-frontend-design-process__가장-많이-빠뜨리는-것-화면의-네-가지-상태",
            "title": "가장 많이 빠뜨리는 것 — 화면의 네 가지 상태",
            "blocks": [
              {
                "type": "prose",
                "text": "초보자는 \"데이터가 잘 나온 화면\"만 만든다. 실제 화면은 늘 네 가지 상태를 오간다."
              },
              {
                "type": "table",
                "headers": [
                  "상태",
                  "언제",
                  "주문 목록에서는"
                ],
                "rows": [
                  [
                    "로딩[Loading]",
                    "답을 기다리는 중",
                    "회색 줄 5개(스켈레톤[Skeleton])"
                  ],
                  [
                    "성공[Success]",
                    "데이터가 있음",
                    "주문 카드 목록"
                  ],
                  [
                    "빈 화면[Empty]",
                    "성공했지만 0건",
                    "\"아직 주문이 없어요\" + 쇼핑하러 가기 버튼"
                  ],
                  [
                    "에러[Error]",
                    "실패",
                    "\"불러오지 못했어요\" + 다시 시도 버튼"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "빈 화면과 에러를 같은 문구로 보여 주면 안 된다. 사용자가 할 일이 다르기 때문이다."
              }
            ]
          },
          {
            "id": "knowledge-notes-frontend-design-process__ux-figma",
            "title": "UX / Figma",
            "blocks": [
              {
                "type": "prose",
                "text": "화면 구조와 흐름을 눈으로 보고 합의하는 단계다.\n\n**있어야 할 것**\n- 화면 디자인과 화면이 이어지는 순서 (들어옴 → 성공 / 실패)\n- 위의 네 가지 상태별 화면\n\n**확인할 것과 이유**\n- 모바일과 데스크톱 모습이 다 있는가? 화면 폭이 바뀌는 기준(브레이크포인트[Breakpoint])이 없으면 개발자가 짐작해야 한다.\n- 버튼이 눌리지 않을 때와 처리 중일 때의 모습이 있는가? 없으면 사용자가 여러 번 누른다.\n- 글자와 배경의 색 차이가 충분하고, 키보드로도 쓸 수 있는가? (접근성[Accessibility])"
              }
            ]
          },
          {
            "id": "knowledge-notes-frontend-design-process__api-명세",
            "title": "API 명세",
            "blocks": [
              {
                "type": "prose",
                "text": "프론트와 백엔드가 맺는 약속이다. 어떤 주소로 무엇을 보내면 무엇이 오는지 적는다.\nOpenAPI는 이 약속을 적는 표준 형식이고, Swagger UI는 그것을 웹 화면으로 보여 주는 도구다.\n\n**있어야 할 것**\n- 주소, 메서드, 보낼 값, 받을 값, 에러 코드\n- 목록을 나눠 받는 방법과 거르는 조건\n- 로그인이 필요한지, 어떤 권한이 필요한지\n\n**확인할 것과 이유**\n- 값이 비어 있을 수 있는 필드가 표시돼 있는가? 빠지면 화면에 `null`이나 `undefined`가 그대로 나온다.\n- 에러마다 화면에 보여 줄 문장을 정했는가?\n- 예시 응답이 있는가? 있으면 백엔드가 끝나기 전에 가짜 데이터(목[Mock])로 화면을 먼저 만들 수 있다."
              }
            ]
          },
          {
            "id": "knowledge-notes-frontend-design-process__프론트-기술설계",
            "title": "프론트 기술설계",
            "blocks": [
              {
                "type": "prose",
                "text": "코드를 어떻게 나눌지 정한다.\n\n**정할 것**\n- 화면의 주소(라우트[Route])와 컴포넌트를 나누는 경계\n- 데이터를 어디서 불러올지. 화면마다 제각각이면 같은 요청이 여러 번 나간다.\n- 입력값 검사(validation)를 언제 할지\n- 처음부터 필요하지 않은 화면은 나중에 받을지 (코드 분할[Code Splitting])\n\n**확인할 것과 이유**\n- 저장이 끝난 뒤 목록을 다시 불러오는가? 안 하면 방금 바꾼 내용이 화면에 보이지 않는다.\n- 목록이 수천 줄이 될 수 있는가? 그러면 보이는 줄만 그리는 방법(가상화[Virtualization])을 검토한다."
              }
            ]
          },
          {
            "id": "knowledge-notes-frontend-design-process__서버-상태와-화면-상태-나누기",
            "title": "서버 상태와 화면 상태 나누기",
            "blocks": [
              {
                "type": "prose",
                "text": "**상태[State]** 는 바뀌면 화면도 바뀌어야 하는 값이다. 원본이 어디 있느냐로 나눈다."
              },
              {
                "type": "table",
                "headers": [
                  "구분",
                  "원본은 어디에",
                  "예",
                  "두는 곳"
                ],
                "rows": [
                  [
                    "서버 상태[Server State]",
                    "서버. 화면에 있는 것은 사본",
                    "주문 목록, 내 정보",
                    "데이터를 불러오는 도구 (TanStack Query 등)"
                  ],
                  [
                    "화면 상태[Client State]",
                    "브라우저",
                    "창 열림, 선택한 탭, 입력 중인 글",
                    "컴포넌트 안 (`useState`)"
                  ],
                  [
                    "주소 상태",
                    "URL",
                    "검색어, 쪽 번호, 거르기 조건",
                    "`?status=SHIPPED&page=2`"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "- 서버에서 받은 목록을 `useState`에 복사해 두면, 원본이 바뀌어도 화면은 옛 값을 보여 준다.\n- 거르기 조건을 주소에 두면 새로고침해도 남고, 링크로 같은 화면을 보여 줄 수 있다."
              }
            ]
          },
          {
            "id": "knowledge-notes-frontend-design-process__design-system",
            "title": "Design System",
            "blocks": [
              {
                "type": "prose",
                "text": "여러 화면이 같은 모습을 갖게 해 주는 공통 부품과 규칙이다.\n\n**있는 것**\n- 공통 컴포넌트: 버튼, 입력 칸, 창, 알림\n- 디자인 토큰[Design Token]: 색·간격·글자 크기에 붙인 이름. `#10b981` 대신 `--accent`로 쓴다\n\n**확인할 것과 이유**\n- 이미 있는 부품으로 만들 수 있는가? 비슷한 버튼을 또 만들면 고칠 곳이 늘어난다.\n- 색과 간격을 숫자로 직접 쓰지 않았는가? 이름으로 쓰면 다크 모드나 디자인 변경을 한 곳에서 처리한다."
              }
            ]
          },
          {
            "id": "knowledge-notes-frontend-design-process__설계서-템플릿",
            "title": "설계서 템플릿",
            "blocks": [
              {
                "type": "prose",
                "text": "짧게 쓸 때는 다섯 칸이면 된다."
              },
              {
                "type": "table",
                "headers": [
                  "칸",
                  "적을 것"
                ],
                "rows": [
                  [
                    "개요",
                    "화면의 목적, 쓰는 사람, 들어오는 길, 볼 수 있는 권한, 디자인 링크"
                  ],
                  [
                    "API",
                    "주소와 메서드, 보내는 값, 받는 값 → 화면 어디에 쓰는지"
                  ],
                  [
                    "상태",
                    "로딩 · 성공 · 빈 화면 · 에러 때의 모습"
                  ],
                  [
                    "입력값 검사",
                    "칸마다 규칙, 검사하는 때, 오류를 보여 주는 자리"
                  ],
                  [
                    "예외",
                    "권한 없음, 로그인 만료, 시간 초과, 버튼 두 번 누르기"
                  ]
                ]
              },
              {
                "type": "mermaid",
                "code": "stateDiagram-v2\n  [*] --> Loading: 화면 진입\n  Loading --> Success: 데이터 있음\n  Loading --> Empty: 빈 목록\n  Loading --> Error: 4xx·5xx·시간 초과\n  Error --> Loading: 재시도\n  Empty --> Loading: 새로고침\n  Success --> Loading: 거르기·쪽 변경"
              }
            ]
          },
          {
            "id": "knowledge-notes-frontend-design-process__채운-예-주문-목록-화면",
            "title": "채운 예 — 주문 목록 화면",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "칸",
                  "내용"
                ],
                "rows": [
                  [
                    "목적",
                    "회원이 자기 주문과 배송 상태를 확인한다"
                  ],
                  [
                    "주소",
                    "`/orders?status=SHIPPED&page=2`"
                  ],
                  [
                    "권한",
                    "로그인한 회원. 자기 주문만 보인다 (서버에서 검사)"
                  ],
                  [
                    "API",
                    "`GET /api/orders?status=&page=&size=20`"
                  ],
                  [
                    "받는 값 → 화면",
                    "`id` → 주문번호, `status` → 배지, `orderedAt` → 날짜, `totalPrice` → 금액"
                  ],
                  [
                    "값이 없을 때",
                    "`trackingNo`가 `null`이면 \"준비 중\"으로 표시"
                  ],
                  [
                    "로딩",
                    "스켈레톤 5줄"
                  ],
                  [
                    "빈 화면",
                    "\"아직 주문이 없어요\" + 쇼핑하러 가기. 거르기 중이면 \"조건에 맞는 주문이 없어요\""
                  ],
                  [
                    "에러",
                    "\"불러오지 못했어요\" + 다시 시도"
                  ],
                  [
                    "401",
                    "로그인 화면으로 보내고, 로그인하면 이 화면으로 돌아온다"
                  ],
                  [
                    "주문 취소 버튼",
                    "확인 창을 띄운다. 처리 중에는 버튼을 잠근다. 409면 \"이미 배송이 시작됐어요\""
                  ],
                  [
                    "취소 성공 후",
                    "목록을 다시 불러오고 \"취소했어요\" 알림을 띄운다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "이 표만 있으면 디자이너, 백엔드, 프론트가 같은 화면을 떠올린다."
              }
            ]
          },
          {
            "id": "knowledge-notes-frontend-design-process__체크",
            "title": "체크",
            "blocks": [
              {
                "type": "prose",
                "text": "- 디자인에 로딩·빈 화면·에러 모습이 있는가?\n- API 문서와 화면에서 쓰는 필드 이름이 같은가?\n- 서버에서 온 데이터와 입력 중인 값이 섞이지 않았는가?\n- 이미 있는 공통 컴포넌트로 충분한가?\n- 저장 버튼을 빠르게 두 번 눌러도 한 번만 처리되는가?\n- 처음 받는 파일이 너무 크면 화면 단위로 나눴는가?"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "notes-tools",
    "label": "도구·검색",
    "folderName": "tools",
    "lessons": [
      {
        "id": "knowledge-notes-browser-devtools",
        "title": "개발자 도구로 원인 찾기 (Chrome · Edge)",
        "fileName": "browser-devtools.yaml",
        "sourcePath": "assets/raw/knowledge/notes/browser-devtools.yaml",
        "parts": [
          {
            "id": "knowledge-notes-browser-devtools__개발자-도구로-원인-찾기-chrome-edge",
            "title": "개발자 도구로 원인 찾기 (Chrome · Edge)",
            "blocks": [
              {
                "type": "prose",
                "text": "화면이 이상할 때 코드를 짐작으로 고치지 말고 **개발자 도구부터 연다**. 대부분은 여기서 원인이 보인다.\n여는 법: `F12` 또는 `Ctrl+Shift+I` (Mac은 `Cmd+Option+I`)."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-web-request-journey",
                "partId": "knowledge-notes-web-request-journey__웹-요청의-여정-주소-입력부터-화면까지",
                "title": "웹 요청의 여정 (주소 입력부터 화면까지)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-http-response",
                "partId": "knowledge-notes-http-response__http-통신-한-장-요청-응답-헤더",
                "title": "HTTP 통신 한 장 (요청 · 응답 · 헤더)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-rest-patterns",
                "partId": "knowledge-notes-rest-patterns__주소-짓기-rest의-기본",
                "title": "REST 통신 필수 패턴"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-5",
                "title": "상태 코드"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-rest",
                "lessonId": "rule-rest-readme-rest",
                "partId": "rule-rest-readme-rest-term-25",
                "title": "교차 출처 리소스 공유"
              }
            ]
          },
          {
            "id": "knowledge-notes-browser-devtools__탭마다-보는-것",
            "title": "탭마다 보는 것",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "탭",
                  "답해 주는 질문"
                ],
                "rows": [
                  [
                    "Console",
                    "JS에서 오류가 났나?"
                  ],
                  [
                    "Network",
                    "요청이 나갔나? 무엇이 돌아왔나?"
                  ],
                  [
                    "Elements",
                    "HTML이 있나? 어떤 CSS가 먹었나?"
                  ],
                  [
                    "Application",
                    "쿠키와 localStorage에 무엇이 있나?"
                  ],
                  [
                    "Sources",
                    "코드를 한 줄씩 멈춰 볼 수 있나?"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-browser-devtools__화면이-안-나와요-찾는-순서",
            "title": "화면이 안 나와요 — 찾는 순서",
            "blocks": [
              {
                "type": "mermaid",
                "code": "flowchart TD\n  S([화면이 이상하다]) --> C{Console에<br/>빨간 오류?}\n  C -- JS 오류 --> J[\"오류 첫 줄과<br/>내 파일 줄 번호 보기\"]\n  C -- CORS 오류 --> K[\"서버의 허용 출처 확인\"]\n  C -- 없음 --> N{Network에<br/>요청이 있나?}\n  N -- 없음 --> F[\"프론트: 요청 코드가<br/>실행됐는지 보기\"]\n  N -- 있음 --> T{상태 코드?}\n  T -- 4xx --> Q[\"요청: 주소 · 로그인 ·<br/>보낸 값 보기\"]\n  T -- 5xx --> V[\"서버: 서버 로그 보기\"]\n  T -- 2xx --> D{응답 내용이<br/>맞나?}\n  D -- 아니오 --> V2[\"서버: 쿼리 · 조건 보기\"]\n  D -- 예 --> E[\"프론트: 그리는 코드와<br/>CSS 보기\"]"
              },
              {
                "type": "prose",
                "text": "이 순서로 보면 \"프론트 문제인지 서버 문제인지\"를 **근거를 가지고** 말할 수 있다."
              }
            ]
          },
          {
            "id": "knowledge-notes-browser-devtools__network-탭-보는-법",
            "title": "Network 탭 보는 법",
            "blocks": [
              {
                "type": "prose",
                "text": "1. 개발자 도구를 연 **다음에** 새로고침한다. 닫혀 있는 동안의 요청은 기록되지 않는다.\n2. `Fetch/XHR`을 눌러 API 요청만 남긴다.\n3. 빨간 줄이나 의심되는 요청을 눌러 아래를 차례로 본다."
              },
              {
                "type": "table",
                "headers": [
                  "칸",
                  "볼 것"
                ],
                "rows": [
                  [
                    "Headers",
                    "주소와 메서드가 맞나? 상태 코드는? `Authorization`이나 `Cookie`가 실렸나?"
                  ],
                  [
                    "Payload",
                    "내가 보낸 값이 생각한 그대로인가?"
                  ],
                  [
                    "Preview / Response",
                    "서버가 준 내용과 에러 문장"
                  ],
                  [
                    "Timing",
                    "어디서 오래 걸렸나? `Waiting for server response`가 길면 서버가 느린 것"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "켜 두면 좋은 것:\n- **Preserve log**: 화면이 옮겨 가도 기록을 남긴다. 로그인 직후 사라지는 요청을 볼 때 쓴다.\n- **Disable cache**: 옛 파일이 보이는 문제를 막는다. 개발자 도구가 열려 있을 때만 적용된다.\n- **Throttling → 3G**: 느린 인터넷을 흉내 내 로딩 화면을 확인한다.\n- 요청 오른쪽 클릭 → **Copy → Copy as cURL**: 같은 요청을 터미널에서 다시 보낸다. 로그인 정보가 들어 있으니 남에게 그대로 보내지 않는다."
              }
            ]
          },
          {
            "id": "knowledge-notes-browser-devtools__console의-흔한-오류-읽기",
            "title": "Console의 흔한 오류 읽기",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "오류",
                  "뜻",
                  "볼 곳"
                ],
                "rows": [
                  [
                    "`Cannot read properties of undefined (reading 'map')`",
                    "`map` **앞의 값**이 아직 없다",
                    "데이터가 오기 전에 그리지 않았나"
                  ],
                  [
                    "`x is not defined`",
                    "그런 이름의 변수가 없다",
                    "오타, `import` 빠짐"
                  ],
                  [
                    "`x is not a function`",
                    "함수가 아닌 것을 불렀다",
                    "이름, `import`의 중괄호"
                  ],
                  [
                    "`Failed to fetch`",
                    "서버에 닿지 못했거나 CORS로 막혔다",
                    "서버가 켜졌나, 바로 위의 CORS 오류"
                  ],
                  [
                    "`Unexpected token '<' ... is not valid JSON`",
                    "JSON을 기대했는데 HTML이 왔다",
                    "주소가 틀려 404 화면을 받지 않았나"
                  ],
                  [
                    "`blocked by CORS policy`",
                    "서버가 이 출처를 허락하지 않았다",
                    "서버의 CORS 설정"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "오류가 여러 개면 **맨 위 것부터** 본다. 아래 오류는 첫 오류 때문에 따라 난 경우가 많다."
              }
            ]
          },
          {
            "id": "knowledge-notes-browser-devtools__값-찍어-보기와-멈춰-보기",
            "title": "값 찍어 보기와 멈춰 보기",
            "blocks": [
              {
                "type": "pre",
                "text": "console.log({ orders, page });   // 중괄호로 감싸면 이름과 값이 함께 보인다\nconsole.table(orders);           // 배열을 표로 보여 준다\ndebugger;                        // 개발자 도구가 열려 있으면 여기서 멈춘다"
              },
              {
                "type": "prose",
                "text": "멈춘 뒤에는 `F10`으로 한 줄씩 넘기고, `F8`로 계속 실행한다. 변수에 마우스를 올리면 그때의 값이 보인다.\n확인이 끝나면 `console.log`와 `debugger`를 지운다."
              }
            ]
          },
          {
            "id": "knowledge-notes-browser-devtools__elements-탭-css가-안-먹을-때",
            "title": "Elements 탭 — CSS가 안 먹을 때",
            "blocks": [
              {
                "type": "prose",
                "text": "1. `Ctrl+Shift+C`를 누르고 화면에서 요소를 고른다.\n2. 오른쪽 Styles에서 내가 쓴 규칙을 찾는다."
              },
              {
                "type": "table",
                "headers": [
                  "보이는 모습",
                  "뜻"
                ],
                "rows": [
                  [
                    "규칙이 아예 없다",
                    "클래스 이름이 다르거나 CSS 파일이 안 왔다"
                  ],
                  [
                    "취소선이 그어져 있다",
                    "더 센 다른 규칙이 이겼다"
                  ],
                  [
                    "노란 경고 표시가 있다",
                    "속성 이름이나 값을 잘못 썼다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "값을 여기서 바로 바꿔 볼 수 있다. 새로고침하면 사라지므로, 맞는 값을 찾으면 코드에 옮겨 적는다."
              }
            ]
          },
          {
            "id": "knowledge-notes-browser-devtools__application-탭-로그인이-풀릴-때",
            "title": "Application 탭 — 로그인이 풀릴 때",
            "blocks": [
              {
                "type": "prose",
                "text": "- **Cookies**: 세션 쿠키가 있는지, 기한이 지났는지, `HttpOnly`·`Secure`·`SameSite` 값을 본다.\n- **Local Storage**: 저장한 값을 보고 지울 수 있다.\n- \"내 컴퓨터에서만 이상하다\"면 **시크릿 창**에서 열어 본다. 거기서 잘 되면 저장된 값이나 캐시가 원인이다."
              }
            ]
          },
          {
            "id": "knowledge-notes-browser-devtools__도움을-청할-때-함께-줄-것",
            "title": "도움을 청할 때 함께 줄 것",
            "blocks": [
              {
                "type": "prose",
                "text": "- 무엇을 했고, 무엇을 기대했고, 실제로 무엇이 나왔는지\n- 요청 주소, 메서드, 상태 코드, 응답 내용\n- 콘솔의 첫 오류 글자 (화면 사진보다 글자가 검색하기 좋다)\n- 토큰, 쿠키, 비밀번호는 지우고 보낸다"
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-vscode-search",
        "title": "VS Code 참조·검색 치트시트",
        "fileName": "vscode-search.yaml",
        "sourcePath": "assets/raw/knowledge/notes/vscode-search.yaml",
        "parts": [
          {
            "id": "knowledge-notes-vscode-search__vs-code-참조-검색-치트시트",
            "title": "VS Code 참조·검색 치트시트",
            "blocks": [
              {
                "type": "prose",
                "text": "남이 쓴 코드를 읽을 때는 **\"이건 어디서 왔고, 어디서 쓰이나?\"** 를 계속 찾게 된다. 그때 쓰는 단축키 모음이다.\nWindows·Linux 기준이다. Mac에서는 대부분 `Ctrl` 대신 `Cmd`를 쓴다."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-tools",
                "lessonId": "knowledge-notes-browser-devtools",
                "partId": "knowledge-notes-browser-devtools__개발자-도구로-원인-찾기-chrome-edge",
                "title": "개발자 도구로 원인 찾기 (Chrome · Edge)"
              }
            ]
          },
          {
            "id": "knowledge-notes-vscode-search__처음-외울-6개",
            "title": "처음 외울 6개",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "단축키",
                  "하는 일"
                ],
                "rows": [
                  [
                    "`Ctrl+P`",
                    "파일 이름 일부만 쳐서 연다"
                  ],
                  [
                    "`Ctrl+Shift+P`",
                    "모든 명령을 이름으로 찾아 실행한다. 단축키를 잊었을 때 쓴다"
                  ],
                  [
                    "`F12`",
                    "이 함수·변수를 만든 곳(정의)으로 간다. `Ctrl+클릭`도 같다"
                  ],
                  [
                    "`Alt+←`",
                    "방금 있던 자리로 돌아온다"
                  ],
                  [
                    "`Ctrl+Shift+F`",
                    "프로젝트 전체에서 글자를 찾는다"
                  ],
                  [
                    "`F2`",
                    "이름을 바꾼다. 쓰인 곳도 함께 바뀐다"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-vscode-search__추천-순서",
            "title": "추천 순서",
            "blocks": [
              {
                "type": "prose",
                "text": "함수가 어디서 불리는지 찾을 때는 정확한 방법부터 쓴다.\n\n1. `Shift+Alt+F12` 모든 참조 찾기: 코드의 뜻을 이해하고 찾으므로 가장 정확하다.\n2. `Shift+Alt+H` 호출 계층: 이 함수를 부른 함수, 또 그것을 부른 함수로 따라 올라간다.\n3. `Ctrl+Shift+F` 글자 검색: 위의 방법이 안 되는 언어나 설정 파일, 문자열로 부르는 곳에 쓴다.\n\n1과 2는 **언어 서버**가 있어야 한다. 언어 서버는 코드를 분석해 주는 프로그램이고, JS·TS는 기본으로 들어 있다. Java·Python 등은 확장을 설치한다."
              }
            ]
          },
          {
            "id": "knowledge-notes-vscode-search__참조-정의",
            "title": "참조·정의",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "단축키",
                  "이름",
                  "하는 일"
                ],
                "rows": [
                  [
                    "`F12`",
                    "Go to Definition",
                    "정의로 이동한다"
                  ],
                  [
                    "`Alt+F12`",
                    "Peek Definition",
                    "이동하지 않고 그 자리에서 정의를 본다"
                  ],
                  [
                    "`Shift+F12`",
                    "Go to References",
                    "쓰인 곳을 그 자리에서 작은 창으로 본다"
                  ],
                  [
                    "`Shift+Alt+F12`",
                    "Find All References",
                    "쓰인 곳 전체를 옆 패널에 목록으로 남긴다"
                  ],
                  [
                    "`Shift+Alt+H`",
                    "Show Call Hierarchy",
                    "이 함수를 부르는 흐름을 나무 모양으로 본다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "`Ctrl+Shift+H`는 이름이 비슷하지만 **프로젝트 전체 바꾸기**다. 여러 파일이 한꺼번에 바뀌니 헷갈리지 않는다."
              }
            ]
          },
          {
            "id": "knowledge-notes-vscode-search__심볼-이동",
            "title": "심볼 이동",
            "blocks": [
              {
                "type": "prose",
                "text": "심볼[Symbol]은 함수·클래스·변수처럼 이름이 붙은 것을 말한다."
              },
              {
                "type": "table",
                "headers": [
                  "단축키",
                  "이름",
                  "하는 일"
                ],
                "rows": [
                  [
                    "`Ctrl+T`",
                    "Go to Symbol in Workspace",
                    "프로젝트 전체에서 함수·클래스를 이름으로 찾는다"
                  ],
                  [
                    "`Ctrl+Shift+O`",
                    "Go to Symbol in Editor",
                    "지금 파일 안의 함수로 간다. 입력창에 `:`를 넣으면 종류별로 묶어 보여 준다"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-vscode-search__여러-곳을-한-번에-고치기",
            "title": "여러 곳을 한 번에 고치기",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "하고 싶은 일",
                  "방법",
                  "주의"
                ],
                "rows": [
                  [
                    "변수·함수 이름 바꾸기",
                    "`F2`",
                    "가장 안전하다. 같은 글자의 다른 변수는 건드리지 않는다"
                  ],
                  [
                    "같은 단어 몇 개만",
                    "`Ctrl+D`를 반복",
                    "한 번 누를 때마다 다음 것이 함께 선택된다"
                  ],
                  [
                    "이 파일에서 글자 바꾸기",
                    "`Ctrl+H`",
                    "글자만 보므로 다른 단어의 일부도 걸릴 수 있다"
                  ],
                  [
                    "프로젝트 전체 바꾸기",
                    "`Ctrl+Shift+H`",
                    "먼저 커밋해 두고, 미리보기를 확인한 뒤 바꾼다"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-vscode-search__검색-범위-좁히기",
            "title": "검색 범위 좁히기",
            "blocks": [
              {
                "type": "prose",
                "text": "`Ctrl+Shift+F`를 누른 뒤 검색 칸 아래의 `···`을 누르면 범위를 정하는 칸이 나온다."
              },
              {
                "type": "table",
                "headers": [
                  "칸",
                  "예",
                  "뜻"
                ],
                "rows": [
                  [
                    "files to include",
                    "`src/**/*.ts`",
                    "src 아래의 ts 파일만"
                  ],
                  [
                    "files to exclude",
                    "`**/*.test.ts, dist`",
                    "테스트 파일과 dist 폴더는 빼고"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "검색 칸 오른쪽의 `Aa`는 대소문자 구분, `ab`는 단어 전체 일치, `.*`는 정규식을 켠다.\n`node_modules`와 `.gitignore`에 적힌 폴더는 기본으로 빠진다. 찾는 것이 안 나오면 이 설정도 확인한다."
              }
            ]
          },
          {
            "id": "knowledge-notes-vscode-search__워크스페이스-검색-ctrl-shift-f-regex-on",
            "title": "워크스페이스 검색 (Ctrl+Shift+F → .* Regex ON)",
            "blocks": [
              {
                "type": "prose",
                "text": "정규식을 켜면 \"모양\"으로 찾는다. `AAA` 자리에 찾는 함수 이름을 넣는다."
              },
              {
                "type": "pre",
                "text": "\\bAAA\\s*\\(                    AAA( 호출만 (AAA라는 단어 뒤에 여는 괄호)\n(?<!function\\s)\\bAAA\\s*\\(     JS/TS에서 function AAA 정의는 빼고 호출만 (lookbehind)"
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-windows-search",
        "title": "Windows 탐색기 검색 치트시트",
        "fileName": "windows-search.yaml",
        "sourcePath": "assets/raw/knowledge/notes/windows-search.yaml",
        "parts": [
          {
            "id": "knowledge-notes-windows-search__windows-탐색기-검색-치트시트",
            "title": "Windows 탐색기 검색 치트시트",
            "blocks": [
              {
                "type": "prose",
                "text": "파일 이름이 정확히 기억나지 않을 때 **종류 · 크기 · 날짜**로 좁혀 찾는다. 탐색기를 열고 `Ctrl+F`를 누르면 검색 칸으로 간다.\n실사용 기준으로 아래 내용만 알아도 탐색기 검색의 90%는 해결된다."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-tools",
                "lessonId": "knowledge-notes-vscode-search",
                "partId": "knowledge-notes-vscode-search__vs-code-참조-검색-치트시트",
                "title": "VS Code 참조·검색 치트시트"
              }
            ]
          },
          {
            "id": "knowledge-notes-windows-search__먼저-확인할-두-가지",
            "title": "먼저 확인할 두 가지",
            "blocks": [
              {
                "type": "prose",
                "text": "- **지금 연 폴더와 그 아래만 찾는다.** 결과가 없으면 위 폴더나 \"내 PC\"에서 다시 찾는다.\n- **인터넷 글의 영어 검색어가 안 먹을 수 있다.** `ext:`, `size:`, `datemodified:` 같은 짧은 이름은 한국어 Windows에서 그냥 글자로 취급될 수 있다. 이 노트는 Windows 언어와 상관없이 해석되는 `*.pdf`, `kind:`, `System.` 이름을 쓴다."
              }
            ]
          },
          {
            "id": "knowledge-notes-windows-search__속성-검색",
            "title": "속성 검색",
            "blocks": [
              {
                "type": "pre",
                "text": "*.pdf                     확장자가 pdf인 파일\nkind:docs                 문서 (pics 사진, videos 동영상, music 음악, folders 폴더)\nSystem.FileName:보고서     파일 이름에 \"보고서\"로 시작하는 말이 있음\nSystem.Size:>100MB        크기가 100MB보다 큼\nSystem.DateModified:2026  2026년에 수정함\nSystem.Author:홍길동       작성자"
              }
            ]
          },
          {
            "id": "knowledge-notes-windows-search__검색-연산자",
            "title": "검색 연산자",
            "blocks": [
              {
                "type": "pre",
                "text": "OR             또는 (대문자로 쓴다)\nNOT            제외 (대문자로 쓴다)\n\"문구\"         정확히 일치\n(공백)         모두 포함(AND)\n>  <  >=       크다, 작다, 이상 (크기 · 날짜)\n..             부터..까지"
              }
            ]
          },
          {
            "id": "knowledge-notes-windows-search__실전-예제",
            "title": "실전 예제",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "상황",
                  "검색어"
                ],
                "rows": [
                  [
                    "다운로드 폴더의 PDF 계약서 찾기",
                    "`*.pdf 계약`"
                  ],
                  [
                    "12월 이후에 고친 엑셀 찾기",
                    "`*.xlsx System.DateModified:>=2026-12-01`"
                  ],
                  [
                    "500MB 넘는 동영상 찾기",
                    "`kind:videos System.Size:>500MB`"
                  ],
                  [
                    "2025년에 고친 PPT 찾기",
                    "`*.pptx System.DateModified:2025`"
                  ],
                  [
                    "홍길동이 작성한 문서",
                    "`kind:docs System.Author:홍길동`"
                  ],
                  [
                    "이름에 backup이 들어간 zip 파일",
                    "`*.zip System.FileName:backup`"
                  ],
                  [
                    "1월에 고친 파일",
                    "`System.DateModified:2026-01-01..2026-01-31`"
                  ],
                  [
                    "PDF나 워드 문서",
                    "`*.pdf OR *.docx`"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "\"오늘\", \"지난주\"처럼 상대적인 날짜는 검색 칸을 누르면 나오는 **검색 옵션 → 수정한 날짜** 메뉴에서 고르는 편이 확실하다."
              }
            ]
          },
          {
            "id": "knowledge-notes-windows-search__그래도-안-나올-때",
            "title": "그래도 안 나올 때",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "증상",
                  "이유",
                  "해 볼 것"
                ],
                "rows": [
                  [
                    "문서 **안의 글자**로 못 찾는다",
                    "색인[Index]에 없는 폴더는 기본으로 이름만 찾는다",
                    "검색 옵션에서 \"파일 내용\"을 켠다"
                  ],
                  [
                    "방금 만든 파일이 안 나온다",
                    "색인에 아직 안 들어갔다",
                    "잠시 뒤 다시 찾거나 그 폴더를 직접 연다"
                  ],
                  [
                    "너무 느리다",
                    "색인이 없는 큰 폴더를 처음부터 훑고 있다",
                    "더 좁은 폴더에서 찾는다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "색인은 책 뒤의 \"찾아보기\"처럼 미리 만들어 둔 목록이다."
              }
            ]
          },
          {
            "id": "knowledge-notes-windows-search__가장-자주-쓰는-검색어-5개",
            "title": "가장 자주 쓰는 검색어 5개",
            "blocks": [
              {
                "type": "pre",
                "text": "*.pdf\nkind:docs\nSystem.DateModified:>=2026-12-01\nSystem.Size:>100MB\n\"정확한 문구\""
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "id": "notes-architecture",
    "label": "아키텍처",
    "folderName": "architecture",
    "lessons": [
      {
        "id": "knowledge-notes-project-structure",
        "title": "백엔드·프론트엔드 프로젝트 폴더 구조",
        "fileName": "project-structure.yaml",
        "sourcePath": "assets/raw/knowledge/notes/project-structure.yaml",
        "parts": [
          {
            "id": "knowledge-notes-project-structure__개요",
            "title": "개요",
            "blocks": [
              {
                "type": "prose",
                "text": "폴더 구조의 목적은 하나다. **고칠 코드를 빨리 찾는 것.**\n\n먼저 **기능[Feature]** 으로 묶고(회원 · 주문 · 결제), 그 안에서 **역할[Layer]** 로 나눈다(요청 받기 · 규칙 처리 · 저장).\n주문 기능을 고칠 때 `order` 폴더만 열면 되도록 만드는 것이다."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-spring-boot-layers",
                "partId": "knowledge-notes-spring-boot-layers__한-장-그림",
                "title": "스프링 부트 계층 (Controller · Service · Repository · Entity)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-frontend-design-process",
                "partId": "knowledge-notes-frontend-design-process__개요",
                "title": "프론트엔드 화면 상세설계 방식"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-feature-based",
                "title": "기능 단위 구조"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-layered",
                "title": "계층형 아키텍처"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-controller",
                "title": "컨트롤러"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-service",
                "title": "서비스"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-repository",
                "title": "리포지토리"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-dto",
                "title": "전송 객체"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-entity",
                "title": "엔티티"
              }
            ]
          },
          {
            "id": "knowledge-notes-project-structure__두-가지-나누는-방법",
            "title": "두 가지 나누는 방법",
            "blocks": [
              {
                "type": "pre",
                "text": "역할별로 먼저                     기능별로 먼저 (추천)\nsrc                              src\n ├ controller                     ├ user\n │   ├ UserController              │   ├ controller\n │   └ OrderController             │   ├ service\n ├ service                         │   └ repository\n │   ├ UserService                └ order\n │   └ OrderService                    ├ controller\n └ repository                          ├ service\n     ├ UserRepository                  └ repository\n     └ OrderRepository"
              },
              {
                "type": "table",
                "headers": [
                  "비교",
                  "역할별",
                  "기능별"
                ],
                "rows": [
                  [
                    "주문을 고칠 때",
                    "폴더 세 곳을 오간다",
                    "`order` 한 곳"
                  ],
                  [
                    "파일이 많아지면",
                    "한 폴더에 수십 개가 쌓인다",
                    "기능마다 나뉜다"
                  ],
                  [
                    "어울리는 때",
                    "기능이 몇 개뿐인 작은 프로젝트, 처음 배울 때",
                    "계속 커지는 프로젝트"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "이미 있는 프로젝트라면 **그 프로젝트의 방식을 따른다**. 섞이는 것이 가장 찾기 어렵다."
              }
            ]
          },
          {
            "id": "knowledge-notes-project-structure__백엔드",
            "title": "백엔드",
            "blocks": [
              {
                "type": "pre",
                "text": "src\n ├ user\n │   ├ controller\n │   │   └ UserController.java\n │   ├ service\n │   │   └ UserService.java\n │   ├ repository\n │   │   └ UserRepository.java\n │   ├ dto\n │   │   ├ UserCreateRequest.java\n │   │   └ UserResponse.java\n │   └ entity\n │       └ User.java\n │\n ├ order\n │   ├ controller\n │   ├ service\n │   ├ repository\n │   ├ dto\n │   └ entity\n │\n ├ payment\n │\n └ common                    ← 여러 기능이 함께 쓰는 것\n     ├ config                ← 설정 (보안, CORS)\n     └ exception             ← 공통 에러 처리"
              },
              {
                "type": "prose",
                "text": "식당에 비유하면 이렇다. 요청은 위에서 아래로 내려가고 결과는 거꾸로 올라온다."
              },
              {
                "type": "table",
                "headers": [
                  "폴더",
                  "비유",
                  "하는 일"
                ],
                "rows": [
                  [
                    "controller",
                    "홀 직원",
                    "요청을 받고 응답을 준다. 값의 형식만 확인하고 판단은 맡기지 않는다"
                  ],
                  [
                    "service",
                    "요리사",
                    "업무 규칙을 처리한다. \"재고가 있어야 주문할 수 있다\" 같은 판단"
                  ],
                  [
                    "repository",
                    "창고 담당",
                    "DB에서 꺼내고 넣는 일만 한다"
                  ],
                  [
                    "dto",
                    "주문서 · 영수증",
                    "밖과 주고받는 값의 모양"
                  ],
                  [
                    "entity",
                    "창고의 물건",
                    "DB 테이블과 짝이 되는 객체"
                  ]
                ]
              },
              {
                "type": "mermaid",
                "code": "flowchart LR\n  C([HTTP 요청]) -->|요청 DTO| CT[controller<br/>UserController]\n  CT --> SV[service<br/>UserService]\n  SV --> RP[repository<br/>UserRepository]\n  RP <-->|entity User| DB[(DB)]\n  SV -.->|entity → 응답 DTO| CT\n  CT -->|JSON| R([HTTP 응답])"
              },
              {
                "type": "prose",
                "text": "**왜 DTO와 Entity를 나누나**: Entity를 그대로 응답으로 주면 비밀번호 같은 필드까지 나갈 수 있다. DTO에는 보여 줄 것만 담는다."
              }
            ]
          },
          {
            "id": "knowledge-notes-project-structure__프론트엔드",
            "title": "프론트엔드",
            "blocks": [
              {
                "type": "pre",
                "text": "src\n ├ pages (또는 app · routes)   ← 주소마다 화면 하나. features를 가져와 배치만 한다\n │   └ OrderListPage.tsx\n │\n ├ features\n │   ├ user\n │   │   ├ api\n │   │   │   └ userApi.ts\n │   │   ├ hooks\n │   │   │   └ useUser.ts\n │   │   ├ components\n │   │   │   ├ UserList.tsx\n │   │   │   └ UserProfileCard.tsx\n │   │   └ types\n │   │       └ user.ts\n │   ├ order\n │   └ payment\n │\n └ shared                      ← 여러 기능이 함께 쓰는 것\n     ├ components               ← Button, Modal\n     ├ hooks                    ← useDebounce\n     └ lib                      ← fetch 공통 처리, 날짜 표시"
              },
              {
                "type": "table",
                "headers": [
                  "폴더",
                  "하는 일"
                ],
                "rows": [
                  [
                    "pages",
                    "주소와 화면을 잇는다. 이름과 위치는 프레임워크가 정해 주기도 한다"
                  ],
                  [
                    "api",
                    "서버를 부르는 함수. 주소를 아는 곳은 여기뿐이다"
                  ],
                  [
                    "hooks",
                    "데이터 불러오기와 상태를 묶은 함수. 이름은 `use`로 시작한다"
                  ],
                  [
                    "components",
                    "그 기능에서만 쓰는 화면 조각"
                  ],
                  [
                    "types",
                    "주고받는 값의 타입"
                  ],
                  [
                    "shared",
                    "기능과 상관없이 쓰는 부품"
                  ]
                ]
              },
              {
                "type": "mermaid",
                "code": "flowchart LR\n  CP[components<br/>UserList] -->|useUser 호출| HK[hooks<br/>useUser]\n  HK -->|데이터 요청| API[api<br/>userApi]\n  API <-->|HTTP| BE[(백엔드)]\n  TY[types<br/>user.ts] -.-> API\n  TY -.-> HK\n  TY -.-> CP"
              },
              {
                "type": "prose",
                "text": "**왜 컴포넌트에서 바로 fetch하지 않나**: 주소가 바뀌면 그 주소를 쓴 화면을 모두 찾아 고쳐야 한다. `api` 폴더에 모아 두면 한 곳만 고친다."
              }
            ]
          },
          {
            "id": "knowledge-notes-project-structure__이-코드는-어디에",
            "title": "이 코드는 어디에?",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "하려는 일",
                  "넣을 곳"
                ],
                "rows": [
                  [
                    "주문 금액이 5만 원 넘으면 배송비 무료",
                    "백엔드 `order/service`"
                  ],
                  [
                    "요청 값에 이메일 형식이 맞는지 확인",
                    "백엔드 요청 `dto`의 검증 규칙"
                  ],
                  [
                    "이메일로 회원 찾기",
                    "백엔드 `user/repository`"
                  ],
                  [
                    "주문 목록 주소 부르기",
                    "프론트 `order/api`"
                  ],
                  [
                    "주문 상태 배지",
                    "프론트 `order/components`"
                  ],
                  [
                    "어디서나 쓰는 버튼",
                    "프론트 `shared/components`"
                  ],
                  [
                    "DB 비밀번호, API 키",
                    "코드가 아니라 **환경 변수**"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "처음부터 `shared`에 넣지 않는다. 두세 곳에서 정말 같은 것을 쓰게 됐을 때 옮긴다."
              }
            ]
          },
          {
            "id": "knowledge-notes-project-structure__체크",
            "title": "체크",
            "blocks": [
              {
                "type": "prose",
                "text": "- 새 기능이 생겼을 때 그 기능의 폴더부터 만들었는가?\n- Controller에 업무 규칙이 들어가 있지 않은가?\n- Entity를 API 응답으로 그대로 내보내지 않는가?\n- 프론트에서 서버를 부르는 코드가 컴포넌트마다 흩어져 있지 않은가?\n- `order`가 `user` 폴더의 안쪽 파일을 마구 가져다 쓰지 않는가?\n- 비밀번호나 키가 든 `.env` 파일이 `.gitignore`에 있는가?"
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-kubernetes-basics",
        "title": "쿠버네티스 한 장 (앱을 대신 지켜 주는 관리자)",
        "fileName": "kubernetes-basics.yaml",
        "sourcePath": "assets/raw/knowledge/notes/kubernetes-basics.yaml",
        "parts": [
          {
            "id": "knowledge-notes-kubernetes-basics__쿠버네티스-한-장-앱을-대신-지켜-주는-관리자",
            "title": "쿠버네티스 한 장 (앱을 대신 지켜 주는 관리자)",
            "blocks": [
              {
                "type": "prose",
                "text": "쇼핑몰 주문 서버를 켜 두었는데 새벽 3시에 죽었다. **누가 다시 켜나?**\n\n쿠버네티스에는 이렇게 적어 둔다. \"주문 서버를 **늘 3개** 켜 둬.\" 그러면 쿠버네티스가 계속 세어 보다가, 하나가 죽으면 새로 하나를 켠다."
              },
              {
                "type": "mermaid",
                "code": "flowchart LR\n  W[\"적어 둔 것<br/>주문 서버 3개\"] --> K{\"지금<br/>몇 개?\"}\n  K -->|3개| OK[\"그대로 둔다\"]\n  K -->|2개| UP[\"하나 더 켠다\"]\n  OK --> K\n  UP --> K"
              },
              {
                "type": "prose",
                "text": "이것이 핵심이다. \"켜라, 꺼라\" 하고 시키는 것이 아니라 **원하는 상태를 적어 두면 그 상태로 맞춰 준다**. 이름이 길어서 K와 s 사이 여덟 글자를 줄여 k8s라고도 쓴다."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-web-request-journey",
                "partId": "knowledge-notes-web-request-journey__웹-요청의-여정-주소-입력부터-화면까지",
                "title": "웹 요청의 여정 (주소 입력부터 화면까지)"
              },
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-project-structure",
                "partId": "knowledge-notes-project-structure__개요",
                "title": "백엔드·프론트엔드 프로젝트 폴더 구조"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-ops-docker",
                "title": "도커"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-ops-kubernetes",
                "title": "쿠버네티스"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-cluster",
                "title": "클러스터"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-node",
                "title": "노드"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-pod",
                "title": "파드"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-deployment",
                "title": "디플로이먼트"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-service",
                "title": "쿠버네티스 서비스"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-ingress",
                "title": "인그레스"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-configmap",
                "title": "컨피그맵"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-secret",
                "title": "시크릿"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-namespace",
                "title": "네임스페이스"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-replica",
                "title": "레플리카"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-rolling-update",
                "title": "롤링 업데이트"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-k8s-helm",
                "title": "헬름"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-ops-rollback",
                "title": "롤백"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-dev",
                "lessonId": "rule-dev-terms-readme-terms-dev",
                "partId": "dev-ops-health-check",
                "title": "헬스 체크"
              }
            ]
          },
          {
            "id": "knowledge-notes-kubernetes-basics__꼭-써야-하나",
            "title": "꼭 써야 하나",
            "blocks": [
              {
                "type": "prose",
                "text": "아니다. 작은 서비스에는 짐이 될 수 있다."
              },
              {
                "type": "table",
                "headers": [
                  "상황",
                  "고르기"
                ],
                "rows": [
                  [
                    "서버 한 대로 충분하다",
                    "Docker Compose"
                  ],
                  [
                    "서버 관리를 하고 싶지 않다",
                    "클라우드가 컨테이너를 대신 돌려 주는 서비스"
                  ],
                  [
                    "앱이 많고 서버도 여러 대다. 멈추지 않고 자주 배포한다",
                    "쿠버네티스"
                  ],
                  [
                    "회사가 이미 쿠버네티스를 쓴다",
                    "쿠버네티스. 이 노트 범위만 알아도 일할 수 있다"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-kubernetes-basics__요청이-앱까지-오는-길",
            "title": "요청이 앱까지 오는 길",
            "blocks": [
              {
                "type": "prose",
                "text": "손님이 주문 목록을 열면 요청은 세 곳을 거친다."
              },
              {
                "type": "mermaid",
                "code": "flowchart LR\n  U([손님]) --> I[\"Ingress<br/>건물 입구\"]\n  I --> S[\"Service<br/>대표 번호\"]\n  S --> P1[\"Pod 1\"]\n  S --> P2[\"Pod 2\"]\n  S --> P3[\"Pod 3\"]\n  D[\"Deployment<br/>늘 3개 유지\"] -.-> P1\n  D -.-> P2\n  D -.-> P3"
              },
              {
                "type": "prose",
                "text": "1. **Ingress**가 주소를 보고 어디로 보낼지 정한다. `/api`로 시작하면 주문 서버로 보낸다.\n2. **Service**가 켜져 있는 Pod 중 하나에 넘긴다.\n3. **Pod** 안에서 앱이 요청을 처리한다.\n\n**Service는 왜 필요한가**: Pod는 새로 뜰 때마다 주소가 바뀐다. 직원이 바뀌어도 대표 번호는 그대로인 것처럼, Service는 바뀌지 않는 이름을 준다.\n\nIngress 대신 **Gateway API**라는 새 방식을 쓰는 곳도 있다. 밖에서 온 요청을 나눠 주는 역할은 같다."
              }
            ]
          },
          {
            "id": "knowledge-notes-kubernetes-basics__자주-나오는-이름",
            "title": "자주 나오는 이름",
            "blocks": [
              {
                "type": "prose",
                "text": "먼저 위의 네 개만 알면 된다."
              },
              {
                "type": "table",
                "headers": [
                  "이름",
                  "쉬운 말로"
                ],
                "rows": [
                  [
                    "Pod",
                    "앱이 실제로 돌고 있는 상자. 언제든 지워지고 새로 생긴다"
                  ],
                  [
                    "Deployment",
                    "\"이 앱을 3개 켜 둬\"라고 적은 것. Pod는 여기서 만들어진다"
                  ],
                  [
                    "Service",
                    "여러 Pod를 대표하는 고정 이름"
                  ],
                  [
                    "Ingress",
                    "밖에서 들어오는 문"
                  ],
                  [
                    "ConfigMap",
                    "비밀이 아닌 설정값 묶음"
                  ],
                  [
                    "Secret",
                    "비밀번호나 키를 따로 담는 곳"
                  ],
                  [
                    "Namespace",
                    "이름이 섞이지 않게 나눈 칸. 폴더와 비슷하다"
                  ],
                  [
                    "Node",
                    "Pod가 올라가는 서버 한 대"
                  ],
                  [
                    "Cluster",
                    "Node를 모은 전체"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-kubernetes-basics__docker를-안다면",
            "title": "Docker를 안다면",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "Docker로 하던 일",
                  "쿠버네티스에서는"
                ],
                "rows": [
                  [
                    "`docker run`",
                    "Deployment를 적고 `kubectl apply`"
                  ],
                  [
                    "`docker run -p 8080:80`",
                    "Service와 Ingress. 잠깐 볼 때는 `kubectl port-forward`"
                  ],
                  [
                    "`docker run -e LOG_LEVEL=info`",
                    "ConfigMap, 비밀값은 Secret"
                  ],
                  [
                    "`docker ps`",
                    "`kubectl get pods`"
                  ],
                  [
                    "`docker logs -f`",
                    "`kubectl logs -f`"
                  ],
                  [
                    "`docker exec -it`",
                    "`kubectl exec -it`"
                  ],
                  [
                    "`compose.yaml`",
                    "여러 개의 YAML 파일"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "이미지를 만드는 일은 그대로 Docker로 한다. 쿠버네티스는 만들어진 이미지를 받아서 돌린다."
              }
            ]
          },
          {
            "id": "knowledge-notes-kubernetes-basics__새-버전을-올리면",
            "title": "새 버전을 올리면",
            "blocks": [
              {
                "type": "prose",
                "text": "서비스를 멈추지 않으려고 하나씩 바꾼다. 이것을 **Rolling Update**라고 한다."
              },
              {
                "type": "mermaid",
                "code": "sequenceDiagram\n  participant D as 개발자\n  participant K as 쿠버네티스\n  participant N as 새 Pod\n  participant O as 옛 Pod\n  D->>K: 새 버전으로 바꿔 줘\n  K->>N: 하나 켠다\n  K->>N: 준비됐나?\n  N-->>K: 네\n  K->>O: 하나 끈다\n  Note over K,O: 모두 바뀔 때까지 반복"
              },
              {
                "type": "prose",
                "text": "- \"준비됐나?\"를 묻는 것이 **readinessProbe**다. 적어 두지 않으면 앱이 아직 켜지는 중인데도 손님을 보낸다.\n- 새 Pod가 준비되지 못하면 옛 Pod를 남겨 둔 채 멈춘다. 그래서 잘못된 버전을 올려도 서비스가 바로 끊기지 않는다.\n- 문제가 보이면 `kubectl rollout undo`로 되돌리고, 원인은 그다음에 찾는다."
              }
            ]
          },
          {
            "id": "knowledge-notes-kubernetes-basics__안-뜰-때-찾는-순서",
            "title": "안 뜰 때 찾는 순서",
            "blocks": [
              {
                "type": "prose",
                "text": "`get`으로 상태를 보고, `describe`로 이유를 보고, `logs`로 앱의 말을 듣는다."
              },
              {
                "type": "mermaid",
                "code": "flowchart LR\n  G[\"kubectl<br/>get pods\"] --> S1[\"Pending<br/>ImagePullBackOff<br/>CreateContainer<br/>ConfigError\"]\n  G --> S2[\"CrashLoop<br/>BackOff\"]\n  G --> S3[\"Running<br/>0/1\"]\n  G --> S4[\"Running<br/>1/1\"]\n  S1 --> A[\"켜지기 전<br/>describe의 Events\"]\n  S2 --> B[\"켜졌다가 죽음<br/>logs --previous\"]\n  S3 --> C[\"준비 검사 실패<br/>describe와 logs\"]\n  S4 --> E[\"앱은 정상<br/>Service·Ingress\"]"
              },
              {
                "type": "table",
                "headers": [
                  "보이는 말",
                  "뜻과 흔한 원인"
                ],
                "rows": [
                  [
                    "`Pending`",
                    "올라갈 서버를 못 찾았다. 요청한 CPU·메모리가 너무 클 때가 많다"
                  ],
                  [
                    "`ImagePullBackOff`",
                    "이미지를 못 받았다. 태그 오타이거나 저장소 로그인 정보가 없다"
                  ],
                  [
                    "`CreateContainerConfigError`",
                    "설정을 못 찾았다. Secret이나 ConfigMap 이름이 틀렸다"
                  ],
                  [
                    "`CrashLoopBackOff`",
                    "켜지면 죽기를 되풀이한다. 환경 변수 누락이나 DB 접속 실패가 흔하다"
                  ],
                  [
                    "`OOMKilled`",
                    "메모리를 너무 써서 강제로 꺼졌다. 최대치가 작거나 메모리가 새고 있다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "앱이 켜진 적이 없으면 로그도 없다. 그때는 `logs`가 아니라 `describe`를 본다."
              }
            ]
          },
          {
            "id": "knowledge-notes-kubernetes-basics__자주-하는-실수",
            "title": "자주 하는 실수",
            "blocks": [
              {
                "type": "prose",
                "text": "- **운영에 잘못 적용한다.** 명령은 지금 연결된 클러스터로 간다. 먼저 `kubectl config get-contexts`로 확인한다.\n- **앱이 없다고 놀란다.** 다른 Namespace를 보고 있을 때가 많다. `-n shop`처럼 붙인다.\n- **이미지 태그를 latest로 쓴다.** 어떤 버전이 떠 있는지 알 수 없고 되돌리기도 어렵다. `1.1.0`처럼 적는다.\n- **Secret을 Git에 올린다.** Secret 파일의 값은 글자를 바꿔 적은 것(base64)일 뿐 암호화가 아니다. 누구나 원래 값으로 되돌린다.\n- **ConfigMap만 고치고 기다린다.** 환경 변수로 넣은 값은 앱이 켜질 때 한 번 읽는다. `kubectl rollout restart`로 다시 켠다.\n- **명령으로만 고치고 파일은 그대로 둔다.** 다음에 파일을 적용하면 옛 값으로 돌아간다. 급하게 명령으로 고쳤다면 파일도 고친다.\n- **Pod 안에 파일을 저장한다.** Pod가 새로 뜨면 사라진다. 남길 것은 DB나 파일 저장소에 둔다."
              }
            ]
          },
          {
            "id": "knowledge-notes-kubernetes-basics__여기부터는-나중에-kustomize와-helm",
            "title": "여기부터는 나중에 — Kustomize와 Helm",
            "blocks": [
              {
                "type": "prose",
                "text": "개발용은 1개, 운영용은 5개처럼 환경마다 값이 다르다. YAML을 통째로 복사하면 한쪽만 고치는 실수가 생긴다. 그래서 도구를 쓴다."
              },
              {
                "type": "table",
                "headers": [
                  "도구",
                  "하는 일",
                  "어울리는 때"
                ],
                "rows": [
                  [
                    "Kustomize",
                    "공통 파일 위에 다른 값만 덮어쓴다",
                    "우리 앱을 환경별로 나눌 때. `kubectl`에 들어 있다"
                  ],
                  [
                    "Helm",
                    "YAML 틀에 값을 끼워 넣고 설치 기록을 남긴다",
                    "남이 만든 것을 설치할 때, 앱 여러 개가 같은 틀을 쓸 때"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "처음에는 YAML 파일만으로 시작하고, 환경이 둘 이상이 되면 Kustomize를 붙인다. 회사에 이미 정해진 도구가 있으면 그것을 따른다.\n\n**Argo CD** 같은 도구를 쓰는 회사도 있다. 이때는 직접 `apply`하지 않고 Git에 올리면 도구가 대신 적용한다. 명령으로 고친 값은 도구가 Git 내용으로 되돌릴 수 있다."
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-architecture-boundary-map",
        "title": "연동 경계 한눈에 (BFF·Gateway·조회)",
        "fileName": "architecture-boundary-map.yaml",
        "sourcePath": "assets/raw/knowledge/notes/architecture-boundary-map.yaml",
        "parts": [
          {
            "id": "knowledge-notes-architecture-boundary-map__한-줄-지도",
            "title": "한 줄 지도",
            "blocks": [
              {
                "type": "prose",
                "text": "화면 하나에 여러 곳의 데이터가 필요할 때 **\"누가 모아 줄까?\"** 에 대한 네 가지 답이다.\n**서버가 하나인 작은 서비스라면 아무것도 도입하지 않아도 된다.** 서버의 API 하나가 필요한 데이터를 한 번에 주면 끝이다.\n서버가 여러 개로 나뉘었거나 웹과 앱의 화면이 많이 다를 때 필요해진다.\n\n- **BFF**: 화면별 **전담 비서**. 여러 서비스에서 데이터를 모아 그 화면에 맞는 모양으로 준다.\n- **API Gateway**: 건물의 **안내 데스크**. 출입증을 확인하고 맞는 곳으로 보낸다. 내용은 건드리지 않는다.\n- **Nested Query**: 서버 하나 안에서 **딸린 데이터까지 한 번에** 꺼낸다. 주문을 꺼낼 때 상품도 같이 꺼내는 식이다.\n- **Schema Federation**: 팀마다 만든 목록을 합쳐 **하나처럼 보이는 통합 메뉴판**. GraphQL을 쓸 때의 방법이다."
              },
              {
                "type": "mermaid",
                "code": "flowchart LR\n  W[웹 화면] --> G{{API Gateway<br/>출입증 확인·길 안내}}\n  A[앱 화면] --> G\n  G --> BW[웹 BFF<br/>웹 화면용으로 모으기]\n  G --> BA[앱 BFF<br/>앱 화면용으로 모으기]\n  BW --> O[주문 서비스]\n  BW --> U[회원 서비스]\n  BA --> O\n  BA --> P[상품 서비스]\n  O -.-> N[(주문+주문 상품<br/>Nested Query)]"
              },
              {
                "type": "prose",
                "text": "회사에 따라 BFF를 Gateway보다 앞에 두기도 한다. 순서보다 **\"모으는 일\"과 \"문을 지키는 일\"을 나눈다**는 점이 중요하다."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__클라이언트-워터폴을-서버에서-묶기",
                "title": "판단: 클라이언트 워터폴을 서버에서 묶기"
              },
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__bff와-api-gateway-중-어디를-둘까",
                "title": "판단: BFF와 API Gateway 중 어디를 둘까"
              },
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__schema-federation이-필요한가",
                "title": "판단: Schema Federation이 필요한가"
              },
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-scenarios",
                "partId": "knowledge-notes-architecture-scenarios__개요",
                "title": "아키텍처 판단 시나리오"
              },
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-project-structure",
                "partId": "knowledge-notes-project-structure__개요",
                "title": "백엔드·프론트엔드 프로젝트 폴더 구조"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-frontend-design-process",
                "partId": "knowledge-notes-frontend-design-process__개요",
                "title": "프론트엔드 화면 상세설계 방식"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-bff",
                "title": "BFF"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-api-gateway",
                "title": "API 게이트웨이"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-nested-query",
                "title": "중첩 쿼리"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-schema-federation",
                "title": "스키마 페더레이션"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-request-waterfall",
                "title": "요청 워터폴"
              },
              {
                "kind": "lexicon",
                "trackId": "terms-architecture",
                "lessonId": "knowledge-terms-architecture",
                "partId": "arch-graphql",
                "title": "GraphQL"
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-boundary-map__먼저-알아-둘-말",
            "title": "먼저 알아 둘 말",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "말",
                  "쉬운 풀이"
                ],
                "rows": [
                  [
                    "서비스",
                    "따로 켜지고 따로 배포되는 서버 프로그램. 주문 서비스, 회원 서비스처럼 나뉜다"
                  ],
                  [
                    "배포 단위",
                    "한 번에 함께 올라가는 코드 묶음"
                  ],
                  [
                    "조립",
                    "여러 곳에서 받은 데이터를 화면에 맞는 모양 하나로 합치는 일"
                  ],
                  [
                    "횡단 관심사",
                    "로그인 확인, 요청 횟수 제한, 기록처럼 **모든 API에 똑같이 필요한 일**"
                  ],
                  [
                    "GraphQL",
                    "화면이 필요한 필드를 골라서 요청하는 방식"
                  ],
                  [
                    "스키마",
                    "어떤 데이터가 어떤 모양으로 있는지 적은 설계도"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-boundary-map__같은-화면을-네-방식으로",
            "title": "같은 화면을 네 방식으로",
            "blocks": [
              {
                "type": "prose",
                "text": "주문 상세 화면에 **주문 · 상품 · 배송** 데이터가 필요하다고 하자."
              },
              {
                "type": "table",
                "headers": [
                  "방식",
                  "화면이 보내는 요청",
                  "모으는 곳"
                ],
                "rows": [
                  [
                    "아무것도 없음",
                    "`/orders/1024`, `/items`, `/shipments` 세 번",
                    "브라우저"
                  ],
                  [
                    "Nested Query",
                    "`GET /orders/1024?expand=items,shipment` 한 번",
                    "주문 서버 안의 DB 조회"
                  ],
                  [
                    "BFF",
                    "`GET /screens/order-detail/1024` 한 번",
                    "BFF가 세 서비스를 불러 합친다"
                  ],
                  [
                    "Schema Federation",
                    "GraphQL 질의 한 번",
                    "GraphQL 게이트웨이가 팀별 서버에 나눠 묻는다"
                  ]
                ]
              },
              {
                "type": "prose",
                "text": "API Gateway는 이 표에 없다. **모으는 역할이 아니라** 앞에서 지키고 길을 안내하는 역할이기 때문이다."
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-boundary-map__비교표",
            "title": "비교표",
            "blocks": [
              {
                "type": "table",
                "headers": [
                  "패턴",
                  "두는 곳",
                  "얻는 것",
                  "치르는 값"
                ],
                "rows": [
                  [
                    "BFF",
                    "웹·앱 각각의 전용 서버",
                    "화면 코드가 단순해진다",
                    "관리할 서버가 늘어난다"
                  ],
                  [
                    "API Gateway",
                    "모든 서비스의 앞",
                    "로그인 확인을 한곳에서 한다",
                    "여기가 멈추면 전부 멈춘다"
                  ],
                  [
                    "Nested Query",
                    "서버 하나의 안쪽",
                    "가장 단순하다",
                    "데이터가 다른 서버에 있으면 못 쓴다"
                  ],
                  [
                    "Schema Federation",
                    "GraphQL 게이트웨이",
                    "화면이 필요한 필드를 골라 받는다",
                    "배우고 운영하기 가장 어렵다"
                  ]
                ]
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-boundary-map__고를-때-질문",
            "title": "고를 때 질문",
            "blocks": [
              {
                "type": "prose",
                "text": "1. 웹과 앱의 **화면에 필요한 데이터**가 많이 다른가? → 다르면 BFF 후보\n2. 하려는 일이 **모으기**인가 **지키기**인가? → 지키기면 Gateway\n3. 필요한 데이터가 **서버 하나** 안에 다 있는가? → Nested Query로 충분\n4. 이미 팀마다 GraphQL 스키마가 따로 있는가? → Federation 검토. 아니면 REST + BFF가 더 간단하다"
              },
              {
                "type": "mermaid",
                "code": "flowchart LR\n  Q1(웹·앱 화면 명세가<br/>서로 다른가?) -- 예 --> BFF[[BFF]]\n  Q1 -- 아니오 --> Q2(하려는 일이<br/>지키기인가?)\n  Q2 -- 예 --> GW[[API Gateway]]\n  Q2 -- 모으기 --> Q3(데이터가 서버<br/>하나 안에 있나?)\n  Q3 -- 예 --> NQ[[Nested Query]]\n  Q3 -- 아니오 --> Q4(팀별 GraphQL<br/>스키마가 있나?)\n  Q4 -- 예 --> FED[[Schema Federation]]\n  Q4 -- 아니오 --> RB[[REST + BFF]]"
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-boundary-map__자주-하는-실수",
            "title": "자주 하는 실수",
            "blocks": [
              {
                "type": "prose",
                "text": "- 서버가 하나인데 BFF부터 만든다 → 관리할 서버만 늘어난다. API 하나를 고치는 편이 빠르다.\n- Gateway에 화면용 데이터 합치기를 넣는다 → 화면이 바뀔 때마다 모두가 지나는 입구를 고치게 된다.\n- BFF에 업무 규칙을 넣는다 → 웹 BFF와 앱 BFF의 규칙이 달라진다. 규칙은 뒤쪽 서비스에 둔다."
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-architecture-scenarios",
        "title": "아키텍처 판단 시나리오",
        "fileName": "architecture-scenarios.yaml",
        "sourcePath": "assets/raw/knowledge/notes/architecture-scenarios.yaml",
        "parts": [
          {
            "id": "knowledge-notes-architecture-scenarios__개요",
            "title": "개요",
            "blocks": [
              {
                "type": "prose",
                "text": "정답 암기가 아니다. 후보를 고른 뒤 기본안·탈락 조건과 맞춰 본다."
              }
            ],
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-boundary-map",
                "partId": "knowledge-notes-architecture-boundary-map__한-줄-지도",
                "title": "연동 경계 한눈에 (BFF·Gateway·조회)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-auth-session-vs-jwt",
                "partId": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
                "title": "로그인 유지 방식 (세션 · JWT)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-rendering-csr-ssr",
                "partId": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
                "title": "화면 그리는 방식 (CSR · SSR · SSG)"
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-scenarios__로그인을-무엇으로-유지할까",
            "title": "로그인을 무엇으로 유지할까",
            "blocks": [],
            "scenario": {
              "id": "arch-sc-login-keep",
              "title": "로그인을 무엇으로 유지할까",
              "context": "쇼핑몰 웹 사이트를 처음 만든다. 화면은 웹 하나, 서버도 하나다.\n로그인하면 주문 목록과 내 정보를 볼 수 있어야 한다.\n",
              "symptom": "로그인은 성공하는데 다음 화면으로 가면 다시 로그인하라고 나온다. HTTP는 앞의 요청을 기억하지 못하기 때문이다.\n\"요즘은 JWT를 쓴다던데\"와 \"그냥 세션이면 되지 않나\"로 의견이 갈린다.\n",
              "options": [
                {
                  "id": "session-cookie",
                  "label": "세션 + HttpOnly 쿠키",
                  "whenPreferred": "웹 하나와 서버 하나처럼 단순할 때. 문제가 생긴 계정을 바로 로그아웃시켜야 할 때.",
                  "whenAvoid": "여러 회사나 서비스의 서버가 같은 로그인을 각자 확인해야 할 때."
                },
                {
                  "id": "jwt-two-tokens",
                  "label": "JWT (짧은 액세스 + 긴 리프레시)",
                  "whenPreferred": "모바일 앱과 여러 서버가 같은 로그인을 함께 써야 할 때.",
                  "whenAvoid": "서버가 하나인데 토큰 갱신·폐기까지 직접 만들 여유가 없을 때."
                },
                {
                  "id": "jwt-local-storage",
                  "label": "만료가 긴 JWT를 localStorage에 보관",
                  "whenPreferred": "혼자 쓰는 연습용 앱처럼 새어 나가도 피해가 없을 때.",
                  "whenAvoid": "실제 사용자의 정보나 돈이 걸린 서비스일 때. 악성 JS가 토큰을 읽어 가면 만료될 때까지 막기 어렵다."
                }
              ],
              "defaultPick": "session-cookie",
              "rationale": "화면도 서버도 하나라 토큰의 장점을 쓸 곳이 없다. 세션은 서버에서 지우면 바로 로그아웃되고, HttpOnly 쿠키는 JS가 읽지 못한다. 앱이나 다른 서비스가 생기면 그때 토큰을 검토한다.",
              "answerDiagram": "sequenceDiagram\n  participant B as 브라우저\n  participant S as 서버\n  participant R as 세션 저장소\n  B->>S: 로그인 (아이디·비밀번호)\n  S->>R: 번호표 만들기 (sid → 회원)\n  S-->>B: Set-Cookie: sid (HttpOnly)\n  B->>S: 주문 목록 (쿠키 자동 첨부)\n  S->>R: 이 번호표는 누구?\n  R-->>S: 회원 kim\n  S-->>B: kim의 주문 목록",
              "relatedTermIds": [
                "rule-rest-readme-rest-term-20",
                "rule-rest-readme-rest-term-22",
                "rest-httponly",
                "rest-security-xss"
              ]
            },
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-boundary-map",
                "partId": "knowledge-notes-architecture-boundary-map__한-줄-지도",
                "title": "연동 경계 한눈에 (BFF·Gateway·조회)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-auth-session-vs-jwt",
                "partId": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
                "title": "로그인 유지 방식 (세션 · JWT)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-rendering-csr-ssr",
                "partId": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
                "title": "화면 그리는 방식 (CSR · SSR · SSG)"
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-scenarios__긴-목록을-어떻게-나눠-받을까",
            "title": "긴 목록을 어떻게 나눠 받을까",
            "blocks": [],
            "scenario": {
              "id": "arch-sc-list-paging",
              "title": "긴 목록을 어떻게 나눠 받을까",
              "context": "관리자용 주문 관리 화면이다. 주문은 지금 10만 건이고 매일 늘어난다.\n관리자는 상태로 거르고, 날짜로 정렬하고, \"아까 본 37쪽\"으로 다시 가기도 한다.\n",
              "symptom": "처음에는 전부 받아서 화면에서 나눴다. 주문이 늘자 열 때마다 몇 초씩 걸리고 브라우저가 버벅거린다.\n디자이너는 앱처럼 아래로 계속 내리는 방식을, 운영팀은 쪽 번호를 원한다.\n",
              "options": [
                {
                  "id": "page-number",
                  "label": "페이지 번호",
                  "whenPreferred": "표에서 찾고, 비교하고, 원하는 쪽으로 바로 가야 할 때.",
                  "whenAvoid": "새 글이 쉴 새 없이 올라와 쪽 사이에 항목이 겹치거나 빠지면 곤란할 때."
                },
                {
                  "id": "infinite-scroll",
                  "label": "무한 스크롤 (커서)",
                  "whenPreferred": "위에서부터 훑어보는 화면일 때. 상품 구경, 소식 목록이 그렇다.",
                  "whenAvoid": "특정 위치로 돌아가야 하거나 화면 맨 아래(푸터)에 볼 것이 있을 때."
                },
                {
                  "id": "load-all",
                  "label": "전부 받아서 화면에서 나누기",
                  "whenPreferred": "수백 건을 넘지 않고 앞으로도 크게 늘지 않을 때. 거르기와 정렬이 즉시 된다.",
                  "whenAvoid": "데이터가 계속 늘어나는 목록일 때."
                }
              ],
              "defaultPick": "page-number",
              "rationale": "관리자는 구경하는 것이 아니라 찾는다. 쪽 번호는 위치를 기억하고 다시 가기 쉽다. 쪽 번호와 거르기 조건을 주소에 두면 새로고침하거나 동료에게 링크를 보내도 같은 화면이 나온다.",
              "answerDiagram": "sequenceDiagram\n  participant F as 관리자 화면\n  participant S as API 서버\n  participant DB as DB\n  F->>S: GET /orders?status=PAID&page=37&size=20\n  S->>DB: 조건에 맞는 20건 + 전체 건수\n  DB-->>S: 결과\n  S-->>F: items 20건, total 100000\n  Note over F: 표 + 쪽 번호 표시",
              "relatedTermIds": [
                "rule-rest-readme-rest-term-31",
                "rule-rest-readme-rest-term-6"
              ]
            },
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-boundary-map",
                "partId": "knowledge-notes-architecture-boundary-map__한-줄-지도",
                "title": "연동 경계 한눈에 (BFF·Gateway·조회)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-auth-session-vs-jwt",
                "partId": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
                "title": "로그인 유지 방식 (세션 · JWT)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-rendering-csr-ssr",
                "partId": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
                "title": "화면 그리는 방식 (CSR · SSR · SSG)"
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-scenarios__상품-상세를-어디서-그릴까",
            "title": "상품 상세를 어디서 그릴까",
            "blocks": [],
            "scenario": {
              "id": "arch-sc-rendering",
              "title": "상품 상세를 어디서 그릴까",
              "context": "쇼핑몰의 상품 상세 화면이다. 구글 검색에서 들어오는 손님이 많다.\n상품은 1만 개이고, 가격과 재고가 하루에도 여러 번 바뀐다.\n",
              "symptom": "지금은 빈 HTML을 받은 뒤 JS가 데이터를 불러와 그린다(CSR).\n휴대폰에서는 몇 초 동안 빈 화면이 보이고, 메신저에 링크를 붙여도 상품 이름과 사진이 나오지 않는다.\n",
              "options": [
                {
                  "id": "ssr",
                  "label": "SSR (요청마다 서버가 그리기)",
                  "whenPreferred": "검색에 나와야 하고 내용이 자주 바뀔 때.",
                  "whenAvoid": "로그인한 사람만 보는 화면이라 검색 노출이 필요 없을 때."
                },
                {
                  "id": "ssg",
                  "label": "SSG (배포할 때 미리 그리기)",
                  "whenPreferred": "회사 소개, 도움말, 블로그처럼 내용이 거의 안 바뀔 때.",
                  "whenAvoid": "가격이나 재고처럼 배포와 상관없이 계속 바뀌는 값이 핵심일 때."
                },
                {
                  "id": "csr",
                  "label": "CSR 유지 (브라우저가 그리기)",
                  "whenPreferred": "관리자 화면이나 내 주문처럼 로그인 뒤에 쓰는 화면일 때.",
                  "whenAvoid": "첫 화면이 빨라야 하고 검색과 링크 미리보기가 중요할 때."
                }
              ],
              "defaultPick": "ssr",
              "rationale": "검색 노출과 최신 가격이 둘 다 필요하므로 SSR이 기본안이다. 모든 화면을 바꿀 필요는 없다. 이용 안내는 SSG, 내 주문은 CSR처럼 화면마다 고른다.",
              "answerDiagram": "sequenceDiagram\n  participant B as 브라우저 · 검색 로봇\n  participant S as 화면 서버\n  participant A as 상품 API\n  B->>S: GET /products/7\n  S->>A: 상품 7 조회\n  A-->>S: 이름·가격·재고\n  S-->>B: 내용이 찬 HTML\n  Note over B: 바로 보임 → JS 연결 → 버튼 동작",
              "relatedTermIds": [
                "fe-ssr",
                "fe-csr",
                "fe-ssg",
                "fe-hydration"
              ]
            },
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-boundary-map",
                "partId": "knowledge-notes-architecture-boundary-map__한-줄-지도",
                "title": "연동 경계 한눈에 (BFF·Gateway·조회)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-auth-session-vs-jwt",
                "partId": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
                "title": "로그인 유지 방식 (세션 · JWT)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-rendering-csr-ssr",
                "partId": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
                "title": "화면 그리는 방식 (CSR · SSR · SSG)"
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-scenarios__클라이언트-워터폴을-서버에서-묶기",
            "title": "클라이언트 워터폴을 서버에서 묶기",
            "blocks": [],
            "scenario": {
              "id": "arch-sc-waterfall-bundle",
              "title": "클라이언트 워터폴을 서버에서 묶기",
              "context": "주문 상세 화면 하나에 주문 정보, 상품 목록, 배송지, 결제수단이 함께 나온다.\nAPI는 GET /orders/{id}, /order-items, /shipments, /payments로 나뉘어 있고, 서로 다른 서비스가 맡고 있다.\n웹과 앱의 화면 구성도 조금씩 다르다.\n",
              "symptom": "브라우저가 주문을 먼저 받고, 그 안의 번호로 나머지를 차례로 부른다.\n앞 요청이 끝나야 다음을 보낼 수 있어 기다리는 시간이 계단처럼 쌓인다. 이것을 요청 워터폴[Request Waterfall]이라고 한다.\n화면 위쪽은 금방 나오지만 아래쪽은 로딩 표시가 하나씩 늦게 사라진다.\n",
              "symptomDiagram": "sequenceDiagram\n  participant F as 프론트(브라우저)\n  participant A as 서비스 API들\n  F->>A: GET /orders/{id}\n  A-->>F: 주문 (id·상태)\n  Note over F: 응답을 받아야 다음 요청\n  F->>A: GET /order-items?orderId\n  A-->>F: 상품 라인\n  F->>A: GET /shipments?orderId\n  A-->>F: 배송지\n  F->>A: GET /payments?orderId\n  A-->>F: 결제수단\n  Note over F: 왕복 4번이 계단처럼 쌓임",
              "options": [
                {
                  "id": "nested-query",
                  "label": "Nested Query",
                  "whenPreferred": "필요한 데이터가 서버 하나에 다 있어서 API 하나가 한꺼번에 꺼내 줄 수 있을 때.",
                  "whenAvoid": "데이터가 여러 서비스에 나뉘어 있어 한 번의 조회로 꺼낼 수 없을 때."
                },
                {
                  "id": "bff",
                  "label": "BFF",
                  "whenPreferred": "여러 서비스의 데이터를 모아 웹·앱 화면에 맞는 모양으로 줘야 할 때.",
                  "whenAvoid": "서버가 하나이거나, 모든 화면이 같은 API로 충분할 때."
                },
                {
                  "id": "client-parallel",
                  "label": "클라이언트 병렬 호출 유지",
                  "whenPreferred": "요청끼리 서로 기다릴 필요가 없어 한꺼번에 보낼 수 있을 때.",
                  "whenAvoid": "앞 응답의 값이 있어야 다음 요청을 보낼 수 있을 때."
                }
              ],
              "defaultPick": "bff",
              "rationale": "데이터가 여러 서비스에 나뉘어 있고 웹과 앱의 모양도 다르므로 BFF가 기본안이다. 서버끼리는 가까워서 여러 번 불러도 빠르다. 서버가 하나라면 BFF 없이 Nested Query로 같은 효과를 낸다. 주소의 주문 번호만으로 네 API를 모두 부를 수 있다면, 먼저 한꺼번에 보내도록 고치는 것이 가장 싸다.",
              "answerDiagram": "sequenceDiagram\n  participant F as 프론트(브라우저)\n  participant B as 웹 BFF\n  participant A as 서비스 API들\n  F->>B: GET /screens/order-detail/{id}\n  B->>A: 주문 조회\n  A-->>B: 주문\n  par 서버 안에서 동시에\n    B->>A: 상품 라인\n  and\n    B->>A: 배송지\n  and\n    B->>A: 결제수단\n  end\n  A-->>B: 결과 모음\n  B-->>F: 화면 DTO 한 번에\n  Note over F: 브라우저 왕복은 1번",
              "relatedTermIds": [
                "arch-request-waterfall",
                "arch-nested-query",
                "arch-bff"
              ]
            },
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-boundary-map",
                "partId": "knowledge-notes-architecture-boundary-map__한-줄-지도",
                "title": "연동 경계 한눈에 (BFF·Gateway·조회)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-auth-session-vs-jwt",
                "partId": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
                "title": "로그인 유지 방식 (세션 · JWT)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-rendering-csr-ssr",
                "partId": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
                "title": "화면 그리는 방식 (CSR · SSR · SSG)"
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-scenarios__bff와-api-gateway-중-어디를-둘까",
            "title": "BFF와 API Gateway 중 어디를 둘까",
            "blocks": [],
            "scenario": {
              "id": "arch-sc-bff-vs-gateway",
              "title": "BFF와 API Gateway 중 어디를 둘까",
              "context": "같은 상품 화면인데 웹에는 리뷰 탭이 있고, 앱에는 아래에서 올라오는 요약 창이 있다. 필요한 데이터가 다르다.\nAPI는 상품·리뷰 서비스로 나뉘어 있다.\n로그인 확인과 길 안내를 맡을 API Gateway를 두기로 이미 이야기됐다.\n",
              "symptom": "여러 API를 합치고 필드 이름을 바꾸는 코드가 웹과 앱에 각각 들어 있다.\n\"어차피 Gateway가 있으니 거기서 화면용 데이터까지 합치자\"는 의견이 나온다.\n",
              "options": [
                {
                  "id": "bff",
                  "label": "BFF",
                  "whenPreferred": "웹과 앱에 필요한 데이터가 달라 각각에 맞게 모아 줘야 할 때.",
                  "whenAvoid": "로그인 확인과 길 안내만 공통으로 처리하면 되고, 데이터를 합칠 일이 거의 없을 때."
                },
                {
                  "id": "api-gateway",
                  "label": "API Gateway",
                  "whenPreferred": "로그인 확인, 요청 횟수 제한처럼 모든 API에 똑같이 필요한 일을 한곳에서 할 때.",
                  "whenAvoid": "화면용 데이터 합치기까지 넣으려 할 때. 화면이 바뀔 때마다 모두의 입구를 고치게 된다."
                },
                {
                  "id": "both",
                  "label": "Gateway + BFF",
                  "whenPreferred": "공통 입구가 필요하고, 화면별로 모아 줄 곳도 필요할 때.",
                  "whenAvoid": "팀과 서비스가 작아 서버 두 종류를 더 관리하는 것이 부담일 때."
                }
              ],
              "defaultPick": "both",
              "rationale": "지키는 일은 Gateway, 모으는 일은 BFF다. 이 화면에는 둘 다 필요하므로 나눠서 둔다. 그러면 웹 화면이 바뀌어도 웹 BFF만 고치면 된다.",
              "answerDiagram": "flowchart LR\n  W[웹] --> G{{API Gateway<br/>인증·라우팅·제한}}\n  A[앱] --> G\n  G --> BW[웹 BFF<br/>리뷰 탭 조립]\n  G --> BA[앱 BFF<br/>하단 시트 조립]\n  BW --> S1[상품 서비스]\n  BW --> S2[리뷰 서비스]\n  BA --> S1\n  BA --> S2",
              "relatedTermIds": [
                "arch-bff",
                "arch-api-gateway",
                "arch-microservice"
              ]
            },
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-boundary-map",
                "partId": "knowledge-notes-architecture-boundary-map__한-줄-지도",
                "title": "연동 경계 한눈에 (BFF·Gateway·조회)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-auth-session-vs-jwt",
                "partId": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
                "title": "로그인 유지 방식 (세션 · JWT)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-rendering-csr-ssr",
                "partId": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
                "title": "화면 그리는 방식 (CSR · SSR · SSG)"
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-scenarios__초기-제품의-배포-단위",
            "title": "초기 제품의 배포 단위",
            "blocks": [],
            "scenario": {
              "id": "arch-sc-deploy-unit",
              "title": "초기 제품의 배포 단위",
              "context": "쇼핑몰을 새로 만든다. 회원·주문·결제 기능이 있고, 첫 출시에 화면 10개가 필요하다.\n개발자는 몇 명뿐이고, 배포 과정도 하나다.\n",
              "symptom": "\"처음부터 서비스를 쪼개야 나중에 편하다\"와 \"일단 하나로 빨리 내자\"가 부딪힌다.\n기능을 나누는 선은 대강 그렸지만, 따로 배포해야 할 이유는 아직 없다.\n",
              "options": [
                {
                  "id": "monolith",
                  "label": "Monolith",
                  "whenPreferred": "빨리 내는 것이 가장 중요하고, 기능을 나누는 선이 아직 자주 바뀔 때.",
                  "whenAvoid": "팀이 여럿이라 배포할 때마다 서로 기다리고, 한 기능만 서버를 늘려야 할 때."
                },
                {
                  "id": "modular-monolith",
                  "label": "Modular monolith",
                  "whenPreferred": "배포는 하나로 하되, 기능 사이의 선을 지켜 나중에 떼어 낼 수 있게 할 때.",
                  "whenAvoid": "선을 그어 놓고도 서로의 DB 테이블을 마음대로 읽고 쓸 때. 이름만 나뉜 것이다."
                },
                {
                  "id": "microservice",
                  "label": "Microservice",
                  "whenPreferred": "팀마다 맡은 기능이 분명하고, 따로 배포하고 감시할 사람과 도구가 있을 때.",
                  "whenAvoid": "첫 출시 전일 때. 서버 사이 통신, 배포, 장애 추적에 드는 품이 기능 개발보다 커진다."
                }
              ],
              "defaultPick": "modular-monolith",
              "rationale": "팀도 배포도 하나이므로 하나로 배포한다. 대신 기능마다 폴더를 나누고 정해진 통로로만 부르게 해서 선을 지킨다. 따로 배포해야 할 이유가 실제로 생기면 그 기능만 떼어 낸다.",
              "answerDiagram": "flowchart LR\n  C[클라이언트] --> APP\n  subgraph APP[배포 하나 · OpenAPI 하나]\n    U[user 모듈] -->|공개 인터페이스만| O[order 모듈]\n    O -->|공개 인터페이스만| P[payment 모듈]\n  end\n  APP --> DB[(DB · 모듈별 스키마)]",
              "relatedTermIds": [
                "arch-monolith",
                "arch-modular-monolith",
                "arch-microservice",
                "arch-feature-based"
              ]
            },
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-boundary-map",
                "partId": "knowledge-notes-architecture-boundary-map__한-줄-지도",
                "title": "연동 경계 한눈에 (BFF·Gateway·조회)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-auth-session-vs-jwt",
                "partId": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
                "title": "로그인 유지 방식 (세션 · JWT)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-rendering-csr-ssr",
                "partId": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
                "title": "화면 그리는 방식 (CSR · SSR · SSG)"
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-scenarios__콘텐츠를-headless로-둘까",
            "title": "콘텐츠를 Headless로 둘까",
            "blocks": [],
            "scenario": {
              "id": "arch-sc-headless",
              "title": "콘텐츠를 Headless로 둘까",
              "context": "웹 광고 페이지, 앱 첫 화면, 매장 키오스크가 같은 배너와 상품 문구를 쓴다.\nCMS는 개발자 없이도 글과 이미지를 고칠 수 있는 관리 도구다. 지금 후보는 웹 페이지 틀까지 함께 만들어 주는 제품이다.\n",
              "symptom": "CMS가 글과 화면 모양을 한 덩어리로 주면, 앱과 키오스크는 글만 가져다 쓰기 어렵다.\n회의에서는 \"Headless CMS\"와 \"Headless UI 라이브러리\"가 섞여 나와 이야기가 엇갈린다.\n",
              "options": [
                {
                  "id": "headless",
                  "label": "Headless",
                  "whenPreferred": "글과 이미지는 한곳에서 관리하고, 모양은 웹·앱·키오스크가 각자 정할 때.",
                  "whenAvoid": "웹 사이트 하나뿐이고 CMS가 주는 디자인으로 충분할 때."
                },
                {
                  "id": "coupled-cms",
                  "label": "결합형 CMS",
                  "whenPreferred": "웹 사이트 하나를 정해진 틀로 빨리 운영할 때.",
                  "whenAvoid": "앱이나 키오스크도 같은 글을 각자의 모양으로 보여 줘야 할 때."
                },
                {
                  "id": "headless-ui-lib",
                  "label": "Headless UI (컴포넌트)",
                  "whenPreferred": "버튼·창의 동작만 가져오고 모양은 우리 디자인으로 입히고 싶을 때.",
                  "whenAvoid": "지금처럼 글을 어디서 관리할지 정하는 자리일 때. 다른 문제의 답이다."
                }
              ],
              "defaultPick": "headless",
              "rationale": "같은 글을 세 곳에서 다른 모양으로 쓰므로 Headless CMS가 기본안이다. Headless는 \"화면이 없다\"는 뜻이다. CMS는 글만, UI 라이브러리는 동작만 준다. 이름은 비슷해도 푸는 문제가 다르다.",
              "answerDiagram": "flowchart LR\n  CMS[(Headless CMS<br/>배너·상품 문구)] -->|콘텐츠 API| W[마케팅 랜딩<br/>웹 컴포넌트]\n  CMS -->|콘텐츠 API| A[앱 홈<br/>앱 컴포넌트]\n  CMS -->|콘텐츠 API| K[키오스크<br/>키오스크 UI]",
              "relatedTermIds": [
                "arch-headless",
                "dev-extra-headless-ui"
              ]
            },
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-boundary-map",
                "partId": "knowledge-notes-architecture-boundary-map__한-줄-지도",
                "title": "연동 경계 한눈에 (BFF·Gateway·조회)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-auth-session-vs-jwt",
                "partId": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
                "title": "로그인 유지 방식 (세션 · JWT)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-rendering-csr-ssr",
                "partId": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
                "title": "화면 그리는 방식 (CSR · SSR · SSG)"
              }
            ]
          },
          {
            "id": "knowledge-notes-architecture-scenarios__schema-federation이-필요한가",
            "title": "Schema Federation이 필요한가",
            "blocks": [],
            "scenario": {
              "id": "arch-sc-federation",
              "title": "Schema Federation이 필요한가",
              "context": "상품 상세 화면에 상품·재고·리뷰가 함께 나온다. 세 가지를 세 팀이 각각 맡고 있다.\n팀마다 GraphQL 스키마(어떤 데이터를 줄 수 있는지 적은 설계도) 초안을 만들기 시작했다.\n프론트는 한 번의 요청으로 화면을 채우고 싶어 한다.\n",
              "symptom": "지금은 브라우저가 세 곳에서 받은 결과를 직접 이어 붙인다.\n\"세 스키마를 하나로 합치자(Federation)\"와 \"REST로 두고 BFF가 모아 주자\"가 함께 후보에 올라 있다.\n아직 GraphQL을 운영해 본 사람은 적다.\n",
              "options": [
                {
                  "id": "federation",
                  "label": "Schema Federation",
                  "whenPreferred": "팀마다 GraphQL을 이미 운영하고 있고, 화면마다 필요한 필드가 많이 다를 때.",
                  "whenAvoid": "팀이 하나이거나 GraphQL을 처음 써 볼 때."
                },
                {
                  "id": "single-graph",
                  "label": "단일 GraphQL 스키마",
                  "whenPreferred": "한 팀이 전체 스키마를 맡아 함께 배포할 수 있을 때.",
                  "whenAvoid": "여러 팀이 한 스키마를 같이 고치느라 자주 부딪힐 때."
                },
                {
                  "id": "rest-bff",
                  "label": "REST + BFF",
                  "whenPreferred": "화면 몇 개에 맞게 모아 주기만 하면 충분할 때.",
                  "whenAvoid": "화면이 아주 많고 저마다 다른 필드를 깊게 골라 받아야 할 때."
                }
              ],
              "defaultPick": "rest-bff",
              "rationale": "지금 필요한 것은 화면 하나에 데이터를 모아 주는 일이다. REST + BFF로 충분하고 배울 것도 적다. Federation은 팀별 GraphQL이 실제로 자리 잡은 뒤에 검토한다.",
              "answerDiagram": "flowchart LR\n  F[상품 상세 화면] -->|REST 한 번| B[BFF<br/>화면 조립]\n  B --> P[상품 서비스]\n  B --> S[재고 서비스]\n  B --> R[리뷰 서비스]",
              "relatedTermIds": [
                "arch-schema-federation",
                "arch-graphql",
                "arch-nested-resolver",
                "arch-bff"
              ]
            },
            "relatedLinks": [
              {
                "kind": "note",
                "trackId": "notes-architecture",
                "lessonId": "knowledge-notes-architecture-boundary-map",
                "partId": "knowledge-notes-architecture-boundary-map__한-줄-지도",
                "title": "연동 경계 한눈에 (BFF·Gateway·조회)"
              },
              {
                "kind": "note",
                "trackId": "notes-rest",
                "lessonId": "knowledge-notes-auth-session-vs-jwt",
                "partId": "knowledge-notes-auth-session-vs-jwt__로그인-유지-방식-세션-jwt",
                "title": "로그인 유지 방식 (세션 · JWT)"
              },
              {
                "kind": "note",
                "trackId": "notes-frontend",
                "lessonId": "knowledge-notes-rendering-csr-ssr",
                "partId": "knowledge-notes-rendering-csr-ssr__화면-그리는-방식-csr-ssr-ssg",
                "title": "화면 그리는 방식 (CSR · SSR · SSG)"
              }
            ]
          }
        ]
      }
    ]
  }
] as NoteTrack[];
