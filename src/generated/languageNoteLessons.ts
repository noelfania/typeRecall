import type { PlacedNoteLesson } from '../data/noteLessonTypes';

export const languageNoteLessons: PlacedNoteLesson[] = [
  {
    "id": "knowledge-notes-spring-boot-layers",
    "title": "스프링 부트 계층 (Controller · Service · Repository · Entity)",
    "fileName": "spring-boot-layers.yaml",
    "sourcePath": "assets/raw/knowledge/notes/spring-boot-layers.yaml",
    "parts": [
      {
        "id": "knowledge-notes-spring-boot-layers__한-장-그림",
        "title": "한 장 그림",
        "blocks": [
          {
            "type": "prose",
            "text": "스프링 부트 서버는 역할이 다른 세 층으로 나눈다. 각 층은 **바로 아래 층만** 부른다.\n\n요청은 위에서 아래로 내려가고, 응답은 같은 길로 올라온다.\n**선 색이 바뀌는 곳이 변환하는 곳**이다. Controller는 JSON↔DTO, Service는 DTO↔Entity를 바꾼다."
          },
          {
            "type": "layers",
            "layers": [
              {
                "name": "Client",
                "label": "브라우저 · 앱",
                "role": "HTTP 요청을 보내고 JSON 응답을 받는다",
                "code": "POST /api/users  {\"name\": \"kim\", \"email\": \"kim@a.com\"}",
                "outside": true
              },
              {
                "name": "Controller",
                "label": "입출력 창구",
                "role": "URL을 메서드에 연결하고 JSON을 DTO로 바꾼다. 입력 형식 검증(@Valid)까지만, 업무 판단은 Service에 맡긴다",
                "code": "create(@Valid @RequestBody CreateUserRequest request)"
              },
              {
                "name": "Service",
                "label": "업무 규칙 · 트랜잭션",
                "role": "규칙을 검사하고 Repository를 조합한다. DTO를 Entity로, Entity를 DTO로 바꾼다. @Transactional 경계",
                "code": "userRepository.save(new User(request.name(), request.email()))"
              },
              {
                "name": "Repository",
                "label": "DB 접근",
                "role": "저장 · 조회만 한다. 메서드 이름(findByEmail)으로 쿼리가 만들어진다",
                "code": "interface UserRepository extends JpaRepository<User, Long>"
              },
              {
                "name": "Database",
                "label": "users 테이블",
                "role": "Entity 필드 하나 = 컬럼 하나",
                "code": "users (id, name, email)",
                "outside": true
              }
            ],
            "links": [
              {
                "down": "JSON 본문",
                "up": "201 Created + JSON",
                "zone": "http"
              },
              {
                "down": "CreateUserRequest",
                "up": "UserResponse",
                "zone": "dto"
              },
              {
                "down": "User (id 없음)",
                "up": "User (id 채워짐)",
                "zone": "entity"
              },
              {
                "down": "INSERT INTO users",
                "up": "생성된 행",
                "zone": "sql"
              }
            ]
          },
          {
            "type": "prose",
            "text": "- **파란 선(DTO)** 은 Controller와 Service 사이에만 있다. API가 약속한 모양이다\n- **초록 선(Entity)** 은 Service 아래에만 있다. Controller까지 올라오지 않는다\n- Entity는 계층이 아니다. Service와 Repository 사이를 오가는 **데이터**다"
          }
        ],
        "relatedLinks": [
          {
            "kind": "note",
            "trackId": "notes-architecture",
            "lessonId": "knowledge-notes-project-structure",
            "partId": "knowledge-notes-project-structure__개요",
            "title": "백엔드·프론트엔드 프로젝트 폴더 구조"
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
          },
          {
            "kind": "lexicon",
            "trackId": "terms-architecture",
            "lessonId": "knowledge-terms-architecture",
            "partId": "arch-mapper",
            "title": "매퍼"
          }
        ]
      },
      {
        "id": "knowledge-notes-spring-boot-layers__처음-보는-말-풀이",
        "title": "처음 보는 말 풀이",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "말",
              "쉬운 풀이"
            ],
            "rows": [
              [
                "DTO",
                "밖과 주고받는 값의 모양. 주문서나 영수증처럼 필요한 칸만 있다"
              ],
              [
                "Entity",
                "DB 테이블의 한 줄을 자바 객체로 나타낸 것"
              ],
              [
                "트랜잭션[Transaction]",
                "여러 저장을 **전부 성공하거나 전부 취소**로 묶는 것. 주문은 저장됐는데 재고는 안 줄어드는 일을 막는다"
              ],
              [
                "어노테이션[Annotation]",
                "`@Service`처럼 `@`로 시작하는 표시. 스프링이 이것을 보고 할 일을 정한다"
              ],
              [
                "JPA",
                "SQL을 직접 쓰지 않고 객체로 DB를 다루게 해 주는 표준"
              ],
              [
                "검증 `@Valid`",
                "요청 값이 규칙(빈 값, 이메일 형식)에 맞는지 자동으로 확인한다"
              ]
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-spring-boot-layers__계층마다-하는-일-하지-않는-일",
        "title": "계층마다 하는 일 · 하지 않는 일",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "계층",
              "하는 일",
              "하지 않는 일",
              "붙는 어노테이션"
            ],
            "rows": [
              [
                "Controller",
                "URL 매핑, JSON↔DTO, 입력 형식 검증, 상태 코드 결정",
                "업무 규칙 판단, Repository 직접 호출",
                "`@RestController` `@GetMapping` `@Valid`"
              ],
              [
                "Service",
                "업무 규칙, 여러 Repository 조합, DTO↔Entity 변환, 트랜잭션",
                "HTTP 다루기(요청 객체·상태 코드)",
                "`@Service` `@Transactional`"
              ],
              [
                "Repository",
                "저장 · 조회 · 삭제",
                "업무 규칙, 다른 Repository 호출",
                "`JpaRepository` 상속 (구현 클래스 없음)"
              ],
              [
                "Entity",
                "테이블 구조 표현, 자기 값을 바꾸는 메서드(`rename`)",
                "API 응답으로 그대로 나가기",
                "`@Entity` `@Id` `@Column`"
              ],
              [
                "DTO",
                "계층 사이 전달 모양 고정",
                "저장 · 업무 로직",
                "`record` + 검증 어노테이션"
              ]
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-spring-boot-layers__요청-한-번-따라가기",
        "title": "요청 한 번 따라가기",
        "blocks": [
          {
            "type": "prose",
            "text": "`POST /api/users` 로 사용자를 만드는 요청이 지나가는 순서다. 번호가 그림의 위→아래→위 순서다."
          },
          {
            "type": "pre",
            "text": "// ① Controller — JSON을 DTO로 받고, 결과 DTO를 201로 돌려준다\n@PostMapping\npublic ResponseEntity<UserResponse> create(@Valid @RequestBody CreateUserRequest request) {\n    UserResponse user = userService.create(request);              // ② Service에 맡김\n    return ResponseEntity.created(URI.create(\"/api/users/\" + user.id())).body(user); // ⑦ 201 + JSON\n}\n\n// ③ Service — 트랜잭션 안에서 규칙 검사 후 Entity로 바꿔 저장\n@Transactional\npublic UserResponse create(CreateUserRequest request) {\n    if (userRepository.existsByEmail(request.email())) {         // 업무 규칙\n        throw new DuplicateEmailException(request.email());       // → 예외 흐름(아래)\n    }\n    User saved = userRepository.save(new User(request.name(), request.email())); // ④ DTO → Entity, ⑤ INSERT\n    return UserResponse.from(saved);                              // ⑥ Entity → DTO (트랜잭션 안에서)\n}\n\n// ⑤ Repository — 구현 없이 인터페이스만\npublic interface UserRepository extends JpaRepository<User, Long> {\n    boolean existsByEmail(String email);                          // 이름으로 쿼리 생성\n}"
          },
          {
            "type": "prose",
            "text": "**예외가 나면** 같은 길을 거슬러 올라가지 않고 `@RestControllerAdvice` 가 가로채 상태 코드로 바꾼다.\nService → (예외) → ExceptionHandler → `409 Conflict` + 에러 JSON. Controller에 try/catch를 쓰지 않는다."
          }
        ]
      },
      {
        "id": "knowledge-notes-spring-boot-layers__데이터-모양-세-가지",
        "title": "데이터 모양 세 가지",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "모양",
              "예",
              "만드는 곳",
              "어디까지 가나"
            ],
            "rows": [
              [
                "JSON",
                "`{\"name\": \"kim\"}`",
                "Client · 스프링이 자동 변환",
                "Client ↔ Controller"
              ],
              [
                "DTO",
                "`CreateUserRequest`, `UserResponse`",
                "Controller(요청) · Service(응답)",
                "Controller ↔ Service"
              ],
              [
                "Entity",
                "`User`",
                "Service · Repository",
                "Service ↔ Repository ↔ DB"
              ]
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-spring-boot-layers__왜-entity를-controller-밖으로-내보내지-않나",
        "title": "왜 Entity를 Controller 밖으로 내보내지 않나",
        "blocks": [
          {
            "type": "prose",
            "text": "- **필요 없는 필드 노출**: `password`, 내부 상태 컬럼이 응답에 그대로 실린다. 응답 DTO에는 보여 줄 필드만 둔다\n- **순환 참조**: 양방향 연관(`User ↔ Order`)을 JSON으로 바꾸면 서로를 끝없이 따라가 `StackOverflowError`가 난다\n- **강한 결합**: 컬럼 이름을 바꾸면 API 응답이 깨지고, API 요구로 Entity 구조를 바꾸게 된다. DTO가 사이에서 충격을 흡수한다\n- **지연 로딩 예외**: 트랜잭션이 끝난 뒤 `user.getOrders()`를 읽으면 `LazyInitializationException`. 스프링 부트 기본값(`spring.jpa.open-in-view=true`)은 이를 숨겨 주지만 DB 연결을 응답 끝까지 잡고 있어 끄는 것을 권장한다. 그래서 DTO 변환은 **Service의 트랜잭션 안에서** 끝낸다"
          }
        ]
      },
      {
        "id": "knowledge-notes-spring-boot-layers__자가-점검",
        "title": "자가 점검",
        "blocks": [
          {
            "type": "prose",
            "text": "- Controller에 `if`로 업무 규칙을 판단하는 코드가 있지 않은가? → Service로\n- Controller 메서드가 `User`(Entity)를 반환하지 않는가? → `UserResponse`로\n- Service가 `HttpServletRequest`나 `ResponseEntity`를 다루지 않는가? → Controller로\n- 저장 후 다시 조회하는 로직이 Controller에 흩어져 있지 않은가? → 한 Service 메서드 + `@Transactional`\n- 예외를 Controller마다 try/catch 하지 않는가? → `@RestControllerAdvice` 한 곳"
          }
        ]
      }
    ],
    "trackId": "java",
    "section": "Spring Boot"
  },
  {
    "id": "knowledge-notes-regex-reference",
    "title": "정규식 참고표 (JavaScript)",
    "fileName": "regex-reference.yaml",
    "sourcePath": "assets/raw/knowledge/notes/regex-reference.yaml",
    "parts": [
      {
        "id": "knowledge-notes-regex-reference__읽는-법",
        "title": "읽는 법",
        "blocks": [
          {
            "type": "kv",
            "rows": [
              {
                "key": "/abc/",
                "value": "슬래시 사이가 찾을 모양이다. `/abc/.test('xabcx')`는 `true`"
              },
              {
                "key": "/\\d{3}-\\d{4}/",
                "value": "숫자 3개, 하이픈, 숫자 4개 — `123-4567`에 맞는다"
              },
              {
                "key": "/^\\d+$/",
                "value": "처음부터 끝까지 숫자만 — `123`은 맞고 `12a`는 안 맞는다"
              }
            ]
          },
          {
            "type": "prose",
            "text": "정규식은 글자의 **모양**으로 찾는 규칙이다. 왼쪽부터 한 조각씩 \"무엇이, 몇 번\" 나오는지 읽는다.\n`^`와 `$`가 없으면 글 중간에 있어도 맞는 것으로 본다. 입력값 전체를 검사할 때 빠뜨리기 쉽다."
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__플래그",
        "title": "플래그",
        "blocks": [
          {
            "type": "kv",
            "rows": [
              {
                "key": "g",
                "value": "모두 찾기. 없으면 첫 번째 하나만 — `'a-b-c'.replace(/-/g, '')`는 `abc`"
              },
              {
                "key": "i",
                "value": "대소문자 무시 — `/ok/i`는 `OK`에도 맞는다"
              },
              {
                "key": "m",
                "value": "여러 줄. `^`와 `$`가 줄마다 시작과 끝이 된다"
              },
              {
                "key": "s",
                "value": ".이 줄바꿈까지 포함한다"
              },
              {
                "key": "u",
                "value": "유니코드 모드. `\\p{L}`(모든 언어의 글자)을 쓸 때 필요하다"
              }
            ]
          },
          {
            "type": "prose",
            "text": "플래그[flag]는 닫는 슬래시 뒤에 붙이는 옵션이다. `/abc/gi`처럼 여러 개를 함께 쓴다.\n한글만 찾을 때는 `[가-힣]`을 쓴다. `\\w`에는 한글이 들어가지 않는다."
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__일반-문자",
        "title": "일반 문자",
        "blocks": [
          {
            "type": "kv",
            "rows": [
              {
                "key": ". 또는 [^\\n\\r]",
                "value": "줄바꿈을 제외한 아무 문자"
              },
              {
                "key": "[A-Za-z]",
                "value": "알파벳"
              },
              {
                "key": "[a-z]",
                "value": "소문자 알파벳"
              },
              {
                "key": "[A-Z]",
                "value": "대문자 알파벳"
              },
              {
                "key": "\\d 또는 [0-9]",
                "value": "숫자"
              },
              {
                "key": "\\D 또는 [^0-9]",
                "value": "숫자가 아닌 문자"
              },
              {
                "key": "\\w 또는 [A-Za-z0-9_]",
                "value": "알파벳·숫자·밑줄"
              },
              {
                "key": "\\W 또는 [^A-Za-z0-9_]",
                "value": "\\w의 반대"
              },
              {
                "key": "\\S",
                "value": "\\s의 반대 (공백이 아닌 문자)"
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__공백-문자",
        "title": "공백 문자",
        "blocks": [
          {
            "type": "kv",
            "rows": [
              {
                "key": "\\t",
                "value": "탭"
              },
              {
                "key": "\\n",
                "value": "줄바꿈"
              },
              {
                "key": "\\r",
                "value": "캐리지 리턴"
              },
              {
                "key": "\\s",
                "value": "공백·탭·줄바꿈·캐리지 리턴"
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__문자-집합",
        "title": "문자 집합",
        "blocks": [
          {
            "type": "kv",
            "rows": [
              {
                "key": "[xyz]",
                "value": "x, y, z 중 하나"
              },
              {
                "key": "[^xyz]",
                "value": "x, y, z가 아닌 문자"
              },
              {
                "key": "[1-3]",
                "value": "1, 2, 3 중 하나"
              },
              {
                "key": "[^1-3]",
                "value": "1, 2, 3이 아닌 문자"
              }
            ]
          },
          {
            "type": "prose",
            "text": "문자 집합[character set]은 대괄호 안 문자들의 OR 연산이다.\n여는 [ 바로 뒤의 ^는 부정을 뜻한다. 집합 안의 .은 글자 그대로 마침표다."
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__이스케이프가-필요한-문자",
        "title": "이스케이프가 필요한 문자",
        "blocks": [
          {
            "type": "kv",
            "rows": [
              {
                "key": "집합 밖",
                "value": "\\. \\^ \\$ \\| \\\\ \\/ \\( \\) \\[ \\] \\{ \\}"
              },
              {
                "key": "집합 안",
                "value": "\\\\ 와 \\] 만 필수"
              }
            ]
          },
          {
            "type": "prose",
            "text": "^는 집합의 여는 [ 바로 뒤에 올 때만, -는 알파벳이나 숫자 사이에 올 때만 이스케이프한다."
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__수량자",
        "title": "수량자",
        "blocks": [
          {
            "type": "kv",
            "rows": [
              {
                "key": "{2}",
                "value": "정확히 2개"
              },
              {
                "key": "{2,}",
                "value": "2개 이상"
              },
              {
                "key": "{2,7}",
                "value": "2개 이상 7개 이하"
              },
              {
                "key": "*",
                "value": "0개 이상"
              },
              {
                "key": "+",
                "value": "1개 이상"
              },
              {
                "key": "?",
                "value": "0개 또는 1개 — `https?`는 `http`와 `https`"
              },
              {
                "key": "*?  +?",
                "value": "될 수 있는 대로 짧게 (게으른 수량자)"
              }
            ]
          },
          {
            "type": "prose",
            "text": "수량자[quantifier]는 바로 앞의 한 조각에 붙는다. `ab+`는 `b`만 반복하고, `(ab)+`는 `ab`를 반복한다.\n수량자는 원래 **될 수 있는 대로 길게** 잡는다. `<b>1</b><b>2</b>`에서 `<b>.*</b>`는 전체를, `<b>.*?</b>`는 `<b>1</b>`만 잡는다."
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__경계",
        "title": "경계",
        "blocks": [
          {
            "type": "kv",
            "rows": [
              {
                "key": "^",
                "value": "문자열 시작"
              },
              {
                "key": "$",
                "value": "문자열 끝"
              },
              {
                "key": "\\b",
                "value": "단어 경계[word boundary] — `\\bcat\\b`는 `cat`에 맞고 `category`에는 안 맞는다"
              }
            ]
          },
          {
            "type": "prose",
            "text": "단어 경계는 \\w와 \\W가 맞닿는 지점, 그리고 문자열 양 끝의 \\w 앞뒤에서 매칭된다."
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__매칭-전후-탐색",
        "title": "매칭 (전후 탐색)",
        "blocks": [
          {
            "type": "kv",
            "rows": [
              {
                "key": "foo|bar",
                "value": "foo 또는 bar"
              },
              {
                "key": "foo(?=bar)",
                "value": "뒤에 bar가 오는 foo (lookahead). bar는 결과에 들어가지 않는다"
              },
              {
                "key": "foo(?!bar)",
                "value": "뒤에 bar가 오지 않는 foo"
              },
              {
                "key": "(?<=bar)foo",
                "value": "앞에 bar가 있는 foo (lookbehind)"
              },
              {
                "key": "(?<!bar)foo",
                "value": "앞에 bar가 없는 foo"
              }
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__그룹과-캡처",
        "title": "그룹과 캡처",
        "blocks": [
          {
            "type": "kv",
            "rows": [
              {
                "key": "(foo)",
                "value": "캡처 그룹 — 매칭하고 저장"
              },
              {
                "key": "(?:foo)",
                "value": "비캡처 그룹 — 매칭만 하고 저장 안 함"
              },
              {
                "key": "(?<year>\\d{4})",
                "value": "이름 붙은 그룹 — `match.groups.year`로 꺼낸다"
              },
              {
                "key": "(foo)bar\\1",
                "value": "\\1은 첫 캡처 그룹 역참조 — foobarfoo 매칭"
              }
            ]
          },
          {
            "type": "prose",
            "text": "캡처 그룹은 string.match, string.matchAll, string.replace(regexp, callback)에서 의미가 있다.\n\\N은 N번째 캡처 그룹의 역참조[backreference]이고, 번호는 1부터 시작한다."
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__연습-사이트",
        "title": "연습 사이트",
        "blocks": [
          {
            "type": "list",
            "items": [
              "Regex Crossword — https://regexcrossword.com (정규식 퍼즐 — lookaround·앵커 감각)",
              "Codewars Regex — https://www.codewars.com/kata/search?tags=regex (JS/TS 8kyu~6kyu 위주)",
              "HackerRank Regex — https://www.hackerrank.com/domains/regex (기초 단계별)"
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-regex-reference__루틴",
        "title": "루틴",
        "blocks": [
          {
            "type": "prose",
            "text": "평일 10~15분: Regex Crossword 1판 + Codewars regex 1문제\n주말: VS Code Ctrl+Shift+F 로 실무 코드에서 함수 호출·로그·치환 미션\n타이핑 연습: 언어 탭 JavaScript → RegEx"
          }
        ]
      }
    ],
    "trackId": "javascript",
    "section": "RegEx"
  },
  {
    "id": "knowledge-notes-sql-dialects",
    "title": "다른 DB에서는 (Oracle · MySQL · SQL Server)",
    "fileName": "sql-dialects.yaml",
    "sourcePath": "assets/raw/knowledge/notes/sql-dialects.yaml",
    "parts": [
      {
        "id": "knowledge-notes-sql-dialects__다른-db에서는-oracle-mysql-sql-server",
        "title": "다른 DB에서는 (Oracle · MySQL · SQL Server)",
        "blocks": [
          {
            "type": "prose",
            "text": "SQL 트랙에서 배운 것의 대부분은 **어느 DB에서나 그대로 돈다**.\n\n- 그대로 쓰는 것: `SELECT`·`WHERE`·`ORDER BY`, `JOIN`, `GROUP BY`·`HAVING`, 서브쿼리, `EXISTS`, `UNION`, `CASE WHEN`, `COALESCE`, `WITH`(CTE), 윈도 함수(`ROW_NUMBER() OVER`), 기본 `INSERT`·`UPDATE`·`DELETE`.\n- 다른 곳: 아래 표의 몇 군데뿐이다. 다른 DB를 쓰는 회사로 가면 이 표만 확인한다."
          }
        ]
      },
      {
        "id": "knowledge-notes-sql-dialects__자주-부딪히는-차이",
        "title": "자주 부딪히는 차이",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "하는 일",
              "PostgreSQL (배운 것)",
              "Oracle",
              "MySQL",
              "SQL Server"
            ],
            "rows": [
              [
                "개수 제한",
                "`LIMIT 10`",
                "`FETCH FIRST 10 ROWS ONLY` (12c+), 옛: `ROWNUM <= 10`",
                "`LIMIT 10`",
                "`TOP 10` 또는 `OFFSET 0 ROWS FETCH NEXT 10 ROWS ONLY`"
              ],
              [
                "건너뛰고 가져오기",
                "`LIMIT 10 OFFSET 20`",
                "`OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY`",
                "`LIMIT 20, 10` 또는 `LIMIT 10 OFFSET 20`",
                "`OFFSET 20 ROWS FETCH NEXT 10 ROWS ONLY`"
              ],
              [
                "NULL → 기본값",
                "`COALESCE(a, 0)`",
                "`NVL(a, 0)` (`COALESCE`도 됨)",
                "`IFNULL(a, 0)` (`COALESCE`도 됨)",
                "`ISNULL(a, 0)` (`COALESCE`도 됨)"
              ],
              [
                "자동 증가 키",
                "`GENERATED ALWAYS AS IDENTITY`, `SERIAL`",
                "`GENERATED AS IDENTITY` (12c+), 옛: `SEQUENCE`",
                "`AUTO_INCREMENT`",
                "`IDENTITY(1,1)`"
              ],
              [
                "문자열 타입",
                "`TEXT`, `VARCHAR(n)`",
                "`VARCHAR2(n)`, `CLOB`",
                "`VARCHAR(n)`, `TEXT`",
                "`NVARCHAR(n)` (한글)"
              ],
              [
                "숫자 타입",
                "`INTEGER`, `NUMERIC(p,s)`",
                "`NUMBER(p,s)`",
                "`INT`, `DECIMAL(p,s)`",
                "`INT`, `DECIMAL(p,s)`"
              ],
              [
                "참·거짓",
                "`BOOLEAN`",
                "23c 전엔 없음 (`NUMBER(1)`, `'Y'/'N'`)",
                "`TINYINT(1)`",
                "`BIT`"
              ],
              [
                "지금 시각",
                "`NOW()`",
                "`SYSDATE`, `SYSTIMESTAMP`",
                "`NOW()`",
                "`GETDATE()`, `SYSDATETIME()`"
              ],
              [
                "테이블 없이 SELECT",
                "`SELECT 1`",
                "`SELECT 1 FROM DUAL`",
                "`SELECT 1`",
                "`SELECT 1`"
              ],
              [
                "이름을 감싸는 따옴표",
                "`\"order\"`",
                "`\"ORDER\"`",
                "`` `order` ``",
                "`[order]`"
              ],
              [
                "문자열 잇기",
                "`a || b`",
                "`a || b`",
                "`CONCAT(a, b)`",
                "`a + b`, `CONCAT(a, b)`"
              ],
              [
                "대소문자 무시 검색",
                "`ILIKE`",
                "`UPPER(col) LIKE UPPER(...)`",
                "`LIKE` (기본 정렬 규칙이 대소문자 무시)",
                "`LIKE` (기본 정렬 규칙에 따름)"
              ],
              [
                "있으면 수정, 없으면 삽입",
                "`INSERT … ON CONFLICT DO UPDATE`",
                "`MERGE INTO …`",
                "`INSERT … ON DUPLICATE KEY UPDATE`",
                "`MERGE INTO …`"
              ],
              [
                "바꾼 행 돌려받기",
                "`RETURNING *`",
                "`RETURNING … INTO 변수` (PL/SQL 안에서)",
                "없음 (다시 SELECT)",
                "`OUTPUT inserted.*`"
              ],
              [
                "JSON 값 꺼내기",
                "`meta ->> 'city'`",
                "`JSON_VALUE(meta, '$.city')`",
                "`meta ->> '$.city'`",
                "`JSON_VALUE(meta, '$.city')`"
              ],
              [
                "트랜잭션 시작",
                "`BEGIN;`",
                "자동 시작 (`COMMIT`·`ROLLBACK`만)",
                "`START TRANSACTION;`",
                "`BEGIN TRANSACTION;`"
              ],
              [
                "실행 계획",
                "`EXPLAIN`",
                "`EXPLAIN PLAN FOR …`",
                "`EXPLAIN`",
                "실행 계획 표시 (SSMS)"
              ]
            ]
          }
        ]
      },
      {
        "id": "knowledge-notes-sql-dialects__꼭-알아-둘-함정",
        "title": "꼭 알아 둘 함정",
        "blocks": [
          {
            "type": "prose",
            "text": "- **문자열은 작은따옴표 'kim', 이름은 큰따옴표 \"order\".** PostgreSQL에서 `WHERE name = \"kim\"`은 `kim`이라는 **컬럼**을 찾아 오류가 난다. MySQL은 기본 설정에서 큰따옴표도 문자열로 받아 준다. 어디서나 되는 작은따옴표를 쓴다.\n- **Oracle은 빈 문자열 ''을 NULL로 본다.** `WHERE name = ''`은 아무것도 못 찾는다. `WHERE name IS NULL`로 쓴다. PostgreSQL에서 `''`과 NULL은 다르다.\n- **DESC 정렬에서 NULL의 자리.** PostgreSQL·Oracle은 `DESC`에서 NULL이 맨 앞, MySQL·SQL Server는 맨 뒤다. 자리를 정해야 하면 `NULLS FIRST`/`NULLS LAST`를 쓴다(MySQL·SQL Server엔 없어 `CASE`로 정렬).\n- **GROUP BY에 없는 컬럼을 SELECT.** PostgreSQL·Oracle·SQL Server는 오류다. MySQL은 설정에 따라 아무 값이나 하나 골라 보여 준다. 오류가 나는 쪽이 맞다.\n- **정수 나눗셈.** PostgreSQL·SQL Server에서 `5 / 2`는 `2`다. 소수가 필요하면 `5 / 2.0`이나 `CAST`를 쓴다. Oracle·MySQL은 `2.5`다.\n- **ORDER BY 없는 결과의 순서는 어느 DB에서도 보장되지 않는다.** DB를 바꾸면 순서가 달라진다."
          }
        ]
      }
    ],
    "trackId": "sql",
    "section": "다른 DB에서는"
  },
  {
    "id": "knowledge-notes-typescript-maybe",
    "title": "중첩 Maybe 타입 다루기",
    "fileName": "typescript-maybe.yaml",
    "sourcePath": "assets/raw/knowledge/notes/typescript-maybe.yaml",
    "parts": [
      {
        "id": "knowledge-notes-typescript-maybe__중첩-maybe-타입-다루기",
        "title": "중첩 Maybe 타입 다루기",
        "blocks": [
          {
            "type": "prose",
            "text": "`Maybe<T>`는 \"**T이거나, 없거나**\"라는 뜻이다. 상자를 열었는데 비어 있을 수도 있다는 표시다.\n직접 만들기보다 **GraphQL 코드 생성기가 만든 타입**에서 자주 만난다. 서버가 `null`을 줄 수 있는 필드마다 `Maybe`가 붙는다.\n`Maybe<Maybe<string[]>>`처럼 겹쳐도 겁낼 것 없다. 겹친 `Maybe`는 한 겹과 같다. \"없음\"을 한 번만 처리하면 된다.\n\nTypeScript로 표현하면:"
          },
          {
            "type": "pre",
            "text": "type Maybe<T> = T | null | undefined;\ntype Data = Maybe<Maybe<string[]>>;"
          },
          {
            "type": "mermaid",
            "code": "flowchart LR\n  D[\"data: Maybe#lt;Maybe#lt;string[]#gt;#gt;\"] --> Q1{null 또는<br/>undefined?}\n  Q1 -- 예 --> F[\"?? 기본값<br/>[] 또는 'default'\"]\n  Q1 -- 아니오 --> A[\"string[] 확정\"]\n  A --> Q2{\"[0]이 있나?\"}\n  Q2 -- 없음 --> F\n  Q2 -- 있음 --> V[string 값]"
          },
          {
            "type": "prose",
            "text": "접근할 때는 옵셔널 체이닝[optional chaining]과 널 병합[nullish coalescing]으로\n없음을 처리한다:"
          },
          {
            "type": "pre",
            "text": "const list = data ?? [];                // 없으면 빈 배열\nconst first = data?.[0] ?? 'default';   // data가 없거나 첫 값이 없으면 'default'"
          }
        ]
      },
      {
        "id": "knowledge-notes-typescript-maybe__배열-안의-값도-없을-수-있을-때",
        "title": "배열 안의 값도 없을 수 있을 때",
        "blocks": [
          {
            "type": "prose",
            "text": "실제로 더 자주 만나는 모양은 **배열 안쪽**에 `Maybe`가 있는 것이다."
          },
          {
            "type": "pre",
            "text": "type Rows = Maybe<Array<Maybe<string>>>;   // 배열도, 그 안의 값도 없을 수 있다\nconst rows: Rows = ['kim', null, 'lee'];\n\nconst names = (rows ?? []).filter((v): v is string => v != null);\n// ['kim', 'lee'] — 타입도 string[]이 된다"
          },
          {
            "type": "prose",
            "text": "`v != null`은 `null`과 `undefined`를 함께 거른다. `v is string`은 \"통과한 값은 string\"이라고 TypeScript에 알려 주는 표시다."
          }
        ]
      },
      {
        "id": "knowledge-notes-typescript-maybe__와-는-다르다",
        "title": "??와 ||는 다르다",
        "blocks": [
          {
            "type": "table",
            "headers": [
              "값",
              "`값 ?? '기본'`",
              "`값 || '기본'`"
            ],
            "rows": [
              [
                "`null`, `undefined`",
                "`'기본'`",
                "`'기본'`"
              ],
              [
                "`0`",
                "`0`",
                "`'기본'`"
              ],
              [
                "`''` (빈 글자)",
                "`''`",
                "`'기본'`"
              ],
              [
                "`false`",
                "`false`",
                "`'기본'`"
              ]
            ]
          },
          {
            "type": "prose",
            "text": "수량 `0`이나 빈 글자도 올바른 값이면 `??`를 쓴다. `||`를 쓰면 0개가 기본값으로 바뀌는 버그가 난다."
          }
        ]
      },
      {
        "id": "knowledge-notes-typescript-maybe__자주-하는-실수",
        "title": "자주 하는 실수",
        "blocks": [
          {
            "type": "prose",
            "text": "- `data!`로 \"없을 리 없다\"고 우긴다 → 타입 오류만 사라지고, 실제로 없으면 실행 중에 멈춘다.\n- `data?.length > 0`으로 비교한다 → `undefined`와 숫자를 비교한다는 타입 오류가 난다. `(data?.length ?? 0) > 0`으로 쓴다."
          }
        ]
      }
    ],
    "trackId": "javascript",
    "section": "TypeScript"
  }
] as PlacedNoteLesson[];
