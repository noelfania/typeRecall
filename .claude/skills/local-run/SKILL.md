---
name: local-run
description: >-
  Type Recall 개발 서버를 로컬에서 켜고 VS Code 내장 브라우저(Integrated Browser) 탭으로 연다.
  "로컬에서 띄워줘", "웹서비스 기동", "서버 켜줘", "화면 열어줘", "내장 브라우저로 보여줘"라고 하거나
  변경 결과를 사용자가 직접 보려 할 때 쓴다.
---

# 로컬 기동 → VS Code 내장 브라우저

주소는 `http://127.0.0.1:4000/`이다. 모든 명령은 프로젝트 루트에서 실행한다.

## 1. 이미 켜져 있는지 확인

```bash
curl -s -m 3 http://127.0.0.1:4000/ | grep -o '/@vite/client'
```

- `/@vite/client`가 나오면 개발 서버가 켜져 있다. 3단계로 간다.
- 안 나오면 `netstat -ano | grep ':4000 .*LISTEN'`으로 포트를 쓰는 프로그램이 있는지 본다.
  있으면 preview 서버나 다른 프로그램이다. 임의로 끄지 말고 사용자에게 알린다.

## 2. 개발 서버 켜기

Bash 도구의 `run_in_background: true`로 켠다. raw 검증과 레슨 생성이 먼저 돈다.

```bash
npm run dev
```

뜰 때까지 기다린다.

```bash
timeout 60 bash -c 'until curl -s -m 2 http://127.0.0.1:4000/ | grep -q /@vite/client; do sleep 1; done' && echo READY
```

`READY`가 안 나오면 서버 출력에서 원인을 찾는다. 뜨기 전에는 브라우저를 열지 않는다.

## 3. 내장 브라우저로 열기

`.vscode/settings.json`에 아래 연결이 있어야 한다. `.vscode/`는 Git에 올라가지 않으므로 없으면 추가한다.
다른 설정이 있으면 지우지 말고 이 항목만 합친다.

```json
{
  "workbench.editorAssociations": {
    "**/open-local*.html": "workbench.editor.browser"
  }
}
```

```bash
bash .claude/skills/local-run/open.sh
```

`code`에는 웹 주소를 내장 브라우저로 여는 옵션이 없다. 그래서 `open.sh`가 주소로 넘겨 주는 HTML을 `.vscode/`에 만들어 연다.
실행할 때마다 새 탭이 열린다. 이미 열린 탭이 있고 사용자가 보고 있으면 다시 열지 않는다.

## 4. 열렸는지 확인

```bash
code --status 2>/dev/null | grep 'window \['
```

이 프로젝트 창 제목에 `127.0.0.1:4000`이 보이면 열린 것이다. 다른 탭이 앞에 있으면 보이지 않을 수 있다.
HTML 코드가 편집기로 열렸다면 3단계의 설정이 빠진 것이다.

## 마무리

- 주소와 함께 서버가 켜져 있다고 알린다. 사용자가 보는 중이므로 서버는 끄지 않는다.
- 끄라고 하면 이 세션에서 켠 백그라운드 작업만 끈다.
- `assets/raw`를 고쳤으면 `npm run validate:raw`와 `npm run generate:lessons`를 돌려야 화면에 반영된다.
