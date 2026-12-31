import type { LanguageTrack } from '../data/languageLessonTypes';

export const languageTracks: LanguageTrack[] = [
  {
    "id": "bash-shell",
    "label": "Bash / Shell",
    "folderName": "bash-shell",
    "lessons": [
      {
        "id": "language-bash-shell-p01",
        "title": "파일 탐색 검색",
        "fileName": "P01.파일-탐색-검색.yaml",
        "sourcePath": "assets/raw/syntax/bash-shell/P01.파일-탐색-검색.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-bash-shell-p01-part-1",
            "title": "현재 경로[pwd]",
            "content": "pwd",
            "displayContent": "# 현재 경로[pwd]\npwd # 지금 있는 폴더의 전체 경로"
          },
          {
            "id": "language-bash-shell-p01-part-2",
            "title": "목록[ls]",
            "content": "ls\nls -al",
            "displayContent": "# 목록[ls]\nls # 현재 폴더의 파일 목록\nls -al # -a 숨김 파일 포함, -l 권한·크기까지 자세히"
          },
          {
            "id": "language-bash-shell-p01-part-3",
            "title": "이동[cd]",
            "content": "cd ~/project\ncd -\ncd ..",
            "displayContent": "# 이동[cd]\ncd ~/project # ~ = 내 홈 폴더\ncd - # 직전 위치로 돌아감\ncd .. # 상위 폴더로 이동"
          },
          {
            "id": "language-bash-shell-p01-part-4",
            "title": "만들기[mkdir touch]",
            "content": "mkdir logs\nmkdir -p app/cache/images\ntouch app.log",
            "displayContent": "# 만들기[mkdir touch]\nmkdir logs # 폴더 만들기\nmkdir -p app/cache/images # -p 중간 폴더까지 만들고, 이미 있어도 오류 없음\ntouch app.log # 빈 파일 생성. 있으면 수정 시각만 갱신"
          },
          {
            "id": "language-bash-shell-p01-part-5",
            "title": "복사·이동·삭제[cp mv rm]",
            "content": "cp -r src/ dest/\nmv file.txt docs/\nrm -rf folder/",
            "displayContent": "# 복사·이동·삭제[cp mv rm]\ncp -r src/ dest/ # -r 폴더를 통째로 복사[recursive]\nmv file.txt docs/ # docs 폴더로 이동 (이름 바꾸기에도 사용)\nrm -rf folder/ # 확인 없이 영구 삭제. 경로를 꼭 다시 확인"
          },
          {
            "id": "language-bash-shell-p01-part-13",
            "title": "바로가기 링크[ln -s]",
            "content": "ln -s /srv/app/releases/v2 /srv/app/current\nln -sfn /srv/app/releases/v3 /srv/app/current\nls -l /srv/app/current",
            "displayContent": "# 바로가기 링크[ln -s]\nln -s /srv/app/releases/v2 /srv/app/current # 원본, 링크 순서\nln -sfn /srv/app/releases/v3 /srv/app/current # -f 덮어쓰기, -n 폴더 링크 자체를 교체. 배포 버전을 바꿀 때\nls -l /srv/app/current # -> 뒤가 실제 위치"
          },
          {
            "id": "language-bash-shell-p01-part-6",
            "title": "내용 보기[cat head tail]",
            "content": "cat app.log\nhead -n 20 app.log\ntail -n 50 app.log\ntail -f app.log",
            "displayContent": "# 내용 보기[cat head tail]\ncat app.log # 파일 전체 출력\nhead -n 20 app.log # 앞에서 20줄\ntail -n 50 app.log # 끝에서 50줄\ntail -f app.log # -f 새 로그를 계속 따라가며 출력. Ctrl+C로 종료"
          },
          {
            "id": "language-bash-shell-p01-part-7",
            "title": "검색[grep]",
            "content": "grep \"keyword\" file.txt\ngrep -rn \"keyword\" src",
            "displayContent": "# 검색[grep]\ngrep \"keyword\" file.txt # keyword가 들어간 줄만 출력\ngrep -rn \"keyword\" src # -r 하위 폴더까지, -n 줄 번호 표시",
            "io": {
              "input": {
                "label": "file.txt",
                "text": "apple pie\nkeyword: banana\ncherry tart\nthe keyword is here"
              },
              "steps": [
                {
                  "cmd": "grep \"keyword\" file.txt",
                  "text": "keyword: banana\nthe keyword is here"
                }
              ]
            }
          },
          {
            "id": "language-bash-shell-p01-part-11",
            "title": "검색 옵션[grep -i -v -E]",
            "content": "grep -i \"error\" app.log\ngrep -v \"DEBUG\" app.log\ngrep -E \"ERROR|WARN\" app.log\ngrep -C 3 \"ERROR\" app.log",
            "displayContent": "# 검색 옵션[grep -i -v -E]\ngrep -i \"error\" app.log # -i 대소문자 무시\ngrep -v \"DEBUG\" app.log # -v 이 글자가 없는 줄만\ngrep -E \"ERROR|WARN\" app.log # -E 여러 패턴 중 하나\ngrep -C 3 \"ERROR\" app.log # -C 3 앞뒤 3줄도 함께"
          },
          {
            "id": "language-bash-shell-p01-part-8",
            "title": "파일 찾기[find]",
            "content": "find . -name \"*.sh\"\nfind . -type d -name \"node_modules\"",
            "displayContent": "# 파일 찾기[find]\nfind . -name \"*.sh\" # .은 현재 폴더부터, 따옴표로 *를 셸 확장에서 보호\nfind . -type d -name \"node_modules\" # -type d 폴더만 찾음"
          },
          {
            "id": "language-bash-shell-p01-part-9",
            "title": "리다이렉션[> >>]",
            "content": "echo \"first\" > app.log\necho \"log\" >> app.log",
            "displayContent": "# 리다이렉션[> >>]\n# > 덮어쓰기, >> 이어쓰기\necho \"first\" > app.log\necho \"log\" >> app.log # >> = 끝에 추가 (> 는 덮어씀)"
          },
          {
            "id": "language-bash-shell-p01-part-12",
            "title": "오류까지 파일로[2>&1]",
            "content": "npm run build > build.log 2>&1\nnpm run build 2>&1 | tee build.log\ncommand -v docker > /dev/null 2>&1",
            "displayContent": "# 오류까지 파일로[2>&1]\nnpm run build > build.log 2>&1 # 1 정상 출력, 2 오류. 오류도 정상 출력과 같은 곳으로. 순서를 바꾸면 안 됨\nnpm run build 2>&1 | tee build.log # 화면에도 보면서 파일에도 저장\ncommand -v docker > /dev/null 2>&1 # 출력을 모두 버리고 성공 여부만 볼 때"
          },
          {
            "id": "language-bash-shell-p01-part-10",
            "title": "파이프[|]",
            "content": "ls -al | grep \".sh\"\nps aux | grep nginx",
            "displayContent": "# 파이프[|]\nls -al | grep \".sh\" # | 앞 명령의 출력을 뒤 명령의 입력으로 넘김\nps aux | grep nginx # 전체 프로세스 → nginx가 있는 줄만",
            "io": {
              "input": {
                "label": "$ ls -al",
                "text": "drwxr-xr-x  5 kim staff  160 Mar 18 09:00 .\n-rw-r--r--  1 kim staff  220 Mar 18 09:00 README.md\n-rwxr-xr-x  1 kim staff  512 Mar 18 09:01 deploy.sh\n-rw-r--r--  1 kim staff 1024 Mar 18 09:02 notes.txt\n-rwxr-xr-x  1 kim staff  256 Mar 18 09:03 build.sh"
              },
              "steps": [
                {
                  "cmd": "grep \".sh\"",
                  "text": "-rwxr-xr-x  1 kim staff  512 Mar 18 09:01 deploy.sh\n-rwxr-xr-x  1 kim staff  256 Mar 18 09:03 build.sh",
                  "note": "| 앞 명령의 출력이 grep의 입력이 된다"
                }
              ]
            }
          }
        ]
      },
      {
        "id": "language-bash-shell-p02",
        "title": "권한 프로세스 네트워크",
        "fileName": "P02.권한-프로세스-네트워크.yaml",
        "sourcePath": "assets/raw/syntax/bash-shell/P02.권한-프로세스-네트워크.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-bash-shell-p02-part-1",
            "title": "권한[chmod]",
            "content": "chmod +x script.sh\nchmod 755 script.sh",
            "displayContent": "# 권한[chmod]\nchmod +x script.sh # 실행 권한[execute] 추가\nchmod 755 script.sh # 소유자 rwx, 그룹·기타 r-x (r=4, w=2, x=1)"
          },
          {
            "id": "language-bash-shell-p02-part-2",
            "title": "소유권[chown]",
            "content": "chown user:group file.txt\nsudo chown -R www-data:www-data /var/www/app",
            "displayContent": "# 소유권[chown]\nchown user:group file.txt # 소유자:그룹 변경 (보통 sudo 필요)\nsudo chown -R www-data:www-data /var/www/app # -R 하위 파일까지 모두 변경"
          },
          {
            "id": "language-bash-shell-p02-part-3",
            "title": "프로세스[ps kill]",
            "content": "ps aux | grep nginx\nkill 12345\nkill -9 12345",
            "displayContent": "# 프로세스[ps kill]\nps aux | grep nginx # 실행 중인 전체 프로세스 목록에서 찾기\nkill 12345 # 정상 종료 요청\nkill -9 12345 # 강제 종료. 정리 작업 없이 끝나므로 마지막 수단",
            "io": {
              "input": {
                "label": "$ ps aux",
                "text": "USER   PID  COMMAND\nroot   812  nginx: master process\nwww    813  nginx: worker process\nkim    901  node server.js\nkim   1207  grep nginx"
              },
              "steps": [
                {
                  "cmd": "grep nginx",
                  "text": "root   812  nginx: master process\nwww    813  nginx: worker process\nkim   1207  grep nginx",
                  "note": "마지막 줄은 grep 자기 자신이다. 프로세스 번호(PID)는 812·813만 보면 된다"
                }
              ]
            }
          },
          {
            "id": "language-bash-shell-p02-part-4",
            "title": "백그라운드[jobs fg bg]",
            "content": "sleep 60 &\njobs\nfg %1\nbg %1",
            "displayContent": "# 백그라운드[jobs fg bg]\nsleep 60 & # &를 붙이면 백그라운드 실행\njobs # 이 터미널의 백그라운드 작업 목록\nfg %1 # 1번 작업을 앞으로 가져옴\nbg %1 # 멈춘 1번 작업을 백그라운드에서 재개"
          },
          {
            "id": "language-bash-shell-p02-part-11",
            "title": "접속을 끊어도 계속 실행[nohup]",
            "content": "nohup ./server.sh > server.log 2>&1 &\ntail -f server.log",
            "displayContent": "# 접속을 끊어도 계속 실행[nohup]\nnohup ./server.sh > server.log 2>&1 & # 로그아웃해도 유지, 출력은 파일로, & 뒤에서 실행\ntail -f server.log # 잘 떴는지 로그로 확인"
          },
          {
            "id": "language-bash-shell-p02-part-5",
            "title": "네트워크[curl ping]",
            "content": "ping -c 3 example.com\ncurl -I https://example.com\ncurl -s https://example.com/api/health",
            "displayContent": "# 네트워크[curl ping]\nping -c 3 example.com # -c 3 세 번만 보내고 끝냄\ncurl -I https://example.com # -I 본문 없이 응답 헤더만\ncurl -s https://example.com/api/health # -s 진행 표시 없이 조용히"
          },
          {
            "id": "language-bash-shell-p02-part-12",
            "title": "API 호출[curl POST]",
            "content": "curl -X POST https://example.com/api/users -H \"Content-Type: application/json\" -d '{\"name\":\"kim\"}'\ncurl -H \"Authorization: Bearer $TOKEN\" https://example.com/api/me\ncurl -sS -o /dev/null -w \"%{http_code}\" https://example.com",
            "displayContent": "# API 호출[curl POST]\ncurl -X POST https://example.com/api/users -H \"Content-Type: application/json\" -d '{\"name\":\"kim\"}' # -H 헤더, -d 본문. JSON은 작은따옴표로 감쌈\ncurl -H \"Authorization: Bearer $TOKEN\" https://example.com/api/me # 변수를 쓰려면 큰따옴표\ncurl -sS -o /dev/null -w \"%{http_code}\" https://example.com # 본문은 버리고 상태 코드만 출력"
          },
          {
            "id": "language-bash-shell-p02-part-6",
            "title": "포트 확인[ss]",
            "content": "ss -tulpn\nss -tulpn | grep 80",
            "displayContent": "# 포트 확인[ss]\n# netstat 대신 ss를 자주 쓴다\nss -tulpn\nss -tulpn | grep 80 # 열린 포트 목록 → 80 포함 줄",
            "io": {
              "input": {
                "label": "$ ss -tulpn",
                "text": "Netid State  Local:Port      Process\ntcp   LISTEN 0.0.0.0:22      users:((\"sshd\",pid=600))\ntcp   LISTEN 0.0.0.0:80      users:((\"nginx\",pid=812))\ntcp   LISTEN 127.0.0.1:8080  users:((\"java\",pid=930))\ntcp   LISTEN 127.0.0.1:5432  users:((\"postgres\",pid=700))"
              },
              "steps": [
                {
                  "cmd": "grep 80",
                  "text": "tcp   LISTEN 0.0.0.0:80      users:((\"nginx\",pid=812))\ntcp   LISTEN 127.0.0.1:8080  users:((\"java\",pid=930))",
                  "note": "8080도 걸린다 — 80번만 보려면 grep \":80 \""
                }
              ]
            }
          },
          {
            "id": "language-bash-shell-p02-part-13",
            "title": "서비스 관리와 로그[systemctl / journalctl]",
            "content": "sudo systemctl restart nginx\nsystemctl status nginx\nsudo systemctl enable --now nginx\njournalctl -u nginx -f",
            "displayContent": "# 서비스 관리와 로그[systemctl / journalctl]\nsudo systemctl restart nginx # 설정을 바꾼 뒤 재시작\nsystemctl status nginx # 실행 상태와 최근 로그\nsudo systemctl enable --now nginx # 부팅 때 자동 시작 + 지금 바로 시작\njournalctl -u nginx -f # -u 이 서비스 로그만, -f 계속 따라보기"
          },
          {
            "id": "language-bash-shell-p02-part-14",
            "title": "정해진 시각에 실행[crontab]",
            "content": "crontab -l\ncrontab -e\n0 3 * * * /srv/app/backup.sh >> /var/log/backup.log 2>&1",
            "displayContent": "# 정해진 시각에 실행[crontab]\ncrontab -l # 등록된 작업 보기\ncrontab -e # 편집기로 열어 아래 같은 줄을 추가\n0 3 * * * /srv/app/backup.sh >> /var/log/backup.log 2>&1 # 분 시 일 월 요일 → 매일 03:00. PATH가 짧으니 절대 경로로"
          },
          {
            "id": "language-bash-shell-p02-part-7",
            "title": "압축[tar]",
            "content": "tar -czvf archive.tar.gz folder/\ntar -xzvf archive.tar.gz",
            "displayContent": "# 압축[tar]\ntar -czvf archive.tar.gz folder/ # c 묶기, z gzip 압축, v 목록 출력, f 파일 이름\ntar -xzvf archive.tar.gz # x 풀기. 나머지 옵션은 같다"
          },
          {
            "id": "language-bash-shell-p02-part-8",
            "title": "zip[unzip]",
            "content": "unzip archive.zip\nunzip -l archive.zip",
            "displayContent": "# zip[unzip]\nunzip archive.zip # 현재 폴더에 압축 해제\nunzip -l archive.zip # -l 풀지 않고 내용 목록만"
          },
          {
            "id": "language-bash-shell-p02-part-9",
            "title": "환경 변수[export]",
            "content": "echo $PATH\nexport JAVA_HOME=/usr/lib/jvm/java-17\nexport PATH=\"$JAVA_HOME/bin:$PATH\"",
            "displayContent": "# 환경 변수[export]\necho $PATH # 명령을 찾는 폴더 목록 (: 구분)\nexport JAVA_HOME=/usr/lib/jvm/java-17 # export 자식 프로세스에도 전달. 터미널을 닫으면 사라짐\nexport PATH=\"$JAVA_HOME/bin:$PATH\" # 기존 PATH 앞에 추가해 먼저 찾게 함"
          },
          {
            "id": "language-bash-shell-p02-part-10",
            "title": "히스토리[history]",
            "content": "history\nhistory | grep curl\n!!",
            "displayContent": "# 히스토리[history]\n# Ctrl+R = 이전 명령 검색, Ctrl+C = 중단\nhistory\nhistory | grep curl # 예전에 친 curl 명령 찾기\n!! # 직전 명령 다시 실행",
            "io": {
              "input": {
                "label": "$ history",
                "text": "  101  git status\n  102  curl -I https://example.com\n  103  ls -al\n  104  curl -s https://example.com/api/health\n  105  history"
              },
              "steps": [
                {
                  "cmd": "grep curl",
                  "text": "  102  curl -I https://example.com\n  104  curl -s https://example.com/api/health",
                  "note": "!102 = 102번 명령 다시 실행"
                }
              ]
            }
          }
        ]
      },
      {
        "id": "language-bash-shell-p03",
        "title": "스크립트 실무조합",
        "fileName": "P03.스크립트-실무조합.yaml",
        "sourcePath": "assets/raw/syntax/bash-shell/P03.스크립트-실무조합.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-bash-shell-p03-part-1",
            "title": "스크립트 시작[shebang]",
            "content": "set -euo pipefail\necho \"start\"",
            "displayContent": "# 스크립트 시작[shebang]\n# 파일 첫 줄에 #!/bin/bash 를 둔다 (주석이 아니라 인터프리터 지정)\nset -euo pipefail\necho \"start\" # 스크립트 첫 동작"
          },
          {
            "id": "language-bash-shell-p03-part-2",
            "title": "변수[variable]",
            "content": "NAME=\"kim\"\necho \"hello $NAME\"\necho \"home=$HOME\"",
            "displayContent": "# 변수[variable]\nNAME=\"kim\" # = 양옆에 공백을 넣으면 오류\necho \"hello $NAME\" # 결과: hello kim\necho \"home=$HOME\" # 큰따옴표 안의 $변수는 값으로 바뀜"
          },
          {
            "id": "language-bash-shell-p03-part-11",
            "title": "인자와 종료 코드[$1 / $?]",
            "content": "TARGET=\"${1:-staging}\"\necho \"count=$# all=$@\"\n./deploy.sh \"$TARGET\"\necho $?",
            "displayContent": "# 인자와 종료 코드[$1 / $?]\nTARGET=\"${1:-staging}\" # 첫 번째 인자. 없으면 staging\necho \"count=$# all=$@\" # $# 인자 개수, $@ 인자 전부\n./deploy.sh \"$TARGET\" # 공백이 들어가도 깨지지 않게 따옴표\necho $? # 바로 앞 명령의 결과. 0 성공, 나머지 실패"
          },
          {
            "id": "language-bash-shell-p03-part-12",
            "title": "명령 결과를 변수에[command substitution]",
            "content": "TODAY=$(date +%Y-%m-%d)\nCOMMIT=$(git rev-parse --short HEAD)\ntar -czf \"backup-$TODAY-$COMMIT.tar.gz\" data/",
            "displayContent": "# 명령 결과를 변수에[command substitution]\nTODAY=$(date +%Y-%m-%d) # $( ) 안을 실행한 출력이 값이 됨\nCOMMIT=$(git rev-parse --short HEAD) # 현재 커밋의 짧은 해시\ntar -czf \"backup-$TODAY-$COMMIT.tar.gz\" data/ # 파일 이름에 사용"
          },
          {
            "id": "language-bash-shell-p03-part-3",
            "title": "조건문[if]",
            "content": "if [ -f app.log ]; then\n  echo \"log exists\"\nelse\n  echo \"no log\"\nfi",
            "displayContent": "# 조건문[if]\nif [ -f app.log ]; then # -f 파일이 있으면 참. [ ] 안쪽 공백은 필수\n  echo \"log exists\" # 조건이 참일 때\nelse # 아니면\n  echo \"no log\" # 조건이 거짓일 때\nfi"
          },
          {
            "id": "language-bash-shell-p03-part-4",
            "title": "반복문[for]",
            "content": "for f in *.txt; do\n  echo \"File: $f\"\ndone",
            "displayContent": "# 반복문[for]\nfor f in *.txt; do # *.txt가 파일 목록으로 펼쳐짐\n  echo \"File: $f\" # 변수는 따옴표로 감싸 공백이 든 이름도 안전하게\ndone"
          },
          {
            "id": "language-bash-shell-p03-part-5",
            "title": "성공·실패 연결[&& ||]",
            "content": "mkdir -p temp_dir && echo \"created\"\nls not_found.txt || echo \"fallback\"",
            "displayContent": "# 성공·실패 연결[&& ||]\nmkdir -p temp_dir && echo \"created\" # && = 앞이 성공하면 뒤 실행\nls not_found.txt || echo \"fallback\" # || = 앞이 실패하면 뒤 실행"
          },
          {
            "id": "language-bash-shell-p03-part-6",
            "title": "실행 권한 후 실행[chmod +x]",
            "content": "chmod +x deploy.sh\n./deploy.sh",
            "displayContent": "# 실행 권한 후 실행[chmod +x]\nchmod +x deploy.sh # 실행 권한 추가 → ./deploy.sh 가능\n./deploy.sh # ./ 현재 폴더의 파일을 지정. 없으면 PATH에서만 찾음"
          },
          {
            "id": "language-bash-shell-p03-part-7",
            "title": "로그 찾기 조합[find + grep]",
            "content": "find . -name \"*.log\" | xargs grep \"ERROR\"\ngrep -rn \"ERROR\" /var/log/app",
            "displayContent": "# 로그 찾기 조합[find + grep]\nfind . -name \"*.log\" | xargs grep \"ERROR\" # xargs 앞 출력을 뒤 명령의 인자로 넘김\ngrep -rn \"ERROR\" /var/log/app # -r 하위 폴더까지, -n 줄 번호 표시"
          },
          {
            "id": "language-bash-shell-p03-part-8",
            "title": "wget 다운로드",
            "content": "wget https://example.com/file.tar.gz\nwget -O out.tar.gz https://example.com/file.tar.gz",
            "displayContent": "# wget 다운로드\nwget https://example.com/file.tar.gz # URL의 파일을 현재 폴더에 저장\nwget -O out.tar.gz https://example.com/file.tar.gz # -O 저장할 파일 이름 지정"
          },
          {
            "id": "language-bash-shell-p03-part-9",
            "title": "디스크·용량[df du]",
            "content": "df -h\ndu -sh *",
            "displayContent": "# 디스크·용량[df du]\ndf -h # 디스크 전체 사용량. -h 읽기 쉬운 단위\ndu -sh * # -s 항목별 합계. 큰 폴더 찾을 때"
          },
          {
            "id": "language-bash-shell-p03-part-10",
            "title": "배포 전 점검 루틴[check]",
            "content": "pwd\ngit status\ncurl -I https://example.com\nss -tulpn | grep 3000",
            "displayContent": "# 배포 전 점검 루틴[check]\npwd # 어디서 실행 중인지\ngit status # 작업 트리 상태\ncurl -I https://example.com # -I = 응답 헤더만\nss -tulpn | grep 3000 # 포트를 쓰는 프로세스 확인. 3000번 점유 여부"
          }
        ]
      },
      {
        "id": "language-bash-shell-p04",
        "title": "원격 텍스트처리",
        "fileName": "P04.원격-텍스트처리.yaml",
        "sourcePath": "assets/raw/syntax/bash-shell/P04.원격-텍스트처리.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-bash-shell-p04-part-1",
            "title": "원격 접속[ssh]",
            "content": "ssh user@server.example.com\nssh -i ~/.ssh/deploy_key user@server.example.com",
            "displayContent": "# 원격 접속[ssh]\nssh user@server.example.com # 계정@서버 로 원격 접속\nssh -i ~/.ssh/deploy_key user@server.example.com # -i 접속에 쓸 개인 키 파일 지정"
          },
          {
            "id": "language-bash-shell-p04-part-2",
            "title": "원격 복사[scp]",
            "content": "scp ./app.tar.gz user@server.example.com:/srv/app/\nscp user@server.example.com:/var/log/app.log ./",
            "displayContent": "# 원격 복사[scp]\nscp ./app.tar.gz user@server.example.com:/srv/app/ # 로컬 → 서버 복사\nscp user@server.example.com:/var/log/app.log ./ # 서버 → 로컬 복사. 순서는 항상 출발지 도착지"
          },
          {
            "id": "language-bash-shell-p04-part-3",
            "title": "문자열 치환[sed]",
            "content": "sed -i 's/localhost/example.com/g' config.txt",
            "displayContent": "# 문자열 치환[sed]\nsed -i 's/localhost/example.com/g' config.txt # -i 파일을 직접 수정, s/찾기/바꾸기/g 줄 안의 모두 치환",
            "io": {
              "input": {
                "label": "config.txt",
                "text": "host=localhost\ndb_url=postgres://localhost:5432/app\ncors=http://localhost:3000,http://localhost:5173"
              },
              "steps": [
                {
                  "cmd": "sed -i 's/localhost/example.com/g' config.txt",
                  "text": "host=example.com\ndb_url=postgres://example.com:5432/app\ncors=http://example.com:3000,http://example.com:5173",
                  "note": "-i라서 화면에 찍는 대신 config.txt 자체가 이렇게 바뀐다. g가 없으면 줄마다 첫 번째만 바뀐다"
                }
              ]
            }
          },
          {
            "id": "language-bash-shell-p04-part-4",
            "title": "정렬·개수 세기[sort / wc]",
            "content": "sort access.log | uniq -c | sort -rn | head -n 10\nwc -l access.log",
            "displayContent": "# 정렬·개수 세기[sort / wc]\nsort access.log | uniq -c | sort -rn | head -n 10 # uniq -c는 붙어 있는 중복만 세므로 먼저 정렬. 많이 나온 순 10개\nwc -l access.log # -l 줄 수",
            "io": {
              "input": {
                "label": "access.log",
                "text": "/login\n/home\n/login\n/api/users\n/home\n/login\n/about"
              },
              "steps": [
                {
                  "cmd": "sort",
                  "text": "/about\n/api/users\n/home\n/home\n/login\n/login\n/login",
                  "note": "같은 줄끼리 붙여 놓는다"
                },
                {
                  "cmd": "uniq -c",
                  "text": "      1 /about\n      1 /api/users\n      2 /home\n      3 /login",
                  "note": "붙어 있는 같은 줄을 하나로 줄이고 개수를 앞에 붙인다"
                },
                {
                  "cmd": "sort -rn",
                  "text": "      3 /login\n      2 /home\n      1 /api/users\n      1 /about",
                  "note": "-n 숫자로, -r 큰 순서로"
                },
                {
                  "cmd": "head -n 10",
                  "text": "      3 /login\n      2 /home\n      1 /api/users\n      1 /about",
                  "note": "많이 나온 순 상위 10줄 (여기선 4줄뿐)"
                }
              ]
            }
          },
          {
            "id": "language-bash-shell-p04-part-5",
            "title": "열 뽑기[awk]",
            "content": "awk '{print $1}' access.log\nawk -F',' '{print $2}' users.csv\nawk '$9 == 500 {print $7}' access.log",
            "displayContent": "# 열 뽑기[awk]\nawk '{print $1}' access.log # 공백으로 나눈 첫 번째 열\nawk -F',' '{print $2}' users.csv # -F 구분자를 쉼표로\nawk '$9 == 500 {print $7}' access.log # 9번째 열이 500인 줄의 7번째 열 → 오류가 난 주소"
          }
        ]
      }
    ]
  },
  {
    "id": "csharp-unity",
    "label": "C# for Unity",
    "folderName": "csharp-unity",
    "lessons": [
      {
        "id": "language-csharp-unity-p01",
        "title": "기본 패턴",
        "fileName": "P01.기본-패턴.yaml",
        "sourcePath": "assets/raw/syntax/csharp-unity/P01.기본-패턴.yaml",
        "language": "csharp",
        "parts": [
          {
            "id": "language-csharp-unity-p01-part-1",
            "title": "MonoBehaviour 골격[MonoBehaviour]",
            "content": "using UnityEngine;\n\npublic class Player : MonoBehaviour\n{\n    void Start()\n    {\n        Debug.Log(\"start\");\n    }\n\n    void Update()\n    {\n    }\n}",
            "displayContent": "// MonoBehaviour 골격[MonoBehaviour]\nusing UnityEngine;\n\npublic class Player : MonoBehaviour // MonoBehaviour 상속 → 게임 오브젝트에 붙이는 스크립트\n{\n    void Start() // 첫 프레임 직전 한 번 호출\n    {\n        Debug.Log(\"start\"); // 콘솔 창에 출력 (디버깅용)\n    }\n\n    void Update() // 매 프레임마다 호출 — 입력·이동 처리 자리\n    {\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p01-part-2",
            "title": "SerializeField[인스펙터 노출]",
            "content": "using UnityEngine;\n\npublic class Player : MonoBehaviour\n{\n    [SerializeField] private float moveSpeed = 5f;\n    [SerializeField] private int maxHp = 100;\n}",
            "displayContent": "// SerializeField[인스펙터 노출]\n// private이지만 인스펙터에서 값을 넣을 수 있다\nusing UnityEngine;\n\npublic class Player : MonoBehaviour // 인스펙터에서 값을 조절할 스크립트\n{\n    [SerializeField] private float moveSpeed = 5f; // 외부 코드는 못 건드리고 인스펙터만 수정 가능, 5f는 float 리터럴\n    [SerializeField] private int maxHp = 100; // 기본값 100, 프리팹마다 다르게 설정 가능\n}"
          },
          {
            "id": "language-csharp-unity-p01-part-3",
            "title": "Transform 이동[transform]",
            "content": "using UnityEngine;\n\npublic class Mover : MonoBehaviour\n{\n    [SerializeField] private float speed = 3f;\n\n    void Update()\n    {\n        transform.Translate(Vector3.forward * speed * Time.deltaTime);\n    }\n}",
            "displayContent": "// Transform 이동[transform]\nusing UnityEngine;\n\npublic class Mover : MonoBehaviour // 앞으로 계속 움직이는 컴포넌트\n{\n    [SerializeField] private float speed = 3f; // 초당 이동 거리 (인스펙터에서 조절)\n\n    void Update() // 매 프레임 조금씩 이동\n    {\n        transform.Translate(Vector3.forward * speed * Time.deltaTime); // 방향 × 속도 × 프레임 시간 → 프레임률과 무관하게 같은 속도\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p01-part-4",
            "title": "GetComponent[컴포넌트 가져오기]",
            "content": "using UnityEngine;\n\npublic class HealthUI : MonoBehaviour\n{\n    private Rigidbody rb;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody>();\n    }\n}",
            "displayContent": "// GetComponent[컴포넌트 가져오기]\nusing UnityEngine;\n\npublic class HealthUI : MonoBehaviour // 같은 오브젝트의 다른 컴포넌트를 쓰는 스크립트\n{\n    private Rigidbody rb; // 가져온 컴포넌트를 담아 둘 필드 (캐싱)\n\n    void Awake() // Start보다 먼저, 오브젝트 생성 직후 한 번 호출\n    {\n        rb = GetComponent<Rigidbody>(); // <타입>으로 찾을 컴포넌트 지정 — Update에서 매번 부르지 말 것\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p01-part-5",
            "title": "null 체크[null check]",
            "content": "using UnityEngine;\n\npublic class TargetFinder : MonoBehaviour\n{\n    [SerializeField] private Transform target;\n\n    void Update()\n    {\n        if (target == null)\n        {\n            return;\n        }\n\n        transform.LookAt(target);\n    }\n}",
            "displayContent": "// null 체크[null check]\nusing UnityEngine;\n\npublic class TargetFinder : MonoBehaviour // 타깃을 바라보는 스크립트\n{\n    [SerializeField] private Transform target; // 인스펙터에서 끌어다 넣는 대상 (비어 있을 수 있음)\n\n    void Update() // 매 프레임 타깃 확인\n    {\n        if (target == null) // 파괴됐거나 미지정이면 null — 먼저 막는다\n        {\n            return; // 이번 프레임 처리 중단 (에러 방지)\n        }\n\n        transform.LookAt(target); // 내 앞쪽(forward)을 타깃 쪽으로 회전\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p01-part-6",
            "title": "Input 입력[Input]",
            "content": "using UnityEngine;\n\npublic class PlayerInput : MonoBehaviour\n{\n    void Update()\n    {\n        float h = Input.GetAxis(\"Horizontal\");\n        float v = Input.GetAxis(\"Vertical\");\n        transform.Translate(new Vector3(h, 0f, v) * Time.deltaTime);\n    }\n}",
            "displayContent": "// Input 입력[Input]\nusing UnityEngine;\n\npublic class PlayerInput : MonoBehaviour // 키보드·패드 입력으로 움직이는 스크립트\n{\n    void Update() // 입력은 매 프레임 읽는다\n    {\n        float h = Input.GetAxis(\"Horizontal\"); // 좌우 입력 -1 ~ 1 (A/D, ←/→)\n        float v = Input.GetAxis(\"Vertical\"); // 앞뒤 입력 -1 ~ 1 (W/S, ↑/↓)\n        transform.Translate(new Vector3(h, 0f, v) * Time.deltaTime); // x=좌우, z=앞뒤로 이동, deltaTime으로 속도 보정\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p01-part-7",
            "title": "Instantiate / Destroy",
            "content": "using UnityEngine;\n\npublic class Spawner : MonoBehaviour\n{\n    [SerializeField] private GameObject bulletPrefab;\n\n    void Fire()\n    {\n        GameObject bullet = Instantiate(bulletPrefab, transform.position, transform.rotation);\n        Destroy(bullet, 2f);\n    }\n}",
            "displayContent": "// Instantiate / Destroy\nusing UnityEngine;\n\npublic class Spawner : MonoBehaviour // 총알을 만들고 지우는 스크립트\n{\n    [SerializeField] private GameObject bulletPrefab; // 복제할 원본 프리팹\n\n    void Fire() // 발사 시 호출할 메서드\n    {\n        GameObject bullet = Instantiate(bulletPrefab, transform.position, transform.rotation); // 프리팹 복제 → 내 위치·회전으로 생성\n        Destroy(bullet, 2f); // 2초 뒤 자동 삭제 (메모리 정리)\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p01-part-8",
            "title": "태그로 찾기[FindWithTag]",
            "content": "using UnityEngine;\n\npublic class EnemyAI : MonoBehaviour\n{\n    private Transform player;\n\n    void Start()\n    {\n        GameObject go = GameObject.FindWithTag(\"Player\");\n        if (go != null)\n        {\n            player = go.transform;\n        }\n    }\n}",
            "displayContent": "// 태그로 찾기[FindWithTag]\nusing UnityEngine;\n\npublic class EnemyAI : MonoBehaviour // 플레이어를 찾는 적 AI\n{\n    private Transform player; // 찾은 플레이어 위치 캐싱\n\n    void Start() // 검색은 비싸므로 시작할 때 한 번만\n    {\n        GameObject go = GameObject.FindWithTag(\"Player\"); // Tag가 Player인 오브젝트 하나 검색 (없으면 null)\n        if (go != null) // 못 찾은 경우 대비\n        {\n            player = go.transform; // 위치 정보(Transform)만 보관\n        }\n    }\n}"
          }
        ]
      },
      {
        "id": "language-csharp-unity-p02",
        "title": "실무 패턴",
        "fileName": "P02.실무-패턴.yaml",
        "sourcePath": "assets/raw/syntax/csharp-unity/P02.실무-패턴.yaml",
        "language": "csharp",
        "parts": [
          {
            "id": "language-csharp-unity-p02-part-1",
            "title": "OnTriggerEnter[트리거]",
            "content": "using UnityEngine;\n\npublic class Coin : MonoBehaviour\n{\n    void OnTriggerEnter(Collider other)\n    {\n        if (other.CompareTag(\"Player\"))\n        {\n            Destroy(gameObject);\n        }\n    }\n}",
            "displayContent": "// OnTriggerEnter[트리거]\nusing UnityEngine;\n\npublic class Coin : MonoBehaviour // 닿으면 사라지는 코인\n{\n    void OnTriggerEnter(Collider other) // Is Trigger 콜라이더에 무언가 들어오면 호출, other=들어온 쪽\n    {\n        if (other.CompareTag(\"Player\")) // 태그 비교 — == 문자열 비교보다 빠름\n        {\n            Destroy(gameObject); // 자기 자신(코인 오브젝트) 삭제\n        }\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p02-part-2",
            "title": "코루틴[IEnumerator]",
            "content": "using System.Collections;\nusing UnityEngine;\n\npublic class DamageFlash : MonoBehaviour\n{\n    IEnumerator Flash()\n    {\n        yield return new WaitForSeconds(0.2f);\n        Debug.Log(\"flash done\");\n    }\n\n    void Start()\n    {\n        StartCoroutine(Flash());\n    }\n}",
            "displayContent": "// 코루틴[IEnumerator]\nusing System.Collections;\nusing UnityEngine;\n\npublic class DamageFlash : MonoBehaviour // 잠깐 기다렸다 처리하는 예\n{\n    IEnumerator Flash() // 코루틴 — 여러 프레임에 걸쳐 실행되는 함수\n    {\n        yield return new WaitForSeconds(0.2f); // 0.2초 멈췄다가 다음 줄부터 이어서 실행\n        Debug.Log(\"flash done\"); // 0.2초 뒤에 출력\n    }\n\n    void Start() // 시작하자마자 코루틴 실행\n    {\n        StartCoroutine(Flash()); // 코루틴은 그냥 호출하면 안 되고 StartCoroutine으로 시작\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p02-part-3",
            "title": "List 사용[List]",
            "content": "using System.Collections.Generic;\nusing UnityEngine;\n\npublic class Inventory : MonoBehaviour\n{\n    private readonly List<string> items = new List<string>();\n\n    void AddItem(string name)\n    {\n        items.Add(name);\n        Debug.Log(items.Count);\n    }\n}",
            "displayContent": "// List 사용[List]\nusing System.Collections.Generic;\nusing UnityEngine;\n\npublic class Inventory : MonoBehaviour // 아이템 목록 관리\n{\n    private readonly List<string> items = new List<string>(); // 크기가 늘어나는 목록, readonly → 목록 교체만 금지(추가는 가능)\n\n    void AddItem(string name) // 아이템 하나 추가\n    {\n        items.Add(name); // 맨 뒤에 추가\n        Debug.Log(items.Count); // 현재 개수 (배열의 Length에 해당)\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p02-part-4",
            "title": "이벤트[Action]",
            "content": "using System;\nusing UnityEngine;\n\npublic class Health : MonoBehaviour\n{\n    public event Action<int> OnHpChanged;\n\n    private int hp = 100;\n\n    public void TakeDamage(int amount)\n    {\n        hp -= amount;\n        OnHpChanged?.Invoke(hp);\n    }\n}",
            "displayContent": "// 이벤트[Action]\nusing System;\nusing UnityEngine;\n\npublic class Health : MonoBehaviour // 체력이 바뀌면 다른 곳(UI 등)에 알리는 구조\n{\n    public event Action<int> OnHpChanged; // int 하나를 넘기는 이벤트 — 외부는 구독(+=)만 가능\n\n    private int hp = 100; // 현재 체력\n\n    public void TakeDamage(int amount) // 피해를 받는 공개 메서드\n    {\n        hp -= amount; // 체력 감소\n        OnHpChanged?.Invoke(hp); // 구독자가 있을 때만(?.) 새 체력으로 알림\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p02-part-5",
            "title": "싱글톤 최소[Instance]",
            "content": "using UnityEngine;\n\npublic class GameManager : MonoBehaviour\n{\n    public static GameManager Instance { get; private set; }\n\n    void Awake()\n    {\n        if (Instance != null)\n        {\n            Destroy(gameObject);\n            return;\n        }\n\n        Instance = this;\n    }\n}",
            "displayContent": "// 싱글톤 최소[Instance]\n// 남용하지 말고, 게임 매니저 정도에만\nusing UnityEngine;\n\npublic class GameManager : MonoBehaviour // 씬에 하나만 있는 관리자\n{\n    public static GameManager Instance { get; private set; } // 어디서나 GameManager.Instance로 접근, 쓰기는 이 클래스만\n\n    void Awake() // 가장 먼저 중복 여부를 검사\n    {\n        if (Instance != null) // 이미 다른 매니저가 있으면\n        {\n            Destroy(gameObject); // 새로 생긴 나를 지워 하나만 남긴다\n            return; // 아래 등록 코드 건너뜀\n        }\n\n        Instance = this; // 첫 번째 매니저로 등록\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p02-part-6",
            "title": "레이어 마스크[LayerMask]",
            "content": "using UnityEngine;\n\npublic class GroundCheck : MonoBehaviour\n{\n    [SerializeField] private LayerMask groundMask;\n    [SerializeField] private float distance = 1f;\n\n    bool IsGrounded()\n    {\n        return Physics.Raycast(transform.position, Vector3.down, distance, groundMask);\n    }\n}",
            "displayContent": "// 레이어 마스크[LayerMask]\nusing UnityEngine;\n\npublic class GroundCheck : MonoBehaviour // 발밑에 땅이 있는지 검사\n{\n    [SerializeField] private LayerMask groundMask; // 검사할 레이어만 체크 (Ground 등)\n    [SerializeField] private float distance = 1f; // 아래로 쏠 레이 길이\n\n    bool IsGrounded() // 땅에 닿았으면 true\n    {\n        return Physics.Raycast(transform.position, Vector3.down, distance, groundMask); // 내 위치에서 아래로 레이를 쏴 groundMask 레이어에 맞으면 true\n    }\n}"
          },
          {
            "id": "language-csharp-unity-p02-part-7",
            "title": "ScriptableObject[데이터]",
            "content": "using UnityEngine;\n\n[CreateAssetMenu(menuName = \"Game/EnemyData\")]\npublic class EnemyData : ScriptableObject\n{\n    public string enemyName;\n    public int maxHp = 50;\n    public float moveSpeed = 2f;\n}",
            "displayContent": "// ScriptableObject[데이터]\n// 밸런스·설정을 에셋으로 분리할 때\nusing UnityEngine;\n\n[CreateAssetMenu(menuName = \"Game/EnemyData\")] // 에셋 생성 메뉴에 Game/EnemyData 추가\npublic class EnemyData : ScriptableObject // 씬에 붙지 않는 데이터 전용 에셋\n{\n    public string enemyName; // 적 이름\n    public int maxHp = 50; // 적 종류마다 에셋 하나씩 만들어 값만 바꾼다\n    public float moveSpeed = 2f; // 이동 속도\n}"
          },
          {
            "id": "language-csharp-unity-p02-part-8",
            "title": "RequireComponent[의존 강제]",
            "content": "using UnityEngine;\n\n[RequireComponent(typeof(Rigidbody))]\npublic class Knockback : MonoBehaviour\n{\n    private Rigidbody rb;\n\n    void Awake()\n    {\n        rb = GetComponent<Rigidbody>();\n    }\n}",
            "displayContent": "// RequireComponent[의존 강제]\nusing UnityEngine;\n\n[RequireComponent(typeof(Rigidbody))] // 이 스크립트를 붙이면 Rigidbody도 자동 추가·삭제 불가\npublic class Knockback : MonoBehaviour // 물리로 밀려나는 스크립트\n{\n    private Rigidbody rb; // 물리 컴포넌트 캐싱\n\n    void Awake() // 생성 직후 한 번\n    {\n        rb = GetComponent<Rigidbody>(); // RequireComponent 덕분에 null 걱정 없음\n    }\n}"
          }
        ]
      }
    ]
  },
  {
    "id": "css",
    "label": "CSS",
    "folderName": "css",
    "lessons": [
      {
        "id": "language-css-p01",
        "title": "핵심 패턴",
        "fileName": "P01.핵심-패턴.yaml",
        "sourcePath": "assets/raw/syntax/css/P01.핵심-패턴.yaml",
        "language": "css",
        "parts": [
          {
            "id": "language-css-p01-part-1",
            "title": "박스 크기 기준[box-sizing] 통일",
            "content": "*,\n*::before,\n*::after {\n  box-sizing: border-box;\n}",
            "displayContent": "/* 박스 크기 기준[box-sizing] 통일 — 패딩·보더 포함 계산 */\n*,\n*::before, /* 가상 요소 앞부분까지 포함 */\n*::after { /* 가상 요소 뒷부분까지 포함 */\n  box-sizing: border-box; /* width에 padding·border가 포함 → 지정한 폭 그대로 보임 */\n}",
            "preview": {
              "html": "<div class=\"ruler\">160px</div>\n<div class=\"box\">width: 160px</div>\n",
              "baseCss": ".ruler { width: 160px; border-bottom: 2px solid #ef4444; color: #ef4444; font-size: 11px; margin-bottom: 6px; }\n.box { width: 160px; padding: 16px; border: 6px solid #93c5fd; background: #eff6ff; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p01-part-2",
            "title": "전역 변수[custom property] 정의",
            "content": ":root {\n  --bg-color: #f5f7fb;\n  --accent-color: #2563eb;\n  --gap-size: 16px;\n}",
            "displayContent": "/* 전역 변수[custom property] 정의 */\n:root { /* :root 문서 전체에서 쓰는 변수 자리. --로 시작 */\n  --bg-color: #f5f7fb; /* 배경색 토큰 */\n  --accent-color: #2563eb; /* 강조색 토큰 — 바꾸면 쓰는 곳 전체가 바뀜 */\n  --gap-size: 16px; /* 간격 토큰 */\n}",
            "preview": {
              "html": "<div class=\"page\">\n  <span class=\"chip\">강조</span>\n  <span class=\"chip\">강조</span>\n</div>\n",
              "baseCss": ".page { display: flex; gap: var(--gap-size, 2px); padding: 12px; background: var(--bg-color, #ffffff); border: 1px solid #e5e7eb; }\n.chip { padding: 6px 10px; border-radius: 6px; color: #ffffff; background: var(--accent-color, #9ca3af); }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p01-part-3",
            "title": "전역 변수 사용[var()]",
            "content": "body {\n  background: var(--bg-color);\n  color: var(--text-color, #1f2937);\n}",
            "displayContent": "/* 전역 변수 사용[var()] — 두 번째 인자는 기본값 */\nbody {\n  background: var(--bg-color); /* 변수 값으로 배경 칠하기 */\n  color: var(--text-color, #1f2937); /* 변수가 없으면 #1f2937 사용 */\n}",
            "preview": {
              "html": "<div class=\"page-wrapper\">\n  <div class=\"card-grid\">\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 1</h1>\n      <p class=\"badge-text\">new</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item is-active\">\n      <h1 class=\"title-text\">카드 2</h1>\n      <p class=\"badge-text\">active</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 3</h1>\n      <p class=\"badge-text\">wait</p>\n      <button class=\"primary-button\" disabled>대기</button>\n    </article>\n  </div>\n</div>\n",
              "baseCss": ":root { --bg-color: #f5f7fb; --accent-color: #2563eb; --gap-size: 16px; }\nbody { color: #9ca3af; }\n.title-text { margin: 0 0 4px; font-size: 16px; }\n.badge-text { margin: 0 0 8px; font-size: 12px; }\n.title-text, .primary-button { white-space: nowrap; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p01-part-4",
            "title": "화면 중앙 배치[place-items]",
            "content": ".page-wrapper {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n}",
            "displayContent": "/* 화면 중앙 배치[place-items] — grid 한 줄 중앙 정렬 */\n.page-wrapper {\n  min-height: 100vh; /* 최소 화면 높이만큼 — 세로 가운데의 기준 공간 */\n  display: grid; /* grid 컨테이너로 */\n  place-items: center; /* align-items + justify-items 를 한 번에 → 가로·세로 가운데 */\n}",
            "preview": {
              "html": "<div class=\"page-wrapper\">\n  <div class=\"card-grid\">\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 1</h1>\n      <p class=\"badge-text\">new</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item is-active\">\n      <h1 class=\"title-text\">카드 2</h1>\n      <p class=\"badge-text\">active</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 3</h1>\n      <p class=\"badge-text\">wait</p>\n      <button class=\"primary-button\" disabled>대기</button>\n    </article>\n  </div>\n</div>\n",
              "baseCss": ":root { --bg-color: #f5f7fb; --accent-color: #2563eb; --gap-size: 16px; }\nbody { color: #9ca3af; }\n.title-text { margin: 0 0 4px; font-size: 16px; }\n.badge-text { margin: 0 0 8px; font-size: 12px; }\n.title-text, .primary-button { white-space: nowrap; }\n\nbody {\n  background: var(--bg-color);\n  color: var(--text-color, #1f2937);\n}",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p01-part-5",
            "title": "카드 그리드[card grid]",
            "content": ".card-grid {\n  width: min(900px, 100%);\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: var(--gap-size);\n}",
            "displayContent": "/* 카드 그리드[card grid] — min()으로 최대폭 제한 */\n.card-grid {\n  width: min(900px, 100%); /* 둘 중 작은 값 → 넓은 화면에선 900px, 좁으면 꽉 참 */\n  display: grid; /* grid 컨테이너로 */\n  grid-template-columns: repeat(3, 1fr); /* 같은 폭 3열 → 4번째부터 다음 줄 */\n  gap: var(--gap-size); /* 칸 사이 간격을 토큰으로 */\n}",
            "preview": {
              "html": "<div class=\"page-wrapper\">\n  <div class=\"card-grid\">\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 1</h1>\n      <p class=\"badge-text\">new</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item is-active\">\n      <h1 class=\"title-text\">카드 2</h1>\n      <p class=\"badge-text\">active</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 3</h1>\n      <p class=\"badge-text\">wait</p>\n      <button class=\"primary-button\" disabled>대기</button>\n    </article>\n  </div>\n</div>\n",
              "baseCss": ":root { --bg-color: #f5f7fb; --accent-color: #2563eb; --gap-size: 16px; }\nbody { color: #9ca3af; }\n.title-text { margin: 0 0 4px; font-size: 16px; }\n.badge-text { margin: 0 0 8px; font-size: 12px; }\n.title-text, .primary-button { white-space: nowrap; }\n\nbody {\n  background: var(--bg-color);\n  color: var(--text-color, #1f2937);\n}\n.page-wrapper {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n}",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p01-part-6",
            "title": "카드 스타일[card surface]",
            "content": ".card-item {\n  background: #ffffff;\n  border: 1px solid #dbe3f0;\n  border-radius: 16px;\n  padding: 20px;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);\n}",
            "displayContent": "/* 카드 스타일[card surface] — 면·테두리·그림자 */\n.card-item {\n  background: #ffffff; /* 흰 카드 면 */\n  border: 1px solid #dbe3f0; /* 옅은 테두리 */\n  border-radius: 16px; /* 모서리 둥글게 */\n  padding: 20px; /* 안쪽 여백 */\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06); /* x 0, 아래로 8px, 번짐 20px, 아주 옅은 그림자 */\n}",
            "preview": {
              "html": "<div class=\"page-wrapper\">\n  <div class=\"card-grid\">\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 1</h1>\n      <p class=\"badge-text\">new</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item is-active\">\n      <h1 class=\"title-text\">카드 2</h1>\n      <p class=\"badge-text\">active</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 3</h1>\n      <p class=\"badge-text\">wait</p>\n      <button class=\"primary-button\" disabled>대기</button>\n    </article>\n  </div>\n</div>\n",
              "baseCss": ":root { --bg-color: #f5f7fb; --accent-color: #2563eb; --gap-size: 16px; }\nbody { color: #9ca3af; }\n.title-text { margin: 0 0 4px; font-size: 16px; }\n.badge-text { margin: 0 0 8px; font-size: 12px; }\n.title-text, .primary-button { white-space: nowrap; }\n\nbody {\n  background: var(--bg-color);\n  color: var(--text-color, #1f2937);\n}\n.page-wrapper {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n}\n.card-grid {\n  width: min(900px, 100%);\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: var(--gap-size);\n}",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p01-part-7",
            "title": "상태 변형[state modifier]",
            "content": ".card-item.is-active {\n  border-color: var(--accent-color);\n  transform: translateY(-4px);\n}",
            "displayContent": "/* 상태 변형[state modifier] — is-active 클래스로 강조 */\n.card-item.is-active {\n  border-color: var(--accent-color); /* 테두리를 강조색으로 */\n  transform: translateY(-4px); /* 위로 4px 떠오름 (레이아웃은 안 밀림) */\n}",
            "preview": {
              "html": "<div class=\"page-wrapper\">\n  <div class=\"card-grid\">\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 1</h1>\n      <p class=\"badge-text\">new</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item is-active\">\n      <h1 class=\"title-text\">카드 2</h1>\n      <p class=\"badge-text\">active</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 3</h1>\n      <p class=\"badge-text\">wait</p>\n      <button class=\"primary-button\" disabled>대기</button>\n    </article>\n  </div>\n</div>\n",
              "baseCss": ":root { --bg-color: #f5f7fb; --accent-color: #2563eb; --gap-size: 16px; }\nbody { color: #9ca3af; }\n.title-text { margin: 0 0 4px; font-size: 16px; }\n.badge-text { margin: 0 0 8px; font-size: 12px; }\n.title-text, .primary-button { white-space: nowrap; }\n\nbody {\n  background: var(--bg-color);\n  color: var(--text-color, #1f2937);\n}\n.page-wrapper {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n}\n.card-grid {\n  width: min(900px, 100%);\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: var(--gap-size);\n}\n.card-item {\n  background: #ffffff;\n  border: 1px solid #dbe3f0;\n  border-radius: 16px;\n  padding: 20px;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);\n}",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p01-part-8",
            "title": "버튼 상태[hover / disabled]",
            "content": ".primary-button:hover {\n  opacity: 0.9;\n}\n\n.primary-button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}",
            "displayContent": "/* 버튼 상태[hover / disabled] */\n.primary-button:hover { /* 포인터를 올렸을 때 */\n  opacity: 0.9; /* 살짝 투명하게 → 눌러도 된다는 반응 */\n}\n\n.primary-button:disabled { /* disabled 속성이 있을 때 */\n  opacity: 0.5; /* 흐리게 → 비활성으로 보이게 */\n  cursor: not-allowed; /* 금지 커서 표시 */\n}",
            "preview": {
              "html": "<div class=\"page-wrapper\">\n  <div class=\"card-grid\">\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 1</h1>\n      <p class=\"badge-text\">new</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item is-active\">\n      <h1 class=\"title-text\">카드 2</h1>\n      <p class=\"badge-text\">active</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 3</h1>\n      <p class=\"badge-text\">wait</p>\n      <button class=\"primary-button\" disabled>대기</button>\n    </article>\n  </div>\n</div>\n",
              "baseCss": ":root { --bg-color: #f5f7fb; --accent-color: #2563eb; --gap-size: 16px; }\nbody { color: #9ca3af; }\n.title-text { margin: 0 0 4px; font-size: 16px; }\n.badge-text { margin: 0 0 8px; font-size: 12px; }\n.title-text, .primary-button { white-space: nowrap; }\n\nbody {\n  background: var(--bg-color);\n  color: var(--text-color, #1f2937);\n}\n.page-wrapper {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n}\n.card-grid {\n  width: min(900px, 100%);\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: var(--gap-size);\n}\n.card-item {\n  background: #ffffff;\n  border: 1px solid #dbe3f0;\n  border-radius: 16px;\n  padding: 20px;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);\n}\n.card-item.is-active {\n  border-color: var(--accent-color);\n  transform: translateY(-4px);\n}",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p01-part-9",
            "title": "의사 요소[pseudo element]",
            "content": ".badge-text::before {\n  content: \"#\";\n  margin-right: 4px;\n  color: var(--accent-color);\n}",
            "displayContent": "/* 의사 요소[pseudo element] — 콘텐츠 앞에 장식 삽입 */\n.badge-text::before {\n  content: \"#\"; /* 삽입할 글자 — content가 없으면 안 보임 */\n  margin-right: 4px; /* 본문과 간격 */\n  color: var(--accent-color); /* 삽입한 글자만 강조색 */\n}",
            "preview": {
              "html": "<div class=\"page-wrapper\">\n  <div class=\"card-grid\">\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 1</h1>\n      <p class=\"badge-text\">new</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item is-active\">\n      <h1 class=\"title-text\">카드 2</h1>\n      <p class=\"badge-text\">active</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 3</h1>\n      <p class=\"badge-text\">wait</p>\n      <button class=\"primary-button\" disabled>대기</button>\n    </article>\n  </div>\n</div>\n",
              "baseCss": ":root { --bg-color: #f5f7fb; --accent-color: #2563eb; --gap-size: 16px; }\nbody { color: #9ca3af; }\n.title-text { margin: 0 0 4px; font-size: 16px; }\n.badge-text { margin: 0 0 8px; font-size: 12px; }\n.title-text, .primary-button { white-space: nowrap; }\n\nbody {\n  background: var(--bg-color);\n  color: var(--text-color, #1f2937);\n}\n.page-wrapper {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n}\n.card-grid {\n  width: min(900px, 100%);\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: var(--gap-size);\n}\n.card-item {\n  background: #ffffff;\n  border: 1px solid #dbe3f0;\n  border-radius: 16px;\n  padding: 20px;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);\n}\n.card-item.is-active {\n  border-color: var(--accent-color);\n  transform: translateY(-4px);\n}\n.primary-button:hover {\n  opacity: 0.9;\n}\n\n.primary-button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p01-part-10",
            "title": "반응형[media query]",
            "content": "@media (max-width: 768px) {\n  .card-grid {\n    grid-template-columns: 1fr;\n  }\n}",
            "displayContent": "/* 반응형[media query] — 모바일에서 1열로 (미리보기 창은 768px보다 좁아 바로 적용됨) */\n@media (max-width: 768px) {\n  .card-grid { /* 768px 이하일 때만 적용되는 규칙 */\n    grid-template-columns: 1fr; /* 3열 → 1열로 덮어씀 */\n  }\n}",
            "preview": {
              "html": "<div class=\"page-wrapper\">\n  <div class=\"card-grid\">\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 1</h1>\n      <p class=\"badge-text\">new</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item is-active\">\n      <h1 class=\"title-text\">카드 2</h1>\n      <p class=\"badge-text\">active</p>\n      <button class=\"primary-button\">확인</button>\n    </article>\n    <article class=\"card-item\">\n      <h1 class=\"title-text\">카드 3</h1>\n      <p class=\"badge-text\">wait</p>\n      <button class=\"primary-button\" disabled>대기</button>\n    </article>\n  </div>\n</div>\n",
              "baseCss": ":root { --bg-color: #f5f7fb; --accent-color: #2563eb; --gap-size: 16px; }\nbody { color: #9ca3af; }\n.title-text { margin: 0 0 4px; font-size: 16px; }\n.badge-text { margin: 0 0 8px; font-size: 12px; }\n.title-text, .primary-button { white-space: nowrap; }\n\nbody {\n  background: var(--bg-color);\n  color: var(--text-color, #1f2937);\n}\n.page-wrapper {\n  min-height: 100vh;\n  display: grid;\n  place-items: center;\n}\n.card-grid {\n  width: min(900px, 100%);\n  display: grid;\n  grid-template-columns: repeat(3, 1fr);\n  gap: var(--gap-size);\n}\n.card-item {\n  background: #ffffff;\n  border: 1px solid #dbe3f0;\n  border-radius: 16px;\n  padding: 20px;\n  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.06);\n}\n.card-item.is-active {\n  border-color: var(--accent-color);\n  transform: translateY(-4px);\n}\n.primary-button:hover {\n  opacity: 0.9;\n}\n\n.primary-button:disabled {\n  opacity: 0.5;\n  cursor: not-allowed;\n}\n.badge-text::before {\n  content: \"#\";\n  margin-right: 4px;\n  color: var(--accent-color);\n}",
              "wrap": "",
              "resizable": false
            }
          }
        ]
      },
      {
        "id": "language-css-p02",
        "title": "부모 자식 배치",
        "fileName": "P02.부모-자식-배치.yaml",
        "sourcePath": "assets/raw/syntax/css/P02.부모-자식-배치.yaml",
        "language": "css",
        "parts": [
          {
            "id": "language-css-p02-part-1",
            "title": "글자 정렬[text-align]",
            "content": ".text-left   { text-align: left; }\n.text-center { text-align: center; }\n.text-right  { text-align: right; }",
            "displayContent": "/* 글자 정렬[text-align] — 인라인 내용에만 적용 */\n.text-left   { text-align: left; }\n.text-center { text-align: center; } /* 글자를 가운데로 */\n.text-right  { text-align: right; } /* 글자를 오른쪽으로 */",
            "preview": {
              "html": "<p class=\"text-left\">왼쪽 정렬</p>\n<p class=\"text-center\">가운데 정렬</p>\n<p class=\"text-right\">오른쪽 정렬</p>\n",
              "baseCss": "p { margin: 4px 0; padding: 4px; background: #f1f5f9; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p02-part-2",
            "title": "flex 가로 배치[row layout]",
            "content": ".row-parent {\n  display: flex;\n  gap: 12px;\n  justify-content: space-between;\n  align-items: center;\n}",
            "displayContent": "/* flex 가로 배치[row layout] — 부모가 자식 위치를 잡는다 */\n.row-parent {\n  display: flex; /* 자식이 가로 한 줄로 나열 */\n  gap: 12px; /* 자식 사이 간격 */\n  justify-content: space-between; /* 가로축[main axis] */\n  align-items: center;            /* 세로축[cross axis] */\n}",
            "preview": {
              "html": "<div class=\"row-parent\">\n  <div class=\"box\">A</div>\n  <div class=\"box tall\">B</div>\n  <div class=\"box\">C</div>\n</div>\n",
              "baseCss": ".row-parent { border: 1px dashed #94a3b8; padding: 6px; }\n.box { padding: 8px 14px; border-radius: 6px; background: #bfdbfe; }\n.box.tall { padding-block: 24px; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p02-part-7",
            "title": "남은 폭 채우기[flex: 1 / min-width: 0]",
            "content": ".main {\n  flex: 1;\n  min-width: 0;\n}",
            "displayContent": "/* 남은 폭 채우기[flex: 1 / min-width: 0] */\n.main { /* 고정 폭 메뉴 옆의 본문 칸 */\n  flex: 1; /* 형제가 쓰고 남은 폭을 모두 차지 */\n  min-width: 0; /* 기본값 auto는 글자 폭 밑으로 줄지 않음 → 0으로 풀어야 말줄임이 됨 */\n}",
            "preview": {
              "html": "<div class=\"row\">\n  <div class=\"side\">메뉴</div>\n  <div class=\"main\"><p class=\"title\">짧은 글</p></div>\n</div>\n<div class=\"row\">\n  <div class=\"side\">메뉴</div>\n  <div class=\"main\"><p class=\"title\">아주 긴 제목이 들어와도 옆 칸을 밀어내지 않고 말줄임이 되어야 합니다</p></div>\n</div>\n",
              "baseCss": ".row { display: flex; align-items: flex-start; gap: 12px; min-height: 60px; max-width: 320px; margin-bottom: 8px; padding: 6px; border: 1px dashed #94a3b8; }\n.side { flex-shrink: 0; padding: 8px 14px; border-radius: 6px; background: #bfdbfe; }\n.main { padding: 8px; border-radius: 6px; background: #fde68a; }\n.title { margin: 0; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }\n",
              "wrap": "",
              "resizable": true
            }
          },
          {
            "id": "language-css-p02-part-8",
            "title": "줄바꿈 나열[flex-wrap]",
            "content": ".tags {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 8px;\n}",
            "displayContent": "/* 줄바꿈 나열[flex-wrap] — 태그·버튼 목록 */\n.tags {\n  display: flex; /* 가로로 나열. 기본은 한 줄이라 넘침 */\n  flex-wrap: wrap; /* 자리가 모자라면 다음 줄로 */\n  gap: 8px; /* 가로·세로 간격을 한 번에 */\n}",
            "preview": {
              "html": "<div class=\"tags\">\n  <span class=\"tag\">JavaScript</span><span class=\"tag\">TypeScript</span><span class=\"tag\">React</span>\n  <span class=\"tag\">Spring Boot</span><span class=\"tag\">PostgreSQL</span><span class=\"tag\">Docker</span>\n</div>\n",
              "baseCss": ".tags { max-width: 300px; padding: 6px; border: 1px dashed #94a3b8; }\n.tag { padding: 4px 10px; border-radius: 999px; background: #bfdbfe; white-space: nowrap; }\n",
              "wrap": "",
              "resizable": true
            }
          },
          {
            "id": "language-css-p02-part-3",
            "title": "flex 중앙 정렬[center]",
            "content": ".center-parent {\n  display: flex;\n  min-height: 160px;\n  justify-content: center;\n  align-items: center;\n}",
            "displayContent": "/* flex 중앙 정렬[center] — 자식 하나를 정중앙에 */\n.center-parent {\n  display: flex; /* flex 컨테이너로 */\n  min-height: 160px; /* 세로 가운데를 위한 높이 확보 */\n  justify-content: center; /* 주축(가로) 가운데 */\n  align-items: center; /* 교차축(세로) 가운데 */\n}",
            "preview": {
              "html": "<div class=\"center-parent\">\n  <div class=\"box\">가운데</div>\n</div>\n",
              "baseCss": ".center-parent { border: 1px dashed #94a3b8; }\n.box { padding: 8px 14px; border-radius: 6px; background: #bfdbfe; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p02-part-4",
            "title": "flex 세로 배치[column layout]",
            "content": ".column-parent {\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: flex-start;\n  gap: 12px;\n}",
            "displayContent": "/* flex 세로 배치[column layout] — 축이 바뀌면 justify/align 역할도 바뀜 */\n.column-parent {\n  display: flex; /* flex 컨테이너로 */\n  flex-direction: column; /* 주축이 세로로 → 자식이 위아래로 쌓임 */\n  justify-content: center; /* 이제 세로 방향 정렬 */\n  align-items: flex-start; /* 이제 가로 방향 정렬 → 왼쪽 붙임, 내용 폭만큼 */\n  gap: 12px; /* 위아래 간격 */\n}",
            "preview": {
              "html": "<div class=\"column-parent\">\n  <div class=\"box\">A</div>\n  <div class=\"box\">B (내용이 조금 김)</div>\n  <div class=\"box\">C</div>\n</div>\n",
              "baseCss": ".column-parent { border: 1px dashed #94a3b8; padding: 6px; min-height: 180px; }\n.box { padding: 8px 14px; border-radius: 6px; background: #bfdbfe; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p02-part-9",
            "title": "자동 열 개수[auto-fit / minmax]",
            "content": ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));\n  gap: 12px;\n}",
            "displayContent": "/* 자동 열 개수[auto-fit / minmax] — 미디어 쿼리 없이 반응형 */\n.cards {\n  display: grid; /* grid 컨테이너로 */\n  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); /* 한 칸 최소 120px, 들어가는 만큼 열을 만들고 남는 폭은 나눔 */\n  gap: 12px; /* 칸 사이 간격 */\n}",
            "preview": {
              "html": "<div class=\"cards\">\n  <div class=\"box\">1</div><div class=\"box\">2</div><div class=\"box\">3</div>\n  <div class=\"box\">4</div><div class=\"box\">5</div>\n</div>\n",
              "baseCss": ".cards { padding: 6px; border: 1px dashed #94a3b8; }\n.box { padding: 12px; border-radius: 6px; background: #bfdbfe; text-align: center; }\n",
              "wrap": "",
              "resizable": true
            }
          },
          {
            "id": "language-css-p02-part-10",
            "title": "가운데 두기·밀어내기[margin auto]",
            "content": ".page {\n  max-width: 180px;\n  margin: 0 auto;\n}\n\n.login {\n  margin-left: auto;\n}",
            "displayContent": "/* 가운데 두기·밀어내기[margin auto] */\n.page { /* 화면 가운데에 둘 본문 */\n  max-width: 180px; /* 폭이 정해져야 좌우 여백이 생김 */\n  margin: 0 auto; /* 좌우 여백을 똑같이 나눔 → 가운데 */\n}\n\n.login { /* flex 안의 마지막 항목 */\n  margin-left: auto; /* 남는 공간을 왼쪽 여백으로 → 오른쪽 끝에 붙음 */\n}",
            "preview": {
              "html": "<div class=\"page\">\n  <div class=\"nav\">\n    <span class=\"logo\">로고</span>\n    <span class=\"login\">로그인</span>\n  </div>\n</div>\n",
              "baseCss": ".page { padding: 8px; background: #bfdbfe; }\n.nav { display: flex; align-items: flex-start; gap: 12px; min-height: 48px; padding: 8px; background: #fff; }\n",
              "wrap": "",
              "resizable": false
            }
          }
        ]
      },
      {
        "id": "language-css-p03",
        "title": "위치 전환 넘침",
        "fileName": "P03.위치-전환-넘침.yaml",
        "sourcePath": "assets/raw/syntax/css/P03.위치-전환-넘침.yaml",
        "language": "css",
        "parts": [
          {
            "id": "language-css-p03-part-1",
            "title": "상대·절대 위치[position]",
            "content": ".card {\n  position: relative;\n}\n\n.card__badge {\n  position: absolute;\n  top: 8px;\n  right: 8px;\n}",
            "displayContent": "/* 상대·절대 위치[position] */\n.card { /* 기준이 될 부모 */\n  position: relative; /* 자리는 그대로, 자식 absolute의 기준이 됨 */\n}\n\n.card__badge { /* 카드 모서리에 붙일 배지 */\n  position: absolute; /* 흐름에서 빠져 가장 가까운 position 조상 기준으로 배치 */\n  top: 8px; /* 기준(카드) 위에서 8px */\n  right: 8px; /* 기준(카드) 오른쪽에서 8px */\n}",
            "preview": {
              "html": "<div class=\"card\">\n  카드 본문\n  <span class=\"card__badge\">NEW</span>\n</div>\n",
              "baseCss": ".card { margin-top: 8px; padding: 24px 16px; border: 1px solid #cbd5e1; border-radius: 8px; }\n.card__badge { padding: 2px 8px; border-radius: 999px; background: #ef4444; color: #fff; font-size: 12px; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p03-part-2",
            "title": "고정 위치와 쌓임[sticky / z-index]",
            "content": ".header {\n  position: sticky;\n  top: 0;\n  z-index: 10;\n}",
            "displayContent": "/* 고정 위치와 쌓임[sticky / z-index] */\n.header { /* 스크롤해도 위에 남는 헤더 */\n  position: sticky; /* 스크롤하다 top: 0에 닿으면 붙음. 부모 안에서만 유지 */\n  top: 0; /* 위쪽 0 지점에서 달라붙음 */\n  z-index: 10; /* 값이 클수록 위. position이 있어야 동작 */\n}",
            "preview": {
              "html": "<div class=\"scroller\">\n  <div class=\"header\">헤더 (안쪽을 스크롤해 보세요)</div>\n  <p>본문 1</p><p>본문 2</p><p>본문 3</p><p>본문 4</p>\n  <p>본문 5</p><p>본문 6</p><p>본문 7</p><p>본문 8</p>\n</div>\n",
              "baseCss": ".scroller { height: 150px; overflow: auto; border: 1px dashed #94a3b8; }\n.header { padding: 8px; background: #bfdbfe; }\np { margin: 0; padding: 8px; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p03-part-6",
            "title": "화면 덮기[fixed / inset]",
            "content": ".backdrop {\n  position: fixed;\n  inset: 0;\n  display: grid;\n  place-items: center;\n  background: rgba(0, 0, 0, 0.5);\n}",
            "displayContent": "/* 화면 덮기[fixed / inset] — 모달 배경 */\n.backdrop {\n  position: fixed; /* 스크롤과 무관하게 화면 기준 */\n  inset: 0; /* top·right·bottom·left 를 모두 0 → 화면 전체 */\n  display: grid; /* 안쪽 대화상자 정렬용 */\n  place-items: center; /* 대화상자를 가운데로 */\n  background: rgba(0, 0, 0, 0.5); /* 뒤를 반투명하게 어둡게 */\n}",
            "preview": {
              "html": "<p>뒤쪽 본문</p>\n<div class=\"backdrop\">\n  <div class=\"dialog\">삭제할까요?</div>\n</div>\n",
              "baseCss": "body { min-height: 180px; }\n.dialog { padding: 16px 24px; border-radius: 8px; background: #fff; border: 1px solid #cbd5e1; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p03-part-3",
            "title": "전환 효과[transition]",
            "content": ".button {\n  transition: background-color 0.2s ease;\n}\n\n.button:hover {\n  background-color: #111827;\n}",
            "displayContent": "/* 전환 효과[transition] */\n.button { /* 평소 상태에 전환을 둔다 */\n  transition: background-color 0.2s ease; /* 속성 시간 곡선. 시작 상태에 두어야 나갈 때도 부드럽다 */\n}\n\n.button:hover { /* 마우스를 올렸을 때 */\n  background-color: #111827; /* 0.2초 동안 부드럽게 바뀜 */\n}",
            "preview": {
              "html": "<button class=\"button\">마우스를 올려 보세요</button>\n",
              "baseCss": ".button { padding: 8px 16px; border: 0; border-radius: 6px; background-color: #2563eb; color: #fff; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p03-part-10",
            "title": "반복 애니메이션[@keyframes]",
            "content": "@keyframes spin {\n  to { transform: rotate(360deg); }\n}\n\n.spinner {\n  animation: spin 1s linear infinite;\n}",
            "displayContent": "/* 반복 애니메이션[@keyframes] — 로딩 표시 */\n@keyframes spin { /* 움직임에 이름을 붙임 */\n  to { transform: rotate(360deg); } /* 끝 상태만 적으면 현재 상태에서 시작 */\n}\n\n.spinner { /* 돌릴 요소 */\n  animation: spin 1s linear infinite; /* 이름 시간 곡선 반복. infinite = 계속 */\n}",
            "preview": {
              "html": "<div class=\"spinner\"></div>\n",
              "baseCss": ".spinner { width: 36px; height: 36px; border: 4px solid #bfdbfe; border-top-color: #2563eb; border-radius: 50%; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p03-part-9",
            "title": "키보드 포커스 표시[focus-visible]",
            "content": ".button:focus-visible {\n  outline: 3px solid #f59e0b;\n  outline-offset: 2px;\n}",
            "displayContent": "/* 키보드 포커스 표시[focus-visible] */\n.button:focus-visible { /* 키보드로 이동했을 때만. 마우스 클릭에는 안 나옴 */\n  outline: 3px solid #f59e0b; /* outline: none만 쓰면 키보드 사용자가 위치를 잃는다 */\n  outline-offset: 2px; /* 버튼과 테두리 사이 간격 */\n}",
            "preview": {
              "html": "<button class=\"button\">Tab 키로 이동해 보세요</button>\n",
              "baseCss": ".button { padding: 8px 16px; border: 0; border-radius: 6px; background: #2563eb; color: #fff; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p03-part-4",
            "title": "넘침 처리[overflow]",
            "content": ".panel {\n  max-height: 120px;\n  overflow-y: auto;\n}",
            "displayContent": "/* 넘침 처리[overflow] */\n.panel { /* 내용이 길어질 수 있는 영역 */\n  max-height: 120px; /* 이 높이를 넘으면 넘침 발생 */\n  overflow-y: auto; /* 넘칠 때만 세로 스크롤 표시 */\n}",
            "preview": {
              "html": "<div class=\"panel\">\n  <p>줄 1</p><p>줄 2</p><p>줄 3</p><p>줄 4</p><p>줄 5</p>\n  <p>줄 6</p><p>줄 7</p><p>줄 8</p><p>줄 9</p><p>줄 10</p>\n</div>\n",
              "baseCss": ".panel { border: 1px dashed #94a3b8; }\np { margin: 0; padding: 4px 8px; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p03-part-5",
            "title": "말줄임[text-overflow]",
            "content": ".title {\n  overflow: hidden;\n  white-space: nowrap;\n  text-overflow: ellipsis;\n}",
            "displayContent": "/* 말줄임[text-overflow] */\n.title { /* 한 줄 제목 */\n  overflow: hidden; /* 넘친 부분 숨김 */\n  white-space: nowrap; /* 줄바꿈 금지 → 한 줄로 */\n  text-overflow: ellipsis; /* 세 줄이 함께 있어야 말줄임(…)이 나온다 */\n}",
            "preview": {
              "html": "<p class=\"title\">아주 긴 상품 제목이 한 줄을 넘어가면 말줄임표로 잘립니다</p>\n",
              "baseCss": ".title { max-width: 220px; margin: 0; padding: 4px; border: 1px dashed #94a3b8; }\n",
              "wrap": "",
              "resizable": true
            }
          },
          {
            "id": "language-css-p03-part-7",
            "title": "여러 줄 말줄임[line-clamp]",
            "content": ".desc {\n  display: -webkit-box;\n  -webkit-box-orient: vertical;\n  -webkit-line-clamp: 2;\n  overflow: hidden;\n}",
            "displayContent": "/* 여러 줄 말줄임[line-clamp] */\n.desc { /* 길이가 제각각인 설명 글 */\n  display: -webkit-box; /* 아래 두 줄과 함께 써야 동작. 최신 브라우저 모두 지원 */\n  -webkit-box-orient: vertical; /* 줄을 세로로 쌓음 */\n  -webkit-line-clamp: 2; /* 두 줄까지만 */\n  overflow: hidden; /* 셋째 줄부터 숨김 */\n}",
            "preview": {
              "html": "<p class=\"desc\">상품 설명이 길어서 여러 줄이 되면 두 줄까지만 보여 주고 나머지는 말줄임표로 자릅니다. 카드 높이를 맞출 때 자주 씁니다.</p>\n",
              "baseCss": ".desc { max-width: 220px; margin: 0; border: 1px dashed #94a3b8; }\n",
              "wrap": "",
              "resizable": false
            }
          },
          {
            "id": "language-css-p03-part-8",
            "title": "이미지 비율 맞추기[aspect-ratio / object-fit]",
            "content": ".thumb {\n  width: 240px;\n  aspect-ratio: 16 / 9;\n  object-fit: cover;\n}",
            "displayContent": "/* 이미지 비율 맞추기[aspect-ratio / object-fit] */\n.thumb { /* 원본 비율이 제각각인 썸네일 */\n  width: 240px; /* 카드 폭에 맞춤 */\n  aspect-ratio: 16 / 9; /* 폭에 따라 높이가 정해짐. 이것만 쓰면 이미지가 찌그러짐 */\n  object-fit: cover; /* 비율을 지키며 꽉 채우고 넘치면 자름. contain은 여백을 남김 */\n}",
            "preview": {
              "html": "<img class=\"thumb\" alt=\"세로로 긴 사진\" src=\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='200'%3E%3Crect width='100' height='200' fill='%23bfdbfe'/%3E%3Ccircle cx='50' cy='100' r='45' fill='%232563eb'/%3E%3C/svg%3E\" />\n",
              "baseCss": ".thumb { border: 1px solid #94a3b8; }\n",
              "wrap": "",
              "resizable": false
            }
          }
        ]
      }
    ]
  },
  {
    "id": "excel",
    "label": "Excel",
    "folderName": "excel",
    "lessons": [
      {
        "id": "language-excel-p01",
        "title": "조회 조건 함수",
        "fileName": "P01.조회-조건-함수.yaml",
        "sourcePath": "assets/raw/syntax/excel/P01.조회-조건-함수.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-excel-p01-part-1",
            "title": "표로 만들기[Ctrl+T]",
            "content": "Ctrl+T",
            "displayContent": "# 표로 만들기[Ctrl+T]\n# 데이터 범위를 선택한 뒤 Ctrl+T → Excel 표[Table]가 된다\n# 표 이름 예: 사원목록 → 구조화 참조[_사원목록[성명]]를 쓸 수 있다\nCtrl+T"
          },
          {
            "id": "language-excel-p01-part-2",
            "title": "MATCH - 위치 찾기[match]",
            "content": "=MATCH(B7, A2:A100, 0)",
            "displayContent": "# MATCH - 위치 찾기[match]\n# =MATCH(찾을값, 찾을범위, 0)\n# 0 = 완전 일치. \"몇 번째 행/열인지\" 숫자를 돌려준다\n=MATCH(B7, A2:A100, 0)",
            "sheet": {
              "sheets": [
                {
                  "name": "사원",
                  "rows": [
                    [
                      "사원ID",
                      "성명",
                      "부서"
                    ],
                    [
                      101,
                      "kim",
                      "dev"
                    ],
                    [
                      102,
                      "lee",
                      "sales"
                    ],
                    [
                      103,
                      "park",
                      "hr"
                    ],
                    [
                      104,
                      "choi",
                      "dev"
                    ],
                    [
                      105,
                      "kang",
                      "sales"
                    ],
                    [
                      "찾는 ID",
                      103
                    ]
                  ],
                  "tables": {
                    "사원목록": "A1:C6"
                  }
                }
              ],
              "formulaCell": "C7",
              "expect": [
                3
              ]
            }
          },
          {
            "id": "language-excel-p01-part-3",
            "title": "INDEX - 값 꺼내기[index]",
            "content": "=INDEX(C2:C100, 3)",
            "displayContent": "# INDEX - 값 꺼내기[index]\n# =INDEX(꺼낼범위, 행번호, [열번호])\n# 지정한 행·열 위치의 값을 가져온다. 한 열이면 열번호는 생략 가능\n=INDEX(C2:C100, 3)",
            "sheet": {
              "sheets": [
                {
                  "name": "사원",
                  "rows": [
                    [
                      "사원ID",
                      "성명",
                      "부서"
                    ],
                    [
                      101,
                      "kim",
                      "dev"
                    ],
                    [
                      102,
                      "lee",
                      "sales"
                    ],
                    [
                      103,
                      "park",
                      "hr"
                    ],
                    [
                      104,
                      "choi",
                      "dev"
                    ],
                    [
                      105,
                      "kang",
                      "sales"
                    ],
                    [
                      "3번째 부서"
                    ]
                  ],
                  "tables": {
                    "사원목록": "A1:C6"
                  }
                }
              ],
              "formulaCell": "C7",
              "expect": [
                "hr"
              ]
            }
          },
          {
            "id": "language-excel-p01-part-4",
            "title": "INDEX+MATCH 조합[vlookup 대체]",
            "content": "=INDEX(사원목록[성명], MATCH(B7, 사원목록[사원ID], 0))",
            "displayContent": "# INDEX+MATCH 조합[vlookup 대체]\n# MATCH로 위치를 찾고, INDEX로 그 위치의 값을 꺼낸다\n# 표 열: 사원목록[사원ID], 사원목록[성명]\n=INDEX(사원목록[성명], MATCH(B7, 사원목록[사원ID], 0))",
            "sheet": {
              "sheets": [
                {
                  "name": "사원",
                  "rows": [
                    [
                      "사원ID",
                      "성명",
                      "부서"
                    ],
                    [
                      101,
                      "kim",
                      "dev"
                    ],
                    [
                      102,
                      "lee",
                      "sales"
                    ],
                    [
                      103,
                      "park",
                      "hr"
                    ],
                    [
                      104,
                      "choi",
                      "dev"
                    ],
                    [
                      105,
                      "kang",
                      "sales"
                    ],
                    [
                      "찾는 ID",
                      103
                    ]
                  ],
                  "tables": {
                    "사원목록": "A1:C6"
                  }
                }
              ],
              "formulaCell": "C7",
              "expect": [
                "park"
              ]
            }
          },
          {
            "id": "language-excel-p01-part-5",
            "title": "COUNTIF - 개수 세기[countif]",
            "content": "=COUNTIF(D4:F4, \"●\")",
            "displayContent": "# COUNTIF - 개수 세기[countif]\n# =COUNTIF(범위, 조건)\n# 범위 안에서 조건과 같은 칸이 몇 개인지 센다\n=COUNTIF(D4:F4, \"●\")",
            "sheet": {
              "sheets": [
                {
                  "name": "출석",
                  "rows": [
                    [
                      "출석표"
                    ],
                    [],
                    [
                      "이름",
                      "팀",
                      "메모",
                      "월",
                      "화",
                      "수",
                      "결과"
                    ],
                    [
                      "kim",
                      "dev",
                      null,
                      "●",
                      null,
                      "●"
                    ]
                  ]
                }
              ],
              "formulaCell": "G4",
              "expect": [
                2
              ]
            }
          },
          {
            "id": "language-excel-p01-part-6",
            "title": "IF+COUNTIF - 하나라도 있으면[if countif]",
            "content": "=IF(COUNTIF(D4:F4, \"●\") > 0, \"●\", \"\")",
            "displayContent": "# IF+COUNTIF - 하나라도 있으면[if countif]\n# D4:F4에 ●이 1개 이상이면 ●, 없으면 빈칸\n=IF(COUNTIF(D4:F4, \"●\") > 0, \"●\", \"\")",
            "sheet": {
              "sheets": [
                {
                  "name": "출석",
                  "rows": [
                    [
                      "출석표"
                    ],
                    [],
                    [
                      "이름",
                      "팀",
                      "메모",
                      "월",
                      "화",
                      "수",
                      "결과"
                    ],
                    [
                      "kim",
                      "dev",
                      null,
                      "●",
                      null,
                      null
                    ]
                  ]
                }
              ],
              "formulaCell": "G4",
              "expect": [
                "●"
              ]
            }
          },
          {
            "id": "language-excel-p01-part-8",
            "title": "COUNTIF 배열 - 기호 추가 쉽게[array]",
            "content": "=IF(SUM(COUNTIF(D4:F4, {\"●\", \"※\"})) > 0, \"●\", \"\")",
            "displayContent": "# COUNTIF 배열 - 기호 추가 쉽게[array]\n# ● 또는 ※가 하나라도 있으면 ●. COUNTIF를 기호마다 +로 더하는 것과 같다\n# {} 안에 기호만 더하면 유지보수가 쉽다\n=IF(SUM(COUNTIF(D4:F4, {\"●\", \"※\"})) > 0, \"●\", \"\")",
            "sheet": {
              "sheets": [
                {
                  "name": "출석",
                  "rows": [
                    [
                      "출석표"
                    ],
                    [],
                    [
                      "이름",
                      "팀",
                      "메모",
                      "월",
                      "화",
                      "수",
                      "결과"
                    ],
                    [
                      "kim",
                      "dev",
                      null,
                      null,
                      "※",
                      null
                    ]
                  ]
                }
              ],
              "formulaCell": "G4",
              "expect": [
                "●"
              ]
            }
          },
          {
            "id": "language-excel-p01-part-9",
            "title": "아래로 채워도 고정[$ 절대 참조]",
            "content": "=B2*$E$2",
            "displayContent": "# 아래로 채워도 고정[$ 절대 참조]\n# 채우기를 하면 B2는 B3, B4로 내려가고 $E$2는 그대로 남는다. F4로 전환\n=B2*$E$2",
            "sheet": {
              "sheets": [
                {
                  "name": "단가",
                  "rows": [
                    [
                      "상품",
                      "공급가",
                      "판매가",
                      null,
                      "배율"
                    ],
                    [
                      "pen",
                      1000,
                      null,
                      null,
                      1.1
                    ],
                    [
                      "cup",
                      2000
                    ],
                    [
                      "ink",
                      500
                    ]
                  ]
                }
              ],
              "formulaCell": "C2",
              "fill": "C2:C4",
              "expect": [
                1100,
                2200,
                550
              ]
            }
          },
          {
            "id": "language-excel-p01-part-10",
            "title": "조건에 따라 다른 값[IF]",
            "content": "=IF(B2>=60, \"합격\", \"불합격\")",
            "displayContent": "# 조건에 따라 다른 값[IF]\n# =IF(조건, 참일 때, 거짓일 때)\n=IF(B2>=60, \"합격\", \"불합격\")",
            "sheet": {
              "sheets": [
                {
                  "name": "점수",
                  "rows": [
                    [
                      "이름",
                      "점수",
                      "결과"
                    ],
                    [
                      "kim",
                      90
                    ],
                    [
                      "lee",
                      55
                    ],
                    [
                      "park",
                      60
                    ]
                  ]
                }
              ],
              "formulaCell": "C2",
              "fill": "C2:C4",
              "expect": [
                "합격",
                "불합격",
                "합격"
              ]
            }
          }
        ]
      },
      {
        "id": "language-excel-p02",
        "title": "조인 조회",
        "fileName": "P02.조인-조회.yaml",
        "sourcePath": "assets/raw/syntax/excel/P02.조인-조회.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-excel-p02-part-1",
            "title": "XLOOKUP - 부서명 붙이기[left join]",
            "content": "=XLOOKUP(B2, 부서목록[부서ID], 부서목록[부서명], \"\")",
            "displayContent": "# XLOOKUP - 부서명 붙이기[left join]\n# =XLOOKUP(찾을값, 찾을범위, 반환범위, [없으면값])\n# SQL LEFT JOIN처럼 없으면 빈칸(또는 지정값)\n=XLOOKUP(B2, 부서목록[부서ID], 부서목록[부서명], \"\")",
            "sheet": {
              "sheets": [
                {
                  "name": "사원",
                  "rows": [
                    [
                      "성명",
                      "부서ID",
                      "부서명"
                    ],
                    [
                      "kim",
                      10
                    ],
                    [
                      "lee",
                      20
                    ],
                    [
                      "choi",
                      99
                    ]
                  ]
                },
                {
                  "name": "부서목록",
                  "rows": [
                    [
                      "부서ID",
                      "부서명"
                    ],
                    [
                      10,
                      "dev"
                    ],
                    [
                      20,
                      "sales"
                    ],
                    [
                      30,
                      "hr"
                    ]
                  ],
                  "tables": {
                    "부서목록": "A1:B4"
                  }
                }
              ],
              "formulaCell": "C2",
              "fill": "C2:C4",
              "expect": [
                "dev",
                "sales",
                null
              ]
            }
          },
          {
            "id": "language-excel-p02-part-2",
            "title": "IFERROR+VLOOKUP[left join]",
            "content": "=IFERROR(VLOOKUP(B2, 부서목록!A:B, 2, FALSE), \"\")",
            "displayContent": "# IFERROR+VLOOKUP[left join]\n# VLOOKUP 실패(N/A)를 빈칸으로 — LEFT JOIN과 같은 느낌\n=IFERROR(VLOOKUP(B2, 부서목록!A:B, 2, FALSE), \"\")",
            "sheet": {
              "sheets": [
                {
                  "name": "사원",
                  "rows": [
                    [
                      "성명",
                      "부서ID",
                      "부서명"
                    ],
                    [
                      "kim",
                      10
                    ],
                    [
                      "lee",
                      20
                    ],
                    [
                      "choi",
                      99
                    ]
                  ]
                },
                {
                  "name": "부서목록",
                  "rows": [
                    [
                      "부서ID",
                      "부서명"
                    ],
                    [
                      10,
                      "dev"
                    ],
                    [
                      20,
                      "sales"
                    ],
                    [
                      30,
                      "hr"
                    ]
                  ],
                  "tables": {
                    "부서목록": "A1:B4"
                  }
                }
              ],
              "formulaCell": "C2",
              "fill": "C2:C4",
              "expect": [
                "dev",
                "sales",
                null
              ]
            }
          },
          {
            "id": "language-excel-p02-part-3",
            "title": "복합키 헬퍼[composite key]",
            "content": "=A2&B2",
            "displayContent": "# 복합키 헬퍼[composite key]\n# 두 열을 이어 하나의 키로 만든다 (조회 보조열)\n=A2&B2",
            "sheet": {
              "sheets": [
                {
                  "name": "주문",
                  "rows": [
                    [
                      "주문번호",
                      "매장",
                      "키"
                    ],
                    [
                      1,
                      "A"
                    ],
                    [
                      2,
                      "A"
                    ],
                    [
                      1,
                      "B"
                    ]
                  ]
                }
              ],
              "formulaCell": "C2",
              "fill": "C2:C4",
              "expect": [
                "1A",
                "2A",
                "1B"
              ]
            }
          }
        ]
      }
    ]
  },
  {
    "id": "git",
    "label": "Git",
    "folderName": "git",
    "lessons": [
      {
        "id": "language-git-p01",
        "title": "기본 흐름",
        "fileName": "P01.기본-흐름.yaml",
        "sourcePath": "assets/raw/syntax/git/P01.기본-흐름.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-git-p01-part-1",
            "title": "깃 상태 확인[git status]",
            "content": "git status",
            "displayContent": "# 깃 상태 확인[git status]\ngit status\n# 결과: 현재 브랜치와 변경 파일 목록 확인"
          },
          {
            "id": "language-git-p01-part-2",
            "title": "차이 확인[git diff]",
            "content": "git diff\ngit diff --staged",
            "displayContent": "# 차이 확인[git diff]\ngit diff # 아직 add 안 한 변경 내용\ngit diff --staged\n# 결과: 작업 트리와 스테이징 차이 확인",
            "sketch": " working          staging            HEAD\n    |                |                 |\n    +---- git diff --+                 |\n                     +- diff --staged -+\n\nworking = 고치는 중인 파일\nstaging = git add로 올려 둔 것\nHEAD    = 마지막 커밋"
          },
          {
            "id": "language-git-p01-part-3",
            "title": "스테이징[git add]",
            "content": "git add src/app.ts\ngit add .",
            "displayContent": "# 스테이징[git add]\ngit add src/app.ts # 이 파일만 커밋 대상(스테이지)에 올림\ngit add .\n# 결과: 지정 파일 또는 전체 변경을 스테이징",
            "sketch": " working        staging        HEAD\n app.ts* --add--> app.ts\n\n* = 고친 파일. add = 다음 커밋에 넣을 것으로 올린다\nadd . = 바뀐 파일 전부"
          },
          {
            "id": "language-git-p01-part-4",
            "title": "커밋[git commit]",
            "content": "git commit -m \"fix: handle null user response\"",
            "displayContent": "# 커밋[git commit]\ngit commit -m \"fix: handle null user response\"\n# 결과: 변경 이력을 메시지와 함께 저장",
            "sketch": "[전]\nA---B       <- main, HEAD\n[후]\nA---B---C   <- main, HEAD\n\nC = staging에 올린 내용으로 만든 새 커밋"
          },
          {
            "id": "language-git-p01-part-5",
            "title": "푸시[git push]",
            "content": "git push origin feature/login",
            "displayContent": "# 푸시[git push]\ngit push origin feature/login\n# 결과: 현재 브랜치 변경을 원격 저장소에 반영",
            "sketch": "[전]\nlocal   A---B---C   feature/login\norigin  A---B\n[후]\norigin  A---B---C   origin/feature/login\n\n내 커밋 C를 원격(origin)에 올린다"
          },
          {
            "id": "language-git-p01-part-19",
            "title": "첫 푸시와 연결[git push -u]",
            "content": "git push -u origin HEAD\ngit branch -vv",
            "displayContent": "# 첫 푸시와 연결[git push -u]\n# \"has no upstream branch\" 오류가 날 때\ngit push -u origin HEAD # 현재 브랜치를 같은 이름으로 올리고 연결. 다음부터는 git push만\ngit branch -vv # 브랜치마다 연결된 원격과 앞섬·뒤처짐 확인"
          },
          {
            "id": "language-git-p01-part-6",
            "title": "풀[git pull]",
            "content": "git pull origin main",
            "displayContent": "# 풀[git pull]\ngit pull origin main\n# 결과: 원격 main 최신 이력을 가져와 현재 브랜치에 반영",
            "sketch": "[전]\norigin  A---B---C---D   main\nlocal   A---B           main\n[후]\nlocal   A---B---C---D   main\n\npull = fetch(받기) + merge(합치기)"
          },
          {
            "id": "language-git-p01-part-20",
            "title": "푸시가 거부될 때[git pull --rebase]",
            "content": "git pull --rebase origin main\ngit push origin main",
            "displayContent": "# 푸시가 거부될 때[git pull --rebase]\ngit pull --rebase origin main # 원격 커밋을 먼저 받고 내 커밋을 그 뒤에 다시 쌓음\ngit push origin main",
            "sketch": "[전]\norigin/main  A---B---C\nmain         A---B---D      <- 푸시 거부 (rejected)\n[후]\nmain         A---B---C---D' <- 푸시 가능\n\n내 커밋 D를 원격 커밋 C 뒤로 옮긴다. 머지 커밋이 생기지 않는다"
          },
          {
            "id": "language-git-p01-part-7",
            "title": "브랜치 생성[git branch]",
            "content": "git branch feature/profile-page\ngit branch",
            "displayContent": "# 브랜치 생성[git branch]\ngit branch feature/profile-page # 브랜치 생성만 (이동은 안 함)\ngit branch\n# 결과: 새 브랜치 생성 후 목록 확인",
            "sketch": "A---B---C   main, feature/profile-page\n\n같은 커밋 C를 가리키는 이름표가 하나 더 생길 뿐\n(이동은 안 한다 — 이동은 switch)"
          },
          {
            "id": "language-git-p01-part-8",
            "title": "체크아웃[git checkout]",
            "content": "git checkout main\ngit checkout -b feature/cart",
            "displayContent": "# 체크아웃[git checkout]\ngit checkout main # main 브랜치로 이동 (switch 이전 방식)\ngit checkout -b feature/cart # -b = 새 브랜치를 만들고 즉시 이동"
          },
          {
            "id": "language-git-p01-part-10",
            "title": "스위치[git switch]",
            "content": "git switch main\ngit switch -c feature/search",
            "displayContent": "# 스위치[git switch]\ngit switch main # main 브랜치로 이동\ngit switch -c feature/search # -c = 만들면서 이동. 기능은 feature/, 긴급 수정은 hotfix/ 로 이름 붙임",
            "sketch": "A---B---C        main\n         \\\n          D      feature/search   <- HEAD\n\nswitch = HEAD(지금 위치)를 옮긴다\n-c = 브랜치를 만들면서 옮긴다"
          },
          {
            "id": "language-git-p01-part-11",
            "title": "머지[git merge]",
            "content": "git merge feature/cart",
            "displayContent": "# 머지[git merge]\ngit merge feature/cart\n# 결과: feature/cart 내용을 현재 브랜치에 병합",
            "sketch": "[전]\nA---B---C           main   <- HEAD\n     \\\n      D---E         feature/cart\n[후]\nA---B---C-------M   main   <- HEAD\n     \\         /\n      D-------E     feature/cart\n\nM = 두 갈래를 합친 머지 커밋"
          },
          {
            "id": "language-git-p01-part-21",
            "title": "머지 취소[git merge --abort]",
            "content": "git merge --abort",
            "displayContent": "# 머지 취소[git merge --abort]\ngit merge --abort # 충돌이 커서 다시 생각하고 싶을 때. 머지 시작 전으로 돌아감"
          },
          {
            "id": "language-git-p01-part-12",
            "title": "리베이스[git rebase]",
            "content": "git rebase main",
            "displayContent": "# 리베이스[git rebase]\ngit rebase main\n# 결과: 현재 커밋을 최신 main 위로 다시 정렬",
            "sketch": "[전]\nA---B---C            main\n     \\\n      D---E          feature   <- HEAD\n[후]\nA---B---C            main\n         \\\n          D'---E'    feature   <- HEAD\n\nD', E' = 같은 변경을 C 위에 다시 쌓은 새 커밋 (해시가 바뀐다)"
          },
          {
            "id": "language-git-p01-part-22",
            "title": "리베이스 충돌[--continue / --abort]",
            "content": "git status\ngit add src/app.ts\ngit rebase --continue\ngit rebase --abort",
            "displayContent": "# 리베이스 충돌[--continue / --abort]\ngit status # 충돌 난 파일 확인 후 직접 고침\ngit add src/app.ts # 고쳤다고 표시. commit은 하지 않는다\ngit rebase --continue # 다음 커밋으로 진행. 충돌이 또 나면 반복\n# 포기하고 처음으로 돌아갈 때\ngit rebase --abort"
          },
          {
            "id": "language-git-p01-part-13",
            "title": "충돌 해결[merge conflict resolution]",
            "content": "git status\ngit add src/app.ts\ngit commit -m \"fix: resolve merge conflict\"",
            "displayContent": "# 충돌 해결[merge conflict resolution]\ngit status # 무엇이 바뀌었는지 먼저 확인\ngit add src/app.ts # 커밋할 파일 선택\ngit commit -m \"fix: resolve merge conflict\"\n# 결과: 충돌 파일 수정 후 병합 마무리"
          },
          {
            "id": "language-git-p01-part-14",
            "title": "리셋[git reset]",
            "content": "git reset --soft HEAD~1",
            "displayContent": "# 리셋[git reset]\ngit reset --soft HEAD~1\n# 결과: 마지막 커밋만 취소하고 변경 내용은 유지",
            "sketch": "[전]\nA---B---C   <- HEAD\n[후]\nA---B       <- HEAD\n\nC의 변경은 staging에 그대로 남는다 (바로 다시 커밋 가능)"
          },
          {
            "id": "language-git-p01-part-15",
            "title": "리버트[git revert]",
            "content": "git revert abc1234",
            "displayContent": "# 리버트[git revert]\ngit revert abc1234\n# 결과: 특정 커밋을 되돌리는 새 커밋 생성",
            "sketch": "[전]\nA---B---C        <- HEAD\n[후]\nA---B---C---B'   <- HEAD\n\nB' = B를 반대로 되돌리는 새 커밋\n기록을 지우지 않아 이미 push한 브랜치에도 안전하다"
          },
          {
            "id": "language-git-p01-part-16",
            "title": "체리픽[git cherry-pick]",
            "content": "git cherry-pick abc1234",
            "displayContent": "# 체리픽[git cherry-pick]\ngit cherry-pick abc1234\n# 결과: 필요한 커밋 하나만 현재 브랜치에 가져옴",
            "sketch": "A---B---C---D'   main      <- HEAD\n     \\\n      D---E      feature\n\nD' = feature의 커밋 D 하나만 복사해 main에 얹은 것"
          },
          {
            "id": "language-git-p01-part-18",
            "title": "작업 저장 흐름[diff -> add -> commit]",
            "content": "git diff\ngit add .\ngit commit -m \"feat: update dashboard widgets\"",
            "displayContent": "# 작업 저장 흐름[diff -> add -> commit]\ngit diff # 변경 내용 검토\ngit add . # 현재 폴더 아래 변경 전부 스테이지\ngit commit -m \"feat: update dashboard widgets\"\n# 결과: 변경 검토 후 저장"
          }
        ]
      },
      {
        "id": "language-git-p02",
        "title": "실무 패턴",
        "fileName": "P02.실무-패턴.yaml",
        "sourcePath": "assets/raw/syntax/git/P02.실무-패턴.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-git-p02-part-12",
            "title": "원격 삭제 브랜치 정리[git fetch --prune]",
            "content": "git fetch --prune origin",
            "displayContent": "# 원격 삭제 브랜치 정리[git fetch --prune]\ngit fetch --prune origin\n# 결과: 원격에서 이미 삭제된 origin/* 추적 브랜치를 정리",
            "sketch": "GitHub              main\n[전]\norigin/        main  feature/old\n[후]\norigin/        main\n\nGitHub에서 이미 지운 브랜치의 이름표(origin/feature/old)를 정리한다"
          },
          {
            "id": "language-git-p02-part-14",
            "title": "로그 비교[git log --oneline --graph]",
            "content": "git log --oneline --graph --decorate",
            "displayContent": "# 로그 비교[git log --oneline --graph]\ngit log --oneline --graph --decorate\n# 결과: 브랜치 이력 구조를 한눈에 확인",
            "sketch": "* 9f1c2ab (HEAD -> main) merge feature/cart\n|\\\n| * 4d5e6f7 (feature/cart) add cart\n* | 1a2b3c4 fix header\n|/\n* 0aa11bb init\n\n* = 커밋, | / \\ = 브랜치 갈래 (출력 예시)"
          },
          {
            "id": "language-git-p02-part-15",
            "title": "이력 추적[git blame]",
            "content": "git blame src/app.ts",
            "displayContent": "# 이력 추적[git blame]\ngit blame src/app.ts\n# 결과: 각 줄의 마지막 수정 커밋과 작성자 확인"
          },
          {
            "id": "language-git-p02-part-20",
            "title": "언제 바뀌었나 찾기[log -p / -S]",
            "content": "git log -p -- src/app.ts\ngit log -S \"handleLogin\" --oneline",
            "displayContent": "# 언제 바뀌었나 찾기[log -p / -S]\ngit log -p -- src/app.ts # 이 파일의 커밋과 변경 내용만\ngit log -S \"handleLogin\" --oneline # 이 글자가 추가되거나 사라진 커밋. 지워진 코드를 찾을 때"
          },
          {
            "id": "language-git-p02-part-16",
            "title": "커밋 보기[git show]",
            "content": "git show HEAD~1",
            "displayContent": "# 커밋 보기[git show]\ngit show HEAD~1\n# 결과: 바로 전 커밋의 diff와 메타데이터 확인"
          },
          {
            "id": "language-git-p02-part-17",
            "title": "스태시[git stash]",
            "content": "git stash",
            "displayContent": "# 스태시[git stash]\ngit stash\n# 결과: 현재 변경을 임시로 치움",
            "sketch": "[전]\nworking    app.ts*   <- 고치는 중\n[후]\nworking    (깨끗함)\nstash@{0}  app.ts*   <- 서랍에 보관\n\n급한 일로 브랜치를 옮기기 전에 하던 걸 잠시 치운다"
          },
          {
            "id": "language-git-p02-part-21",
            "title": "새 파일까지 스태시[git stash -u]",
            "content": "git stash push -u -m \"wip: login form\"\ngit stash apply stash@{0}",
            "displayContent": "# 새 파일까지 스태시[git stash -u]\n# 기본 stash는 아직 add한 적 없는 새 파일을 남겨 둔다\ngit stash push -u -m \"wip: login form\" # -u 새 파일 포함, -m 목록에서 알아볼 이름\ngit stash apply stash@{0} # 꺼내되 목록에는 남김"
          },
          {
            "id": "language-git-p02-part-18",
            "title": "스태시 목록[git stash list]",
            "content": "git stash list",
            "displayContent": "# 스태시 목록[git stash list]\ngit stash list\n# 결과: 임시 저장한 항목 목록 확인"
          },
          {
            "id": "language-git-p02-part-19",
            "title": "스태시 복원[git stash pop]",
            "content": "git stash pop",
            "displayContent": "# 스태시 복원[git stash pop]\ngit stash pop\n# 결과: 마지막 스태시를 복원하고 목록에서 제거",
            "sketch": "[전]\nstash@{0}  app.ts*\nworking    (깨끗함)\n[후]\nworking    app.ts*   <- 꺼내 옴\n\npop = 꺼내면서 서랍에서 지운다 (apply는 서랍에 남긴다)"
          }
        ]
      },
      {
        "id": "language-git-temp",
        "title": "커밋 메시지 규칙",
        "fileName": "P03.커밋-메시지-규칙.yaml",
        "sourcePath": "assets/raw/syntax/git/P03.커밋-메시지-규칙.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-git-temp-part-1",
            "title": "기본 구조[conventional commits]",
            "content": "git commit -m \"feat(auth): add oauth login\"",
            "displayContent": "# 기본 구조[conventional commits]\n# <type>(<scope>): <subject>\n#\n# <body>\n#\n# <footer>\ngit commit -m \"feat(auth): add oauth login\""
          },
          {
            "id": "language-git-temp-part-2",
            "title": "feat - 새 기능[feat]",
            "content": "git commit -m \"feat(player): add progress bar to music player\"",
            "displayContent": "# feat - 새 기능[feat]\ngit commit -m \"feat(player): add progress bar to music player\" # feat = 새 기능, (player) = 범위"
          },
          {
            "id": "language-git-temp-part-3",
            "title": "fix - 버그 수정[fix]",
            "content": "git commit -m \"fix(api): handle 404 error gracefully\"",
            "displayContent": "# fix - 버그 수정[fix]\ngit commit -m \"fix(api): handle 404 error gracefully\" # fix = 버그 수정"
          },
          {
            "id": "language-git-temp-part-4",
            "title": "docs · style · test[동작이 그대로인 변경]",
            "content": "git commit -m \"docs(readme): add setup guide for devs\"\ngit commit -m \"style: apply prettier formatting\"\ngit commit -m \"test: add unit tests for utils\"",
            "displayContent": "# docs · style · test[동작이 그대로인 변경]\ngit commit -m \"docs(readme): add setup guide for devs\" # docs = 문서만 변경\ngit commit -m \"style: apply prettier formatting\" # style = 포맷만 변경\ngit commit -m \"test: add unit tests for utils\" # test = 테스트 추가·수정, 범위 생략 가능"
          },
          {
            "id": "language-git-temp-part-6",
            "title": "refactor - 구조 개선[refactor]",
            "content": "git commit -m \"refactor(auth): extract token logic into utils\"",
            "displayContent": "# refactor - 구조 개선[refactor] — 동작 변화 없음\ngit commit -m \"refactor(auth): extract token logic into utils\""
          },
          {
            "id": "language-git-temp-part-9",
            "title": "perf · chore · ci[성능·잡무·자동화]",
            "content": "git commit -m \"perf(db): optimize query speed\"\ngit commit -m \"chore(deps): bump react to v18.2.0\"\ngit commit -m \"ci: add build cache to github actions\"",
            "displayContent": "# perf · chore · ci[성능·잡무·자동화]\ngit commit -m \"perf(db): optimize query speed\" # perf = 성능 개선\ngit commit -m \"chore(deps): bump react to v18.2.0\" # chore = 빌드·설정·의존성\ngit commit -m \"ci: add build cache to github actions\" # ci = CI 설정 변경"
          },
          {
            "id": "language-git-temp-part-13",
            "title": "body로 이유 적기[commit body]",
            "content": "git commit -m \"$(cat <<'EOF'\nfix(api): handle null user response\n\nUpstream sometimes returns null user; guard before access.\nEOF\n)\"",
            "displayContent": "# body로 이유 적기[commit body]\n# subject는 무엇을, body는 왜를 적는다\ngit commit -m \"$(cat <<'EOF'\nfix(api): handle null user response\n\nUpstream sometimes returns null user; guard before access.\nEOF\n)\""
          },
          {
            "id": "language-git-temp-part-14",
            "title": "footer로 이슈 연결[closes]",
            "content": "git commit -m \"$(cat <<'EOF'\nfeat(auth): add oauth login\n\nCloses #123\nEOF\n)\"",
            "displayContent": "# footer로 이슈 연결[closes]\ngit commit -m \"$(cat <<'EOF'\nfeat(auth): add oauth login\n\nCloses #123\nEOF\n)\""
          }
        ]
      },
      {
        "id": "language-git-p04",
        "title": "복구 정리",
        "fileName": "P04.복구-정리.yaml",
        "sourcePath": "assets/raw/syntax/git/P04.복구-정리.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-git-p04-part-1",
            "title": "전역 설정[git config --global]",
            "content": "git config --global user.name \"kim\"\ngit config --global user.email \"kim@example.com\"",
            "displayContent": "# 전역 설정[git config --global]\ngit config --global user.name \"kim\" # 커밋 작성자 이름 (이 PC 전체)\ngit config --global user.email \"kim@example.com\"\n# 결과: 커밋에 기록될 이름과 이메일 설정"
          },
          {
            "id": "language-git-p04-part-2",
            "title": "저장소 시작[git init / clone]",
            "content": "git init\ngit clone https://github.com/user/repo.git",
            "displayContent": "# 저장소 시작[git init / clone]\ngit init # 현재 폴더에 .git 생성 → 저장소 시작\ngit clone https://github.com/user/repo.git\n# 결과: 새 저장소 생성 또는 원격 저장소 복제"
          },
          {
            "id": "language-git-p04-part-3",
            "title": "마지막 커밋에 덧붙이기[git commit --amend]",
            "content": "git commit --amend --no-edit\n\ngit commit --amend",
            "displayContent": "# 마지막 커밋에 덧붙이기[git commit --amend]\ngit commit --amend --no-edit # 직전 커밋에 스테이지 내용 합침, 메시지는 그대로\n# 결과: 메시지 수정 없이 방금 변경분을 마지막 커밋에 합침\n\ngit commit --amend\n# 결과: 마지막 커밋 메시지를 수정",
            "sketch": "[전]\nA---B---C    <- HEAD\n[후]\nA---B---C'   <- HEAD\n\nC' = C에 staging 내용을 더해 다시 만든 커밋 (해시가 바뀐다)\n--no-edit = 메시지는 그대로"
          },
          {
            "id": "language-git-p04-part-4",
            "title": "커밋 취소 - 변경 유지[git reset HEAD~1]",
            "content": "git reset HEAD~1\n\ngit reset HEAD~3",
            "displayContent": "# 커밋 취소 - 변경 유지[git reset HEAD~1]\ngit reset HEAD~1 # 직전 커밋 취소, 변경은 파일에 남김\n# 결과: 최근 커밋 1개를 취소하고 변경 내용은 남김\n\ngit reset HEAD~3\n# 결과: 최근 커밋 3개를 취소하고 변경 내용은 남김",
            "sketch": "[전]\nA---B---C   <- HEAD\n[후]\nA---B       <- HEAD\n\nC의 변경은 파일에 남는다 (staging에서는 내려감)\n--soft = staging에도 남김, --hard = 파일에서도 지움"
          },
          {
            "id": "language-git-p04-part-5",
            "title": "커밋 취소 - 변경 폐기[git reset --hard]",
            "content": "git reset HEAD~1 --hard",
            "displayContent": "# 커밋 취소 - 변경 폐기[git reset --hard]\ngit reset HEAD~1 --hard\n# 결과: 최근 커밋과 변경 내용을 모두 버림 (복구 어려움, 주의)",
            "sketch": "[전]\nA---B---C   <- HEAD\n[후]\nA---B       <- HEAD\n\nC의 변경이 파일에서도 사라진다\n되살리려면 reflog (P06)"
          },
          {
            "id": "language-git-p04-part-6",
            "title": "원격 상태로 초기화[reset --hard origin]",
            "content": "git fetch origin\ngit reset --hard origin/main",
            "displayContent": "# 원격 상태로 초기화[reset --hard origin]\ngit fetch origin # 원격 이력만 받아 옴 (합치지 않음)\ngit reset --hard origin/main\n# 결과: 로컬 브랜치를 원격 main과 완전히 동일하게 맞춤",
            "sketch": "origin/main  A---B---X---Y\n[전]\nmain    A---B---C---D   <- HEAD\n[후]\nmain    A---B---X---Y   <- HEAD\n\nC, D = 원격에 없는 내 커밋 → 버려진다"
          },
          {
            "id": "language-git-p04-part-7",
            "title": "브랜치 이름 변경[git branch -m]",
            "content": "git branch -m master main",
            "displayContent": "# 브랜치 이름 변경[git branch -m]\ngit branch -m master main\n# 결과: 로컬 master 브랜치를 main으로 이름 변경"
          },
          {
            "id": "language-git-p04-part-8",
            "title": "로컬 브랜치 강제 삭제[git branch -D]",
            "content": "git branch -D feature/login",
            "displayContent": "# 로컬 브랜치 강제 삭제[git branch -D]\ngit branch -D feature/login\n# 결과: 병합 여부와 상관없이 로컬 브랜치 삭제"
          },
          {
            "id": "language-git-p04-part-9",
            "title": "병합된 브랜치 일괄 삭제[branch --merged]",
            "content": "git branch --merged | grep -v \"\\*\" | xargs -n 1 git branch -d",
            "displayContent": "# 병합된 브랜치 일괄 삭제[branch --merged]\ngit branch --merged | grep -v \"\\*\" | xargs -n 1 git branch -d\n# 결과: 현재 브랜치에 이미 병합된 로컬 브랜치를 한 번에 정리"
          },
          {
            "id": "language-git-p04-part-10",
            "title": "원격 브랜치 삭제[git push -d]",
            "content": "git push origin -d feature/login",
            "displayContent": "# 원격 브랜치 삭제[git push -d]\ngit push origin -d feature/login\n# 결과: 원격 저장소의 feature/login 브랜치 삭제"
          }
        ]
      },
      {
        "id": "language-git-p05",
        "title": "실무 시나리오",
        "fileName": "P05.실무-시나리오.yaml",
        "sourcePath": "assets/raw/syntax/git/P05.실무-시나리오.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-git-p05-part-1",
            "title": "페치로 최신 맞추기[fetch]",
            "content": "git fetch origin\ngit log --oneline HEAD..origin/main",
            "displayContent": "# 페치로 최신 맞추기[fetch]\n# 원격 이력만 가져오고 내 브랜치와 작업 트리는 건드리지 않는다\ngit fetch origin\ngit log --oneline HEAD..origin/main # 원격에만 있는 커밋 목록",
            "sketch": "main         A---B           <- HEAD\norigin/main  A---B---C---D\n                     +---+\n\nHEAD..origin/main = 원격엔 있고 내겐 없는 커밋 (C, D)"
          },
          {
            "id": "language-git-p05-part-2",
            "title": "브랜치 만들고 main에 머지[branch + merge]",
            "content": "git status\ngit switch main\ngit pull origin main\ngit switch -c feature/login\ngit switch main\ngit merge feature/login\ngit push origin main",
            "displayContent": "# 브랜치 만들고 main에 머지[branch + merge]\ngit status # 남은 변경이 없는지 확인\ngit switch main # 기준 브랜치로\ngit pull origin main # 최신 상태로\ngit switch -c feature/login # -c = 만들면서 이동\n# ... 작업 후 ...\ngit switch main\ngit merge feature/login # 현재 브랜치(main)에 합침\ngit push origin main # 원격에 올림"
          },
          {
            "id": "language-git-p05-part-6",
            "title": "커밋 스쿼시[squash]",
            "content": "git reset --soft HEAD~3\ngit commit -m \"feat(auth): add oauth login\"\ngit push --force-with-lease origin feature/login",
            "displayContent": "# 커밋 스쿼시[squash]\n# 최근 커밋 3개를 스테이징에 풀어 한 커밋으로 다시 묶는다\ngit reset --soft HEAD~3\ngit commit -m \"feat(auth): add oauth login\" # 수정 커밋\ngit push --force-with-lease origin feature/login # 원격이 내가 본 상태일 때만 덮어씀",
            "sketch": "[전]\nA---B---C---D   <- HEAD\n[후]\nA---S           <- HEAD\n\nS = B, C, D를 하나로 합친 커밋\n이미 push한 브랜치라 --force-with-lease로 덮어쓴다"
          },
          {
            "id": "language-git-p05-part-9",
            "title": "원격 확인[remote -v / show]",
            "content": "git remote -v\ngit remote show origin",
            "displayContent": "# 원격 확인[remote -v / show]\ngit remote -v # -v 원격 이름과 주소\ngit remote show origin # 추적 브랜치 등 상세 정보"
          },
          {
            "id": "language-git-p05-part-10",
            "title": "오리진 URL 변경[remote set-url]",
            "content": "git remote -v\ngit remote set-url origin https://github.com/user/repo.git\ngit remote -v\ngit push -u origin main",
            "displayContent": "# 오리진 URL 변경[remote set-url]\ngit remote -v # 등록된 원격 이름과 URL\ngit remote set-url origin https://github.com/user/repo.git # 저장소를 옮겼을 때 주소만 교체\ngit remote -v\ngit push -u origin main # -u 이후 git push만으로 이 브랜치에 올림"
          }
        ]
      },
      {
        "id": "language-git-p06",
        "title": "태그 복구 무시",
        "fileName": "P06.태그-복구-무시.yaml",
        "sourcePath": "assets/raw/syntax/git/P06.태그-복구-무시.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-git-p06-part-1",
            "title": "태그[git tag]",
            "content": "git tag -a v1.0.0 -m \"release 1.0.0\"\ngit push origin v1.0.0",
            "displayContent": "# 태그[git tag]\ngit tag -a v1.0.0 -m \"release 1.0.0\" # -a 작성자·메시지가 있는 주석 태그\ngit push origin v1.0.0 # 태그는 일반 push로 안 올라가 따로 올림",
            "sketch": "A---B---C---D   main\n        |\n     v1.0.0\n\n커밋 C에 붙인 이름표. 브랜치와 달리 움직이지 않는다"
          },
          {
            "id": "language-git-p06-part-2",
            "title": "변경 되돌리기[git restore]",
            "content": "git restore src/app.ts\ngit restore --staged src/app.ts",
            "displayContent": "# 변경 되돌리기[git restore]\ngit restore src/app.ts # 작업 중 변경을 버림. 되돌릴 수 없음\ngit restore --staged src/app.ts # 스테이징만 취소. 파일 내용은 유지",
            "sketch": " working         staging         HEAD\n app.ts* <-----  app.ts  <-----  app.ts\n     restore         restore --staged\n\nrestore          = 고친 내용을 버린다\nrestore --staged = add만 취소한다 (고친 내용은 남음)"
          },
          {
            "id": "language-git-p06-part-8",
            "title": "추적 안 된 파일 지우기[git clean]",
            "content": "git clean -nd\ngit clean -fd",
            "displayContent": "# 추적 안 된 파일 지우기[git clean]\n# restore는 새로 만든 파일을 지우지 않는다\ngit clean -nd # -n 지울 목록만 미리 보기, -d 폴더 포함\ngit clean -fd # 실제로 삭제. 커밋한 적이 없어 되살릴 수 없음"
          },
          {
            "id": "language-git-p06-part-3",
            "title": "이동 기록 복구[git reflog]",
            "content": "git reflog\ngit reset --hard HEAD@{1}",
            "displayContent": "# 이동 기록 복구[git reflog]\ngit reflog # HEAD 이동 기록. reset으로 잃은 커밋도 찾을 수 있음\ngit reset --hard HEAD@{1} # HEAD의 직전 위치로 복구",
            "sketch": "[전]\nA---B       <- HEAD   (reset --hard로 C를 잃음)\n[후]\nA---B---C   <- HEAD   (HEAD@{1}로 되돌아감)\n\nreflog = HEAD가 지나간 자리 기록\nHEAD@{1} = 바로 전에 HEAD가 있던 커밋 (여기선 C)"
          },
          {
            "id": "language-git-p06-part-4",
            "title": "추적 제외[.gitignore]",
            "content": "node_modules/\ndist/\n.env\n*.log",
            "displayContent": "# 추적 제외[.gitignore] — 실제 파일에서 #는 줄 맨 앞에 있을 때만 주석\nnode_modules/ # /로 끝나면 폴더\ndist/ # 빌드 결과물. 다시 만들 수 있어 올리지 않음\n.env # 비밀값은 커밋 금지\n*.log # 확장자가 .log인 파일 전부"
          },
          {
            "id": "language-git-p06-part-5",
            "title": "예외로 추적[.gitignore !]",
            "content": ".env*\n!.env.example",
            "displayContent": "# 예외로 추적[.gitignore !]\n.env* # .env로 시작하는 파일 모두 무시\n!.env.example # !는 예외. 무시 규칙보다 아래에 적음",
            "sketch": ".env           무시\n.env.local     무시\n.env.example   추적   <- !로 되살림\n\n규칙이 겹치면 마지막에 맞는 줄이 이긴다\n! 줄을 위에 두면 아래 .env*가 다시 무시한다"
          },
          {
            "id": "language-git-p06-part-6",
            "title": "폴더 안 파일 하나만 추적[folder/*]",
            "content": "config/*\n!config/settings.json",
            "displayContent": "# 폴더 안 파일 하나만 추적[folder/*]\nconfig/* # 폴더 자체가 아니라 안의 내용을 무시\n!config/settings.json # 이 파일만 추적",
            "sketch": "[안 됨]\nconfig/                 폴더째 무시. 안을 들여다보지 않는다\n!config/settings.json   그래서 이 줄이 안 먹는다\n\n[됨]\nconfig/*                안의 내용만 무시\n!config/settings.json   settings.json만 추적"
          },
          {
            "id": "language-git-p06-part-7",
            "title": "이미 추적 중인 파일 무시하기[git rm --cached]",
            "content": "git rm -r --cached .\ngit add .\ngit commit -m \"chore: apply .gitignore rules\"",
            "displayContent": "# 이미 추적 중인 파일 무시하기[git rm --cached]\ngit rm -r --cached . # 추적 목록에서만 뺌. 내 폴더의 파일은 남음\ngit add . # .gitignore를 적용해 다시 스테이징\ngit commit -m \"chore: apply .gitignore rules\" # 커밋해야 추적 제외가 반영됨",
            "sketch": ".gitignore에 .env를 적었는데 계속 추적될 때\n\n       추적 목록      내 폴더\n[전]   app.ts .env    app.ts .env\n[후]   app.ts         app.ts .env   <- 파일은 남음\n\n파일 하나면 git rm --cached .env 로 충분하다\n하던 작업은 먼저 커밋해 둔다 (add . 에 섞이지 않게)\n이미 올린 비밀값은 이력에 남으니 키를 새로 발급한다"
          }
        ]
      }
    ]
  },
  {
    "id": "go",
    "label": "Go",
    "folderName": "go",
    "lessons": [
      {
        "id": "language-go-p01",
        "title": "기본 패턴",
        "fileName": "P01.기본-패턴.yaml",
        "sourcePath": "assets/raw/syntax/go/P01.기본-패턴.yaml",
        "language": "go",
        "parts": [
          {
            "id": "language-go-p01-part-1",
            "title": "변수 선언[:= / var]",
            "content": "userName := \"kim\"\nvar userAge int = 30\nfmt.Println(userName, userAge)",
            "displayContent": "// 변수 선언[:= / var]\n// := 는 함수 안에서 타입 추론으로 선언한다\nuserName := \"kim\"\nvar userAge int = 30 // var 이름 타입 = 값 — 함수 밖에서도 쓸 수 있는 선언\nfmt.Println(userName, userAge)\n// 결과: kim 30"
          },
          {
            "id": "language-go-p01-part-2",
            "title": "기본 타입[int float64 string bool]",
            "content": "var count int = 3\nvar ratio float64 = 1.5\nvar label string = \"go\"\nvar ok bool = true\nfmt.Println(count, ratio, label, ok)",
            "displayContent": "// 기본 타입[int float64 string bool]\nvar count int = 3 // 정수\nvar ratio float64 = 1.5 // 소수는 보통 float64\nvar label string = \"go\" // 문자열\nvar ok bool = true // 참/거짓\nfmt.Println(count, ratio, label, ok)\n// 결과: 3 1.5 go true"
          },
          {
            "id": "language-go-p01-part-3",
            "title": "상수[const]",
            "content": "const serviceName = \"gmtl\"\nconst maxRetry = 3\nfmt.Println(serviceName, maxRetry)",
            "displayContent": "// 상수[const]\nconst serviceName = \"gmtl\" // 컴파일 시점에 정해지는 값, 변경 불가\nconst maxRetry = 3 // 타입을 안 써도 쓰는 곳에 맞춰짐\nfmt.Println(serviceName, maxRetry)\n// 결과: gmtl 3"
          },
          {
            "id": "language-go-p01-part-4",
            "title": "이오타[iota]",
            "content": "const (\n\tStatusReady = iota\n\tStatusRunning\n\tStatusDone\n)\nfmt.Println(StatusReady, StatusRunning, StatusDone)",
            "displayContent": "// 이오타[iota] — const 블록에서 0부터 자동 증가\nconst (\n\tStatusReady = iota // iota는 0부터 시작\n\tStatusRunning // 값을 생략하면 위 식 반복 → 1\n\tStatusDone // → 2\n)\nfmt.Println(StatusReady, StatusRunning, StatusDone)\n// 결과: 0 1 2"
          },
          {
            "id": "language-go-p01-part-5",
            "title": "조건문[if / else]",
            "content": "userAge := 30\nif userAge >= 20 {\n\tfmt.Println(\"adult\")\n} else {\n\tfmt.Println(\"minor\")\n}",
            "displayContent": "// 조건문[if / else]\nuserAge := 30 // 비교할 값\nif userAge >= 20 { // 조건에 괄호 없음, 중괄호는 필수\n\tfmt.Println(\"adult\") // 조건이 true라 실행\n} else { // else는 닫는 } 와 같은 줄에\n\tfmt.Println(\"minor\") // 이번엔 건너뜀\n}\n// 결과: adult"
          },
          {
            "id": "language-go-p01-part-6",
            "title": "반복문[for]",
            "content": "count := 0\nfor count < 3 {\n\tcount++\n}\nfmt.Println(count)",
            "displayContent": "// 반복문[for] — Go에는 while이 없고 for만 쓴다\ncount := 0\nfor count < 3 { // 조건만 쓰면 while처럼 동작\n\tcount++ // 1 증가 — 문장일 뿐 값이 아님\n}\nfmt.Println(count)\n// 결과: 3"
          },
          {
            "id": "language-go-p01-part-7",
            "title": "범위 순회[for range]",
            "content": "scoreList := []int{10, 20, 30}\nfor index, score := range scoreList {\n\tfmt.Println(index, score)\n}",
            "displayContent": "// 범위 순회[for range]\nscoreList := []int{10, 20, 30} // int 슬라이스\nfor index, score := range scoreList { // range → (인덱스, 값)을 차례로 꺼냄\n\tfmt.Println(index, score) // 0 10, 1 20, 2 30\n}\n// 결과: 0 10 / 1 20 / 2 30"
          },
          {
            "id": "language-go-p01-part-8",
            "title": "분기[switch]",
            "content": "role := \"admin\"\nswitch role {\ncase \"admin\":\n\tfmt.Println(\"full\")\ncase \"member\":\n\tfmt.Println(\"read\")\ndefault:\n\tfmt.Println(\"none\")\n}",
            "displayContent": "// 분기[switch]\nrole := \"admin\" // 분기 기준 값\nswitch role { // 일치하는 case 하나만 실행 (break 불필요)\ncase \"admin\": // 일치 → 여기만 실행\n\tfmt.Println(\"full\") // 출력 후 자동으로 빠져나감\ncase \"member\": // role이 member일 때\n\tfmt.Println(\"read\") // 이번엔 실행 안 됨\ndefault: // 어느 case에도 안 맞을 때\n\tfmt.Println(\"none\") // 기본 처리\n}\n// 결과: full"
          },
          {
            "id": "language-go-p01-part-9",
            "title": "함수[func]",
            "content": "func add(numA int, numB int) int {\n\treturn numA + numB\n}\n\nfmt.Println(add(3, 4))",
            "displayContent": "// 함수[func] — 매개변수·반환 타입을 이름 뒤에 쓴다\nfunc add(numA int, numB int) int {\n\treturn numA + numB // int 반환\n}\n\nfmt.Println(add(3, 4))\n// 결과: 7"
          },
          {
            "id": "language-go-p01-part-10",
            "title": "다중 반환[multiple return]",
            "content": "func divide(numA int, numB int) (int, bool) {\n\tif numB == 0 {\n\t\treturn 0, false\n\t}\n\treturn numA / numB, true\n}\n\nquotient, ok := divide(10, 2)\nfmt.Println(quotient, ok)",
            "displayContent": "// 다중 반환[multiple return]\nfunc divide(numA int, numB int) (int, bool) { // 반환값 두 개: 몫, 성공 여부\n\tif numB == 0 { // 0으로 나누기 방지\n\t\treturn 0, false // 실패 표시\n\t}\n\treturn numA / numB, true // 정수 나눗셈 결과와 성공\n}\n\nquotient, ok := divide(10, 2) // 두 값을 한 번에 받음\nfmt.Println(quotient, ok)\n// 결과: 5 true"
          },
          {
            "id": "language-go-p01-part-11",
            "title": "이름 있는 반환[named return]",
            "content": "func sumPair(numA int, numB int) (sum int) {\n\tsum = numA + numB\n\treturn\n}\n\nfmt.Println(sumPair(2, 3))",
            "displayContent": "// 이름 있는 반환[named return]\nfunc sumPair(numA int, numB int) (sum int) { // 반환값에 이름 sum — 0으로 시작하는 변수\n\tsum = numA + numB // 이름 붙은 반환 변수에 대입\n\treturn // 값 없이 return → sum 반환\n}\n\nfmt.Println(sumPair(2, 3))\n// 결과: 5"
          },
          {
            "id": "language-go-p01-part-12",
            "title": "가변 인자[variadic ...]",
            "content": "func total(nums ...int) int {\n\tsum := 0\n\tfor _, n := range nums {\n\t\tsum += n\n\t}\n\treturn sum\n}\n\nfmt.Println(total(1, 2, 3))",
            "displayContent": "// 가변 인자[variadic ...]\nfunc total(nums ...int) int { // ...int → 개수 제한 없이 받아 슬라이스로\n\tsum := 0 // 합계 시작값\n\tfor _, n := range nums { // _ = 인덱스는 버림\n\t\tsum += n // 누적\n\t}\n\treturn sum // 합계 반환\n}\n\nfmt.Println(total(1, 2, 3))\n// 결과: 6"
          },
          {
            "id": "language-go-p01-part-13",
            "title": "슬라이스[slice]",
            "content": "skills := []string{\"go\", \"sql\"}\nfmt.Println(skills[0], len(skills))",
            "displayContent": "// 슬라이스[slice]\nskills := []string{\"go\", \"sql\"} // []타입{값...} → 길이가 늘어나는 슬라이스\nfmt.Println(skills[0], len(skills))\n// 결과: go 2"
          },
          {
            "id": "language-go-p01-part-14",
            "title": "슬라이스 추가[append]",
            "content": "valueList := []int{1, 2}\nvalueList = append(valueList, 3, 4)\nfmt.Println(valueList)",
            "displayContent": "// 슬라이스 추가[append]\nvalueList := []int{1, 2} // 원본 [1 2]\nvalueList = append(valueList, 3, 4) // append는 새 슬라이스를 반환 → 다시 대입 필수\nfmt.Println(valueList)\n// 결과: [1 2 3 4]"
          },
          {
            "id": "language-go-p01-part-15",
            "title": "맵[map]",
            "content": "userMap := map[string]string{\n\t\"name\": \"lee\",\n\t\"role\": \"admin\",\n}\nfmt.Println(userMap[\"name\"])",
            "displayContent": "// 맵[map]\nuserMap := map[string]string{ // map[키타입]값타입\n\t\"name\": \"lee\", // 키: 값,\n\t\"role\": \"admin\", // 마지막 줄에도 쉼표 필수\n}\nfmt.Println(userMap[\"name\"])\n// 결과: lee"
          },
          {
            "id": "language-go-p01-part-16",
            "title": "맵 존재 확인[comma ok]",
            "content": "roleMap := map[string]string{\"kim\": \"admin\"}\nroleValue, ok := roleMap[\"kim\"]\nfmt.Println(roleValue, ok)",
            "displayContent": "// 맵 존재 확인[comma ok]\nroleMap := map[string]string{\"kim\": \"admin\"} // 한 줄 맵\nroleValue, ok := roleMap[\"kim\"] // 두 번째 값 ok → 키가 있었는지 (없으면 빈 값 + false)\nfmt.Println(roleValue, ok)\n// 결과: admin true"
          }
        ]
      },
      {
        "id": "language-go-p02",
        "title": "실무 패턴",
        "fileName": "P02.실무-패턴.yaml",
        "sourcePath": "assets/raw/syntax/go/P02.실무-패턴.yaml",
        "language": "go",
        "parts": [
          {
            "id": "language-go-p02-part-1",
            "title": "구조체[struct]",
            "content": "type User struct {\n\tName  string\n\tAge   int\n\tAdmin bool\n}\n\nuserItem := User{Name: \"park\", Age: 25, Admin: true}\nfmt.Println(userItem.Name, userItem.Admin)",
            "displayContent": "// 구조체[struct]\ntype User struct { // 필드 묶음 타입 (클래스 대신)\n\tName  string // 대문자 시작 = 패키지 밖에 공개\n\tAge   int // 나이\n\tAdmin bool // 관리자 여부\n}\n\nuserItem := User{Name: \"park\", Age: 25, Admin: true} // 필드 이름: 값 으로 생성\nfmt.Println(userItem.Name, userItem.Admin)\n// 결과: park true"
          },
          {
            "id": "language-go-p02-part-2",
            "title": "메서드[pointer receiver]",
            "content": "type Counter struct {\n\tValue int\n}\n\nfunc (c *Counter) Inc() {\n\tc.Value++\n}\n\ncounter := &Counter{Value: 1}\ncounter.Inc()\nfmt.Println(counter.Value)",
            "displayContent": "// 메서드[pointer receiver] — 필드를 바꿀 때 포인터 리시버가 흔하다\ntype Counter struct {\n\tValue int // 바꿀 값\n}\n\nfunc (c *Counter) Inc() { // (c *Counter) = 이 메서드의 주인. * → 원본을 수정\n\tc.Value++ // 포인터라 원본 값이 바뀜\n}\n\ncounter := &Counter{Value: 1} // & → 구조체를 만들고 주소를 받음\ncounter.Inc() // 1 → 2\nfmt.Println(counter.Value)\n// 결과: 2"
          },
          {
            "id": "language-go-p02-part-3",
            "title": "에러 생성[errors.New / fmt.Errorf]",
            "content": "import (\n\t\"errors\"\n\t\"fmt\"\n)\n\nerrA := errors.New(\"not found\")\nerrB := fmt.Errorf(\"user %d missing\", 7)\nfmt.Println(errA, errB)",
            "displayContent": "// 에러 생성[errors.New / fmt.Errorf]\nimport (\n\t\"errors\" // errors.New 패키지\n\t\"fmt\" // fmt.Errorf 패키지\n)\n\nerrA := errors.New(\"not found\") // 고정 메시지 에러\nerrB := fmt.Errorf(\"user %d missing\", 7) // %d 자리에 값을 넣어 만든 에러\nfmt.Println(errA, errB)\n// 결과: not found user 7 missing"
          },
          {
            "id": "language-go-p02-part-4",
            "title": "에러 반환[error return]",
            "content": "func divide(numA int, numB int) (int, error) {\n\tif numB == 0 {\n\t\treturn 0, fmt.Errorf(\"0으로 나눌 수 없음\")\n\t}\n\treturn numA / numB, nil\n}\n\nquotient, err := divide(10, 2)\nfmt.Println(quotient, err)",
            "displayContent": "// 에러 반환[error return] — (값, error) 가 Go 관례\nfunc divide(numA int, numB int) (int, error) {\n\tif numB == 0 { // 실패 조건\n\t\treturn 0, fmt.Errorf(\"0으로 나눌 수 없음\") // 실패 → 에러 반환\n\t}\n\treturn numA / numB, nil // 성공 → 에러 자리는 nil\n}\n\nquotient, err := divide(10, 2) // 호출부는 err를 꼭 확인\nfmt.Println(quotient, err)\n// 결과: 5 <nil>"
          },
          {
            "id": "language-go-p02-part-5",
            "title": "에러 검사[if err != nil]",
            "content": "err := fmt.Errorf(\"0으로 나눌 수 없음\")\nif err != nil {\n\tfmt.Println(err)\n\treturn\n}",
            "displayContent": "// 에러 검사[if err != nil]\nerr := fmt.Errorf(\"0으로 나눌 수 없음\") // 실패했다고 가정\nif err != nil { // Go의 가장 흔한 줄 — nil이 아니면 실패\n\tfmt.Println(err) // 에러 메시지 출력\n\treturn // 더 진행하지 않고 빠져나감\n}\n// 결과: 0으로 나눌 수 없음"
          },
          {
            "id": "language-go-p02-part-6",
            "title": "포인터[pointer & *]",
            "content": "countValue := 1\ncountPtr := &countValue\n*countPtr = 2\nfmt.Println(countValue)",
            "displayContent": "// 포인터[pointer & *] — 주소로 값을 공유·변경한다\ncountValue := 1\ncountPtr := &countValue // & → 변수의 주소\n*countPtr = 2 // * → 주소가 가리키는 값에 대입 → countValue가 2\nfmt.Println(countValue)\n// 결과: 2"
          },
          {
            "id": "language-go-p02-part-7",
            "title": "구조체 포인터[struct pointer]",
            "content": "type User struct {\n\tName string\n}\n\nuserItem := &User{Name: \"kim\"}\nuserItem.Name = \"lee\"\nfmt.Println(userItem.Name)",
            "displayContent": "// 구조체 포인터[struct pointer]\ntype User struct { // 구조체 정의\n\tName string // 공개 필드\n}\n\nuserItem := &User{Name: \"kim\"} // 구조체 포인터\nuserItem.Name = \"lee\" // 포인터여도 (*userItem).Name 대신 . 으로 접근\nfmt.Println(userItem.Name)\n// 결과: lee"
          },
          {
            "id": "language-go-p02-part-8",
            "title": "인터페이스[interface / Stringer]",
            "content": "type Labeler interface {\n\tLabel() string\n}\n\ntype Product struct {\n\tName string\n}\n\nfunc (p Product) Label() string {\n\treturn p.Name\n}\n\nvar item Labeler = Product{Name: \"keyboard\"}\nfmt.Println(item.Label())",
            "displayContent": "// 인터페이스[interface / Stringer] — 메서드 집합만 맞으면 구현\ntype Labeler interface {\n\tLabel() string // 이 메서드만 있으면 Labeler\n}\n\ntype Product struct { // implements 선언 없음\n\tName string // 상품명\n}\n\nfunc (p Product) Label() string { // Label을 구현 → 자동으로 Labeler 만족\n\treturn p.Name // 상품명을 라벨로\n}\n\nvar item Labeler = Product{Name: \"keyboard\"} // 인터페이스 변수에 담을 수 있음\nfmt.Println(item.Label())\n// 결과: keyboard"
          },
          {
            "id": "language-go-p02-part-9",
            "title": "고루틴[go func]",
            "content": "done := make(chan bool)\ngo func() {\n\tfmt.Println(\"worker\")\n\tdone <- true\n}()\n<-done",
            "displayContent": "// 고루틴[go func] — 가벼운 동시 실행\ndone := make(chan bool)\ngo func() { // go 키워드 → 별도 고루틴에서 실행\n\tfmt.Println(\"worker\") // 동시에 실행되는 작업\n\tdone <- true // 채널에 값 보내 끝났다고 알림\n}() // 익명 함수를 바로 호출\n<-done\n// 결과: worker"
          },
          {
            "id": "language-go-p02-part-10",
            "title": "채널[chan]",
            "content": "messages := make(chan string, 1)\nmessages <- \"ping\"\nfmt.Println(<-messages)",
            "displayContent": "// 채널[chan]\nmessages := make(chan string, 1) // string 채널, 버퍼 1칸\nmessages <- \"ping\" // 채널에 보내기 (화살표 방향 = 데이터 흐름)\nfmt.Println(<-messages)\n// 결과: ping"
          },
          {
            "id": "language-go-p02-part-11",
            "title": "셀렉트[select]",
            "content": "chA := make(chan string, 1)\nchA <- \"a\"\nselect {\ncase msg := <-chA:\n\tfmt.Println(msg)\ndefault:\n\tfmt.Println(\"none\")\n}",
            "displayContent": "// 셀렉트[select] — 준비된 채널 하나와 통신한다\nchA := make(chan string, 1)\nchA <- \"a\" // 미리 하나 넣어 둠\nselect { // 여러 채널 중 준비된 쪽 실행\ncase msg := <-chA: // chA에서 받을 수 있으면\n\tfmt.Println(msg) // a\ndefault: // 모두 준비 안 됐으면 기다리지 않고 여기\n\tfmt.Println(\"none\") // 이번엔 실행 안 됨\n}\n// 결과: a"
          },
          {
            "id": "language-go-p02-part-12",
            "title": "문자열 처리[strings]",
            "content": "import (\n\t\"fmt\"\n\t\"strings\"\n)\n\ntagText := \"go,api,server\"\ntagList := strings.Split(tagText, \",\")\nfmt.Println(tagList)",
            "displayContent": "// 문자열 처리[strings]\nimport (\n\t\"fmt\" // 출력\n\t\"strings\" // 문자열 함수 모음\n)\n\ntagText := \"go,api,server\" // 쉼표로 이어진 문자열\ntagList := strings.Split(tagText, \",\") // 구분자로 잘라 []string\nfmt.Println(tagList)\n// 결과: [go api server]"
          },
          {
            "id": "language-go-p02-part-13",
            "title": "시간[time]",
            "content": "import (\n\t\"fmt\"\n\t\"time\"\n)\n\nnow := time.Now()\nfmt.Println(now.Format(\"2006-01-02\"))",
            "displayContent": "// 시간[time]\nimport (\n\t\"fmt\" // 출력\n\t\"time\" // 시간 패키지\n)\n\nnow := time.Now() // 현재 시각\nfmt.Println(now.Format(\"2006-01-02\")) // Go 포맷은 기준 시각 2006-01-02로 표기"
          },
          {
            "id": "language-go-p02-part-14",
            "title": "HTTP 서버[net/http]",
            "content": "package main\n\nimport (\n\t\"fmt\"\n\t\"net/http\"\n)\n\nfunc main() {\n\thttp.HandleFunc(\"/\", func(w http.ResponseWriter, r *http.Request) {\n\t\tfmt.Fprint(w, \"Hello\")\n\t})\n\thttp.ListenAndServe(\":8080\", nil)\n}",
            "displayContent": "// HTTP 서버[net/http] — Hello 응답 최소 예\npackage main\n\nimport (\n\t\"fmt\" // 응답 쓰기용\n\t\"net/http\" // 표준 HTTP 서버\n)\n\nfunc main() { // 프로그램 시작점\n\thttp.HandleFunc(\"/\", func(w http.ResponseWriter, r *http.Request) { // / 경로 처리 함수 등록, w=응답 쓰기, r=요청\n\t\tfmt.Fprint(w, \"Hello\") // 응답 본문에 Hello 쓰기\n\t})\n\thttp.ListenAndServe(\":8080\", nil) // 8080 포트에서 서버 시작 (블로킹)\n}"
          }
        ]
      },
      {
        "id": "language-go-p03",
        "title": "동시성 에러 JSON",
        "fileName": "P03.동시성-에러-JSON.yaml",
        "sourcePath": "assets/raw/syntax/go/P03.동시성-에러-JSON.yaml",
        "language": "go",
        "parts": [
          {
            "id": "language-go-p03-part-1",
            "title": "지연 실행[defer]",
            "content": "file, err := os.Open(\"data.txt\")\nif err != nil {\n\treturn err\n}\ndefer file.Close()",
            "displayContent": "// 지연 실행[defer]\nfile, err := os.Open(\"data.txt\") // 파일 열기 — (값, 에러) 반환\nif err != nil { // 실패하면\n\treturn err // 에러를 호출부로 넘김\n}\ndefer file.Close() // 함수가 끝날 때 실행. 에러 확인 뒤에 둔다"
          },
          {
            "id": "language-go-p03-part-2",
            "title": "취소·시간 제한[context]",
            "content": "ctx, cancel := context.WithTimeout(context.Background(), 3*time.Second)\ndefer cancel()\n\nreq, err := http.NewRequestWithContext(ctx, \"GET\", url, nil)",
            "displayContent": "// 취소·시간 제한[context]\nctx, cancel := context.WithTimeout(context.Background(), 3*time.Second) // 3초 뒤 자동 취소되는 context\ndefer cancel() // 자원 해제를 위해 항상 호출\n\nreq, err := http.NewRequestWithContext(ctx, \"GET\", url, nil) // 요청에 ctx를 연결 → 3초 넘으면 취소"
          },
          {
            "id": "language-go-p03-part-3",
            "title": "고루틴 대기[WaitGroup]",
            "content": "var wg sync.WaitGroup\nfor _, url := range urls {\n\twg.Add(1)\n\tgo func(u string) {\n\t\tdefer wg.Done()\n\t\tfetch(u)\n\t}(url)\n}\nwg.Wait()",
            "displayContent": "// 고루틴 대기[WaitGroup]\nvar wg sync.WaitGroup // 끝날 때까지 기다릴 고루틴 개수 카운터\nfor _, url := range urls { // URL마다 고루틴 하나\n\twg.Add(1) // 고루틴 시작 전에 개수 추가\n\tgo func(u string) { // url을 인자로 넘겨 반복 변수 공유 문제 방지\n\t\tdefer wg.Done() // 끝나면 개수 감소\n\t\tfetch(u) // 실제 작업\n\t}(url) // 현재 url 값으로 호출\n}\nwg.Wait() // 개수가 0이 될 때까지 대기"
          },
          {
            "id": "language-go-p03-part-4",
            "title": "상호 배제[Mutex]",
            "content": "var mu sync.Mutex\nmu.Lock()\ncount++\nmu.Unlock()",
            "displayContent": "// 상호 배제[Mutex]\nvar mu sync.Mutex // 공유 변수 보호용 잠금\nmu.Lock() // 한 번에 한 고루틴만 통과. count++는 원자적이지 않다\ncount++ // 잠금 안에서만 수정\nmu.Unlock() // 잠금 해제 — 보통 defer mu.Unlock()"
          },
          {
            "id": "language-go-p03-part-5",
            "title": "JSON 변환[encoding/json]",
            "content": "type User struct {\n\tName string `json:\"name\"`\n}\n\nbody, err := json.Marshal(User{Name: \"kim\"})\nerr = json.Unmarshal(body, &user)",
            "displayContent": "// JSON 변환[encoding/json]\ntype User struct { // JSON과 주고받을 구조체\n\tName string `json:\"name\"` // 구조체 태그로 JSON 키 지정. 필드는 대문자여야 공개됨\n}\n\nbody, err := json.Marshal(User{Name: \"kim\"}) // 구조체 → JSON 바이트 {\"name\":\"kim\"}\nerr = json.Unmarshal(body, &user) // 값을 채우려면 포인터(&)를 넘긴다"
          },
          {
            "id": "language-go-p03-part-6",
            "title": "에러 비교[errors.Is / As]",
            "content": "if errors.Is(err, os.ErrNotExist) {\n\treturn nil\n}\n\nvar pathErr *os.PathError\nif errors.As(err, &pathErr) {\n\tfmt.Println(pathErr.Path)\n}",
            "displayContent": "// 에러 비교[errors.Is / As]\nif errors.Is(err, os.ErrNotExist) { // 감싼 에러까지 따라가며 같은 에러인지 비교\n\treturn nil // 파일 없음은 무시\n}\n\nvar pathErr *os.PathError // 꺼낼 에러 타입의 변수\nif errors.As(err, &pathErr) { // 특정 타입 에러를 꺼내 필드를 읽음\n\tfmt.Println(pathErr.Path) // 어떤 경로에서 실패했는지\n}"
          },
          {
            "id": "language-go-p03-part-7",
            "title": "제네릭[generics]",
            "content": "func Map[T, U any](items []T, fn func(T) U) []U {\n\tresult := make([]U, 0, len(items))\n\tfor _, item := range items {\n\t\tresult = append(result, fn(item))\n\t}\n\treturn result\n}",
            "displayContent": "// 제네릭[generics]\nfunc Map[T, U any](items []T, fn func(T) U) []U { // 타입 매개변수 T, U. any는 모든 타입\n\tresult := make([]U, 0, len(items)) // 길이 0, 용량은 미리 확보\n\tfor _, item := range items { // 각 요소마다\n\t\tresult = append(result, fn(item)) // 변환해서 추가\n\t}\n\treturn result // []U 반환\n}"
          }
        ]
      }
    ]
  },
  {
    "id": "html",
    "label": "HTML",
    "folderName": "html",
    "lessons": [
      {
        "id": "language-html-p01",
        "title": "문서 시맨틱 폼",
        "fileName": "P01.문서-시맨틱-폼.yaml",
        "sourcePath": "assets/raw/syntax/html/P01.문서-시맨틱-폼.yaml",
        "language": "html",
        "parts": [
          {
            "id": "language-html-p01-part-1",
            "title": "문서 골격[document]",
            "content": "<!doctype html>\n<html lang=\"ko\">\n  <head>\n    <meta charset=\"UTF-8\" />\n    <title>제목</title>\n  </head>\n  <body></body>\n</html>",
            "displayContent": "<!-- 문서 골격[document] -->\n<!doctype html> <!-- 표준 모드로 렌더링하게 함 -->\n<html lang=\"ko\"> <!-- lang 스크린 리더·번역에 쓰이는 언어 -->\n  <head> <!-- 화면에 안 보이는 정보 영역 -->\n    <meta charset=\"UTF-8\" /> <!-- <head> 앞쪽에 두어 한글 깨짐 방지 -->\n    <title>제목</title> <!-- 브라우저 탭에 표시 -->\n  </head>\n  <body></body> <!-- 화면에 보이는 내용 -->\n</html>"
          },
          {
            "id": "language-html-p01-part-2",
            "title": "메타 태그[meta]",
            "content": "<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" />\n<meta name=\"description\" content=\"페이지 설명\" />",
            "displayContent": "<!-- 메타 태그[meta] -->\n<meta name=\"viewport\" content=\"width=device-width, initial-scale=1\" /> <!-- 모바일 화면 폭에 맞춤. 반응형의 전제 -->\n<meta name=\"description\" content=\"페이지 설명\" /> <!-- 검색 결과 요약에 쓰일 수 있음 -->"
          },
          {
            "id": "language-html-p01-part-3",
            "title": "자원 연결[link / script]",
            "content": "<link rel=\"stylesheet\" href=\"/styles.css\" />\n<script type=\"module\" src=\"/main.js\"></script>",
            "displayContent": "<!-- 자원 연결[link / script] -->\n<link rel=\"stylesheet\" href=\"/styles.css\" /> <!-- CSS 파일 연결 -->\n<script type=\"module\" src=\"/main.js\"></script> <!-- 모듈 스크립트는 HTML 파싱 후 실행(자동 defer) -->"
          },
          {
            "id": "language-html-p01-part-4",
            "title": "시맨틱 구조[semantic]",
            "content": "<header></header>\n<nav></nav>\n<main>\n  <section></section>\n  <article></article>\n</main>\n<aside></aside>\n<footer></footer>",
            "displayContent": "<!-- 시맨틱 구조[semantic] -->\n<header></header> <!-- 머리 영역 (로고·제목) -->\n<nav></nav> <!-- 주요 메뉴 링크 -->\n<main> <!-- 페이지의 핵심 내용. 한 문서에 하나 -->\n  <section></section> <!-- 주제로 묶은 구역 -->\n  <article></article> <!-- 따로 떼어도 뜻이 통하는 글 -->\n</main>\n<aside></aside> <!-- 본문과 관련된 보조 내용 -->\n<footer></footer> <!-- 꼬리 영역 (저작권·연락처) -->"
          },
          {
            "id": "language-html-p01-part-5",
            "title": "링크와 이미지[a / img]",
            "content": "<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">이동</a>\n<img src=\"/logo.png\" alt=\"회사 로고\" loading=\"lazy\" />",
            "displayContent": "<!-- 링크와 이미지[a / img] -->\n<a href=\"https://example.com\" target=\"_blank\" rel=\"noopener\">이동</a> <!-- 새 탭이 원래 페이지를 조작하지 못하게 함 -->\n<img src=\"/logo.png\" alt=\"회사 로고\" loading=\"lazy\" /> <!-- 이미지 대체 글. 접근성에 필수 -->"
          },
          {
            "id": "language-html-p01-part-6",
            "title": "목록[ul / ol]",
            "content": "<ul>\n  <li>항목</li>\n</ul>\n<ol>\n  <li>순서</li>\n</ol>",
            "displayContent": "<!-- 목록[ul / ol] -->\n<ul> <!-- 순서 없는 목록 -->\n  <li>항목</li> <!-- 목록 항목 하나 -->\n</ul>\n<ol> <!-- 순서 있는 목록 -->\n  <li>순서</li> <!-- ol이면 2. 으로 표시 -->\n</ol>"
          },
          {
            "id": "language-html-p01-part-7",
            "title": "표[table]",
            "content": "<table>\n  <thead>\n    <tr><th>이름</th></tr>\n  </thead>\n  <tbody>\n    <tr><td>kim</td></tr>\n  </tbody>\n</table>",
            "displayContent": "<!-- 표[table] -->\n<table> <!-- 표 시작 -->\n  <thead> <!-- 머리글 행 묶음. th는 제목 칸 -->\n    <tr><th>이름</th></tr> <!-- tr = 행, th = 제목 칸 (굵게) -->\n  </thead>\n  <tbody> <!-- 데이터 행 묶음. td는 내용 칸 -->\n    <tr><td>kim</td></tr> <!-- td = 일반 칸 -->\n  </tbody>\n</table>"
          },
          {
            "id": "language-html-p01-part-8",
            "title": "폼[form]",
            "content": "<form action=\"/login\" method=\"post\">\n  <label for=\"email\">이메일</label>\n  <input id=\"email\" name=\"email\" type=\"email\" required />\n  <button type=\"submit\">로그인</button>\n</form>",
            "displayContent": "<!-- 폼[form] -->\n<form action=\"/login\" method=\"post\"> <!-- 제출 시 POST /login 으로 전송 -->\n  <label for=\"email\">이메일</label> <!-- for는 input의 id와 연결. 글자를 눌러도 포커스 -->\n  <input id=\"email\" name=\"email\" type=\"email\" required /> <!-- name이 전송 데이터의 키. required는 빈 값 제출 차단 -->\n  <button type=\"submit\">로그인</button> <!-- 폼 안 버튼의 기본값이지만 명시한다 -->\n</form>"
          },
          {
            "id": "language-html-p01-part-11",
            "title": "자주 쓰는 입력 타입[input type]",
            "content": "<input name=\"tel\" type=\"tel\" autocomplete=\"tel\" />\n<input name=\"password\" type=\"password\" minlength=\"8\" />\n<input name=\"qty\" type=\"number\" min=\"1\" max=\"99\" step=\"1\" />\n<input name=\"birth\" type=\"date\" />\n<input name=\"photo\" type=\"file\" accept=\"image",
            "displayContent": "<!-- 자주 쓰는 입력 타입[input type] -->\n<input name=\"tel\" type=\"tel\" autocomplete=\"tel\" /> <!-- 휴대폰에서 숫자 키패드, 저장된 번호 자동 완성 -->\n<input name=\"password\" type=\"password\" minlength=\"8\" /> <!-- 글자를 가리고 8자 미만은 제출 차단 -->\n<input name=\"qty\" type=\"number\" min=\"1\" max=\"99\" step=\"1\" /> <!-- 범위와 증가 단위. JS에서 읽으면 문자열 -->\n<input name=\"birth\" type=\"date\" /> <!-- 날짜 선택기, 값은 2026-01-31 형식 -->\n<input name=\"photo\" type=\"file\" accept=\"image/*\" multiple /> <!-- 이미지만, 여러 장. 폼에 enctype=\"multipart/form-data\" 필요 -->"
          },
          {
            "id": "language-html-p01-part-12",
            "title": "하나만 고르기[radio / fieldset]",
            "content": "<fieldset>\n  <legend>배송 방법</legend>\n  <label><input type=\"radio\" name=\"ship\" value=\"normal\" checked /> 일반</label>\n  <label><input type=\"radio\" name=\"ship\" value=\"fast\" /> 빠른 배송</label>\n</fieldset>",
            "displayContent": "<!-- 하나만 고르기[radio / fieldset] -->\n<fieldset> <!-- 관련 입력을 한 묶음으로 -->\n  <legend>배송 방법</legend> <!-- 묶음의 제목. 화면 낭독기가 함께 읽음 -->\n  <label><input type=\"radio\" name=\"ship\" value=\"normal\" checked /> 일반</label> <!-- name이 같으면 그중 하나만 선택됨 -->\n  <label><input type=\"radio\" name=\"ship\" value=\"fast\" /> 빠른 배송</label> <!-- label로 감싸면 for 없이도 연결 -->\n</fieldset>"
          },
          {
            "id": "language-html-p01-part-13",
            "title": "폼 안 버튼 함정[button type]",
            "content": "<form>\n  <button>저장</button>\n  <button type=\"button\">주소 찾기</button>\n</form>",
            "displayContent": "<!-- 폼 안 버튼 함정[button type] -->\n<form> <!-- 안에 있는 버튼은 기본이 제출 버튼 -->\n  <button>저장</button> <!-- type이 없으면 submit → 누르면 폼이 제출됨 -->\n  <button type=\"button\">주소 찾기</button> <!-- 제출하지 않을 버튼은 반드시 type=\"button\" -->\n</form>"
          },
          {
            "id": "language-html-p01-part-9",
            "title": "선택 입력[select / textarea]",
            "content": "<select name=\"role\">\n  <option value=\"admin\">관리자</option>\n</select>\n<textarea name=\"memo\" rows=\"3\"></textarea>\n<input type=\"checkbox\" name=\"agree\" />",
            "displayContent": "<!-- 선택 입력[select / textarea] -->\n<select name=\"role\"> <!-- 드롭다운, 선택값이 role로 전송 -->\n  <option value=\"admin\">관리자</option> <!-- value가 전송되고, 사이 글자는 화면 표시용 -->\n</select>\n<textarea name=\"memo\" rows=\"3\"></textarea> <!-- 여러 줄 입력, 3줄 높이 -->\n<input type=\"checkbox\" name=\"agree\" /> <!-- 체크 안 하면 값이 전송되지 않음 -->"
          },
          {
            "id": "language-html-p01-part-10",
            "title": "데이터·접근성 속성[data / aria]",
            "content": "<button data-id=\"42\" aria-label=\"닫기\" aria-expanded=\"false\">X</button>",
            "displayContent": "<!-- 데이터·접근성 속성[data / aria] -->\n<button data-id=\"42\" aria-label=\"닫기\" aria-expanded=\"false\">X</button> <!-- data-* 자유 데이터(JS의 dataset.id). aria-* 보조 기술용 정보 -->"
          },
          {
            "id": "language-html-p01-part-14",
            "title": "열고 닫기[details / dialog]",
            "content": "<details>\n  <summary>배송 안내</summary>\n  <p>오후 2시 전 주문은 당일 출고</p>\n</details>\n<dialog id=\"confirm\">\n  <form method=\"dialog\">\n    <button value=\"ok\">확인</button>\n  </form>\n</dialog>",
            "displayContent": "<!-- 열고 닫기[details / dialog] -->\n<details> <!-- JS 없이 펼치고 접는 영역 -->\n  <summary>배송 안내</summary> <!-- 늘 보이는 제목, 누르면 열림 -->\n  <p>오후 2시 전 주문은 당일 출고</p> <!-- 펼쳤을 때 보이는 내용 -->\n</details>\n<dialog id=\"confirm\"> <!-- JS에서 confirm.showModal()로 열기. Esc로 닫힘 -->\n  <form method=\"dialog\"> <!-- 제출하면 전송 대신 대화상자가 닫힘 -->\n    <button value=\"ok\">확인</button> <!-- 누른 값이 dialog.returnValue에 담김 -->\n  </form>\n</dialog>"
          }
        ]
      }
    ]
  },
  {
    "id": "http",
    "label": "HTTP",
    "folderName": "http",
    "lessons": [
      {
        "id": "language-http-p01",
        "title": "요청 응답 기본",
        "fileName": "P01.요청-응답-기본.yaml",
        "sourcePath": "assets/raw/syntax/http/P01.요청-응답-기본.yaml",
        "language": "http",
        "parts": [
          {
            "id": "language-http-p01-part-1",
            "title": "Host[어느 사이트]",
            "content": "GET /products HTTP/1.1\nHost: api.shop.test",
            "displayContent": "# Host[어느 사이트] — 시작줄만으로는 어느 사이트인지 모른다\nGET /products HTTP/1.1               # 시작줄: 메서드 · 경로 · 버전\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다",
            "exchange": {
              "server": "api.shop.test 의 GET /products — 상품 목록\n한 서버(IP)에 여러 사이트가 같이 산다 → Host 헤더로 구분",
              "responses": [
                {
                  "when": [
                    "Host"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "[{\"id\":1,\"name\":\"keyboard\"},{\"id\":2,\"name\":\"mouse\"}]"
                },
                {
                  "when": [],
                  "status": "400 Bad Request",
                  "headers": [
                    [
                      "Content-Type",
                      "text/plain"
                    ]
                  ],
                  "body": "Host header required"
                }
              ]
            }
          },
          {
            "id": "language-http-p01-part-2",
            "title": "Accept[받고 싶은 형식]",
            "content": "GET /products/1 HTTP/1.1\nHost: api.shop.test\nAccept: application/json",
            "displayContent": "# Accept[받고 싶은 형식] — 같은 주소라도 묻는 형식에 따라 본문이 바뀐다\nGET /products/1 HTTP/1.1             # 상품 1번\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nAccept: application/json             # JSON으로 주세요 (없으면 화면용 HTML)",
            "exchange": {
              "server": "GET /products/1 — 상품 1번\nAccept: application/json → JSON, 그 밖에는 화면용 HTML",
              "responses": [
                {
                  "when": [
                    "Accept"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"id\":1,\"name\":\"keyboard\",\"price\":39000}"
                },
                {
                  "when": [],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "text/html; charset=utf-8"
                    ]
                  ],
                  "body": "<h1>keyboard</h1><p>39,000원</p>"
                }
              ]
            }
          },
          {
            "id": "language-http-p01-part-3",
            "title": "Content-Type[보내는 형식]",
            "content": "POST /orders HTTP/1.1\nHost: api.shop.test\nContent-Type: application/json\n\n{\"productId\":1,\"qty\":2}",
            "displayContent": "# Content-Type[보내는 형식] — 본문을 보낼 때는 무슨 형식인지 알려야 서버가 읽는다\nPOST /orders HTTP/1.1                # 주문 만들기\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nContent-Type: application/json       # 본문은 JSON\n\n{\"productId\":1,\"qty\":2}              # 본문: 상품 1번 2개",
            "exchange": {
              "server": "POST /orders — 주문 생성\nJSON 본문만 받는다 · 만들면 201 + 새 주소(Location)",
              "responses": [
                {
                  "when": [
                    "Content-Type",
                    "body"
                  ],
                  "status": "201 Created",
                  "headers": [
                    [
                      "Location",
                      "/orders/1024"
                    ],
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"id\":1024,\"status\":\"CREATED\"}"
                },
                {
                  "when": [
                    "Content-Type"
                  ],
                  "status": "400 Bad Request",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"empty body\"}"
                },
                {
                  "when": [],
                  "status": "415 Unsupported Media Type",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"Content-Type required\"}"
                }
              ]
            }
          },
          {
            "id": "language-http-p01-part-11",
            "title": "multipart/form-data[파일 올리기]",
            "content": "POST /uploads HTTP/1.1\nHost: api.shop.test\nContent-Type: multipart/form-data; boundary=cut\n\n--cut\nContent-Disposition: form-data; name=\"file\"; filename=\"memo.txt\"\n\nhello\n--cut--",
            "displayContent": "# multipart/form-data[파일 올리기] — 파일은 JSON이 아니라 구분선으로 나눠 보낸다\nPOST /uploads HTTP/1.1 # 파일 올리기\nHost: api.shop.test # 어느 사이트로\nContent-Type: multipart/form-data; boundary=cut # 구분선을 cut으로 정함. fetch에서는 브라우저가 붙인다\n\n--cut # 항목 시작\nContent-Disposition: form-data; name=\"file\"; filename=\"memo.txt\" # 폼의 name과 파일 이름\n\nhello # 파일 내용\n--cut-- # 뒤에 --가 더 붙으면 끝",
            "exchange": {
              "server": "POST /uploads — 파일 받기\nboundary = 본문에서 항목을 나누는 구분선",
              "responses": [
                {
                  "when": [
                    "Content-Type",
                    "body"
                  ],
                  "status": "201 Created",
                  "headers": [
                    [
                      "Location",
                      "/uploads/memo.txt"
                    ],
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"file\":\"memo.txt\",\"size\":5}"
                },
                {
                  "when": [],
                  "status": "400 Bad Request",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"boundary missing\"}"
                }
              ]
            }
          },
          {
            "id": "language-http-p01-part-9",
            "title": "PATCH[일부만 수정]",
            "content": "PATCH /me HTTP/1.1\nHost: api.shop.test\nContent-Type: application/json\n\n{\"name\":\"kim lee\"}",
            "displayContent": "# PATCH[일부만 수정] — 바꿀 필드만 보낸다\nPATCH /me HTTP/1.1 # 내 정보 일부 수정\nHost: api.shop.test # 어느 사이트로\nContent-Type: application/json # 본문은 JSON\n\n{\"name\":\"kim lee\"} # 본문: 이름만. email은 그대로 남는다",
            "exchange": {
              "server": "PATCH /me — 보낸 필드만 바꾸고 나머지는 그대로\n지금 값: name=kim, email=kim@shop.test\nPUT은 전체 교체, PATCH는 일부 수정",
              "responses": [
                {
                  "when": [
                    "Content-Type",
                    "body"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"name\":\"kim lee\",\"email\":\"kim@shop.test\"}"
                },
                {
                  "when": [],
                  "status": "415 Unsupported Media Type",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"send application/json\"}"
                }
              ]
            }
          },
          {
            "id": "language-http-p01-part-4",
            "title": "Authorization[누구인지 증명]",
            "content": "GET /me/orders HTTP/1.1\nHost: api.shop.test\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9.user42",
            "displayContent": "# Authorization[누구인지 증명] — 토큰이 없으면 401, 실으면 내 데이터\nGET /me/orders HTTP/1.1              # 내 주문 목록\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9.user42   # 로그인 토큰 (user42)",
            "exchange": {
              "server": "GET /me/orders — 로그인한 사용자만\n토큰은 Authorization: Bearer <토큰>",
              "responses": [
                {
                  "when": [
                    "Authorization"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "[{\"id\":1024,\"status\":\"SHIPPED\"}]"
                },
                {
                  "when": [],
                  "status": "401 Unauthorized",
                  "headers": [
                    [
                      "WWW-Authenticate",
                      "Bearer"
                    ],
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"login required\"}"
                }
              ]
            }
          },
          {
            "id": "language-http-p01-part-5",
            "title": "401과 403[인증 vs 권한]",
            "content": "DELETE /products/1 HTTP/1.1\nHost: api.shop.test\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9.user42",
            "displayContent": "# 401과 403[인증 vs 권한] — 누구인지는 알지만 그 일을 할 권한이 없다\nDELETE /products/1 HTTP/1.1          # 상품 삭제\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9.user42   # 로그인 토큰 (user42)",
            "exchange": {
              "server": "DELETE /products/{id} — 관리자(admin)만\nuser42는 일반 회원",
              "responses": [
                {
                  "when": [
                    "Authorization"
                  ],
                  "status": "403 Forbidden",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"admin only\"}"
                },
                {
                  "when": [],
                  "status": "401 Unauthorized",
                  "headers": [
                    [
                      "WWW-Authenticate",
                      "Bearer"
                    ],
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"login required\"}"
                }
              ]
            }
          },
          {
            "id": "language-http-p01-part-10",
            "title": "DELETE와 204[본문 없는 성공]",
            "content": "DELETE /me/cart/7 HTTP/1.1\nHost: api.shop.test\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9.user42",
            "displayContent": "# DELETE와 204[본문 없는 성공] — 204에는 본문이 없어 res.json()을 부르면 오류\nDELETE /me/cart/7 HTTP/1.1 # 장바구니 7번 삭제\nHost: api.shop.test # 어느 사이트로\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9.user42 # 로그인 토큰 (user42)",
            "exchange": {
              "server": "DELETE /me/cart/7 — 내 장바구니에서 7번 빼기\n로그인한 본인만. 지우고 나면 돌려줄 내용이 없다",
              "responses": [
                {
                  "when": [
                    "Authorization"
                  ],
                  "status": "204 No Content",
                  "headers": [
                    [
                      "X-Request-Id",
                      "req-7f3a"
                    ]
                  ]
                },
                {
                  "when": [],
                  "status": "401 Unauthorized",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"login required\"}"
                }
              ]
            }
          },
          {
            "id": "language-http-p01-part-6",
            "title": "Accept-Language[언어]",
            "content": "GET /products/1 HTTP/1.1\nHost: api.shop.test\nAccept-Language: ko",
            "displayContent": "# Accept-Language[언어] — 같은 자원을 사용자 언어로\nGET /products/1 HTTP/1.1             # 상품 1번\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nAccept-Language: ko                  # 한국어로 주세요",
            "exchange": {
              "server": "GET /products/1 — 상품 이름을 언어별로 가지고 있다 (en · ko)\n없으면 영어",
              "responses": [
                {
                  "when": [
                    "Accept-Language"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ],
                    [
                      "Content-Language",
                      "ko"
                    ]
                  ],
                  "body": "{\"id\":1,\"name\":\"키보드\"}"
                },
                {
                  "when": [],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ],
                    [
                      "Content-Language",
                      "en"
                    ]
                  ],
                  "body": "{\"id\":1,\"name\":\"keyboard\"}"
                }
              ]
            }
          },
          {
            "id": "language-http-p01-part-7",
            "title": "429와 Retry-After[너무 잦은 요청]",
            "content": "GET /search?q=keyboard HTTP/1.1\nHost: api.shop.test\nX-Api-Key: k_live_42",
            "displayContent": "# 429와 Retry-After[너무 잦은 요청] — 키로 나를 알리면 남은 횟수와 기다릴 시간이 온다\nGET /search?q=keyboard HTTP/1.1      # 검색\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nX-Api-Key: k_live_42                 # 내 API 키 (호출 횟수를 이 키로 센다)",
            "exchange": {
              "server": "GET /search — API 키마다 1분에 60번\nk_live_42 는 이번 1분에 이미 60번 썼다",
              "responses": [
                {
                  "when": [
                    "X-Api-Key"
                  ],
                  "status": "429 Too Many Requests",
                  "headers": [
                    [
                      "Retry-After",
                      "30"
                    ],
                    [
                      "X-RateLimit-Limit",
                      "60"
                    ],
                    [
                      "X-RateLimit-Remaining",
                      "0"
                    ]
                  ],
                  "body": "{\"error\":\"rate limit\"}"
                },
                {
                  "when": [],
                  "status": "401 Unauthorized",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"api key required\"}"
                }
              ]
            }
          },
          {
            "id": "language-http-p01-part-8",
            "title": "X-Request-Id[요청 추적]",
            "content": "GET /me/orders HTTP/1.1\nHost: api.shop.test\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9.user42\nX-Request-Id: req-7f3a",
            "displayContent": "# X-Request-Id[요청 추적] — 내가 붙인 id가 응답과 서버 로그에 그대로 남는다\nGET /me/orders HTTP/1.1              # 내 주문 목록\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nAuthorization: Bearer eyJhbGciOiJIUzI1NiJ9.user42   # 로그인 토큰 (user42)\nX-Request-Id: req-7f3a               # 이 요청의 추적 id",
            "exchange": {
              "server": "GET /me/orders — 로그인한 사용자만\n요청 id가 오면 그대로 쓰고, 없으면 서버가 만든다 (로그 검색용)",
              "responses": [
                {
                  "when": [
                    "Authorization",
                    "X-Request-Id"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ],
                    [
                      "X-Request-Id",
                      "req-7f3a"
                    ]
                  ],
                  "body": "[{\"id\":1024,\"status\":\"SHIPPED\"}]"
                },
                {
                  "when": [
                    "Authorization"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ],
                    [
                      "X-Request-Id",
                      "srv-91c2"
                    ]
                  ],
                  "body": "[{\"id\":1024,\"status\":\"SHIPPED\"}]"
                },
                {
                  "when": [],
                  "status": "401 Unauthorized",
                  "headers": [
                    [
                      "WWW-Authenticate",
                      "Bearer"
                    ],
                    [
                      "X-Request-Id",
                      "srv-91c2"
                    ]
                  ],
                  "body": "{\"error\":\"login required\"}"
                }
              ]
            }
          }
        ]
      },
      {
        "id": "language-http-p02",
        "title": "캐시 쿠키 CORS",
        "fileName": "P02.캐시-쿠키-CORS.yaml",
        "sourcePath": "assets/raw/syntax/http/P02.캐시-쿠키-CORS.yaml",
        "language": "http",
        "parts": [
          {
            "id": "language-http-p02-part-1",
            "title": "If-None-Match[내 버전과 같나]",
            "content": "GET /products HTTP/1.1\nHost: api.shop.test\nIf-None-Match: \"v7\"",
            "displayContent": "# If-None-Match[내 버전과 같나] — 가진 버전과 같으면 본문 없이 304\nGET /products HTTP/1.1               # 상품 목록\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nIf-None-Match: \"v7\"                  # 내가 가진 사본의 버전 (지난 응답의 ETag)",
            "exchange": {
              "server": "GET /products — 지금 데이터 버전 ETag \"v7\"\n같은 버전을 가졌다면 다시 보낼 필요가 없다",
              "responses": [
                {
                  "when": [
                    "If-None-Match"
                  ],
                  "status": "304 Not Modified",
                  "headers": [
                    [
                      "ETag",
                      "\"v7\""
                    ],
                    [
                      "Cache-Control",
                      "no-cache"
                    ]
                  ]
                },
                {
                  "when": [],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ],
                    [
                      "ETag",
                      "\"v7\""
                    ],
                    [
                      "Cache-Control",
                      "no-cache"
                    ]
                  ],
                  "body": "[{\"id\":1,\"name\":\"keyboard\"},{\"id\":2,\"name\":\"mouse\"}]"
                }
              ]
            }
          },
          {
            "id": "language-http-p02-part-2",
            "title": "Cache-Control[캐시 건너뛰기]",
            "content": "GET /products HTTP/1.1\nHost: api.shop.test\nCache-Control: no-cache",
            "displayContent": "# Cache-Control[캐시 건너뛰기] — 중간 캐시(CDN)의 사본 대신 원본 서버까지\nGET /products HTTP/1.1               # 상품 목록\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nCache-Control: no-cache              # 사본을 쓰기 전에 원본에 확인",
            "exchange": {
              "server": "CDN → API 서버\nCDN이 2분 전 사본을 가지고 있다 (Age: 120)",
              "responses": [
                {
                  "when": [
                    "Cache-Control"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ],
                    [
                      "X-Cache",
                      "MISS"
                    ],
                    [
                      "Age",
                      "0"
                    ]
                  ],
                  "body": "[{\"id\":1,\"name\":\"keyboard\"},{\"id\":2,\"name\":\"mouse\"}]"
                },
                {
                  "when": [],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ],
                    [
                      "X-Cache",
                      "HIT"
                    ],
                    [
                      "Age",
                      "120"
                    ]
                  ],
                  "body": "[{\"id\":1,\"name\":\"keyboard\"},{\"id\":2,\"name\":\"mouse\"}]"
                }
              ]
            }
          },
          {
            "id": "language-http-p02-part-3",
            "title": "Set-Cookie[서버가 맡기는 값]",
            "content": "POST /login HTTP/1.1\nHost: api.shop.test\nContent-Type: application/json\n\n{\"id\":\"user42\",\"pw\":\"secret\"}",
            "displayContent": "# Set-Cookie[서버가 맡기는 값] — 로그인하면 세션 id를 쿠키로 맡긴다\nPOST /login HTTP/1.1                 # 로그인\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nContent-Type: application/json       # 본문은 JSON\n\n{\"id\":\"user42\",\"pw\":\"secret\"}        # 본문: 아이디 · 비밀번호",
            "exchange": {
              "server": "POST /login — 맞으면 세션을 만들고 쿠키로 돌려준다\nHttpOnly: JS가 못 읽음 · Secure: HTTPS만 · SameSite: 다른 사이트 요청엔 안 실림",
              "responses": [
                {
                  "when": [
                    "Content-Type",
                    "body"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Set-Cookie",
                      "sid=a91f; HttpOnly; Secure; SameSite=Lax; Path=/"
                    ],
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"id\":\"user42\"}"
                },
                {
                  "when": [
                    "Content-Type"
                  ],
                  "status": "400 Bad Request",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"empty body\"}"
                },
                {
                  "when": [],
                  "status": "415 Unsupported Media Type",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"Content-Type required\"}"
                }
              ]
            }
          },
          {
            "id": "language-http-p02-part-4",
            "title": "Cookie[맡긴 값 돌려주기]",
            "content": "GET /me HTTP/1.1\nHost: api.shop.test\nCookie: sid=a91f",
            "displayContent": "# Cookie[맡긴 값 돌려주기] — 브라우저가 다음 요청마다 쿠키를 실어 보낸다\nGET /me HTTP/1.1                     # 내 정보\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nCookie: sid=a91f                     # 로그인 때 받은 세션 id",
            "exchange": {
              "server": "GET /me — 세션 sid=a91f 는 user42\n쿠키가 없으면 누구인지 모른다",
              "responses": [
                {
                  "when": [
                    "Cookie"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"id\":\"user42\",\"grade\":\"member\"}"
                },
                {
                  "when": [],
                  "status": "401 Unauthorized",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "{\"error\":\"login required\"}"
                }
              ]
            }
          },
          {
            "id": "language-http-p02-part-5",
            "title": "Origin[어느 화면에서]",
            "content": "GET /products HTTP/1.1\nHost: api.shop.test\nOrigin: https://shop.test",
            "displayContent": "# Origin[어느 화면에서] — 다른 출처의 화면이 부르면 허용 여부를 응답에 적어 준다\nGET /products HTTP/1.1               # 상품 목록\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nOrigin: https://shop.test            # 이 요청을 보낸 화면의 출처",
            "exchange": {
              "server": "api.shop.test — 허용 출처: https://shop.test\n브라우저는 Access-Control-Allow-Origin 이 없으면 응답을 JS에 넘기지 않는다 (CORS)",
              "responses": [
                {
                  "when": [
                    "Origin"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ],
                    [
                      "Access-Control-Allow-Origin",
                      "https://shop.test"
                    ],
                    [
                      "Vary",
                      "Origin"
                    ]
                  ],
                  "body": "[{\"id\":1,\"name\":\"keyboard\"},{\"id\":2,\"name\":\"mouse\"}]"
                },
                {
                  "when": [],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ]
                  ],
                  "body": "[{\"id\":1,\"name\":\"keyboard\"},{\"id\":2,\"name\":\"mouse\"}]"
                }
              ]
            }
          },
          {
            "id": "language-http-p02-part-6",
            "title": "OPTIONS[사전 요청]",
            "content": "OPTIONS /orders HTTP/1.1\nHost: api.shop.test\nOrigin: https://shop.test\nAccess-Control-Request-Method: POST\nAccess-Control-Request-Headers: content-type, authorization",
            "displayContent": "# OPTIONS[사전 요청] — 본 요청 전에 이 메서드·헤더를 써도 되는지 묻는다 (preflight)\nOPTIONS /orders HTTP/1.1             # 묻기만 한다\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nOrigin: https://shop.test            # 보낸 화면의 출처\nAccess-Control-Request-Method: POST  # 이 메서드로 보내도 되나\nAccess-Control-Request-Headers: content-type, authorization   # 이 헤더를 실어도 되나",
            "exchange": {
              "server": "api.shop.test — 허용 출처 https://shop.test\n허용 메서드 GET, POST · 허용 헤더 content-type, authorization",
              "responses": [
                {
                  "when": [
                    "Origin",
                    "Access-Control-Request-Method",
                    "Access-Control-Request-Headers"
                  ],
                  "status": "204 No Content",
                  "headers": [
                    [
                      "Access-Control-Allow-Origin",
                      "https://shop.test"
                    ],
                    [
                      "Access-Control-Allow-Methods",
                      "GET, POST"
                    ],
                    [
                      "Access-Control-Allow-Headers",
                      "content-type, authorization"
                    ],
                    [
                      "Access-Control-Max-Age",
                      "600"
                    ]
                  ]
                },
                {
                  "when": [
                    "Origin",
                    "Access-Control-Request-Method"
                  ],
                  "status": "204 No Content",
                  "headers": [
                    [
                      "Access-Control-Allow-Origin",
                      "https://shop.test"
                    ],
                    [
                      "Access-Control-Allow-Methods",
                      "GET, POST"
                    ]
                  ]
                },
                {
                  "when": [],
                  "status": "204 No Content",
                  "headers": [
                    [
                      "Allow",
                      "GET, POST, OPTIONS"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-http-p02-part-7",
            "title": "Range[일부만]",
            "content": "GET /uploads/sample.mp3 HTTP/1.1\nHost: api.shop.test\nRange: bytes=0-1023",
            "displayContent": "# Range[일부만] — 큰 파일은 필요한 부분만 받는다 (음악·영상 재생, 이어받기)\nGET /uploads/sample.mp3 HTTP/1.1     # 4.8MB 음악 파일\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nRange: bytes=0-1023                  # 앞 1KB만",
            "exchange": {
              "server": "GET /uploads/sample.mp3 — 4,812,800 바이트\n범위 요청을 받는다 (Accept-Ranges: bytes)",
              "responses": [
                {
                  "when": [
                    "Range"
                  ],
                  "status": "206 Partial Content",
                  "headers": [
                    [
                      "Content-Type",
                      "audio/mpeg"
                    ],
                    [
                      "Content-Range",
                      "bytes 0-1023/4812800"
                    ],
                    [
                      "Content-Length",
                      "1024"
                    ],
                    [
                      "Accept-Ranges",
                      "bytes"
                    ]
                  ]
                },
                {
                  "when": [],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "audio/mpeg"
                    ],
                    [
                      "Content-Length",
                      "4812800"
                    ],
                    [
                      "Accept-Ranges",
                      "bytes"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-http-p02-part-8",
            "title": "Accept-Encoding[압축]",
            "content": "GET /products HTTP/1.1\nHost: api.shop.test\nAccept-Encoding: gzip",
            "displayContent": "# Accept-Encoding[압축] — 풀 수 있는 압축을 알리면 작게 보내 준다\nGET /products HTTP/1.1               # 상품 목록\nHost: api.shop.test                  # 어느 사이트로 — 한 서버에 여러 사이트가 있다\nAccept-Encoding: gzip                # gzip 압축을 풀 수 있다",
            "exchange": {
              "server": "GET /products — 원본 5,320 바이트\ngzip으로 줄이면 812 바이트",
              "responses": [
                {
                  "when": [
                    "Accept-Encoding"
                  ],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ],
                    [
                      "Content-Encoding",
                      "gzip"
                    ],
                    [
                      "Content-Length",
                      "812"
                    ],
                    [
                      "Vary",
                      "Accept-Encoding"
                    ]
                  ]
                },
                {
                  "when": [],
                  "status": "200 OK",
                  "headers": [
                    [
                      "Content-Type",
                      "application/json"
                    ],
                    [
                      "Content-Length",
                      "5320"
                    ]
                  ]
                }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    "id": "java",
    "label": "Java",
    "folderName": "java",
    "lessons": [
      {
        "id": "language-java-p01",
        "title": "기본 패턴",
        "fileName": "P01.기본-패턴.yaml",
        "sourcePath": "assets/raw/syntax/java/P01.기본-패턴.yaml",
        "language": "java",
        "parts": [
          {
            "id": "language-java-p01-part-1",
            "title": "기본 타입[primitive / String]",
            "content": "int userAge = 30;\ndouble scoreValue = 95.5;\nboolean isAdmin = true;\nString userName = \"kim\";\nSystem.out.println(userAge + \" \" + scoreValue + \" \" + isAdmin + \" \" + userName);",
            "displayContent": "// 기본 타입[primitive / String]\nint userAge = 30; // 정수 기본 타입\ndouble scoreValue = 95.5; // 소수 기본 타입\nboolean isAdmin = true; // 참/거짓만 가능\nString userName = \"kim\"; // 문자열은 기본 타입이 아닌 클래스(대문자 S)\nSystem.out.println(userAge + \" \" + scoreValue + \" \" + isAdmin + \" \" + userName);\n// 결과: 30 95.5 true kim"
          },
          {
            "id": "language-java-p01-part-13",
            "title": "문자열 비교 함정[equals]",
            "content": "String input = new String(\"admin\");\nSystem.out.println(input == \"admin\");\nSystem.out.println(input.equals(\"admin\"));\nSystem.out.println(\"admin\".equals(null));\nSystem.out.println(\"ADMIN\".equalsIgnoreCase(input));",
            "displayContent": "// 문자열 비교 함정[equals]\nString input = new String(\"admin\"); // DB·요청에서 온 문자열처럼 새로 만든 객체\nSystem.out.println(input == \"admin\"); // false. ==는 같은 객체인지 비교\nSystem.out.println(input.equals(\"admin\")); // true. 내용 비교는 equals\nSystem.out.println(\"admin\".equals(null)); // false. 상수를 앞에 두면 null이어도 안전\nSystem.out.println(\"ADMIN\".equalsIgnoreCase(input)); // true. 대소문자 무시"
          },
          {
            "id": "language-java-p01-part-14",
            "title": "문자열 다루기[String methods]",
            "content": "String line = \" kim,lee,park \";\nString[] names = line.trim().split(\",\");\nString joined = String.join(\"/\", names);\nboolean blank = \"  \".isBlank();\nString text = String.format(\"%s 외 %d명\", names[0], names.length - 1);\nSystem.out.println(joined + \" \" + blank + \" \" + text);",
            "displayContent": "// 문자열 다루기[String methods]\nString line = \" kim,lee,park \"; // 앞뒤 공백이 있는 원본\nString[] names = line.trim().split(\",\"); // 공백 제거 후 쉼표로 나눔 → 3개\nString joined = String.join(\"/\", names); // kim/lee/park\nboolean blank = \"  \".isBlank(); // true. isEmpty()는 공백이 있으면 false\nString text = String.format(\"%s 외 %d명\", names[0], names.length - 1); // %s 문자열, %d 정수\nSystem.out.println(joined + \" \" + blank + \" \" + text);\n// 결과: kim/lee/park true kim 외 2명"
          },
          {
            "id": "language-java-p01-part-2",
            "title": "조건문[if / else]",
            "content": "int userAge = 30;\nif (userAge >= 20) {\n    System.out.println(\"adult\");\n} else {\n    System.out.println(\"minor\");\n}",
            "displayContent": "// 조건문[if / else]\nint userAge = 30; // 비교할 값\nif (userAge >= 20) { // 조건이 true면 이 블록 실행\n    System.out.println(\"adult\"); // 30 >= 20 이므로 여기 실행\n} else { // 조건이 false일 때\n    System.out.println(\"minor\"); // 이번엔 건너뜀\n}\n// 결과: adult"
          },
          {
            "id": "language-java-p01-part-3",
            "title": "분기[switch]",
            "content": "String roleName = \"admin\";\nswitch (roleName) {\n    case \"user\":\n        System.out.println(\"user\");\n        break;\n    case \"admin\":\n        System.out.println(\"admin\");\n        break;\n    default:\n        System.out.println(\"unknown\");\n        break;\n}",
            "displayContent": "// 분기[switch]\nString roleName = \"admin\"; // 분기 기준 값\nswitch (roleName) { // 값에 맞는 case로 바로 점프 (문자열도 가능)\n    case \"user\": // roleName이 \"user\"일 때\n        System.out.println(\"user\"); // 이번엔 실행 안 됨\n        break; // switch 탈출 — 빼먹으면 아래 case까지 이어 실행\n    case \"admin\": // 일치 → 여기부터 실행\n        System.out.println(\"admin\"); // 출력 후 break로 탈출\n        break;\n    default: // 어느 case에도 안 맞을 때\n        System.out.println(\"unknown\"); // 기본 처리\n        break;\n}\n// 결과: admin"
          },
          {
            "id": "language-java-p01-part-15",
            "title": "값을 돌려주는 switch[switch expression]",
            "content": "String role = \"admin\";\nString label = switch (role) {\n    case \"admin\", \"owner\" -> \"관리자\";\n    case \"user\" -> \"회원\";\n    default -> \"손님\";\n};\nSystem.out.println(label);",
            "displayContent": "// 값을 돌려주는 switch[switch expression] — Java 14부터\nString role = \"admin\"; // 분기 기준\nString label = switch (role) { // 결과를 바로 변수에 담음\n    case \"admin\", \"owner\" -> \"관리자\"; // 여러 값을 쉼표로. ->는 break가 필요 없음\n    case \"user\" -> \"회원\"; // 하나만 실행됨\n    default -> \"손님\"; // 값을 돌려주려면 모든 경우를 다뤄야 함\n};\nSystem.out.println(label);\n// 결과: 관리자"
          },
          {
            "id": "language-java-p01-part-4",
            "title": "반복[for]",
            "content": "for (int index = 0; index < 3; index++) {\n    System.out.println(index);\n}",
            "displayContent": "// 반복[for]\nfor (int index = 0; index < 3; index++) { // 초기값; 계속할 조건; 매 반복 뒤 증가\n    System.out.println(index); // index = 0, 1, 2 순서로 출력\n}\n// 결과: 0 1 2"
          },
          {
            "id": "language-java-p01-part-5",
            "title": "반복[while]",
            "content": "int count = 0;\nwhile (count < 3) {\n    System.out.println(count);\n    count++;\n}",
            "displayContent": "// 반복[while]\nint count = 0; // 반복 횟수 세기용 변수\nwhile (count < 3) { // 조건이 true인 동안 반복\n    System.out.println(count); // 현재 값 출력\n    count++; // 1 증가 — 빼먹으면 무한 반복\n}\n// 결과: 0 1 2"
          },
          {
            "id": "language-java-p01-part-6",
            "title": "향상된 for[for-each]",
            "content": "String[] colorList = { \"red\", \"green\", \"blue\" };\nfor (String colorItem : colorList) {\n    System.out.println(colorItem);\n}",
            "displayContent": "// 향상된 for[for-each]\nString[] colorList = { \"red\", \"green\", \"blue\" }; // 문자열 배열 선언과 초기화\nfor (String colorItem : colorList) { // \"colorList의 각 colorItem에 대해\" — List·Set도 같은 문법\n    System.out.println(colorItem); // 요소를 하나씩 출력\n}\n// 결과: red green blue"
          },
          {
            "id": "language-java-p01-part-7",
            "title": "메서드[method]",
            "content": "class Calc {\n    static int add(int numA, int numB) {\n        return numA + numB;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(add(5, 7));\n    }\n}",
            "displayContent": "// 메서드[method]\nclass Calc { // 자바 코드는 항상 클래스 안에 둔다\n    static int add(int numA, int numB) { // 반환 타입 int, 매개변수 두 개, static → 객체 없이 호출\n        return numA + numB; // 결과를 호출한 곳으로 돌려줌\n    }\n\n    public static void main(String[] args) { // 프로그램 시작점\n        System.out.println(add(5, 7)); // add(5, 7)의 반환값 출력\n    }\n}\n// 결과: 12"
          },
          {
            "id": "language-java-p01-part-8",
            "title": "메서드 오버로딩[method overloading]",
            "content": "class Calc {\n    static int add(int numA, int numB) {\n        return numA + numB;\n    }\n\n    static double add(double numA, double numB) {\n        return numA + numB;\n    }\n\n    public static void main(String[] args) {\n        System.out.println(add(1, 2));\n        System.out.println(add(1.5, 2.5));\n    }\n}",
            "displayContent": "// 메서드 오버로딩[method overloading]\n// 이름 같고 매개변수 타입·개수가 다르면 된다\nclass Calc {\n    static int add(int numA, int numB) { // int 두 개를 받는 버전\n        return numA + numB; // 정수 합\n    }\n\n    static double add(double numA, double numB) { // 같은 이름, double 버전 — 오버로딩\n        return numA + numB;\n    }\n\n    public static void main(String[] args) { // 프로그램 시작점\n        System.out.println(add(1, 2)); // 인자가 int → int 버전 호출\n        System.out.println(add(1.5, 2.5)); // 인자가 double → double 버전 호출\n    }\n}\n// 결과: 3 / 4.0"
          },
          {
            "id": "language-java-p01-part-9",
            "title": "리스트[ArrayList]",
            "content": "import java.util.ArrayList;\nimport java.util.List;\n\nList<String> nameList = new ArrayList<>();\nnameList.add(\"kim\");\nnameList.add(\"lee\");\nString firstName = nameList.get(0);\nSystem.out.println(firstName + \" \" + nameList.size());",
            "displayContent": "// 리스트[ArrayList]\nimport java.util.ArrayList;\nimport java.util.List;\n\nList<String> nameList = new ArrayList<>(); // <String> → String만 담음. 변수는 List, 구현은 ArrayList\nnameList.add(\"kim\"); // 맨 뒤에 추가\nnameList.add(\"lee\"); // 순서 유지, 중복 허용\nString firstName = nameList.get(0); // 타입이 정해져 캐스팅 불필요\nSystem.out.println(firstName + \" \" + nameList.size());\n// 결과: kim 2"
          },
          {
            "id": "language-java-p01-part-10",
            "title": "맵[HashMap]",
            "content": "import java.util.HashMap;\nimport java.util.Map;\n\nMap<String, Integer> ageMap = new HashMap<>();\nageMap.put(\"kim\", 30);\nageMap.put(\"lee\", 25);\nSystem.out.println(ageMap.get(\"kim\"));",
            "displayContent": "// 맵[HashMap]\nimport java.util.HashMap;\nimport java.util.Map;\n\nMap<String, Integer> ageMap = new HashMap<>(); // 키 String → 값 Integer 짝 저장 (int 대신 래퍼 Integer)\nageMap.put(\"kim\", 30); // 키 kim에 30 저장\nageMap.put(\"lee\", 25); // 같은 키로 다시 put하면 값이 덮어써짐\nSystem.out.println(ageMap.get(\"kim\"));\n// 결과: 30"
          },
          {
            "id": "language-java-p01-part-16",
            "title": "없을 때 기본값·만들기[getOrDefault / computeIfAbsent]",
            "content": "Map<String, Integer> countMap = new HashMap<>();\ncountMap.put(\"a\", countMap.getOrDefault(\"a\", 0) + 1);\ncountMap.merge(\"a\", 1, Integer::sum);\n\nMap<String, List<String>> groupMap = new HashMap<>();\ngroupMap.computeIfAbsent(\"dev\", key -> new ArrayList<>()).add(\"kim\");\nSystem.out.println(countMap + \" \" + groupMap);",
            "displayContent": "// 없을 때 기본값·만들기[getOrDefault / computeIfAbsent]\nMap<String, Integer> countMap = new HashMap<>(); // 개수 세기\ncountMap.put(\"a\", countMap.getOrDefault(\"a\", 0) + 1); // 없으면 0부터 시작\ncountMap.merge(\"a\", 1, Integer::sum); // 같은 일을 한 줄로: 있으면 더하고 없으면 1\n\nMap<String, List<String>> groupMap = new HashMap<>(); // 키마다 목록\ngroupMap.computeIfAbsent(\"dev\", key -> new ArrayList<>()).add(\"kim\"); // 목록이 없으면 만들고 바로 추가\nSystem.out.println(countMap + \" \" + groupMap);\n// 결과: {a=2} {dev=[kim]}"
          },
          {
            "id": "language-java-p01-part-11",
            "title": "집합[HashSet]",
            "content": "import java.util.HashSet;\nimport java.util.Set;\n\nSet<String> tagSet = new HashSet<>();\ntagSet.add(\"java\");\ntagSet.add(\"java\");\ntagSet.add(\"sql\");\nSystem.out.println(tagSet);",
            "displayContent": "// 집합[HashSet]\n// 중복을 자동으로 제거한다\nimport java.util.HashSet;\nimport java.util.Set;\n\nSet<String> tagSet = new HashSet<>(); // 중복 없는 집합\ntagSet.add(\"java\"); // 추가\ntagSet.add(\"java\");\ntagSet.add(\"sql\"); // 결과: java, sql 두 개만 남음\nSystem.out.println(tagSet);\n// 결과: [java, sql] (순서는 보장되지 않음)"
          }
        ]
      },
      {
        "id": "language-java-p02",
        "title": "실무 패턴",
        "fileName": "P02.실무-패턴.yaml",
        "sourcePath": "assets/raw/syntax/java/P02.실무-패턴.yaml",
        "language": "java",
        "parts": [
          {
            "id": "language-java-p02-part-1",
            "title": "클래스와 생성자[class / constructor]",
            "content": "class User {\n    String name;\n    int age;\n\n    User(String name, int age) {\n        this.name = name;\n        this.age = age;\n    }\n}\n\nUser user = new User(\"kim\", 30);\nSystem.out.println(user.name + \"(\" + user.age + \")\");",
            "displayContent": "// 클래스와 생성자[class / constructor]\nclass User { // 데이터와 동작을 묶는 설계도\n    String name; // 필드 — 객체마다 따로 가지는 값\n    int age; // 필드\n\n    User(String name, int age) { // 생성자 — 클래스 이름과 같고 반환 타입 없음\n        this.name = name; // this.name=필드, name=매개변수\n        this.age = age; // 매개변수 값을 필드에 저장\n    }\n}\n\nUser user = new User(\"kim\", 30); // new로 객체 생성 → 생성자 실행\nSystem.out.println(user.name + \"(\" + user.age + \")\");\n// 결과: kim(30)"
          },
          {
            "id": "language-java-p02-part-2",
            "title": "접근 제어[public / private]",
            "content": "class Account {\n    private int balance;\n\n    public void deposit(int amount) {\n        balance += amount;\n    }\n\n    public int getBalance() {\n        return balance;\n    }\n}\n\nAccount account = new Account();\naccount.deposit(100);\nSystem.out.println(account.getBalance());",
            "displayContent": "// 접근 제어[public / private]\nclass Account { // 잔액을 직접 못 고치게 감싼 클래스 (캡슐화)\n    private int balance; // private → 클래스 밖에서 접근 불가\n\n    public void deposit(int amount) { // public 메서드로만 잔액 변경\n        balance += amount; // 잔액 증가\n    }\n\n    public int getBalance() { // 읽기 전용 getter\n        return balance; // 현재 잔액 반환\n    }\n}\n\nAccount account = new Account(); // 잔액 0으로 시작\naccount.deposit(100); // account.balance = 100 처럼 직접 쓰면 컴파일 에러\nSystem.out.println(account.getBalance());\n// 결과: 100"
          },
          {
            "id": "language-java-p02-part-3",
            "title": "정적·상수[static / final]",
            "content": "class Config {\n    static final int MAX_SIZE = 100;\n\n    static int doubleValue(int num) {\n        return num * 2;\n    }\n}\n\nSystem.out.println(Config.MAX_SIZE);\nSystem.out.println(Config.doubleValue(5));",
            "displayContent": "// 정적·상수[static / final]\nclass Config { // 공용 설정을 모아 둔 클래스\n    static final int MAX_SIZE = 100; // static=객체 없이 공유, final=변경 불가 → 상수 (대문자 관례)\n\n    static int doubleValue(int num) { // 객체 없이 Config.doubleValue()로 호출\n        return num * 2; // 2배 반환\n    }\n}\n\nSystem.out.println(Config.MAX_SIZE); // 클래스 이름으로 바로 접근\nSystem.out.println(Config.doubleValue(5));\n// 결과: 100 / 10"
          },
          {
            "id": "language-java-p02-part-4",
            "title": "상속[extends]",
            "content": "class Animal {\n    String name;\n\n    Animal(String name) {\n        this.name = name;\n    }\n}\n\nclass Dog extends Animal {\n    Dog(String name) {\n        super(name);\n    }\n}\n\nDog dog = new Dog(\"happy\");\nSystem.out.println(dog.name);",
            "displayContent": "// 상속[extends]\nclass Animal { // 부모 클래스\n    String name; // 자식이 물려받는 필드\n\n    Animal(String name) { // 부모 생성자\n        this.name = name; // 이름 저장\n    }\n}\n\nclass Dog extends Animal { // Dog는 Animal을 상속 — name 필드를 그대로 가짐\n    Dog(String name) { // 자식 생성자\n        super(name); // 부모 생성자 호출 — 생성자 첫 줄에 써야 함\n    }\n}\n\nDog dog = new Dog(\"happy\"); // Dog 생성 → Animal 생성자까지 실행\nSystem.out.println(dog.name);\n// 결과: happy"
          },
          {
            "id": "language-java-p02-part-5",
            "title": "인터페이스[interface / implements]",
            "content": "interface Printer {\n    void print(String text);\n}\n\nclass ConsolePrinter implements Printer {\n    public void print(String text) {\n        System.out.println(text);\n    }\n}\n\nPrinter printer = new ConsolePrinter();\nprinter.print(\"hello\");",
            "displayContent": "// 인터페이스[interface / implements]\ninterface Printer { // 구현 없이 \"무엇을 할 수 있는지\"만 정한 약속\n    void print(String text); // 몸통 없는 메서드 선언\n}\n\nclass ConsolePrinter implements Printer { // implements → 약속한 메서드를 반드시 구현\n    public void print(String text) { // 인터페이스 메서드는 public으로 구현\n        System.out.println(text); // 콘솔에 출력하는 방식으로 구현\n    }\n}\n\nPrinter printer = new ConsolePrinter(); // 변수 타입은 인터페이스 → 구현체를 쉽게 교체\nprinter.print(\"hello\");\n// 결과: hello"
          },
          {
            "id": "language-java-p02-part-6",
            "title": "재정의[override]",
            "content": "class Animal {\n    String speak() {\n        return \"...\";\n    }\n}\n\nclass Dog extends Animal {\n    @Override\n    String speak() {\n        return \"woof\";\n    }\n}\n\nSystem.out.println(new Dog().speak());",
            "displayContent": "// 재정의[override]\nclass Animal { // 부모\n    String speak() { // 기본 동작\n        return \"...\"; // 부모의 반환값\n    }\n}\n\nclass Dog extends Animal { // 자식\n    @Override // 부모 메서드를 재정의한다는 표시 — 이름·시그니처가 틀리면 컴파일 에러\n    String speak() {\n        return \"woof\"; // 자식 버전이 우선 호출됨\n    }\n}\n\nSystem.out.println(new Dog().speak());\n// 결과: woof"
          },
          {
            "id": "language-java-p02-part-7",
            "title": "추상 클래스[abstract]",
            "content": "abstract class Shape {\n    abstract double area();\n}\n\nclass Square extends Shape {\n    double side;\n\n    Square(double side) {\n        this.side = side;\n    }\n\n    double area() {\n        return side * side;\n    }\n}\n\nSystem.out.println(new Square(3).area());",
            "displayContent": "// 추상 클래스[abstract]\n// 구현을 강제하고 싶을 때 짧게 쓴다\nabstract class Shape {\n    abstract double area(); // 몸통 없는 추상 메서드 — 자식이 반드시 구현\n}\n\nclass Square extends Shape { // 추상 클래스를 상속한 구체 클래스\n    double side; // 한 변 길이\n\n    Square(double side) { // 생성자\n        this.side = side; // 필드에 저장\n    }\n\n    double area() { // 추상 메서드 구현\n        return side * side; // 정사각형 넓이\n    }\n}\n\nSystem.out.println(new Square(3).area());\n// 결과: 9.0"
          },
          {
            "id": "language-java-p02-part-8",
            "title": "예외 처리[try / catch / finally]",
            "content": "try {\n    int parsedValue = Integer.parseInt(\"123\");\n    System.out.println(parsedValue);\n} catch (NumberFormatException err) {\n    System.out.println(\"parse error\");\n} finally {\n    System.out.println(\"done\");\n}",
            "displayContent": "// 예외 처리[try / catch / finally]\ntry { // 예외가 날 수 있는 코드를 감싼다\n    int parsedValue = Integer.parseInt(\"123\"); // 문자열 → int 변환, 숫자가 아니면 NumberFormatException\n    System.out.println(parsedValue); // 변환 성공 시 출력\n} catch (NumberFormatException err) { // 해당 예외가 나면 여기로 점프\n    System.out.println(\"parse error\"); // 이번엔 실행 안 됨\n} finally { // 성공·실패와 상관없이 항상 실행 (정리 작업)\n    System.out.println(\"done\"); // 마지막에 항상 출력\n}\n// 결과: 123 / done"
          },
          {
            "id": "language-java-p02-part-9",
            "title": "예외 던지기[throw / throws]",
            "content": "class AgeGuard {\n    static void checkAge(int age) throws Exception {\n        if (age < 0) {\n            throw new Exception(\"invalid age\");\n        }\n    }\n\n    public static void main(String[] args) {\n        try {\n            checkAge(-1);\n        } catch (Exception err) {\n            System.out.println(err.getMessage());\n        }\n    }\n}",
            "displayContent": "// 예외 던지기[throw / throws]\n// Checked: 호출부가 반드시 처리(또는 throws 선언)\n// Unchecked(RuntimeException): 선언 없이도 던질 수 있음\nclass AgeGuard {\n    static void checkAge(int age) throws Exception { // throws → 이 메서드가 예외를 던질 수 있다고 선언\n        if (age < 0) { // 잘못된 값 검사\n            throw new Exception(\"invalid age\"); // 예외 객체를 만들어 던짐 → 메서드 즉시 종료\n        }\n    }\n\n    public static void main(String[] args) { // 호출하는 쪽\n        try { // 던져진 예외를 받을 준비\n            checkAge(-1); // -1이라 예외 발생\n        } catch (Exception err) { // 던져진 예외를 잡음\n            System.out.println(err.getMessage()); // 생성할 때 넣은 메시지 출력\n        }\n    }\n}\n// 결과: invalid age"
          },
          {
            "id": "language-java-p02-part-11",
            "title": "람다[forEach]",
            "content": "import java.util.Arrays;\nimport java.util.List;\n\nList<String> nameList = Arrays.asList(\"kim\", \"lee\");\nnameList.forEach(item -> System.out.println(item.toUpperCase()));",
            "displayContent": "// 람다[forEach]\nimport java.util.Arrays;\nimport java.util.List;\n\nList<String> nameList = Arrays.asList(\"kim\", \"lee\"); // 값을 나열해 바로 리스트 생성 (크기 고정)\nnameList.forEach(item -> System.out.println(item.toUpperCase()));\n// 결과: KIM / LEE"
          },
          {
            "id": "language-java-p02-part-18",
            "title": "메서드 참조[method reference]",
            "content": "List<String> names = List.of(\"kim\", \"lee\");\nnames.forEach(System.out::println);\nnames.stream().map(String::toUpperCase).toList();\nnames.stream().map(StringBuilder::new).toList();",
            "displayContent": "// 메서드 참조[method reference] — 람다가 메서드 하나만 부를 때\nList<String> names = List.of(\"kim\", \"lee\"); // 원본\nnames.forEach(System.out::println); // item -> System.out.println(item)\nnames.stream().map(String::toUpperCase).toList(); // item -> item.toUpperCase()\nnames.stream().map(StringBuilder::new).toList(); // item -> new StringBuilder(item)"
          },
          {
            "id": "language-java-p02-part-12",
            "title": "스트림[filter / map / collect]",
            "content": "import java.util.Arrays;\nimport java.util.List;\nimport java.util.stream.Collectors;\n\nList<Integer> numList = Arrays.asList(1, 2, 3, 4);\nList<Integer> resultList = numList.stream()\n        .filter(num -> num % 2 == 0)\n        .map(num -> num * 10)\n        .collect(Collectors.toList());\nSystem.out.println(resultList);",
            "displayContent": "// 스트림[filter / map / collect]\nimport java.util.Arrays;\nimport java.util.List;\nimport java.util.stream.Collectors;\n\nList<Integer> numList = Arrays.asList(1, 2, 3, 4); // 원본 [1, 2, 3, 4]\nList<Integer> resultList = numList.stream() // 스트림 시작 — 원본은 바뀌지 않음\n        .filter(num -> num % 2 == 0) // 조건이 true인 것만 남김 → [2, 4]\n        .map(num -> num * 10) // 각 값을 변환 → [20, 40]\n        .collect(Collectors.toList()); // 스트림을 다시 List로 모음 (최종 연산)\nSystem.out.println(resultList);\n// 결과: [20, 40]"
          },
          {
            "id": "language-java-p02-part-15",
            "title": "정렬하고 목록으로[sorted / toList]",
            "content": "record User(String name, int age) {}\nList<User> users = List.of(new User(\"kim\", 30), new User(\"lee\", 25), new User(\"park\", 30));\n\nList<String> names = users.stream()\n        .sorted(Comparator.comparing(User::age).reversed().thenComparing(User::name))\n        .map(User::name)\n        .toList();\nSystem.out.println(names);",
            "displayContent": "// 정렬하고 목록으로[sorted / toList]\nrecord User(String name, int age) {} // 예제 데이터 타입\nList<User> users = List.of(new User(\"kim\", 30), new User(\"lee\", 25), new User(\"park\", 30)); // 원본\n\nList<String> names = users.stream() // 스트림 시작\n        .sorted(Comparator.comparing(User::age).reversed().thenComparing(User::name)) // 나이 내림차순, 같으면 이름순\n        .map(User::name) // 이름만 → kim, park, lee\n        .toList(); // Java 16부터. 수정할 수 없는 목록\nSystem.out.println(names);\n// 결과: [kim, park, lee]"
          },
          {
            "id": "language-java-p02-part-16",
            "title": "묶어서 집계[groupingBy]",
            "content": "record Order(String city, int price) {}\nList<Order> orders = List.of(new Order(\"Seoul\", 100), new Order(\"Busan\", 50), new Order(\"Seoul\", 200));\n\nMap<String, List<Order>> byCity = orders.stream()\n        .collect(Collectors.groupingBy(Order::city));\nMap<String, Integer> totalByCity = orders.stream()\n        .collect(Collectors.groupingBy(Order::city, Collectors.summingInt(Order::price)));\nSystem.out.println(byCity.get(\"Seoul\").size() + \" \" + totalByCity.get(\"Seoul\"));",
            "displayContent": "// 묶어서 집계[groupingBy]\nrecord Order(String city, int price) {} // 예제 데이터 타입\nList<Order> orders = List.of(new Order(\"Seoul\", 100), new Order(\"Busan\", 50), new Order(\"Seoul\", 200)); // 주문 3건\n\nMap<String, List<Order>> byCity = orders.stream() // 도시별 목록\n        .collect(Collectors.groupingBy(Order::city)); // 키 = 도시, 값 = 주문 목록\nMap<String, Integer> totalByCity = orders.stream() // 도시별 합계\n        .collect(Collectors.groupingBy(Order::city, Collectors.summingInt(Order::price))); // 두 번째 인자 = 묶음마다 할 계산\nSystem.out.println(byCity.get(\"Seoul\").size() + \" \" + totalByCity.get(\"Seoul\"));\n// 결과: 2 300"
          },
          {
            "id": "language-java-p02-part-17",
            "title": "맵·문자열로 모으기[toMap / joining]",
            "content": "record User(Long id, String name) {}\nList<User> users = List.of(new User(1L, \"kim\"), new User(2L, \"lee\"));\n\nMap<Long, User> userMap = users.stream()\n        .collect(Collectors.toMap(User::id, Function.identity()));\nString names = users.stream()\n        .map(User::name)\n        .collect(Collectors.joining(\", \"));\nSystem.out.println(userMap.get(2L).name() + \" / \" + names);",
            "displayContent": "// 맵·문자열로 모으기[toMap / joining]\nrecord User(Long id, String name) {} // 예제 데이터 타입\nList<User> users = List.of(new User(1L, \"kim\"), new User(2L, \"lee\")); // 원본\n\nMap<Long, User> userMap = users.stream() // id로 바로 찾을 조회표\n        .collect(Collectors.toMap(User::id, Function.identity())); // 키, 값 순서. 키가 겹치면 예외 → 세 번째 인자로 (a, b) -> a\nString names = users.stream() // 이름을 한 줄로\n        .map(User::name) // 이름만\n        .collect(Collectors.joining(\", \")); // 구분자로 이어 붙임\nSystem.out.println(userMap.get(2L).name() + \" / \" + names);\n// 결과: lee / kim, lee"
          },
          {
            "id": "language-java-p02-part-13",
            "title": "파일 읽기[BufferedReader]",
            "content": "import java.io.BufferedReader;\nimport java.io.FileReader;\nimport java.io.IOException;\n\ntry (BufferedReader reader = new BufferedReader(new FileReader(\"data.txt\"))) {\n    String line = reader.readLine();\n    System.out.println(line);\n} catch (IOException err) {\n    System.out.println(\"io error\");\n}",
            "displayContent": "// 파일 읽기[BufferedReader]\nimport java.io.BufferedReader;\nimport java.io.FileReader;\nimport java.io.IOException;\n\ntry (BufferedReader reader = new BufferedReader(new FileReader(\"data.txt\"))) { // try-with-resources. 끝나면 자동으로 close\n    String line = reader.readLine(); // 한 줄 읽기, 파일 끝이면 null\n    System.out.println(line); // 첫 줄 출력\n} catch (IOException err) { // 파일 없음·읽기 실패\n    System.out.println(\"io error\"); // 실패 시 처리\n}"
          },
          {
            "id": "language-java-p02-part-14",
            "title": "스레드[Thread / Runnable]",
            "content": "Runnable task = () -> System.out.println(\"run\");\nThread worker = new Thread(task);\nworker.start();",
            "displayContent": "// 스레드[Thread / Runnable]\n// 작업을 별도 흐름으로 실행하는 개념만\nRunnable task = () -> System.out.println(\"run\");\nThread worker = new Thread(task); // 작업(Runnable)을 실행할 스레드 생성\nworker.start();\n// 결과: run"
          }
        ]
      },
      {
        "id": "language-java-p03",
        "title": "모던 자바",
        "fileName": "P03.모던-자바.yaml",
        "sourcePath": "assets/raw/syntax/java/P03.모던-자바.yaml",
        "language": "java",
        "parts": [
          {
            "id": "language-java-p03-part-1",
            "title": "값 없음 처리[Optional]",
            "content": "Optional<String> name = Optional.ofNullable(user.getName());\nString result = name.map(String::trim).orElse(\"guest\");",
            "displayContent": "// 값 없음 처리[Optional]\nOptional<String> name = Optional.ofNullable(user.getName()); // null일 수도 있는 값을 감쌈\nString result = name.map(String::trim).orElse(\"guest\"); // 값이 없으면 기본값"
          },
          {
            "id": "language-java-p03-part-2",
            "title": "불변 데이터[record]",
            "content": "public record UserDto(Long id, String name) {}\n\nUserDto dto = new UserDto(1L, \"kim\");\nString name = dto.name();",
            "displayContent": "// 불변 데이터[record]\npublic record UserDto(Long id, String name) {} // 생성자·접근자·equals를 자동 생성하는 불변 데이터\n\nUserDto dto = new UserDto(1L, \"kim\"); // 1L은 Long 리터럴, 생성 후 값 변경 불가\nString name = dto.name(); // 접근자는 get 없이 필드 이름"
          },
          {
            "id": "language-java-p03-part-3",
            "title": "열거형[enum]",
            "content": "public enum Status {\n    ACTIVE, INACTIVE;\n}\n\nStatus status = Status.valueOf(\"ACTIVE\");",
            "displayContent": "// 열거형[enum]\npublic enum Status { // 정해진 값만 가질 수 있는 타입\n    ACTIVE, INACTIVE; // 가능한 값 목록 (오타는 컴파일 에러)\n}\n\nStatus status = Status.valueOf(\"ACTIVE\"); // 문자열을 enum으로. 없는 값이면 예외"
          },
          {
            "id": "language-java-p03-part-4",
            "title": "문자열 조립[StringBuilder]",
            "content": "StringBuilder builder = new StringBuilder();\nbuilder.append(\"id=\").append(1);\nString text = builder.toString();",
            "displayContent": "// 문자열 조립[StringBuilder]\nStringBuilder builder = new StringBuilder(); // 내용을 바꿀 수 있는 문자열 버퍼\nbuilder.append(\"id=\").append(1); // 반복해서 이어 붙일 때 +보다 효율적\nString text = builder.toString(); // 완성된 String으로 변환 → \"id=1\""
          },
          {
            "id": "language-java-p03-part-7",
            "title": "여러 줄 문자열[text block]",
            "content": "String sql = \"\"\"\n        SELECT name\n        FROM users\n        WHERE id = %d\n        \"\"\";\nString query = sql.formatted(1);\nSystem.out.println(query);",
            "displayContent": "// 여러 줄 문자열[text block] — Java 15부터. SQL·JSON을 그대로 적을 때\n// 공통 들여쓰기는 빠지고 줄바꿈은 그대로 남는다\nString sql = \"\"\"\n        SELECT name\n        FROM users\n        WHERE id = %d\n        \"\"\";\nString query = sql.formatted(1); // %d 자리에 값을 채움. 실제 DB 조회 값은 바인딩으로 넘긴다\nSystem.out.println(query); // 3줄 문자열, 끝에 줄바꿈 포함"
          },
          {
            "id": "language-java-p03-part-5",
            "title": "불변 컬렉션[List.of / Map.of]",
            "content": "List<String> names = List.of(\"kim\", \"lee\");\nMap<String, Integer> scores = Map.of(\"kim\", 90);",
            "displayContent": "// 불변 컬렉션[List.of / Map.of]\nList<String> names = List.of(\"kim\", \"lee\"); // 불변 컬렉션. add하면 예외, null 불가\nMap<String, Integer> scores = Map.of(\"kim\", 90); // 키, 값 순서로 나열 — 역시 수정 불가"
          },
          {
            "id": "language-java-p03-part-6",
            "title": "날짜[LocalDate]",
            "content": "LocalDate today = LocalDate.now();\nLocalDate nextWeek = today.plusDays(7);\nLocalDate parsed = LocalDate.parse(\"2026-01-31\");",
            "displayContent": "// 날짜[LocalDate]\nLocalDate today = LocalDate.now(); // 오늘 날짜 (시간 없음)\nLocalDate nextWeek = today.plusDays(7); // 불변 객체라 새 날짜를 반환\nLocalDate parsed = LocalDate.parse(\"2026-01-31\"); // yyyy-MM-dd 문자열 → 날짜"
          },
          {
            "id": "language-java-p03-part-8",
            "title": "날짜·시간 형식[LocalDateTime]",
            "content": "DateTimeFormatter formatter = DateTimeFormatter.ofPattern(\"yyyy-MM-dd HH:mm\");\nLocalDateTime start = LocalDateTime.parse(\"2026-01-31 09:30\", formatter);\nString text = start.plusHours(2).format(formatter);\nlong days = ChronoUnit.DAYS.between(LocalDate.of(2026, 1, 1), start.toLocalDate());\nSystem.out.println(text + \" \" + days);",
            "displayContent": "// 날짜·시간 형식[LocalDateTime]\nDateTimeFormatter formatter = DateTimeFormatter.ofPattern(\"yyyy-MM-dd HH:mm\"); // MM 월, mm 분. 대소문자 주의\nLocalDateTime start = LocalDateTime.parse(\"2026-01-31 09:30\", formatter); // 문자열 → 날짜·시간\nString text = start.plusHours(2).format(formatter); // 날짜·시간 → 문자열. 원본은 그대로\nlong days = ChronoUnit.DAYS.between(LocalDate.of(2026, 1, 1), start.toLocalDate()); // 두 날짜 사이 일수\nSystem.out.println(text + \" \" + days);\n// 결과: 2026-01-31 11:30 30"
          },
          {
            "id": "language-java-p03-part-9",
            "title": "돈 계산[BigDecimal]",
            "content": "System.out.println(0.1 + 0.2);\nBigDecimal price = new BigDecimal(\"10.50\");\nBigDecimal total = price.multiply(BigDecimal.valueOf(3));\nBigDecimal share = total.divide(BigDecimal.valueOf(4), 2, RoundingMode.HALF_UP);\nSystem.out.println(share + \" \" + (total.compareTo(new BigDecimal(\"31.5\")) == 0));",
            "displayContent": "// 돈 계산[BigDecimal]\nSystem.out.println(0.1 + 0.2); // 0.30000000000000004. double은 오차가 남\nBigDecimal price = new BigDecimal(\"10.50\"); // 반드시 문자열로 생성. 숫자로 만들면 오차까지 담김\nBigDecimal total = price.multiply(BigDecimal.valueOf(3)); // 원본은 그대로, 새 값 반환 → 31.50\nBigDecimal share = total.divide(BigDecimal.valueOf(4), 2, RoundingMode.HALF_UP); // 자릿수와 반올림을 정하지 않으면 예외가 날 수 있음\nSystem.out.println(share + \" \" + (total.compareTo(new BigDecimal(\"31.5\")) == 0)); // equals는 31.50과 31.5를 다르게 봄 → compareTo\n// 결과: 7.88 true"
          }
        ]
      },
      {
        "id": "language-spring-boot-p01",
        "title": "요청 응답",
        "fileName": "P01.요청-응답.yaml",
        "sourcePath": "assets/raw/syntax/spring-boot/P01.요청-응답.yaml",
        "language": "java",
        "section": "Spring Boot",
        "parts": [
          {
            "id": "language-spring-boot-p01-part-1",
            "title": "앱 시작점[@SpringBootApplication]",
            "content": "@SpringBootApplication\npublic class ApiApplication {\n    public static void main(String[] args) {\n        SpringApplication.run(ApiApplication.class, args);\n    }\n}",
            "displayContent": "// 앱 시작점[@SpringBootApplication]\n@SpringBootApplication // 자동 설정과 컴포넌트 스캔을 켠다. 이 클래스의 패키지 아래를 스캔\npublic class ApiApplication { // 최상위 패키지에 두는 진입 클래스\n    public static void main(String[] args) { // 일반 Java처럼 main에서 시작\n        SpringApplication.run(ApiApplication.class, args); // 내장 서버를 띄우고 앱을 시작\n    }\n}"
          },
          {
            "id": "language-spring-boot-p01-part-2",
            "title": "컨트롤러[@RestController]",
            "content": "@RestController\n@RequestMapping(\"/api/users\")\npublic class UserController {\n}",
            "displayContent": "// 컨트롤러[@RestController]\n@RestController // 반환값을 뷰가 아니라 응답 본문(JSON)으로 보냄\n@RequestMapping(\"/api/users\") // 이 클래스 전체의 공통 경로\npublic class UserController { // /api/users 요청을 받는 클래스\n}"
          },
          {
            "id": "language-spring-boot-p01-part-3",
            "title": "경로 변수[@PathVariable]",
            "content": "@GetMapping(\"/{id}\")\npublic UserResponse getUser(@PathVariable Long id) {\n    return userService.getUser(id);\n}",
            "displayContent": "// 경로 변수[@PathVariable]\n@GetMapping(\"/{id}\") // GET /api/users/1 처리\npublic UserResponse getUser(@PathVariable Long id) { // URL의 {id} 값을 받음. 특정 자원 하나를 가리킬 때\n    return userService.getUser(id); // 실제 일은 서비스에 맡김\n}"
          },
          {
            "id": "language-spring-boot-p01-part-4",
            "title": "쿼리 파라미터[@RequestParam]",
            "content": "@GetMapping\npublic List<UserResponse> search(\n        @RequestParam(defaultValue = \"\") String keyword) {\n    return userService.search(keyword);\n}",
            "displayContent": "// 쿼리 파라미터[@RequestParam]\n@GetMapping // GET /api/users 처리\npublic List<UserResponse> search( // 목록을 JSON 배열로 반환\n        @RequestParam(defaultValue = \"\") String keyword) { // ?keyword=kim 값을 받음. 필터·정렬처럼 선택 조건에\n    return userService.search(keyword); // 검색어 전달\n}"
          },
          {
            "id": "language-spring-boot-p01-part-5",
            "title": "요청 본문[@RequestBody]",
            "content": "@PostMapping\npublic UserResponse create(@RequestBody CreateUserRequest request) {\n    return userService.create(request);\n}",
            "displayContent": "// 요청 본문[@RequestBody]\n@PostMapping // POST /api/users 처리\npublic UserResponse create(@RequestBody CreateUserRequest request) { // JSON 본문을 객체로 변환\n    return userService.create(request); // 생성 결과를 200으로 반환\n}"
          },
          {
            "id": "language-spring-boot-p01-part-6",
            "title": "응답 제어[ResponseEntity]",
            "content": "@PostMapping\npublic ResponseEntity<UserResponse> create(@RequestBody CreateUserRequest request) {\n    UserResponse user = userService.create(request);\n    URI location = URI.create(\"/api/users/\" + user.id());\n    return ResponseEntity.created(location).body(user);\n}",
            "displayContent": "// 응답 제어[ResponseEntity]\n@PostMapping // POST 생성\npublic ResponseEntity<UserResponse> create(@RequestBody CreateUserRequest request) { // 상태 코드와 헤더를 직접 정할 때\n    UserResponse user = userService.create(request); // 먼저 생성\n    URI location = URI.create(\"/api/users/\" + user.id()); // 새 자원 주소 → /api/users/1\n    return ResponseEntity.created(location).body(user); // 상태 코드 201 Created와 Location 헤더\n}"
          },
          {
            "id": "language-spring-boot-p01-part-9",
            "title": "수정[@PutMapping / @PatchMapping]",
            "content": "@PutMapping(\"/{id}\")\npublic UserResponse replace(@PathVariable Long id, @RequestBody ReplaceUserRequest request) {\n    return userService.replace(id, request);\n}\n\n@PatchMapping(\"/{id}\")\npublic UserResponse update(@PathVariable Long id, @RequestBody UpdateUserRequest request) {\n    return userService.update(id, request);\n}",
            "displayContent": "// 수정[@PutMapping / @PatchMapping]\n@PutMapping(\"/{id}\") // 전체 교체. 모든 필드를 받음\npublic UserResponse replace(@PathVariable Long id, @RequestBody ReplaceUserRequest request) { // 경로의 id + 본문\n    return userService.replace(id, request); // 빠진 필드는 비워짐\n}\n\n@PatchMapping(\"/{id}\") // 일부만 수정\npublic UserResponse update(@PathVariable Long id, @RequestBody UpdateUserRequest request) { // 보낸 필드만 값이 있음\n    return userService.update(id, request); // null인 필드는 건너뛰도록 서비스에서 처리\n}"
          },
          {
            "id": "language-spring-boot-p01-part-7",
            "title": "삭제 응답[204 No Content]",
            "content": "@DeleteMapping(\"/{id}\")\npublic ResponseEntity<Void> delete(@PathVariable Long id) {\n    userService.delete(id);\n    return ResponseEntity.noContent().build();\n}",
            "displayContent": "// 삭제 응답[204 No Content]\n@DeleteMapping(\"/{id}\") // DELETE /api/users/1 처리\npublic ResponseEntity<Void> delete(@PathVariable Long id) { // Void = 본문 없음\n    userService.delete(id); // 삭제 실행\n    return ResponseEntity.noContent().build(); // 성공했지만 돌려줄 본문이 없을 때\n}"
          },
          {
            "id": "language-spring-boot-p01-part-8",
            "title": "DTO[record]",
            "content": "public record CreateUserRequest(String name, String email) {}\n\npublic record UserResponse(Long id, String name) {\n    public static UserResponse from(User user) {\n        return new UserResponse(user.getId(), user.getName());\n    }\n}",
            "displayContent": "// DTO[record]\npublic record CreateUserRequest(String name, String email) {} // 요청·응답 전용 불변 객체. Java 16 이상\n\npublic record UserResponse(Long id, String name) { // 응답에 내보낼 필드만\n    public static UserResponse from(User user) { // 엔티티를 그대로 내보내지 않고 필요한 필드만 옮김\n        return new UserResponse(user.getId(), user.getName()); // 엔티티 → DTO 복사\n    }\n}"
          }
        ]
      },
      {
        "id": "language-spring-boot-p02",
        "title": "계층 트랜잭션",
        "fileName": "P02.계층-트랜잭션.yaml",
        "sourcePath": "assets/raw/syntax/spring-boot/P02.계층-트랜잭션.yaml",
        "language": "java",
        "section": "Spring Boot",
        "parts": [
          {
            "id": "language-spring-boot-p02-part-1",
            "title": "생성자 주입[constructor injection]",
            "content": "@Service\npublic class UserService {\n    private final UserRepository userRepository;\n\n    public UserService(UserRepository userRepository) {\n        this.userRepository = userRepository;\n    }\n}",
            "displayContent": "// 생성자 주입[constructor injection]\n@Service // 업무 로직 계층. 스프링이 빈으로 등록\npublic class UserService { // 컨트롤러가 이 클래스를 주입받음\n    private final UserRepository userRepository; // final이면 주입 누락을 컴파일 때 잡음\n\n    public UserService(UserRepository userRepository) { // 생성자가 하나면 @Autowired 생략 가능\n        this.userRepository = userRepository; // 스프링이 만든 리포지토리를 보관\n    }\n}"
          },
          {
            "id": "language-spring-boot-p02-part-7",
            "title": "생성자 줄이기[@RequiredArgsConstructor]",
            "content": "@Service\n@RequiredArgsConstructor\npublic class UserService {\n    private final UserRepository userRepository;\n    private final PasswordEncoder passwordEncoder;\n}",
            "displayContent": "// 생성자 줄이기[@RequiredArgsConstructor] — Lombok\n@Service // 서비스 빈으로 등록\n@RequiredArgsConstructor // final 필드를 받는 생성자를 만들어 줌 → 생성자 주입\npublic class UserService {\n    private final UserRepository userRepository; // final이 빠지면 주입되지 않아 null\n    private final PasswordEncoder passwordEncoder; // 의존성을 더할 때 필드만 추가\n}"
          },
          {
            "id": "language-spring-boot-p02-part-8",
            "title": "로그 남기기[@Slf4j]",
            "content": "@Slf4j\n@Service\npublic class OrderService {\n    public void pay(Long orderId) {\n        log.info(\"결제 시작 orderId={}\", orderId);\n        try {\n            paymentClient.pay(orderId);\n        } catch (PaymentException e) {\n            log.error(\"결제 실패 orderId={}\", orderId, e);\n            throw e;\n        }\n    }\n}",
            "displayContent": "// 로그 남기기[@Slf4j] — Lombok\n@Slf4j // log 필드를 만들어 줌\n@Service // 서비스 빈으로 등록\npublic class OrderService {\n    public void pay(Long orderId) { // 결제 처리\n        log.info(\"결제 시작 orderId={}\", orderId); // {} 자리에 값이 들어감. +로 잇지 않는다\n        try { // 실패할 수 있는 외부 호출\n            paymentClient.pay(orderId); // 결제 요청\n        } catch (PaymentException e) { // 결제 실패\n            log.error(\"결제 실패 orderId={}\", orderId, e); // 예외를 마지막에 넘기면 스택 트레이스까지 남음\n            throw e; // 삼키지 않고 다시 던짐\n        }\n    }\n}"
          },
          {
            "id": "language-spring-boot-p02-part-2",
            "title": "쓰기 트랜잭션[@Transactional]",
            "content": "@Transactional\npublic UserResponse create(CreateUserRequest request) {\n    User user = userRepository.save(new User(request.name(), request.email()));\n    return UserResponse.from(user);\n}",
            "displayContent": "// 쓰기 트랜잭션[@Transactional]\n@Transactional // 메서드 전체를 한 트랜잭션으로. RuntimeException이면 롤백\npublic UserResponse create(CreateUserRequest request) { // 요청 DTO를 받아 응답 DTO 반환\n    User user = userRepository.save(new User(request.name(), request.email())); // 엔티티 생성 → 저장 → id가 채워진 객체\n    return UserResponse.from(user); // 엔티티를 DTO로 변환\n}"
          },
          {
            "id": "language-spring-boot-p02-part-3",
            "title": "읽기 트랜잭션[readOnly]",
            "content": "@Transactional(readOnly = true)\npublic UserResponse getUser(Long id) {\n    User user = userRepository.findById(id)\n            .orElseThrow(() -> new UserNotFoundException(id));\n    return UserResponse.from(user);\n}",
            "displayContent": "// 읽기 트랜잭션[readOnly]\n@Transactional(readOnly = true) // 조회 전용 표시. 변경 감지를 줄여 부담을 낮춤\npublic UserResponse getUser(Long id) { // 한 명 조회\n    User user = userRepository.findById(id) // Optional<User> 반환\n            .orElseThrow(() -> new UserNotFoundException(id)); // 없으면 예외. null을 넘기지 않음\n    return UserResponse.from(user); // DTO로 변환\n}"
          },
          {
            "id": "language-spring-boot-p02-part-9",
            "title": "같은 클래스 호출 함정[self-invocation]",
            "content": "@Service\n@RequiredArgsConstructor\npublic class OrderFacade {\n    private final OrderWriter orderWriter;\n\n    public void importAll(List<OrderRow> rows) {\n        rows.forEach(orderWriter::saveOne);\n    }\n}\n\n@Service\nclass OrderWriter {\n    @Transactional(rollbackFor = Exception.class)\n    public void saveOne(OrderRow row) {\n    }\n}",
            "displayContent": "// 같은 클래스 호출 함정[self-invocation]\n@Service // 스프링은 이 객체를 감싼 프록시로 트랜잭션을 건다\n@RequiredArgsConstructor // final 필드 주입\npublic class OrderFacade {\n    private final OrderWriter orderWriter; // 트랜잭션 메서드를 다른 빈으로 분리 → 해결\n\n    public void importAll(List<OrderRow> rows) { // 트랜잭션 없는 바깥 메서드\n        // this.saveOne(row); // 같은 클래스 안에서 부르면 프록시를 거치지 않아 @Transactional이 무시됨\n        rows.forEach(orderWriter::saveOne); // 다른 빈을 거치므로 건마다 트랜잭션이 걸림\n    }\n}\n\n@Service // 별도 빈\nclass OrderWriter {\n    @Transactional(rollbackFor = Exception.class) // 기본은 RuntimeException만 롤백 → 체크 예외도 포함\n    public void saveOne(OrderRow row) { // 한 건 저장\n    }\n}"
          },
          {
            "id": "language-spring-boot-p02-part-4",
            "title": "입력 검증[@Valid]",
            "content": "public record CreateUserRequest(\n        @NotBlank String name,\n        @Email String email,\n        @Min(0) int age) {}\n\n@PostMapping\npublic UserResponse create(@Valid @RequestBody CreateUserRequest request) {\n    return userService.create(request);\n}",
            "displayContent": "// 입력 검증[@Valid]\npublic record CreateUserRequest( // 필드마다 검증 어노테이션\n        @NotBlank String name, // 빈 문자열, 공백만 있는 값, null을 거부\n        @Email String email, // 이메일 형식만\n        @Min(0) int age) {} // 0 이상\n\n@PostMapping // POST 생성\npublic UserResponse create(@Valid @RequestBody CreateUserRequest request) { // 이게 있어야 검증이 실행됨. 실패하면 400 계열 응답. spring-boot-starter-validation 필요\n    return userService.create(request); // 검증을 통과한 값만 도달\n}"
          },
          {
            "id": "language-spring-boot-p02-part-5",
            "title": "전역 예외 처리[@RestControllerAdvice]",
            "content": "@RestControllerAdvice\npublic class ApiExceptionHandler {\n    @ExceptionHandler(UserNotFoundException.class)\n    public ResponseEntity<ErrorResponse> handleNotFound(UserNotFoundException e) {\n        return ResponseEntity.status(HttpStatus.NOT_FOUND)\n                .body(new ErrorResponse(e.getMessage()));\n    }\n}",
            "displayContent": "// 전역 예외 처리[@RestControllerAdvice]\n@RestControllerAdvice // 모든 컨트롤러의 예외를 한곳에서 응답으로 변환\npublic class ApiExceptionHandler { // 예외 → HTTP 응답 변환기\n    @ExceptionHandler(UserNotFoundException.class) // 처리할 예외 타입 지정\n    public ResponseEntity<ErrorResponse> handleNotFound(UserNotFoundException e) { // 던져진 예외를 인자로 받음\n        return ResponseEntity.status(HttpStatus.NOT_FOUND) // 상태 404 설정\n                .body(new ErrorResponse(e.getMessage())); // 본문 = 에러 메시지 JSON\n    }\n}"
          },
          {
            "id": "language-spring-boot-p02-part-10",
            "title": "검증 오류 응답[MethodArgumentNotValidException]",
            "content": "@ExceptionHandler(MethodArgumentNotValidException.class)\npublic ResponseEntity<Map<String, String>> handleInvalid(MethodArgumentNotValidException e) {\n    Map<String, String> errors = new LinkedHashMap<>();\n    e.getBindingResult().getFieldErrors()\n            .forEach(error -> errors.putIfAbsent(error.getField(), error.getDefaultMessage()));\n    return ResponseEntity.badRequest().body(errors);\n}",
            "displayContent": "// 검증 오류 응답[MethodArgumentNotValidException]\n@ExceptionHandler(MethodArgumentNotValidException.class) // @Valid가 실패하면 나는 예외. @RestControllerAdvice 안에 둔다\npublic ResponseEntity<Map<String, String>> handleInvalid(MethodArgumentNotValidException e) { // 필드 → 메시지로 응답\n    Map<String, String> errors = new LinkedHashMap<>(); // 넣은 순서 유지\n    e.getBindingResult().getFieldErrors() // 실패한 필드 목록\n            .forEach(error -> errors.putIfAbsent(error.getField(), error.getDefaultMessage())); // 필드마다 첫 메시지만\n    return ResponseEntity.badRequest().body(errors); // 400 + {\"email\": \"...\"}\n}"
          },
          {
            "id": "language-spring-boot-p02-part-6",
            "title": "업무 예외[custom exception]",
            "content": "public class UserNotFoundException extends RuntimeException {\n    public UserNotFoundException(Long id) {\n        super(\"사용자를 찾을 수 없음: \" + id);\n    }\n}",
            "displayContent": "// 업무 예외[custom exception]\npublic class UserNotFoundException extends RuntimeException { // @Transactional은 기본으로 RuntimeException에 롤백\n    public UserNotFoundException(Long id) { // 어떤 id인지 받음\n        super(\"사용자를 찾을 수 없음: \" + id); // 부모 생성자에 메시지 전달 → getMessage()\n    }\n}"
          }
        ]
      },
      {
        "id": "language-spring-boot-p03",
        "title": "JPA",
        "fileName": "P03.JPA.yaml",
        "sourcePath": "assets/raw/syntax/spring-boot/P03.JPA.yaml",
        "language": "java",
        "section": "Spring Boot",
        "parts": [
          {
            "id": "language-spring-boot-p03-part-1",
            "title": "엔티티[@Entity]",
            "content": "@Entity\n@Table(name = \"users\")\npublic class User {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n\n    @Column(nullable = false, length = 50)\n    private String name;\n\n    protected User() {}\n}",
            "displayContent": "// 엔티티[@Entity]\n@Entity // 테이블과 연결되는 객체\n@Table(name = \"users\") // 연결할 테이블 이름\npublic class User { // 행 하나 = 객체 하나\n    @Id // 기본 키 필드\n    @GeneratedValue(strategy = GenerationType.IDENTITY) // DB의 자동 증가 값을 id로 사용\n    private Long id; // PK 값\n\n    @Column(nullable = false, length = 50) // NOT NULL, VARCHAR(50)\n    private String name; // name 컬럼\n\n    protected User() {} // JPA가 객체를 만들 때 쓰는 기본 생성자. 필수\n}"
          },
          {
            "id": "language-spring-boot-p03-part-9",
            "title": "열거형 저장[@Enumerated]",
            "content": "@Enumerated(EnumType.STRING)\n@Column(nullable = false, length = 20)\nprivate OrderStatus status = OrderStatus.READY;",
            "displayContent": "// 열거형 저장[@Enumerated]\n@Enumerated(EnumType.STRING) // 이름 그대로 저장. 기본값은 순번이라 중간에 항목을 넣으면 기존 데이터의 뜻이 바뀜\n@Column(nullable = false, length = 20) // NOT NULL, 20자\nprivate OrderStatus status = OrderStatus.READY; // DB에는 'READY'"
          },
          {
            "id": "language-spring-boot-p03-part-2",
            "title": "연관 관계[@ManyToOne]",
            "content": "@Entity\npublic class Order {\n    @Id\n    @GeneratedValue(strategy = GenerationType.IDENTITY)\n    private Long id;\n\n    @ManyToOne(fetch = FetchType.LAZY)\n    @JoinColumn(name = \"user_id\")\n    private User user;\n}",
            "displayContent": "// 연관 관계[@ManyToOne]\n@Entity // orders 테이블과 연결\npublic class Order { // 주문 엔티티\n    @Id // 기본 키\n    @GeneratedValue(strategy = GenerationType.IDENTITY) // 자동 증가\n    private Long id; // PK 값\n\n    @ManyToOne(fetch = FetchType.LAZY) // 실제로 쓸 때 조회. @ManyToOne 기본은 EAGER라 명시\n    @JoinColumn(name = \"user_id\") // 외래 키 컬럼 지정\n    private User user; // id 대신 User 객체로 참조\n}"
          },
          {
            "id": "language-spring-boot-p03-part-10",
            "title": "일대다 관계[@OneToMany]",
            "content": "@OneToMany(mappedBy = \"order\", cascade = CascadeType.ALL, orphanRemoval = true)\nprivate List<OrderItem> items = new ArrayList<>();\n\npublic void addItem(OrderItem item) {\n    items.add(item);\n    item.setOrder(this);\n}",
            "displayContent": "// 일대다 관계[@OneToMany]\n@OneToMany(mappedBy = \"order\", cascade = CascadeType.ALL, orphanRemoval = true) // 외래 키는 OrderItem.order가 가짐. 주문을 저장·삭제하면 항목도 함께\nprivate List<OrderItem> items = new ArrayList<>(); // null이 아니라 빈 목록으로 시작\n\npublic void addItem(OrderItem item) { // 양쪽을 한 번에 연결하는 편의 메서드\n    items.add(item); // 주문 → 항목\n    item.setOrder(this); // 항목 → 주문. 빠뜨리면 외래 키가 비어 저장됨\n}"
          },
          {
            "id": "language-spring-boot-p03-part-3",
            "title": "리포지토리[JpaRepository]",
            "content": "public interface UserRepository extends JpaRepository<User, Long> {\n}",
            "displayContent": "// 리포지토리[JpaRepository]\npublic interface UserRepository extends JpaRepository<User, Long> { // <엔티티, id 타입>. save, findById, delete 등을 구현 없이 제공\n}"
          },
          {
            "id": "language-spring-boot-p03-part-4",
            "title": "쿼리 메서드[query method]",
            "content": "Optional<User> findByEmail(String email);\nList<User> findByNameContaining(String keyword);\nboolean existsByEmail(String email);",
            "displayContent": "// 쿼리 메서드[query method]\nOptional<User> findByEmail(String email); // 메서드 이름을 해석해 쿼리를 만듦. 없을 수 있으면 Optional\nList<User> findByNameContaining(String keyword); // name LIKE %keyword% 로 해석\nboolean existsByEmail(String email); // 존재 여부만 확인"
          },
          {
            "id": "language-spring-boot-p03-part-5",
            "title": "직접 쿼리[@Query]",
            "content": "@Query(\"select o from Order o join fetch o.user where o.id = :id\")\nOptional<Order> findWithUser(@Param(\"id\") Long id);",
            "displayContent": "// 직접 쿼리[@Query]\n@Query(\"select o from Order o join fetch o.user where o.id = :id\") // 연관 객체를 한 번에 조회. N+1 문제의 대표 해결책\nOptional<Order> findWithUser(@Param(\"id\") Long id); // :id와 메서드 인자를 연결"
          },
          {
            "id": "language-spring-boot-p03-part-11",
            "title": "N+1 해결[@EntityGraph]",
            "content": "@EntityGraph(attributePaths = \"user\")\nList<Order> findByStatus(OrderStatus status);",
            "displayContent": "// N+1 해결[@EntityGraph]\n// 주문 100건을 조회하고 order.getUser().getName()을 읽으면 사용자 조회가 100번 더 나갈 수 있다\n@EntityGraph(attributePaths = \"user\") // user를 조인해 한 번에 가져옴. JPQL 없이 쓰는 fetch join\nList<Order> findByStatus(OrderStatus status); // 쿼리 메서드 위에 붙이면 끝"
          },
          {
            "id": "language-spring-boot-p03-part-6",
            "title": "페이징[Pageable]",
            "content": "Page<User> findByNameContaining(String keyword, Pageable pageable);\n\nPageable pageable = PageRequest.of(0, 20, Sort.by(\"id\").descending());",
            "displayContent": "// 페이징[Pageable]\nPage<User> findByNameContaining(String keyword, Pageable pageable); // 목록과 전체 개수를 함께 반환. 개수 쿼리가 추가로 나감\n\nPageable pageable = PageRequest.of(0, 20, Sort.by(\"id\").descending()); // 페이지 번호는 0부터"
          },
          {
            "id": "language-spring-boot-p03-part-7",
            "title": "저장과 조회[save / findById]",
            "content": "User saved = userRepository.save(new User(\"kim\"));\nOptional<User> found = userRepository.findById(saved.getId());\nuserRepository.deleteById(saved.getId());",
            "displayContent": "// 저장과 조회[save / findById]\nUser saved = userRepository.save(new User(\"kim\")); // INSERT 후 id가 채워진 객체\nOptional<User> found = userRepository.findById(saved.getId()); // 없을 수 있어 Optional로 반환\nuserRepository.deleteById(saved.getId()); // DELETE"
          },
          {
            "id": "language-spring-boot-p03-part-8",
            "title": "변경 감지[dirty checking]",
            "content": "@Transactional\npublic void rename(Long id, String name) {\n    User user = userRepository.findById(id).orElseThrow();\n    user.rename(name);\n}",
            "displayContent": "// 변경 감지[dirty checking]\n@Transactional // 끝날 때 변경 사항을 DB에 반영\npublic void rename(Long id, String name) { // 이름 변경\n    User user = userRepository.findById(id).orElseThrow(); // 조회 → 영속 상태, 없으면 예외\n    user.rename(name); // save를 호출하지 않아도 트랜잭션이 끝날 때 UPDATE. 영속 상태일 때만 동작\n}"
          }
        ]
      },
      {
        "id": "language-spring-boot-p04",
        "title": "설정파일",
        "fileName": "P04.설정파일.yaml",
        "sourcePath": "assets/raw/syntax/spring-boot/P04.설정파일.yaml",
        "language": "shell",
        "section": "Spring Boot",
        "parts": [
          {
            "id": "language-spring-boot-p04-part-1",
            "title": "설정 파일[application.yml]",
            "content": "server:\n  port: 8080\nspring:\n  datasource:\n    url: jdbc:postgresql://localhost:5432/app\n    username: app\n    password: ${DB_PASSWORD}\n  jpa:\n    hibernate:\n      ddl-auto: validate",
            "displayContent": "# 설정 파일[application.yml]\nserver: # 내장 서버 설정\n  port: 8080 # 접속 포트\nspring: # 스프링 설정\n  datasource: # DB 연결 정보\n    url: jdbc:postgresql://localhost:5432/app # DB 종류://호스트:포트/DB이름\n    username: app # DB 계정\n    password: ${DB_PASSWORD} # ${...} 환경 변수에서 읽음. 비밀값을 파일에 적지 않는다\n  jpa: # JPA 설정\n    hibernate: # 구현체 Hibernate 설정\n      ddl-auto: validate # 스키마를 고치지 않고 검사만. 운영에서 create·update는 피함"
          },
          {
            "id": "language-spring-boot-p04-part-2",
            "title": "프로필[profile]",
            "content": "spring:\n  config:\n    activate:\n      on-profile: local\nlogging:\n  level:\n    org.hibernate.SQL: debug",
            "displayContent": "# 프로필[profile]\nspring: # 스프링 설정\n  config: # 설정 파일 처리\n    activate: # 적용 조건\n      on-profile: local # local 프로필일 때만 적용. 실행 시 --spring.profiles.active=local\nlogging: # 로그 설정\n  level: # 패키지별 로그 레벨\n    org.hibernate.SQL: debug # 실행되는 SQL을 로그로 확인"
          }
        ]
      },
      {
        "id": "language-spring-boot-p05",
        "title": "설정 테스트",
        "fileName": "P05.설정-테스트.yaml",
        "sourcePath": "assets/raw/syntax/spring-boot/P05.설정-테스트.yaml",
        "language": "java",
        "section": "Spring Boot",
        "parts": [
          {
            "id": "language-spring-boot-p05-part-1",
            "title": "설정값 읽기[@Value]",
            "content": "@Value(\"${app.base-url}\")\nprivate String baseUrl;",
            "displayContent": "// 설정값 읽기[@Value]\n@Value(\"${app.base-url}\") // 값 하나를 읽을 때. 없으면 시작 시 실패\nprivate String baseUrl; // app.base-url 값이 주입됨"
          },
          {
            "id": "language-spring-boot-p05-part-2",
            "title": "설정 묶음[@ConfigurationProperties]",
            "content": "@ConfigurationProperties(prefix = \"app\")\npublic record AppProperties(String baseUrl, int timeoutSeconds) {}",
            "displayContent": "// 설정 묶음[@ConfigurationProperties]\n@ConfigurationProperties(prefix = \"app\") // 여러 값을 타입 있는 객체로. @ConfigurationPropertiesScan 등으로 등록 필요\npublic record AppProperties(String baseUrl, int timeoutSeconds) {} // app.base-url → baseUrl 자동 매핑"
          },
          {
            "id": "language-spring-boot-p05-part-3",
            "title": "빈 등록[@Bean]",
            "content": "@Configuration\npublic class ClockConfig {\n    @Bean\n    public Clock clock() {\n        return Clock.systemUTC();\n    }\n}",
            "displayContent": "// 빈 등록[@Bean]\n@Configuration // 빈 정의 모음 클래스\npublic class ClockConfig { // 시계 빈 설정\n    @Bean // 직접 만든 객체를 빈으로 등록. 외부 라이브러리 객체에 주로 사용\n    public Clock clock() { // 메서드 이름 = 빈 이름\n        return Clock.systemUTC(); // 테스트에선 고정 시계로 교체 가능\n    }\n}"
          },
          {
            "id": "language-spring-boot-p05-part-7",
            "title": "보안 설정[SecurityFilterChain]",
            "content": "@Configuration\n@EnableWebSecurity\npublic class SecurityConfig {\n    @Bean\n    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception {\n        return http\n                .csrf(csrf -> csrf.disable())\n                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))\n                .authorizeHttpRequests(auth -> auth\n                        .requestMatchers(\"/api/auth/**\").permitAll()\n                        .requestMatchers(\"/api/admin/**\").hasRole(\"ADMIN\")\n                        .anyRequest().authenticated())\n                .build();\n    }\n}",
            "displayContent": "// 보안 설정[SecurityFilterChain] — 토큰을 쓰는 API 서버\n@Configuration // 설정 클래스\n@EnableWebSecurity // 스프링 시큐리티 설정 활성화\npublic class SecurityConfig {\n    @Bean // 필터 체인을 빈으로 등록\n    public SecurityFilterChain filterChain(HttpSecurity http) throws Exception { // 요청마다 거치는 보안 규칙\n        return http // 규칙을 이어서 적음\n                .csrf(csrf -> csrf.disable()) // 쿠키 세션을 쓰지 않는 API일 때만 끈다\n                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS)) // 세션을 만들지 않음\n                .authorizeHttpRequests(auth -> auth // 위에서부터 먼저 맞는 규칙 적용\n                        .requestMatchers(\"/api/auth/**\").permitAll() // 로그인은 누구나\n                        .requestMatchers(\"/api/admin/**\").hasRole(\"ADMIN\") // ROLE_ADMIN 권한 필요\n                        .anyRequest().authenticated()) // 나머지는 로그인 필요. 맨 마지막에 둔다\n                .build(); // 완성된 체인\n    }\n}"
          },
          {
            "id": "language-spring-boot-p05-part-4",
            "title": "통합 테스트[@SpringBootTest]",
            "content": "@SpringBootTest\nclass UserServiceTest {\n    @Autowired\n    private UserService userService;\n\n    @Test\n    void createsUser() {\n        UserResponse user = userService.create(new CreateUserRequest(\"kim\", \"kim@example.com\"));\n        assertThat(user.name()).isEqualTo(\"kim\");\n    }\n}",
            "displayContent": "// 통합 테스트[@SpringBootTest]\n@SpringBootTest // 전체 설정을 올림. 확실하지만 느리다\nclass UserServiceTest { // 테스트 클래스\n    @Autowired // 컨테이너의 빈을 주입\n    private UserService userService; // 진짜 서비스\n\n    @Test // 테스트 메서드 표시\n    void createsUser() { // 테스트 이름 = 기대 동작\n        UserResponse user = userService.create(new CreateUserRequest(\"kim\", \"kim@example.com\")); // 실제로 생성 실행\n        assertThat(user.name()).isEqualTo(\"kim\"); // 결과 이름이 kim인지 확인\n    }\n}"
          },
          {
            "id": "language-spring-boot-p05-part-6",
            "title": "서비스 단위 테스트[Mockito]",
            "content": "@ExtendWith(MockitoExtension.class)\nclass UserServiceUnitTest {\n    @Mock\n    private UserRepository userRepository;\n\n    @InjectMocks\n    private UserService userService;\n\n    @Test\n    void throwsWhenMissing() {\n        when(userRepository.findById(1L)).thenReturn(Optional.empty());\n\n        assertThatThrownBy(() -> userService.getUser(1L))\n                .isInstanceOf(UserNotFoundException.class);\n        verify(userRepository, never()).save(any());\n    }\n}",
            "displayContent": "// 서비스 단위 테스트[Mockito]\n@ExtendWith(MockitoExtension.class) // 스프링을 띄우지 않아 빠름\nclass UserServiceUnitTest {\n    @Mock // 가짜 리포지토리\n    private UserRepository userRepository;\n\n    @InjectMocks // 가짜를 생성자로 넣어 진짜 서비스를 만듦\n    private UserService userService;\n\n    @Test // 테스트\n    void throwsWhenMissing() { // 없는 사용자 조회\n        when(userRepository.findById(1L)).thenReturn(Optional.empty()); // 호출 결과를 정해 둠\n\n        assertThatThrownBy(() -> userService.getUser(1L)) // 실행하면 예외가 나는지\n                .isInstanceOf(UserNotFoundException.class); // 예외 종류 확인\n        verify(userRepository, never()).save(any()); // 저장은 부르지 않았는지 확인\n    }\n}"
          },
          {
            "id": "language-spring-boot-p05-part-5",
            "title": "컨트롤러 테스트[@WebMvcTest]",
            "content": "@WebMvcTest(UserController.class)\nclass UserControllerTest {\n    @Autowired\n    private MockMvc mockMvc;\n\n    @MockitoBean\n    private UserService userService;\n\n    @Test\n    void returnsNotFound() throws Exception {\n        when(userService.getUser(1L)).thenThrow(new UserNotFoundException(1L));\n        mockMvc.perform(get(\"/api/users/1\"))\n                .andExpect(status().isNotFound());\n    }\n}",
            "displayContent": "// 컨트롤러 테스트[@WebMvcTest]\n@WebMvcTest(UserController.class) // 웹 계층만 올려 빠름\nclass UserControllerTest { // 컨트롤러만 테스트\n    @Autowired // 주입\n    private MockMvc mockMvc; // 가짜 HTTP 요청 도구\n\n    @MockitoBean // 서비스를 가짜로 교체. 이전 버전에서는 @MockBean\n    private UserService userService; // 가짜 서비스\n\n    @Test // 테스트\n    void returnsNotFound() throws Exception { // 없는 사용자 → 404 기대\n        when(userService.getUser(1L)).thenThrow(new UserNotFoundException(1L)); // getUser(1) 호출 시 예외를 던지게 설정\n        mockMvc.perform(get(\"/api/users/1\")) // 서버 없이 요청을 흉내 냄\n                .andExpect(status().isNotFound()); // 응답이 404인지 확인\n    }\n}"
          }
        ]
      },
      {
        "id": "language-spring-boot-p06",
        "title": "게이트웨이 설정",
        "fileName": "P06.게이트웨이-설정.yaml",
        "sourcePath": "assets/raw/syntax/spring-boot/P06.게이트웨이-설정.yaml",
        "language": "shell",
        "section": "Spring Boot",
        "parts": [
          {
            "id": "language-spring-boot-p06-part-1",
            "title": "라우트[route]",
            "content": "spring:\n  cloud:\n    gateway:\n      server:\n        webflux:\n          routes:\n          - id: user-service\n            uri: http://localhost:8081\n            predicates:\n            - Path=/api/users/**\n            filters:\n            - StripPrefix=1",
            "displayContent": "# 라우트[route]\nspring: # 스프링 설정\n  cloud: # Spring Cloud\n    gateway: # 게이트웨이\n      server: # 서버 측 설정\n        webflux: # 버전 5.0 기준 경로. 예전 버전은 spring.cloud.gateway.routes\n          routes: # 라우트 목록\n          - id: user-service # 라우트 이름\n            uri: http://localhost:8081 # 요청을 넘길 내부 서비스 주소\n            predicates: # 조건 목록\n            - Path=/api/users/** # Predicate: 이 라우트를 탈 조건\n            filters: # 전달 전 가공 목록\n            - StripPrefix=1 # Filter: 앞 경로 하나를 떼고 전달. /api/users → /users"
          },
          {
            "id": "language-spring-boot-p06-part-2",
            "title": "요청 제한[RequestRateLimiter]",
            "content": "filters:\n- name: RequestRateLimiter\n  args:\n    redis-rate-limiter.replenishRate: 10\n    redis-rate-limiter.burstCapacity: 20\n    redis-rate-limiter.requestedTokens: 1\n    key-resolver: \"#{@userKeyResolver}\"",
            "displayContent": "# 요청 제한[RequestRateLimiter]\nfilters: # 라우트 필터\n- name: RequestRateLimiter # 한도를 넘으면 429 응답. spring-boot-starter-data-redis-reactive 필요\n  args: # 필터 설정값\n    redis-rate-limiter.replenishRate: 10 # 초당 채워지는 토큰 수\n    redis-rate-limiter.burstCapacity: 20 # 순간적으로 허용하는 최대치\n    redis-rate-limiter.requestedTokens: 1 # 요청 1번에 쓰는 토큰 수\n    key-resolver: \"#{@userKeyResolver}\" # 누구 기준으로 셀지 정하는 빈 참조"
          },
          {
            "id": "language-spring-boot-p06-part-3",
            "title": "서킷 브레이커[CircuitBreaker]",
            "content": "filters:\n- name: CircuitBreaker\n  args:\n    name: userService\n    fallbackUri: forward:/fallback/users",
            "displayContent": "# 서킷 브레이커[CircuitBreaker]\nfilters: # 라우트 필터\n- name: CircuitBreaker # 장애 서비스 호출을 잠시 차단. spring-cloud-starter-circuitbreaker-reactor-resilience4j 필요\n  args: # 필터 설정값\n    name: userService # 서킷 브레이커 인스턴스 이름\n    fallbackUri: forward:/fallback/users # 차단됐을 때 대신 응답할 곳. forward: 만 지원"
          },
          {
            "id": "language-spring-boot-p06-part-4",
            "title": "CORS[globalcors]",
            "content": "spring:\n  cloud:\n    gateway:\n      server:\n        webflux:\n          globalcors:\n            cors-configurations:\n              '[/**]':\n                allowedOrigins: \"https://app.example.com\"\n                allowedMethods:\n                - GET\n                - POST",
            "displayContent": "# CORS[globalcors]\nspring: # 스프링 설정\n  cloud: # Spring Cloud\n    gateway: # 게이트웨이\n      server: # 서버 측\n        webflux: # 5.0 기준 경로\n          globalcors: # 게이트웨이에서 처리하면 서비스마다 설정하지 않아도 됨\n            cors-configurations: # 경로별 CORS 규칙\n              '[/**]': # 모든 경로에 적용. 대괄호와 따옴표가 필요\n                allowedOrigins: \"https://app.example.com\" # 이 출처의 브라우저 요청만 허용\n                allowedMethods: # 허용할 HTTP 메서드\n                - GET # 조회\n                - POST # 생성"
          }
        ]
      },
      {
        "id": "language-spring-boot-p07",
        "title": "게이트웨이 코드",
        "fileName": "P07.게이트웨이-코드.yaml",
        "sourcePath": "assets/raw/syntax/spring-boot/P07.게이트웨이-코드.yaml",
        "language": "java",
        "section": "Spring Boot",
        "parts": [
          {
            "id": "language-spring-boot-p07-part-1",
            "title": "코드로 라우트 정의[RouteLocator]",
            "content": "@Bean\npublic RouteLocator routes(RouteLocatorBuilder builder) {\n    return builder.routes()\n            .route(\"user-service\", r -> r.path(\"/api/users/**\")\n                    .filters(f -> f.stripPrefix(1))\n                    .uri(\"http://localhost:8081\"))\n            .build();\n}",
            "displayContent": "// 코드로 라우트 정의[RouteLocator]\n@Bean // 라우트 정의를 빈으로 등록\npublic RouteLocator routes(RouteLocatorBuilder builder) { // YAML과 같은 라우트를 코드로. 조건이 복잡할 때 사용\n    return builder.routes() // 라우트 목록 만들기 시작\n            .route(\"user-service\", r -> r.path(\"/api/users/**\") // id + 조건: 이 경로면\n                    .filters(f -> f.stripPrefix(1)) // 앞 경로 1개 제거\n                    .uri(\"http://localhost:8081\")) // 보낼 곳\n            .build(); // RouteLocator 완성\n}"
          },
          {
            "id": "language-spring-boot-p07-part-2",
            "title": "전역 필터[GlobalFilter]",
            "content": "@Component\npublic class LoggingFilter implements GlobalFilter, Ordered {\n    @Override\n    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {\n        log.info(\"request: {}\", exchange.getRequest().getPath());\n        return chain.filter(exchange);\n    }\n\n    @Override\n    public int getOrder() {\n        return -1;\n    }\n}",
            "displayContent": "// 전역 필터[GlobalFilter]\n@Component // 빈으로 등록되면 자동 적용\npublic class LoggingFilter implements GlobalFilter, Ordered { // 모든 라우트에 적용되는 필터\n    @Override // 인터페이스 메서드 구현\n    public Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) { // WebFlux의 비동기 결과. 값 없이 완료만 알림\n        log.info(\"request: {}\", exchange.getRequest().getPath()); // {} 자리에 요청 경로\n        return chain.filter(exchange); // 다음 필터로 넘김. 반환하지 않으면 요청이 끝나지 않음\n    }\n\n    @Override\n    public int getOrder() {\n        return -1; // 작을수록 먼저 실행\n    }\n}"
          },
          {
            "id": "language-spring-boot-p07-part-3",
            "title": "인증 헤더 검사[auth filter]",
            "content": "@Override\npublic Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) {\n    String token = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION);\n    if (token == null) {\n        exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED);\n        return exchange.getResponse().setComplete();\n    }\n    return chain.filter(exchange);\n}",
            "displayContent": "// 인증 헤더 검사[auth filter]\n@Override // GlobalFilter 구현\npublic Mono<Void> filter(ServerWebExchange exchange, GatewayFilterChain chain) { // exchange = 요청+응답 묶음\n    String token = exchange.getRequest().getHeaders().getFirst(HttpHeaders.AUTHORIZATION); // Authorization 헤더, 없으면 null\n    if (token == null) { // 인증 같은 공통 관심사는 여기서, 업무 규칙은 서비스에서\n        exchange.getResponse().setStatusCode(HttpStatus.UNAUTHORIZED); // 401 설정\n        return exchange.getResponse().setComplete(); // 내부 서비스로 넘기지 않고 응답을 끝냄\n    }\n    return chain.filter(exchange); // 통과 → 다음 필터로\n}"
          },
          {
            "id": "language-spring-boot-p07-part-4",
            "title": "제한 기준[KeyResolver]",
            "content": "@Bean\npublic KeyResolver userKeyResolver() {\n    return exchange -> Mono.justOrEmpty(\n            exchange.getRequest().getHeaders().getFirst(\"X-User-Id\"));\n}",
            "displayContent": "// 제한 기준[KeyResolver]\n@Bean // 이름 userKeyResolver로 등록\npublic KeyResolver userKeyResolver() { // 요청 제한을 사용자별로 세는 기준. BFF와 달리 응답을 조립하지 않고 통과·보호만 담당\n    return exchange -> Mono.justOrEmpty( // 람다로 KeyResolver 구현, null이면 빈 Mono\n            exchange.getRequest().getHeaders().getFirst(\"X-User-Id\")); // 사용자 id 헤더 = 세는 기준\n}"
          }
        ]
      },
      {
        "id": "language-gradle-p01",
        "title": "빌드설정 Kotlin DSL",
        "fileName": "P01.빌드설정-Kotlin-DSL.yaml",
        "sourcePath": "assets/raw/syntax/gradle/P01.빌드설정-Kotlin-DSL.yaml",
        "language": "java",
        "section": "Gradle",
        "parts": [
          {
            "id": "language-gradle-p01-part-1",
            "title": "플러그인[plugins]",
            "content": "plugins {\n    java\n    id(\"org.springframework.boot\") version \"3.5.0\"\n    id(\"io.spring.dependency-management\") version \"1.1.7\"\n}",
            "displayContent": "// 플러그인[plugins]\nplugins { // 빌드에 기능(태스크)을 추가하는 블록\n    java // Java 컴파일·테스트 태스크 추가\n    id(\"org.springframework.boot\") version \"3.5.0\" // bootRun, bootJar 태스크 추가\n    id(\"io.spring.dependency-management\") version \"1.1.7\" // 스프링 라이브러리 버전을 맞춰 줌. 버전 번호는 예시\n}"
          },
          {
            "id": "language-gradle-p01-part-2",
            "title": "자바 버전[toolchain]",
            "content": "java {\n    toolchain {\n        languageVersion = JavaLanguageVersion.of(21)\n    }\n}",
            "displayContent": "// 자바 버전[toolchain]\njava { // Java 플러그인 설정\n    toolchain { // 설치된 JDK와 무관하게 빌드에 쓸 버전을 고정\n        languageVersion = JavaLanguageVersion.of(21) // Java 21로 컴파일·실행\n    }\n}"
          },
          {
            "id": "language-gradle-p01-part-3",
            "title": "저장소[repositories]",
            "content": "group = \"com.example\"\nversion = \"0.0.1\"\n\nrepositories {\n    mavenCentral()\n}",
            "displayContent": "// 저장소[repositories]\ngroup = \"com.example\" // 결과물의 조직 이름\nversion = \"0.0.1\" // 결과물 버전 → jar 이름에 붙음\n\nrepositories { // 의존성을 찾을 저장소 목록\n    mavenCentral() // 라이브러리를 내려받을 곳\n}"
          },
          {
            "id": "language-gradle-p01-part-4",
            "title": "의존성[dependencies]",
            "content": "dependencies {\n    implementation(\"org.springframework.boot:spring-boot-starter-web\")\n    implementation(\"org.springframework.boot:spring-boot-starter-data-jpa\")\n    runtimeOnly(\"org.postgresql:postgresql\")\n    testImplementation(\"org.springframework.boot:spring-boot-starter-test\")\n}",
            "displayContent": "// 의존성[dependencies]\ndependencies { // 필요한 라이브러리 목록\n    implementation(\"org.springframework.boot:spring-boot-starter-web\") // 컴파일과 실행에 필요. 사용하는 쪽에 노출되지 않음\n    implementation(\"org.springframework.boot:spring-boot-starter-data-jpa\") // JPA + Hibernate 묶음, 버전은 플러그인이 맞춤\n    runtimeOnly(\"org.postgresql:postgresql\") // 실행 때만 필요. JDBC 드라이버가 대표적\n    testImplementation(\"org.springframework.boot:spring-boot-starter-test\") // 테스트에서만 사용\n}"
          },
          {
            "id": "language-gradle-p01-part-5",
            "title": "테스트 설정[useJUnitPlatform]",
            "content": "tasks.test {\n    useJUnitPlatform()\n}",
            "displayContent": "// 테스트 설정[useJUnitPlatform]\ntasks.test { // test 태스크 설정\n    useJUnitPlatform() // JUnit 5 테스트를 실행하려면 필요\n}"
          },
          {
            "id": "language-gradle-p01-part-6",
            "title": "프로젝트 구성[settings.gradle.kts]",
            "content": "rootProject.name = \"api\"\ninclude(\"user-service\", \"gateway\")",
            "displayContent": "// 프로젝트 구성[settings.gradle.kts]\nrootProject.name = \"api\" // 최상위 프로젝트 이름\ninclude(\"user-service\", \"gateway\") // 멀티 모듈 프로젝트의 하위 모듈 등록"
          }
        ]
      },
      {
        "id": "language-gradle-p02",
        "title": "명령어",
        "fileName": "P02.명령어.yaml",
        "sourcePath": "assets/raw/syntax/gradle/P02.명령어.yaml",
        "language": "shell",
        "section": "Gradle",
        "parts": [
          {
            "id": "language-gradle-p02-part-1",
            "title": "빌드[build]",
            "content": "./gradlew build\n./gradlew clean build\n./gradlew build -x test",
            "displayContent": "# 빌드[build]\n./gradlew build # gradlew는 프로젝트에 고정된 버전의 Gradle로 실행. 모두 같은 버전으로 빌드\n./gradlew clean build # 이전 결과를 지우고 처음부터\n./gradlew build -x test # 테스트 제외. 임시로만 사용"
          },
          {
            "id": "language-gradle-p02-part-2",
            "title": "실행[bootRun]",
            "content": "./gradlew bootRun\n./gradlew bootRun --args='--spring.profiles.active=local'\n./gradlew bootJar",
            "displayContent": "# 실행[bootRun]\n./gradlew bootRun # Gradle 설치 없이 래퍼로 앱 실행\n./gradlew bootRun --args='--spring.profiles.active=local' # 앱에 인자 전달. 프로필 지정에 자주 사용\n./gradlew bootJar # 실행 가능한 jar 생성. build/libs 아래"
          },
          {
            "id": "language-gradle-p02-part-3",
            "title": "테스트[test]",
            "content": "./gradlew test\n./gradlew test --tests \"*UserServiceTest\"",
            "displayContent": "# 테스트[test]\n./gradlew test # 전체 테스트 실행\n./gradlew test --tests \"*UserServiceTest\" # 일부 테스트만 실행. 결과 보고서는 build/reports/tests"
          },
          {
            "id": "language-gradle-p02-part-4",
            "title": "의존성 확인[dependencies]",
            "content": "./gradlew dependencies --configuration runtimeClasspath\n./gradlew tasks",
            "displayContent": "# 의존성 확인[dependencies]\n./gradlew dependencies --configuration runtimeClasspath # 라이브러리 버전 충돌을 트리로 확인\n./gradlew tasks # 실행할 수 있는 태스크 목록"
          },
          {
            "id": "language-gradle-p02-part-5",
            "title": "버전이 정해진 이유[dependencyInsight]",
            "content": "./gradlew dependencyInsight --dependency jackson-databind --configuration runtimeClasspath",
            "displayContent": "# 버전이 정해진 이유[dependencyInsight]\n./gradlew dependencyInsight --dependency jackson-databind --configuration runtimeClasspath # 이 라이브러리를 누가 끌어왔고 왜 이 버전인지"
          },
          {
            "id": "language-gradle-p02-part-6",
            "title": "의존성 다시 받기[--refresh-dependencies]",
            "content": "./gradlew build --refresh-dependencies\n./gradlew --stop",
            "displayContent": "# 의존성 다시 받기[--refresh-dependencies]\n./gradlew build --refresh-dependencies # 캐시를 무시하고 다시 확인. SNAPSHOT이 갱신되지 않을 때\n./gradlew --stop # 떠 있는 Gradle 데몬 종료. 빌드가 이상하게 멈출 때"
          }
        ]
      }
    ]
  },
  {
    "id": "javascript",
    "label": "JavaScript",
    "folderName": "javascript",
    "lessons": [
      {
        "id": "language-javascript-p01",
        "title": "변수 구조분해",
        "fileName": "P01.변수-구조분해.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P01.변수-구조분해.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p01-part-1",
            "title": "변수 스코프[variable scope]",
            "content": "var varA = 'function-scoped';\nlet letA = 'block-scoped';\n\nvar userObj = { name: 'kim' };\nuserObj.name = 'lee';",
            "displayContent": "/* 변수 스코프[variable scope] */\nvar varA = 'function-scoped';      // 함수 스코프[function scope], undefined 호이스팅[hoisting]\nlet letA = 'block-scoped';         // 블록 스코프[block scope], TDZ (선언 전 접근 → ReferenceError)\n// const constA = 'read-only';     // 재할당 불가[immutable binding] (속성은 변경 가능)\n\nvar userObj = { name: 'kim' }; // 객체를 담은 변수 (참조 보관)\nuserObj.name = 'lee';   // ✅ 속성 변경[property mutation] 가능\n// userObj = {};        // ❌ 재할당[reassignment] 불가 (const일 경우)"
          },
          {
            "id": "language-javascript-p01-part-2",
            "title": "지수[exponentiation] / 논리 할당 연산자[logical assignment operator]",
            "content": "2 ** 10\n2 ** 3 ** 2\n\nvar laA = 1;\nlaA &&= 99;\n\nvar laB = 0;\nlaB ||= 99;\n\nvar laC = null;\nlaC ??= 99;",
            "displayContent": "/* 지수[exponentiation] / 논리 할당 연산자[logical assignment operator] */\n2 ** 10          // 1024\n2 ** 3 ** 2      // 512 (우→좌: 3**2=9, 2**9=512)\n\nvar laA = 1; // truthy 값\nlaA &&= 99;      // truthy → 재할당[assignment]: 99\n\nvar laB = 0; // falsy 값\nlaB ||= 99;      // falsy → 재할당[assignment]: 99\n\nvar laC = null; // null\nlaC ??= 99;      // null|undefined → 재할당[assignment]: 99"
          },
          {
            "id": "language-javascript-p01-part-3",
            "title": "Nullish 병합[nullish coalescing] (??)",
            "content": "null      ?? 'default'\nundefined ?? 'default'\n0         ?? 'default'\n''        ?? 'default'",
            "displayContent": "/* Nullish 병합[nullish coalescing] (??) */\nnull      ?? 'default'   // 'default'\nundefined ?? 'default'   // 'default'\n0         ?? 'default'   // 0   (falsy지만 null이 아님)\n''        ?? 'default'   // ''  (falsy지만 null이 아님)"
          },
          {
            "id": "language-javascript-p01-part-14",
            "title": "비교와 거짓 값[=== / falsy]",
            "content": "0 == ''\n0 === ''\nnull == undefined\nBoolean('')\nBoolean([])\n[1, 0, null, 2].filter(Boolean)",
            "displayContent": "// 비교와 거짓 값[=== / falsy]\n0 == ''            // true (==는 형변환 후 비교 → 피한다)\n0 === ''           // false (타입까지 같아야 참)\nnull == undefined  // true (value == null은 둘 다 거를 때만 씀)\nBoolean('')        // false (falsy: false 0 '' null undefined NaN)\nBoolean([])        // true (빈 배열·빈 객체는 참 → length로 확인)\n[1, 0, null, 2].filter(Boolean)  // [1, 2]"
          },
          {
            "id": "language-javascript-p01-part-4",
            "title": "옵셔널 체이닝[optional chaining] (?.)",
            "content": "var safeObj = { inner: { val: 42 } };\nsafeObj?.inner?.val\nsafeObj?.missing?.val\nsafeObj?.method?.()",
            "displayContent": "/* 옵셔널 체이닝[optional chaining] (?.) */\nvar safeObj = { inner: { val: 42 } }; // missing·method 키는 없음\nsafeObj?.inner?.val       // 42\nsafeObj?.missing?.val     // undefined (단락 평가[short-circuit evaluation], 에러 없음)\nsafeObj?.method?.()       // undefined (메서드 부재 시 안전 호출)"
          },
          {
            "id": "language-javascript-p01-part-5",
            "title": "스프레드 연산자[spread operator]",
            "content": "var mergedObj = { x: 1, ...{ y: 2, z: 3 } };\nvar mergedArr = [1, ...[2, 3]];\n[1].concat([2, 3], 4);",
            "displayContent": "/* 스프레드 연산자[spread operator] */\nvar mergedObj = { x: 1, ...{ y: 2, z: 3 } };   // { x: 1, y: 2, z: 3 }\nvar mergedArr = [1, ...[2, 3]];                 // [1, 2, 3]\n[1].concat([2, 3], 4);  // [1, 2, 3, 4] (concat도 원본을 바꾸지 않음)"
          },
          {
            "id": "language-javascript-p01-part-6",
            "title": "배열 구조분해[array destructuring]",
            "content": "var [adA, adB] = [10, 20];\nvar [adC, , adD] = [1, 2, 3];\nvar [adE, ...adRest] = [1, 2, 3];",
            "displayContent": "/* 배열 구조분해[array destructuring] */\nvar [adA, adB] = [10, 20];           // adA=10, adB=20\nvar [adC, , adD] = [1, 2, 3];        // adC=1, adD=3 (두 번째 건너뜀)\nvar [adE, ...adRest] = [1, 2, 3];    // adE=1, adRest=[2, 3]"
          },
          {
            "id": "language-javascript-p01-part-7",
            "title": "값 교환[swap]",
            "content": "var [swapA, swapB] = [100, 200];\n[swapA, swapB] = [swapB, swapA];",
            "displayContent": "// 값 교환[swap]\nvar [swapA, swapB] = [100, 200]; // 배열 구조분해 → swapA=100, swapB=200\n[swapA, swapB] = [swapB, swapA];     // swapA=200, swapB=100"
          },
          {
            "id": "language-javascript-p01-part-8",
            "title": "객체 구조분해[object destructuring]",
            "content": "var { name: odName, age: odAge = 30 } = { name: 'kim' };\n\nvar { a: odA, b: odB } = { a: 1, b: 2 };\n\nvar { p: odP, ...odRest } = { p: 1, q: 2, r: 3 };",
            "displayContent": "/* 객체 구조분해[object destructuring] */\nvar { name: odName, age: odAge = 30 } = { name: 'kim' }; // 읽는 법: 키: 새변수명 = 기본값\n// odName='kim', odAge=30 (기본값[default value] 적용)\n\nvar { a: odA, b: odB } = { a: 1, b: 2 };\n// odA=1, odB=2 (키→변수 이름 변경[aliasing])\n\nvar { p: odP, ...odRest } = { p: 1, q: 2, r: 3 };\n// odP=1, odRest={ q:2, r:3 } (나머지 수집[rest collection])"
          },
          {
            "id": "language-javascript-p01-part-9",
            "title": "중첩 구조분해[nested destructuring]",
            "content": "var nestedSrc = { id: 7, addr: { city: 'Seoul', zip: '12345' } };\nvar { id: nestedId, addr: { city: nestedCity } } = nestedSrc;",
            "displayContent": "/* 중첩 구조분해[nested destructuring] */\nvar nestedSrc = { id: 7, addr: { city: 'Seoul', zip: '12345' } }; // 2단 중첩 객체\nvar { id: nestedId, addr: { city: nestedCity } } = nestedSrc;\n// nestedId=7, nestedCity='Seoul'"
          },
          {
            "id": "language-javascript-p01-part-10",
            "title": "파라미터 구조분해[parameter destructuring]",
            "content": "function showUser({ name, role = 'user' }) {\n  return `${name}(${role})`;\n}\nshowUser({ name: 'kim' });\nshowUser({ name: 'lee', role: 'admin' });",
            "displayContent": "/* 파라미터 구조분해[parameter destructuring] */\nfunction showUser({ name, role = 'user' }) { // 인자 객체를 받자마자 분해, role 기본값\n  return `${name}(${role})`; // ${} 안에 변수 삽입\n}\nshowUser({ name: 'kim' });                // 'kim(user)'\nshowUser({ name: 'lee', role: 'admin' }); // 'lee(admin)'"
          },
          {
            "id": "language-javascript-p01-part-11",
            "title": "for...of + 구조분해[destructuring]",
            "content": "var teamList = [\n  { name: 'kim', score: 90 },\n  { name: 'lee', score: 80 },\n];\nfor (var { name: tName, score: tScore } of teamList) {\n  console.log(tName, tScore);\n}",
            "displayContent": "/* for...of + 구조분해[destructuring] */\nvar teamList = [ // 객체 배열\n  { name: 'kim', score: 90 }, // 1번째\n  { name: 'lee', score: 80 }, // 2번째\n];\nfor (var { name: tName, score: tScore } of teamList) { // 요소마다 꺼내면서 바로 분해\n  console.log(tName, tScore); // 한 줄씩 출력\n}\n// kim 90\n// lee 80"
          },
          {
            "id": "language-javascript-p01-part-12",
            "title": "동적 키 구조분해[computed property destructuring]",
            "content": "var dynKey = 'color';\nvar { [dynKey]: dynVal } = { color: 'blue' };",
            "displayContent": "/* 동적 키 구조분해[computed property destructuring] */\nvar dynKey = 'color'; // 꺼낼 키 이름을 변수로\nvar { [dynKey]: dynVal } = { color: 'blue' };\n// dynVal='blue'"
          },
          {
            "id": "language-javascript-p01-part-13",
            "title": "삼항 연산자 중첩[nested ternary operator]",
            "content": "function grade(score) {\n  return score >= 90 ? 'A'\n       : score >= 80 ? 'B'\n       : score >= 70 ? 'C'\n       :               'F';\n}\ngrade(85)\ngrade(65)",
            "displayContent": "/* 삼항 연산자 중첩[nested ternary operator] */\nfunction grade(score) { // 점수 → 등급\n  return score >= 90 ? 'A' // 조건 ? 참일 때 : 거짓일 때\n       : score >= 80 ? 'B' // 아니면 다음 조건 검사\n       : score >= 70 ? 'C' // 그다음 조건\n       :               'F'; // 모두 아니면 F\n}\ngrade(85)  // 'B'\ngrade(65)  // 'F'"
          }
        ]
      },
      {
        "id": "language-javascript-p02",
        "title": "배열",
        "fileName": "P02.배열.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P02.배열.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p02-part-1",
            "title": "배열 생성[array creation]",
            "content": "Array.of(1, 2, 3)\nArray.from('ABC')\nArray.from({ length: 3 }, (_, i) => i)\nArray.from(new Set([1, 2, 2, 3]))\nArray.isArray([1, 2])",
            "displayContent": "/* 배열 생성[array creation] */\nArray.of(1, 2, 3)                        // [1, 2, 3]\nArray.from('ABC')                        // ['A', 'B', 'C']\nArray.from({ length: 3 }, (_, i) => i)  // [0, 1, 2]\nArray.from(new Set([1, 2, 2, 3]))        // [1, 2, 3] (중복 제거[deduplication])\nArray.isArray([1, 2])                    // true"
          },
          {
            "id": "language-javascript-p02-part-2",
            "title": "기본 접근[access] / 변환[conversion]",
            "content": "[9, 8, 7].at(0)\n[9, 8, 7].at(-1)\n[1, 2, 'a'].toString()\n['A', 'B', 'C'].join(' - ')",
            "displayContent": "/* 기본 접근[access] / 변환[conversion] */\n[9, 8, 7].at(0)     // 9\n[9, 8, 7].at(-1)    // 7 (음수 인덱스[negative index])\n[1, 2, 'a'].toString()       // '1,2,a'\n['A', 'B', 'C'].join(' - ')  // 'A - B - C'"
          },
          {
            "id": "language-javascript-p02-part-3",
            "title": "평탄화[flatten]",
            "content": "[1, [2, [3]]].flat()\n[1, [2, [3]]].flat(Infinity)\n['A B', 'C D'].flatMap(e => e.split(' '))",
            "displayContent": "/* 평탄화[flatten] */\n[1, [2, [3]]].flat()           // [1, 2, [3]]  (기본 깊이[depth] 1)\n[1, [2, [3]]].flat(Infinity)   // [1, 2, 3]    (전체 깊이[full depth])\n['A B', 'C D'].flatMap(e => e.split(' '))  // ['A', 'B', 'C', 'D']"
          },
          {
            "id": "language-javascript-p02-part-4",
            "title": "원본 변경[mutation] - 추가/제거",
            "content": "var mutPush = [1, 2];\nmutPush.push(3, 4);\n\nvar mutPop = [1, 2, 3];\nmutPop.pop();\n\nvar mutUnshift = [3, 4];\nmutUnshift.unshift(1, 2);\n\nvar mutShift = [1, 2, 3];\nmutShift.shift();",
            "displayContent": "/* 원본 변경[mutation] - 추가/제거 */\nvar mutPush = [1, 2]; // push: 뒤에 추가\nmutPush.push(3, 4);   // 반환: 4 (길이[length]), mutPush=[1,2,3,4]\n\nvar mutPop = [1, 2, 3]; // pop: 뒤에서 꺼냄\nmutPop.pop();          // 반환: 3, mutPop=[1,2]\n\nvar mutUnshift = [3, 4]; // unshift: 앞에 추가\nmutUnshift.unshift(1, 2);  // 반환: 4, mutUnshift=[1,2,3,4]\n\nvar mutShift = [1, 2, 3]; // shift: 앞에서 꺼냄\nmutShift.shift();           // 반환: 1, mutShift=[2,3]"
          },
          {
            "id": "language-javascript-p02-part-5",
            "title": "원본 변경[mutation] - 정렬[sort]",
            "content": "var mutSort = [10, 1, 21, 2];\nmutSort.sort((a, b) => a - b);\nmutSort.reverse();",
            "displayContent": "/* 원본 변경[mutation] - 정렬[sort] */\nvar mutSort = [10, 1, 21, 2]; // 인자 없이 sort하면 문자열 순 → [1, 10, 2, 21]\nmutSort.sort((a, b) => a - b);  // [1, 2, 10, 21] 오름차순[ascending]\nmutSort.reverse();               // [21, 10, 2, 1]"
          },
          {
            "id": "language-javascript-p02-part-6",
            "title": "원본 유지[immutable] (ES2023 - toSorted / toReversed / with)",
            "content": "var immArr = [3, 1, 2];\nimmArr.toSorted((a, b) => a - b)\nimmArr.toReversed()\nimmArr.with(1, 99)\nimmArr",
            "displayContent": "/* 원본 유지[immutable] (ES2023 - toSorted / toReversed / with) */\nvar immArr = [3, 1, 2]; // 원본 — 아래 메서드 후에도 그대로\nimmArr.toSorted((a, b) => a - b)  // [1, 2, 3] (원본 유지[non-mutating])\nimmArr.toReversed()               // [2, 1, 3] (원본 유지[non-mutating])\nimmArr.with(1, 99)                // [3, 99, 2] (인덱스1 값 교체[replace], 원본 유지)\nimmArr                            // [3, 1, 2]"
          },
          {
            "id": "language-javascript-p02-part-7",
            "title": "splice vs slice",
            "content": "var spliceArr = ['A', 'B', 'C', 'D', 'E'];\nspliceArr.splice(1, 2);\nspliceArr.splice(1, 0, 'X');\n\n['A', 'B', 'C', 'D'].slice(1, 3)\n['A', 'B', 'C', 'D'].slice(-2)",
            "displayContent": "/* splice vs slice */\nvar spliceArr = ['A', 'B', 'C', 'D', 'E']; // splice(시작, 지울 개수, 넣을 값)은 원본 변경\nspliceArr.splice(1, 2);       // 반환[return]: ['B','C'], spliceArr=['A','D','E']\nspliceArr.splice(1, 0, 'X');  // 삽입[insert]: spliceArr=['A','X','D','E']\n\n['A', 'B', 'C', 'D'].slice(1, 3)   // ['B', 'C'] (원본 유지[non-mutating])\n['A', 'B', 'C', 'D'].slice(-2)     // ['C', 'D']"
          },
          {
            "id": "language-javascript-p02-part-9",
            "title": "검색[search]",
            "content": "[10, 20, 30].indexOf(20)\n[10, 20, 30].includes(20)\n[1, 2, 3, 4].find(e => e > 2)\n[1, 2, 3, 4].findIndex(e => e > 2)\n[1, 2, 3, 4].findLast(e => e > 2)\n[1, 2, 3, 4].findLastIndex(e => e > 2)",
            "displayContent": "/* 검색[search] */\n[10, 20, 30].indexOf(20)               // 1\n[10, 20, 30].includes(20)              // true\n[1, 2, 3, 4].find(e => e > 2)         // 3 (첫 번째 일치[match] 요소)\n[1, 2, 3, 4].findIndex(e => e > 2)    // 2 (첫 번째 일치[match] 인덱스)\n[1, 2, 3, 4].findLast(e => e > 2)     // 4 (마지막 일치[match] 요소)\n[1, 2, 3, 4].findLastIndex(e => e > 2) // 3"
          },
          {
            "id": "language-javascript-p02-part-10",
            "title": "조건 검사[predicate]",
            "content": "[2, 4, 6].every(e => e % 2 === 0)\n[1, 2, 3].some(e => e > 2)\n[1, 2, 3].some(e => e > 10)",
            "displayContent": "/* 조건 검사[predicate] */\n[2, 4, 6].every(e => e % 2 === 0)   // true  (모두 충족[all pass])\n[1, 2, 3].some(e => e > 2)          // true  (하나라도 충족[any pass])\n[1, 2, 3].some(e => e > 10)         // false"
          },
          {
            "id": "language-javascript-p02-part-11",
            "title": "변환[transformation]",
            "content": "[1, 2, 3].map(e => e * 2)\n[1, 2, 3, 4].filter(e => e % 2 === 0)\n[1, 2, 3].map(e => e ** 2)",
            "displayContent": "/* 변환[transformation] */\n[1, 2, 3].map(e => e * 2)              // [2, 4, 6]\n[1, 2, 3, 4].filter(e => e % 2 === 0) // [2, 4]\n[1, 2, 3].map(e => e ** 2)            // [1, 4, 9]"
          },
          {
            "id": "language-javascript-p02-part-12",
            "title": "누산[accumulation] (reduce)",
            "content": "[1, 2, 3, 4].reduce((acc, cur) => acc + cur, 0)\n[5, 10, 8].reduce((acc, cur) => Math.max(acc, cur), 0)",
            "displayContent": "/* 누산[accumulation] (reduce) */\n[1, 2, 3, 4].reduce((acc, cur) => acc + cur, 0)  // 10 (합계[sum])\n[5, 10, 8].reduce((acc, cur) => Math.max(acc, cur), 0)  // 10 (최대값[max])"
          },
          {
            "id": "language-javascript-p02-part-13",
            "title": "빈도 카운트[frequency count]",
            "content": "var countSrc = ['A', 'B', 'A', 'C', 'B', 'A'];\ncountSrc.reduce((acc, key) => {\n  acc[key] ??= 0;\n  acc[key]++;\n  return acc;\n}, {});",
            "displayContent": "// 빈도 카운트[frequency count]\nvar countSrc = ['A', 'B', 'A', 'C', 'B', 'A']; // 셀 대상\ncountSrc.reduce((acc, key) => { // acc = 누적 객체, key = 현재 요소\n  acc[key] ??= 0; // 처음 보는 키면 0으로 시작\n  acc[key]++; // 개수 +1\n  return acc; // 다음 반복에 넘길 누적값\n}, {});\n// { A:3, B:2, C:1 }"
          },
          {
            "id": "language-javascript-p02-part-14",
            "title": "그룹핑[grouping]",
            "content": "var groupSrc = [\n  { type: 'fruit', name: 'apple' },\n  { type: 'veg',   name: 'carrot' },\n  { type: 'fruit', name: 'banana' },\n];\ngroupSrc.reduce((acc, item) => {\n  acc[item.type] ??= [];\n  acc[item.type].push(item.name);\n  return acc;\n}, {});",
            "displayContent": "// 그룹핑[grouping]\nvar groupSrc = [ // type별로 묶을 데이터\n  { type: 'fruit', name: 'apple' }, // fruit\n  { type: 'veg',   name: 'carrot' }, // veg\n  { type: 'fruit', name: 'banana' }, // fruit\n];\ngroupSrc.reduce((acc, item) => { // acc = { type: 이름 배열 }\n  acc[item.type] ??= []; // 처음 보는 type이면 빈 배열\n  acc[item.type].push(item.name); // 그 배열에 이름 추가\n  return acc; // 누적값 넘김\n}, {});\n// { fruit: ['apple','banana'], veg: ['carrot'] }"
          },
          {
            "id": "language-javascript-p02-part-15",
            "title": "이터레이터[iterator] (entries / keys / values)",
            "content": "var iterSrc = ['X', 'Y', 'Z'];\nfor (var [idx, val] of iterSrc.entries()) {\n  console.log(idx, val);\n}\n\n[...iterSrc.keys()];\n[...iterSrc.values()];",
            "displayContent": "/* 이터레이터[iterator] (entries / keys / values) */\nvar iterSrc = ['X', 'Y', 'Z']; // 원본\nfor (var [idx, val] of iterSrc.entries()) { // entries → [인덱스, 값] 쌍\n  console.log(idx, val); // 0 'X' ...\n}\n// 0 'X'\n// 1 'Y'\n// 2 'Z'\n\n[...iterSrc.keys()];    // [0, 1, 2]\n[...iterSrc.values()];  // ['X', 'Y', 'Z']"
          }
        ]
      },
      {
        "id": "language-javascript-p03",
        "title": "객체",
        "fileName": "P03.객체.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P03.객체.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p03-part-1",
            "title": "기본 생성[creation] / 접근[access]",
            "content": "var baseObj = { name: 'kim', age: 20 };\nbaseObj.name\nbaseObj['age']",
            "displayContent": "/* 기본 생성[creation] / 접근[access] */\nvar baseObj = { name: 'kim', age: 20 }; // { 키: 값 } 리터럴\nbaseObj.name     // 'kim'\nbaseObj['age']   // 20"
          },
          {
            "id": "language-javascript-p03-part-2",
            "title": "단축 속성명[shorthand property]",
            "content": "var oName = 'lee', oAge = 30;\nvar shortObj = { oName, oAge };",
            "displayContent": "// 단축 속성명[shorthand property]\nvar oName = 'lee', oAge = 30; // 변수 이름이 그대로 키가 됨\nvar shortObj = { oName, oAge };  // { oName: 'lee', oAge: 30 }"
          },
          {
            "id": "language-javascript-p03-part-3",
            "title": "Object.assign - 얕은 병합[shallow merge]",
            "content": "var assignTarget = { a: 1 };\nObject.assign(assignTarget, { b: 2 }, { c: 3 });\n\nvar cloneObj = Object.assign({}, assignTarget);",
            "displayContent": "/* Object.assign - 얕은 병합[shallow merge] */\nvar assignTarget = { a: 1 }; // 첫 인자 = 복사받는 대상\nObject.assign(assignTarget, { b: 2 }, { c: 3 }); // 뒤 객체들의 키를 대상에 덮어씀\n// assignTarget = { a:1, b:2, c:3 } (원본 변경[mutation])\n\nvar cloneObj = Object.assign({}, assignTarget);  // 얕은 복사[shallow copy]"
          },
          {
            "id": "language-javascript-p03-part-4",
            "title": "스프레드[spread]로 병합[merge] / 복사[copy]",
            "content": "var src1 = { a: 1, b: 2 };\nvar src2 = { b: 9, c: 3 };\nvar spreadMerge = { ...src1, ...src2 };\nvar spreadClone = { ...src1 };",
            "displayContent": "/* 스프레드[spread]로 병합[merge] / 복사[copy] */\nvar src1 = { a: 1, b: 2 }; // 먼저 펼침\nvar src2 = { b: 9, c: 3 }; // 나중에 펼침 → b를 덮음\nvar spreadMerge = { ...src1, ...src2 };  // { a:1, b:9, c:3 } (나중이 우선[last-wins])\nvar spreadClone = { ...src1 };           // { a:1, b:2 } (얕은 복사[shallow copy])"
          },
          {
            "id": "language-javascript-p03-part-5",
            "title": "Object.entries / keys / values",
            "content": "var sampleObj = { a: 1, b: 2, c: 3 };\nObject.keys(sampleObj)\nObject.values(sampleObj)\nObject.entries(sampleObj)",
            "displayContent": "/* Object.entries / keys / values */\nvar sampleObj = { a: 1, b: 2, c: 3 }; // 키 3개\nObject.keys(sampleObj)    // ['a', 'b', 'c']\nObject.values(sampleObj)  // [1, 2, 3]\nObject.entries(sampleObj) // [['a',1], ['b',2], ['c',3]]"
          },
          {
            "id": "language-javascript-p03-part-6",
            "title": "Object.fromEntries - 배열[array]→객체[object] / Map→객체[object]",
            "content": "Object.fromEntries([['x', 10], ['y', 20]])",
            "displayContent": "/* Object.fromEntries - 배열[array]→객체[object] / Map→객체[object] */\nObject.fromEntries([['x', 10], ['y', 20]])  // { x:10, y:20 }"
          },
          {
            "id": "language-javascript-p03-part-7",
            "title": "값 변환[value transformation] 패턴",
            "content": "var doubleVals = Object.fromEntries(\n  Object.entries({ a: 1, b: 2 }).map(([k, v]) => [k, v * 2])\n);\n\nvar mapToObj = new Map([['p', 1], ['q', 2]]);\nObject.fromEntries(mapToObj)",
            "displayContent": "// 값 변환[value transformation] 패턴\nvar doubleVals = Object.fromEntries( // ③ [키, 값] 배열 → 객체\n  Object.entries({ a: 1, b: 2 }).map(([k, v]) => [k, v * 2]) // ① 객체 → [['a',1],['b',2]] ② 값만 2배\n);\n// { a:2, b:4 }\n\n// Map → Object\nvar mapToObj = new Map([['p', 1], ['q', 2]]);\nObject.fromEntries(mapToObj)  // { p:1, q:2 }"
          },
          {
            "id": "language-javascript-p03-part-8",
            "title": "Object.hasOwn - 직접 소유 속성[own property] 확인",
            "content": "var hasObj = { x: 1 };\nObject.hasOwn(hasObj, 'x')\nObject.hasOwn(hasObj, 'toString')\n'x'        in hasObj\n'toString' in hasObj",
            "displayContent": "/* Object.hasOwn - 직접 소유 속성[own property] 확인 */\nvar hasObj = { x: 1 }; // x만 직접 소유\nObject.hasOwn(hasObj, 'x')        // true  (직접 소유[own])\nObject.hasOwn(hasObj, 'toString') // false (프로토타입 상속[prototype inheritance])\n'x'        in hasObj              // true\n'toString' in hasObj              // true  (상속[inherited] 포함)"
          },
          {
            "id": "language-javascript-p03-part-9",
            "title": "Object.create - 프로토타입[prototype] 지정",
            "content": "var protoBase = { greet() { return `Hi, ${this.name}`; } };\nvar protoChild = Object.create(protoBase);\nprotoChild.name = 'kim';\nprotoChild.greet()\n\nObject.create(null)",
            "displayContent": "/* Object.create - 프로토타입[prototype] 지정 */\nvar protoBase = { greet() { return `Hi, ${this.name}`; } }; // 공유할 메서드를 가진 객체\nvar protoChild = Object.create(protoBase); // protoBase를 프로토타입으로 하는 빈 객체\nprotoChild.name = 'kim'; // 자기 속성 추가\nprotoChild.greet()  // 'Hi, kim'\n\nObject.create(null)  // 프로토타입[prototype] 없는 순수 딕셔너리[plain dictionary]"
          },
          {
            "id": "language-javascript-p03-part-10",
            "title": "Object.freeze / seal",
            "content": "var frozenObj = Object.freeze({ val: 1, inner: { n: 0 } });\nfrozenObj.val = 99;\nfrozenObj.val\nfrozenObj.inner.n = 99;\nfrozenObj.inner.n\n\nvar sealedObj = Object.seal({ val: 1 });\nsealedObj.val = 99;\ndelete sealedObj.val;\nsealedObj.val",
            "displayContent": "/* Object.freeze / seal */\nvar frozenObj = Object.freeze({ val: 1, inner: { n: 0 } }); // 추가·수정·삭제 모두 막음\nfrozenObj.val = 99;     // 무시됨 (strict 모드: TypeError)\nfrozenObj.val           // 1\nfrozenObj.inner.n = 99; // 얕은 동결[shallow freeze] → 중첩 객체는 변경 가능\nfrozenObj.inner.n       // 99\n\nvar sealedObj = Object.seal({ val: 1 }); // 추가·삭제만 막음\nsealedObj.val = 99;     // ✅ 값 변경[value mutation] 가능\ndelete sealedObj.val;   // ❌ 삭제[deletion] 불가\nsealedObj.val           // 99"
          },
          {
            "id": "language-javascript-p03-part-11",
            "title": "Object.is - 동일성 비교[identity comparison] (=== 보완)",
            "content": "Object.is(NaN, NaN)\nObject.is(0, -0)\nObject.is({ a: 1 }, { a: 1 })\n\nvar refSame = { a: 1 };\nObject.is(refSame, refSame)",
            "displayContent": "/* Object.is - 동일성 비교[identity comparison] (=== 보완) */\nObject.is(NaN, NaN)    // true  (=== 는 false)\nObject.is(0, -0)       // false (=== 는 true)\nObject.is({ a: 1 }, { a: 1 })  // false (다른 참조[reference])\n\nvar refSame = { a: 1 }; // 같은 참조끼리 비교\nObject.is(refSame, refSame)     // true"
          },
          {
            "id": "language-javascript-p03-part-12",
            "title": "Computed property - 동적 키[dynamic key]",
            "content": "var prefix = 'item';\nvar dynKeyObj = {\n  [prefix + 1]: 'a',\n  [prefix + 2]: 'b',\n};",
            "displayContent": "/* Computed property - 동적 키[dynamic key] */\nvar prefix = 'item'; // 키 앞부분\nvar dynKeyObj = { // [식] 자리에 계산한 키\n  [prefix + 1]: 'a', // 키 = 'item1'\n  [prefix + 2]: 'b', // 키 = 'item2'\n};\n// { item1:'a', item2:'b' }"
          },
          {
            "id": "language-javascript-p03-part-13",
            "title": "Getter / Setter - 접근자 프로퍼티[accessor property]",
            "content": "var tempConv = {\n  _celsius: 0,\n  get fahrenheit() { return this._celsius * 9 / 5 + 32; },\n  set fahrenheit(f) { this._celsius = (f - 32) * 5 / 9; },\n};\ntempConv.fahrenheit = 212;\ntempConv._celsius\ntempConv.fahrenheit",
            "displayContent": "/* Getter / Setter - 접근자 프로퍼티[accessor property] */\nvar tempConv = { // 섭씨를 저장, 화씨로 읽고 씀\n  _celsius: 0, // _ = 내부용이라는 관례\n  get fahrenheit() { return this._celsius * 9 / 5 + 32; }, // 읽을 때 계산\n  set fahrenheit(f) { this._celsius = (f - 32) * 5 / 9; }, // 대입할 때 섭씨로 변환해 저장\n};\ntempConv.fahrenheit = 212; // setter 호출 → _celsius = 100\ntempConv._celsius   // 100\ntempConv.fahrenheit // 212"
          },
          {
            "id": "language-javascript-p03-part-14",
            "title": "이터러블 객체[iterable object] (Symbol.iterator 구현)",
            "content": "var iterableRange = {\n  from: 1,\n  to: 3,\n  [Symbol.iterator]() {\n    var cur = this.from;\n    var last = this.to;\n    return {\n      next() {\n        return cur <= last\n          ? { value: cur++, done: false }\n          : { value: undefined, done: true };\n      }\n    };\n  }\n};\n[...iterableRange]",
            "displayContent": "/* 이터러블 객체[iterable object] (Symbol.iterator 구현) */\nvar iterableRange = { // for...of·스프레드가 가능한 객체\n  from: 1, // 시작\n  to: 3, // 끝\n  [Symbol.iterator]() { // 이 메서드가 있으면 이터러블\n    var cur = this.from; // 현재 위치\n    var last = this.to; // 끝 위치\n    return { // 이터레이터 객체 반환\n      next() { // 값을 하나씩 내주는 메서드\n        return cur <= last // 아직 남았나?\n          ? { value: cur++, done: false } // 현재 값을 주고 1 증가\n          : { value: undefined, done: true }; // 끝 신호\n      }\n    };\n  }\n};\n[...iterableRange]  // [1, 2, 3]"
          },
          {
            "id": "language-javascript-p03-part-15",
            "title": "in 연산자[in operator] / delete",
            "content": "'name' in baseObj\ndelete baseObj.age;\n'age' in baseObj",
            "displayContent": "/* in 연산자[in operator] / delete */\n'name' in baseObj    // true\ndelete baseObj.age; // 속성 자체를 제거\n'age' in baseObj     // false"
          },
          {
            "id": "language-javascript-p03-part-16",
            "title": "속성 열거[property enumeration] (for...in)",
            "content": "var enumObj = { a: 1, b: 2, c: 3 };\nfor (var key in enumObj) {\n  console.log(key, enumObj[key]);\n}",
            "displayContent": "/* 속성 열거[property enumeration] (for...in) */\nvar enumObj = { a: 1, b: 2, c: 3 }; // 열거할 객체\nfor (var key in enumObj) { // in → 키 문자열을 하나씩 (of는 값)\n  console.log(key, enumObj[key]); // 키로 값 조회\n}\n// a 1\n// b 2\n// c 3"
          }
        ]
      },
      {
        "id": "language-javascript-p04",
        "title": "함수",
        "fileName": "P04.함수.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P04.함수.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p04-part-1",
            "title": "함수 선언[function declaration] / 표현식[expression] / 화살표[arrow function]",
            "content": "function declFn(x) { return x * 2; }\nvar exprFn = function (x) { return x * 2; };\nvar arrowFn = x => x * 2;\nvar arrowBlock = x => { return x * 2; };\n\ndeclFn(5)\narrowFn(5)",
            "displayContent": "/* 함수 선언[function declaration] / 표현식[expression] / 화살표[arrow function] */\nfunction declFn(x) { return x * 2; }        // 호이스팅[hoisting] O\nvar exprFn = function (x) { return x * 2; }; // 호이스팅[hoisting] X\nvar arrowFn = x => x * 2;                    // this 없음, 암묵적 반환[implicit return]\nvar arrowBlock = x => { return x * 2; };     // 블록 바디[block body]\n\ndeclFn(5)   // 10\narrowFn(5)  // 10"
          },
          {
            "id": "language-javascript-p04-part-2",
            "title": "기본값 매개변수[default parameter]",
            "content": "function greetFn(name, msg = 'Hello') {\n  return `${msg}, ${name}!`;\n}\ngreetFn('kim')\ngreetFn('lee', 'Hi')",
            "displayContent": "/* 기본값 매개변수[default parameter] */\nfunction greetFn(name, msg = 'Hello') { // msg를 안 넘기면 'Hello'\n  return `${msg}, ${name}!`; // 템플릿 문자열\n}\ngreetFn('kim')           // 'Hello, kim!'\ngreetFn('lee', 'Hi')     // 'Hi, lee!'"
          },
          {
            "id": "language-javascript-p04-part-3",
            "title": "Rest 파라미터[rest parameter]",
            "content": "function sumFn(first, ...rest) {\n  return rest.reduce((acc, n) => acc + n, first);\n}\nsumFn(1, 2, 3, 4)",
            "displayContent": "/* Rest 파라미터[rest parameter] */\nfunction sumFn(first, ...rest) { // 나머지 인자를 배열로 → rest=[2, 3, 4]\n  return rest.reduce((acc, n) => acc + n, first); // first부터 시작해 차례로 더함\n}\nsumFn(1, 2, 3, 4)  // 10"
          },
          {
            "id": "language-javascript-p04-part-4",
            "title": "Function 메타 정보[metadata]",
            "content": "declFn.name\n((a, b) => {}).length\n((a, b, c = 0) => {}).length\n((...args) => {}).length",
            "displayContent": "/* Function 메타 정보[metadata] */\ndeclFn.name                    // 'declFn'\n((a, b) => {}).length          // 2\n((a, b, c = 0) => {}).length   // 2 (기본값[default] 이후는 카운트 안됨)\n((...args) => {}).length       // 0 (rest는 카운트 안됨)"
          },
          {
            "id": "language-javascript-p04-part-5",
            "title": "call / apply / bind - 명시적 this 바인딩[explicit this binding]",
            "content": "function greetCtx(greeting) {\n  return `${greeting}, ${this.name}!`;\n}\nvar ctx = { name: 'park' };\ngreetCtx.call(ctx, 'Hello')\ngreetCtx.apply(ctx, ['Hi'])\nvar boundGreet = greetCtx.bind(ctx);\nboundGreet('Hey')",
            "displayContent": "/* call / apply / bind - 명시적 this 바인딩[explicit this binding] */\nfunction greetCtx(greeting) { // this.name을 쓰는 함수\n  return `${greeting}, ${this.name}!`; // this가 누구냐에 따라 결과가 바뀜\n}\nvar ctx = { name: 'park' }; // this로 쓸 객체\ngreetCtx.call(ctx, 'Hello')            // 'Hello, park!'\ngreetCtx.apply(ctx, ['Hi'])            // 'Hi, park!'\nvar boundGreet = greetCtx.bind(ctx); // this를 고정한 새 함수 (바로 실행 안 함)\nboundGreet('Hey')                      // 'Hey, park!'"
          },
          {
            "id": "language-javascript-p04-part-6",
            "title": "bind로 부분 적용[partial application]",
            "content": "var boundHello = greetCtx.bind(ctx, 'Hola');\nboundHello()",
            "displayContent": "// bind로 부분 적용[partial application]\nvar boundHello = greetCtx.bind(ctx, 'Hola'); // this + 첫 인자까지 고정\nboundHello()  // 'Hola, park!'"
          },
          {
            "id": "language-javascript-p04-part-7",
            "title": "IIFE - 즉시 실행 함수[immediately invoked function expression]",
            "content": "var iifeResult = (function (x) { return x * x; })(5);",
            "displayContent": "/* IIFE - 즉시 실행 함수[immediately invoked function expression] */\nvar iifeResult = (function (x) { return x * x; })(5);  // 25"
          },
          {
            "id": "language-javascript-p04-part-8",
            "title": "클로저[closure] - 상태 은닉[encapsulation]",
            "content": "function makeCounter(start) {\n  var count = start ?? 0;\n  return {\n    increment() { return ++count; },\n    decrement() { return --count; },\n    get value()  { return count; },\n  };\n}\nvar counterA = makeCounter(10);\ncounterA.increment()\ncounterA.increment()\ncounterA.value",
            "displayContent": "/* 클로저[closure] - 상태 은닉[encapsulation] */\nfunction makeCounter(start) { // 호출마다 독립된 count를 만듦\n  var count = start ?? 0; // 바깥에서 직접 접근 불가\n  return { // count를 기억하는 메서드 묶음 반환\n    increment() { return ++count; }, // 1 올리고 새 값 반환\n    decrement() { return --count; }, // 1 내리고 새 값 반환\n    get value()  { return count; }, // 읽기만 가능\n  };\n}\nvar counterA = makeCounter(10); // count = 10에서 시작\ncounterA.increment()  // 11\ncounterA.increment()  // 12\ncounterA.value        // 12"
          },
          {
            "id": "language-javascript-p04-part-9",
            "title": "커링[currying]",
            "content": "var add = a => b => a + b;\nadd(3)(4)\n\nvar add5 = add(5);\nadd5(10)\nadd5(20)\n\nvar base = 4;\nvar sum3 = a => b => c => a + b + c + base;\nsum3(1)(2)(3)",
            "displayContent": "/* 커링[currying] */\nvar add = a => b => a + b; // a를 받아 'b를 받는 함수'를 반환\nadd(3)(4)    // 7\n\nvar add5 = add(5); // a=5를 기억한 함수\nadd5(10)     // 15\nadd5(20)     // 25\n\nvar base = 4; // 바깥 변수\nvar sum3 = a => b => c => a + b + c + base; // 앞의 인자와 바깥 변수까지 모두 기억\nsum3(1)(2)(3)  // 10"
          },
          {
            "id": "language-javascript-p04-part-11",
            "title": "재귀[recursion]",
            "content": "function factorial(n) {\n  return n <= 1 ? 1 : n * factorial(n - 1);\n}\nfactorial(5)\n\nfunction fibonacci(n) {\n  if (n <= 1) return n;\n  return fibonacci(n - 1) + fibonacci(n - 2);\n}\nfibonacci(7)",
            "displayContent": "/* 재귀[recursion] */\nfunction factorial(n) { // n! = n × (n-1)!\n  return n <= 1 ? 1 : n * factorial(n - 1); // 1 이하면 멈춤 (종료 조건)\n}\nfactorial(5)  // 120\n\nfunction fibonacci(n) { // 앞의 두 수의 합\n  if (n <= 1) return n; // 종료 조건\n  return fibonacci(n - 1) + fibonacci(n - 2); // 자기 자신을 두 번 호출\n}\nfibonacci(7)  // 13"
          },
          {
            "id": "language-javascript-p04-part-12",
            "title": "제너레이터[generator]",
            "content": "function* rangeGen(start, end, step = 1) {\n  for (var i = start; i <= end; i += step) yield i;\n}\nvar genIter = rangeGen(1, 5);\ngenIter.next()\ngenIter.next()\n\n[...rangeGen(1, 5)]\n[...rangeGen(0, 10, 2)]",
            "displayContent": "/* 제너레이터[generator] */\nfunction* rangeGen(start, end, step = 1) { // function* = 멈췄다 이어 실행하는 함수\n  for (var i = start; i <= end; i += step) yield i; // yield에서 값을 내주고 일시정지\n}\nvar genIter = rangeGen(1, 5); // 실행 전 이터레이터만 생성\ngenIter.next()  // { value:1, done:false }\ngenIter.next()  // { value:2, done:false }\n\n[...rangeGen(1, 5)]        // [1, 2, 3, 4, 5]\n[...rangeGen(0, 10, 2)]    // [0, 2, 4, 6, 8, 10]"
          },
          {
            "id": "language-javascript-p04-part-13",
            "title": "yield* 위임[delegation]",
            "content": "function* innerGen() { yield 'a'; yield 'b'; }\nfunction* outerGen() {\n  yield 1;\n  yield* innerGen();\n  yield 2;\n}\n[...outerGen()]",
            "displayContent": "/* yield* 위임[delegation] */\nfunction* innerGen() { yield 'a'; yield 'b'; } // 'a', 'b'를 차례로\nfunction* outerGen() { // 바깥 제너레이터\n  yield 1; // 먼저 1\n  yield* innerGen();  // 다른 제너레이터에 위임[delegate]\n  yield 2; // 위임이 끝난 뒤 2\n}\n[...outerGen()]  // [1, 'a', 'b', 2]"
          },
          {
            "id": "language-javascript-p04-part-14",
            "title": "팩토리 함수 패턴[factory function pattern]",
            "content": "function createUser(name, role) {\n  return {\n    name,\n    role,\n    toString() { return `${this.role}:${this.name}`; },\n  };\n}\nvar adminUser = createUser('kim', 'admin');\nadminUser.toString()",
            "displayContent": "/* 팩토리 함수 패턴[factory function pattern] */\nfunction createUser(name, role) { // new 없이 객체를 만드는 함수\n  return { // 새 객체 반환\n    name, // name: name 축약\n    role, // role: role 축약\n    toString() { return `${this.role}:${this.name}`; }, // 문자열 변환 메서드\n  };\n}\nvar adminUser = createUser('kim', 'admin'); // 일반 함수처럼 호출\nadminUser.toString()  // 'admin:kim'"
          },
          {
            "id": "language-javascript-p04-part-15",
            "title": "프로토타입 메서드[prototype method] 추가",
            "content": "function Animal(name, sound) {\n  this.name = name;\n  this.sound = sound;\n}\nAnimal.prototype.speak = function () {\n  return `${this.name} says ${this.sound}`;\n};\nvar dogA = new Animal('Rex', 'Woof');\ndogA.speak()\ndogA instanceof Animal",
            "displayContent": "/* 프로토타입 메서드[prototype method] 추가 */\nfunction Animal(name, sound) { // new로 호출할 생성자 함수\n  this.name = name; // 새 객체에 name\n  this.sound = sound; // 새 객체에 sound\n}\nAnimal.prototype.speak = function () { // 모든 인스턴스가 공유하는 메서드\n  return `${this.name} says ${this.sound}`; // this = 호출한 인스턴스\n};\nvar dogA = new Animal('Rex', 'Woof'); // new → 빈 객체 생성 + this 연결\ndogA.speak()  // 'Rex says Woof'\ndogA instanceof Animal  // true"
          },
          {
            "id": "language-javascript-p04-part-16",
            "title": "메서드 안의 this[method vs arrow]",
            "content": "var methodObj = {\n  value: 10,\n  getMethod() { return this.value; },\n  getArrow: () => methodObj.value,\n};\nmethodObj.getMethod()\nmethodObj.getArrow()",
            "displayContent": "// 메서드 안의 this[method vs arrow]\nvar methodObj = { // 두 방식의 메서드 비교\n  value: 10, // 읽을 값\n  getMethod() { return this.value; }, // 단축 메서드: this = 점 앞의 객체\n  getArrow: () => methodObj.value, // 화살표엔 자기 this가 없어 객체 이름으로 접근\n};\nmethodObj.getMethod()  // 10\nmethodObj.getArrow()   // 10"
          }
        ]
      },
      {
        "id": "language-javascript-p05",
        "title": "문자열",
        "fileName": "P05.문자열.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P05.문자열.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p05-part-1",
            "title": "기본 접근[basic access]",
            "content": "var str1 = 'Hello, World!';\nstr1.length\nstr1[0]\nstr1.at(0)\nstr1.at(-1)\nstr1.charAt(7)\nstr1.charCodeAt(0)",
            "displayContent": "/* 기본 접근[basic access] */\nvar str1 = 'Hello, World!'; // 13글자 문자열\nstr1.length        // 13\nstr1[0]            // 'H'\nstr1.at(0)         // 'H'\nstr1.at(-1)        // '!'  (음수 인덱스[negative index])\nstr1.charAt(7)     // 'W'\nstr1.charCodeAt(0) // 72"
          },
          {
            "id": "language-javascript-p05-part-2",
            "title": "대소문자 변환[case conversion]",
            "content": "'hello'.toUpperCase()\n'WORLD'.toLowerCase()",
            "displayContent": "/* 대소문자 변환[case conversion] */\n'hello'.toUpperCase()  // 'HELLO'\n'WORLD'.toLowerCase()  // 'world'"
          },
          {
            "id": "language-javascript-p05-part-3",
            "title": "검색[search]",
            "content": "str1.indexOf('o')\nstr1.lastIndexOf('o')\nstr1.indexOf('xyz')\nstr1.includes('World')\nstr1.startsWith('Hello')\nstr1.endsWith('!')\nstr1.search(/[A-Z]/)",
            "displayContent": "/* 검색[search] */\nstr1.indexOf('o')         // 4  (첫 번째 위치)\nstr1.lastIndexOf('o')     // 8  (마지막 위치)\nstr1.indexOf('xyz')       // -1 (없으면 -1)\nstr1.includes('World')    // true\nstr1.startsWith('Hello')  // true\nstr1.endsWith('!')        // true\nstr1.search(/[A-Z]/)      // 0  (정규식[regex], 첫 번째 매치 인덱스)"
          },
          {
            "id": "language-javascript-p05-part-4",
            "title": "추출[extraction]",
            "content": "'Mozilla'.substring(2, 5)\n'Mozilla'.slice(2, 5)\n'Mozilla'.slice(-5)\n'Mozilla'.slice(-5, -2)",
            "displayContent": "/* 추출[extraction] */\n'Mozilla'.substring(2, 5)  // 'zil' (startIndex, endIndex)\n'Mozilla'.slice(2, 5)      // 'zil'\n'Mozilla'.slice(-5)        // 'zilla' (음수 인덱스[negative index])\n'Mozilla'.slice(-5, -2)    // 'zil'"
          },
          {
            "id": "language-javascript-p05-part-5",
            "title": "분리[split]",
            "content": "'a,b,c'.split(',')\n'a,b,c'.split(',', 2)\n'hello'.split('')",
            "displayContent": "/* 분리[split] */\n'a,b,c'.split(',')       // ['a', 'b', 'c']\n'a,b,c'.split(',', 2)    // ['a', 'b'] (limit)\n'hello'.split('')         // ['h', 'e', 'l', 'l', 'o']"
          },
          {
            "id": "language-javascript-p05-part-6",
            "title": "반복[repeat] / 패딩[padding] / 공백 제거[trim]",
            "content": "'ab'.repeat(3)\n'5'.padStart(4, '0')\n'5'.padEnd(4, '0')\n'  trim me  '.trim()\n'  trim me  '.trimStart()\n'  trim me  '.trimEnd()",
            "displayContent": "/* 반복[repeat] / 패딩[padding] / 공백 제거[trim] */\n'ab'.repeat(3)              // 'ababab'\n'5'.padStart(4, '0')        // '0005'\n'5'.padEnd(4, '0')          // '5000'\n'  trim me  '.trim()        // 'trim me'\n'  trim me  '.trimStart()   // 'trim me  '\n'  trim me  '.trimEnd()     // '  trim me'"
          },
          {
            "id": "language-javascript-p05-part-7",
            "title": "치환[replace]",
            "content": "'aabbcc'.replace('b', 'X')\n'aabbcc'.replaceAll('b', 'X')\n'aabbcc'.replace(/b/g, 'X')",
            "displayContent": "/* 치환[replace] */\n'aabbcc'.replace('b', 'X')      // 'aaXbcc' (첫 번째만)\n'aabbcc'.replaceAll('b', 'X')   // 'aaXXcc' (전체)\n'aabbcc'.replace(/b/g, 'X')     // 'aaXXcc' (정규식[regex] 플래그 g)"
          },
          {
            "id": "language-javascript-p05-part-9",
            "title": "정규식 매치[regex match]",
            "content": "var str2 = 'cat bat sat';\nstr2.match(/[bcs]at/g)\nstr2.replace(/[bcs]at/g, 'hat')",
            "displayContent": "/* 정규식 매치[regex match] */\nvar str2 = 'cat bat sat'; // [bcs]at = b·c·s 중 하나 + at\nstr2.match(/[bcs]at/g)           // ['cat', 'bat', 'sat']\nstr2.replace(/[bcs]at/g, 'hat')  // 'hat hat hat'"
          },
          {
            "id": "language-javascript-p05-part-19",
            "title": "g 플래그와 test 함정[lastIndex]",
            "content": "var reGlobal = /cat/g;\nreGlobal.test('cat')\nreGlobal.test('cat')\n\nvar reOnce = /cat/;\nreOnce.test('cat')\nreOnce.test('cat')",
            "displayContent": "// g 플래그와 test 함정[lastIndex]\nvar reGlobal = /cat/g; // g가 있으면 다음 검색 위치를 기억함\nreGlobal.test('cat')  // true\nreGlobal.test('cat')  // false (lastIndex 3부터 찾아서 실패)\n\nvar reOnce = /cat/; // 있는지만 볼 때는 g를 빼면 해결\nreOnce.test('cat')  // true\nreOnce.test('cat')  // true"
          },
          {
            "id": "language-javascript-p05-part-11",
            "title": "연결[concatenation]",
            "content": "'Hello'.concat(', ', 'World', '!')",
            "displayContent": "/* 연결[concatenation] */\n'Hello'.concat(', ', 'World', '!')  // 'Hello, World!'"
          },
          {
            "id": "language-javascript-p05-part-12",
            "title": "템플릿 리터럴[template literal]",
            "content": "var tplName = 'kim';\nvar tplScore = 95;\n`이름: ${tplName}, 점수: ${tplScore}점`\n`${tplScore >= 90 ? '우수' : '보통'}`",
            "displayContent": "/* 템플릿 리터럴[template literal] */\nvar tplName = 'kim'; // 삽입할 값\nvar tplScore = 95; // 식도 넣을 수 있음\n`이름: ${tplName}, 점수: ${tplScore}점`  // '이름: kim, 점수: 95점'\n`${tplScore >= 90 ? '우수' : '보통'}`   // '우수'"
          },
          {
            "id": "language-javascript-p05-part-13",
            "title": "멀티라인[multiline]",
            "content": "var multiLine = `첫 번째 줄\n두 번째 줄`;\nmultiLine",
            "displayContent": "// 멀티라인[multiline]\nvar multiLine = `첫 번째 줄\n두 번째 줄`;\nmultiLine  // '첫 번째 줄\\n두 번째 줄'"
          },
          {
            "id": "language-javascript-p05-part-14",
            "title": "String.raw - 이스케이프 비처리[raw string]",
            "content": "String.raw`C:\\Users\\name`\nString.raw`\\n \\t \\r`",
            "displayContent": "/* String.raw - 이스케이프 비처리[raw string] */\nString.raw`C:\\Users\\name`     // 'C:\\\\Users\\\\name'\nString.raw`\\n \\t \\r`          // '\\\\n \\\\t \\\\r'"
          },
          {
            "id": "language-javascript-p05-part-15",
            "title": "문자 코드[character code] 변환",
            "content": "String.fromCharCode(65, 66, 67)\n'A'.charCodeAt(0)",
            "displayContent": "/* 문자 코드[character code] 변환 */\nString.fromCharCode(65, 66, 67)  // 'ABC'\n'A'.charCodeAt(0)                // 65"
          },
          {
            "id": "language-javascript-p05-part-16",
            "title": "이터러블[iterable] - 스프레드[spread] / for...of",
            "content": "[...'ABC']\nfor (var ch of 'hi') { console.log(ch); }",
            "displayContent": "/* 이터러블[iterable] - 스프레드[spread] / for...of */\n[...'ABC']  // ['A', 'B', 'C']\nfor (var ch of 'hi') { console.log(ch); }\n// h\n// i"
          },
          {
            "id": "language-javascript-p05-part-17",
            "title": "숫자→문자열 변환[number-to-string conversion]",
            "content": "(255).toString(16)\n(255).toString(2)\n(3.14159).toFixed(2)",
            "displayContent": "/* 숫자→문자열 변환[number-to-string conversion] */\n(255).toString(16)   // 'ff'  (16진수[hexadecimal])\n(255).toString(2)    // '11111111' (2진수[binary])\n(3.14159).toFixed(2) // '3.14'"
          },
          {
            "id": "language-javascript-p05-part-18",
            "title": "문자열→숫자 변환[Number / parseInt]",
            "content": "Number('42')\nNumber('')\nNumber('12px')\nparseInt('12px', 10)\nNumber.isNaN(Number('abc'))\n(1234567).toLocaleString('ko-KR')",
            "displayContent": "// 문자열→숫자 변환[Number / parseInt]\nNumber('42')         // 42\nNumber('')           // 0 (빈 입력이 0이 되는 함정)\nNumber('12px')       // NaN (숫자가 아닌 글자가 섞이면 실패)\nparseInt('12px', 10) // 12 (앞의 숫자만, 10 = 10진수)\nNumber.isNaN(Number('abc'))  // true (NaN === NaN은 false라 전용 함수로 확인)\n(1234567).toLocaleString('ko-KR')  // '1,234,567'"
          }
        ]
      },
      {
        "id": "language-javascript-p06",
        "title": "클래스",
        "fileName": "P06.클래스.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P06.클래스.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p06-part-1",
            "title": "기본 클래스[basic class] 정의",
            "content": "class Vehicle {\n  static count = 0;\n  #fuel;\n\n  constructor(type, fuel) {\n    this.type = type;\n    this.#fuel = fuel;\n    Vehicle.count++;\n  }\n\n  getFuel() { return this.#fuel; }\n  static getCount() { return Vehicle.count; }\n}",
            "displayContent": "/* 기본 클래스[basic class] 정의 */\nclass Vehicle { // 클래스 선언\n  static count = 0;          // 정적 속성[static field] (인스턴스 공유 안됨)\n  #fuel;                     // 프라이빗 필드[private field] (클래스 외부 접근 불가)\n\n  constructor(type, fuel) { // new 할 때 실행\n    this.type = type; // 공개 필드\n    this.#fuel = fuel; // # 필드는 클래스 안에서만\n    Vehicle.count++; // 만들 때마다 클래스 공통 카운트 +1\n  }\n\n  getFuel() { return this.#fuel; }   // 프라이빗 접근자[private accessor]\n  static getCount() { return Vehicle.count; }   // 정적 메서드[static method]\n}"
          },
          {
            "id": "language-javascript-p06-part-2",
            "title": "기본 클래스[basic class] 사용",
            "content": "var car1 = new Vehicle('car', 'gasoline');\nvar car2 = new Vehicle('bike', 'none');\ncar1.getFuel()\nVehicle.count\nVehicle.getCount()",
            "displayContent": "/* 기본 클래스[basic class] 사용 */\nvar car1 = new Vehicle('car', 'gasoline'); // count 1\nvar car2 = new Vehicle('bike', 'none'); // count 2\ncar1.getFuel()          // 'gasoline'\nVehicle.count           // 2 (정적 속성은 클래스에서 접근)\nVehicle.getCount()      // 2"
          },
          {
            "id": "language-javascript-p06-part-3",
            "title": "Getter / Setter - 접근자 프로퍼티[accessor property]",
            "content": "class Circle {\n  constructor(radius) {\n    this.radius = radius;\n  }\n  get area()      { return Math.PI * this.radius ** 2; }\n  set diameter(d) { this.radius = d / 2; }\n}\n\nvar circle1 = new Circle(5);\ncircle1.area.toFixed(2)\ncircle1.diameter = 20;\ncircle1.radius",
            "displayContent": "/* Getter / Setter - 접근자 프로퍼티[accessor property] */\nclass Circle { // 반지름 기반 원\n  constructor(radius) { // 반지름을 받음\n    this.radius = radius; // 저장\n  }\n  get area()      { return Math.PI * this.radius ** 2; } // 읽을 때마다 넓이 계산\n  set diameter(d) { this.radius = d / 2; } // 지름을 대입하면 반지름으로 저장\n}\n\nvar circle1 = new Circle(5); // 반지름 5\ncircle1.area.toFixed(2)   // '78.54' (호출 아님, 속성처럼 읽음)\ncircle1.diameter = 20;    // setter 실행\ncircle1.radius            // 10"
          },
          {
            "id": "language-javascript-p06-part-4",
            "title": "상속[inheritance] - 부모 클래스",
            "content": "class Animal {\n  constructor(name) {\n    this.name = name;\n  }\n  speak() { return `${this.name} makes a noise.`; }\n}",
            "displayContent": "/* 상속[inheritance] - 부모 클래스 */\nclass Animal { // 부모 클래스\n  constructor(name) { // new Animal(name)\n    this.name = name; // 인스턴스 필드\n  }\n  speak() { return `${this.name} makes a noise.`; } // 메서드는 prototype에 있어 인스턴스끼리 공유\n}"
          },
          {
            "id": "language-javascript-p06-part-5",
            "title": "상속[inheritance] - extends / super / override",
            "content": "class Dog extends Animal {\n  constructor(name, breed) {\n    super(name);\n    this.breed = breed;\n  }\n  speak() {\n    return `${this.name} barks.`;\n  }\n  parentSpeak() {\n    return super.speak();\n  }\n}",
            "displayContent": "/* 상속[inheritance] - extends / super / override */\nclass Dog extends Animal { // Animal의 필드·메서드를 물려받음\n  constructor(name, breed) { // 자식 생성자\n    super(name);          // 부모[parent] constructor 호출 필수 (this 사용 전)\n    this.breed = breed; // 자식만의 필드\n  }\n  speak() {               // 오버라이드[override]\n    return `${this.name} barks.`; // 부모 speak 대신 실행\n  }\n  parentSpeak() { // 부모 버전을 부르는 메서드\n    return super.speak(); // 부모 메서드[parent method] 호출\n  }\n}"
          },
          {
            "id": "language-javascript-p06-part-6",
            "title": "상속[inheritance] - 인스턴스 확인",
            "content": "var dog1 = new Dog('Rex', 'Labrador');\ndog1.speak()\ndog1.parentSpeak()\ndog1 instanceof Dog\ndog1 instanceof Animal",
            "displayContent": "/* 상속[inheritance] - 인스턴스 확인 */\nvar dog1 = new Dog('Rex', 'Labrador'); // Dog 생성자 → super로 Animal 생성자\ndog1.speak()             // 'Rex barks.' (오버라이드 적용)\ndog1.parentSpeak()       // 'Rex makes a noise.'\ndog1 instanceof Dog      // true\ndog1 instanceof Animal   // true (부모 타입으로도 판정)"
          },
          {
            "id": "language-javascript-p06-part-8",
            "title": "클래스 표현식[class expression]",
            "content": "var Rectangle = class {\n  constructor(w, h) {\n    this.w = w;\n    this.h = h;\n  }\n  get area() { return this.w * this.h; }\n};\nnew Rectangle(4, 5).area",
            "displayContent": "/* 클래스 표현식[class expression] */\nvar Rectangle = class { // 이름 없는 클래스를 변수에 담음\n  constructor(w, h) { // 가로·세로\n    this.w = w; // 가로\n    this.h = h; // 세로\n  }\n  get area() { return this.w * this.h; } // 읽을 때 계산\n};\nnew Rectangle(4, 5).area  // 20"
          },
          {
            "id": "language-javascript-p06-part-11",
            "title": "내장 클래스 상속[built-in class inheritance]",
            "content": "class TypedArray extends Array {\n  sum() { return this.reduce((acc, n) => acc + n, 0); }\n  avg() { return this.sum() / this.length; }\n}\n\nvar nums = new TypedArray(10, 20, 30);\nnums.sum()\nnums.map(n => n * 2)",
            "displayContent": "/* 내장 클래스 상속[built-in class inheritance] */\nclass TypedArray extends Array { // 배열 기능 + 내 메서드\n  sum() { return this.reduce((acc, n) => acc + n, 0); } // this = 배열 자신\n  avg() { return this.sum() / this.length; } // 내 메서드끼리 호출\n}\n\nvar nums = new TypedArray(10, 20, 30); // 인자들이 요소가 됨\nnums.sum()           // 60\nnums.map(n => n * 2) // TypedArray [20, 40, 60] (반환도 TypedArray)"
          },
          {
            "id": "language-javascript-p06-part-12",
            "title": "instanceof / constructor 확인[inspection]",
            "content": "dog1.constructor === Dog\ndog1.constructor.name\nObject.getPrototypeOf(dog1) === Dog.prototype",
            "displayContent": "/* instanceof / constructor 확인[inspection] */\ndog1.constructor === Dog                        // true\ndog1.constructor.name                           // 'Dog'\nObject.getPrototypeOf(dog1) === Dog.prototype   // true"
          }
        ]
      },
      {
        "id": "language-javascript-p07",
        "title": "비동기",
        "fileName": "P07.비동기.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P07.비동기.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p07-part-1",
            "title": "Promise 기본 생성[basic construction]",
            "content": "var pBasic = new Promise((resolve, reject) => {\n  setTimeout(() => resolve('완료'), 100);\n});\npBasic.then(v => console.log(v));",
            "displayContent": "/* Promise 기본 생성[basic construction] */\nvar pBasic = new Promise((resolve, reject) => { // 나중에 끝날 작업을 감쌈\n  setTimeout(() => resolve('완료'), 100); // 100ms 뒤 성공 값 '완료'로 이행\n});\npBasic.then(v => console.log(v));   // '완료'"
          },
          {
            "id": "language-javascript-p07-part-2",
            "title": "Promise.resolve / reject 단축[shorthand]",
            "content": "Promise.resolve(42).then(v => console.log(v));\nPromise.reject(new Error('실패')).catch(e => console.error(e.message));",
            "displayContent": "/* Promise.resolve / reject 단축[shorthand] */\nPromise.resolve(42).then(v => console.log(v));                          // 42\nPromise.reject(new Error('실패')).catch(e => console.error(e.message)); // '실패'"
          },
          {
            "id": "language-javascript-p07-part-3",
            "title": "then / catch / finally 체인[chain]",
            "content": "Promise.resolve(1)\n  .then(v => v + 1)\n  .then(v => { if (v > 1) throw new Error('too big'); return v; })\n  .catch(e => { console.error(e.message); return 0; })\n  .finally(() => console.log('정리 완료'));",
            "displayContent": "/* then / catch / finally 체인[chain] */\nPromise.resolve(1) // 바로 1로 이행된 Promise\n  .then(v => v + 1)           // 2\n  .then(v => { if (v > 1) throw new Error('too big'); return v; }) // 2 > 1 → throw → 아래 catch로 건너뜀\n  .catch(e => { console.error(e.message); return 0; })  // 'too big' → 0\n  .finally(() => console.log('정리 완료'));              // 항상 실행[always runs]"
          },
          {
            "id": "language-javascript-p07-part-4",
            "title": "Promise.all - 전체 성공 대기[wait for all] (병렬[parallel])",
            "content": "Promise.all([\n  Promise.resolve(1),\n  Promise.resolve(2),\n  new Promise(r => setTimeout(() => r(3), 50)),\n]).then(values => console.log(values));",
            "displayContent": "/* Promise.all - 전체 성공 대기[wait for all] (병렬[parallel]) */\nPromise.all([ // 모두 이행되면 결과 배열 (순서 유지)\n  Promise.resolve(1), // 즉시 1\n  Promise.resolve(2), // 즉시 2\n  new Promise(r => setTimeout(() => r(3), 50)), // 50ms 뒤 3 → 이것까지 기다림\n]).then(values => console.log(values));\n// [1, 2, 3]"
          },
          {
            "id": "language-javascript-p07-part-5",
            "title": "하나라도 reject → 즉시 거부[short-circuit rejection]",
            "content": "Promise.all([\n  Promise.resolve('ok'),\n  Promise.reject(new Error('fail')),\n]).catch(e => console.error(e.message));",
            "displayContent": "// 하나라도 reject → 즉시 거부[short-circuit rejection]\nPromise.all([ // 하나라도 실패하면 전체 실패\n  Promise.resolve('ok'), // 성공\n  Promise.reject(new Error('fail')), // 실패 → 즉시 catch로\n]).catch(e => console.error(e.message));  // 'fail'"
          },
          {
            "id": "language-javascript-p07-part-6",
            "title": "Promise.allSettled - 전부 완료 후 결과 수집[settle all]",
            "content": "Promise.allSettled([\n  Promise.resolve(1),\n  Promise.reject(new Error('oops')),\n]).then(results => console.log(results));",
            "displayContent": "/* Promise.allSettled - 전부 완료 후 결과 수집[settle all] */\nPromise.allSettled([ // 실패해도 끝까지 기다림\n  Promise.resolve(1), // fulfilled\n  Promise.reject(new Error('oops')), // rejected\n]).then(results => console.log(results));\n// [\n//   { status:'fulfilled', value: 1 },\n//   { status:'rejected',  reason: Error: oops },\n// ]"
          },
          {
            "id": "language-javascript-p07-part-7",
            "title": "Promise.any - 가장 먼저 이행[first fulfilled]",
            "content": "Promise.any([\n  Promise.reject('a'),\n  new Promise(r => setTimeout(() => r('b'), 100)),\n  new Promise(r => setTimeout(() => r('c'), 50)),\n]).then(v => console.log(v));",
            "displayContent": "/* Promise.any - 가장 먼저 이행[first fulfilled] */\nPromise.any([ // 처음 성공한 값 하나\n  Promise.reject('a'), // 실패는 무시\n  new Promise(r => setTimeout(() => r('b'), 100)), // 100ms 뒤 성공\n  new Promise(r => setTimeout(() => r('c'), 50)), // 50ms → 가장 먼저 성공\n]).then(v => console.log(v));  // 'c'"
          },
          {
            "id": "language-javascript-p07-part-8",
            "title": "전부 reject → AggregateError",
            "content": "Promise.any([Promise.reject('x'), Promise.reject('y')])\n  .catch(e => console.log(e.constructor.name));",
            "displayContent": "// 전부 reject → AggregateError\nPromise.any([Promise.reject('x'), Promise.reject('y')]) // 성공이 하나도 없음\n  .catch(e => console.log(e.constructor.name));  // 'AggregateError'"
          },
          {
            "id": "language-javascript-p07-part-9",
            "title": "Promise.race - 가장 먼저 정산[first settled] (resolve or reject)",
            "content": "Promise.race([\n  new Promise(r => setTimeout(() => r('slow'), 200)),\n  new Promise(r => setTimeout(() => r('fast'), 50)),\n]).then(v => console.log(v));",
            "displayContent": "/* Promise.race - 가장 먼저 정산[first settled] (resolve or reject) */\nPromise.race([ // 성공·실패 상관없이 가장 먼저 끝난 것\n  new Promise(r => setTimeout(() => r('slow'), 200)), // 200ms\n  new Promise(r => setTimeout(() => r('fast'), 50)), // 50ms → 승자\n]).then(v => console.log(v));  // 'fast'"
          },
          {
            "id": "language-javascript-p07-part-10",
            "title": "async / await 기본",
            "content": "async function fetchData(id) {\n  var data = await Promise.resolve({ id, name: 'kim' });\n  return data;\n}\nfetchData(1).then(d => console.log(d));",
            "displayContent": "/* async / await 기본 */\nasync function fetchData(id) { // async → 항상 Promise 반환\n  var data = await Promise.resolve({ id, name: 'kim' });  // 비동기 대기[async await]\n  return data; // Promise로 감싸져 반환\n}\nfetchData(1).then(d => console.log(d));  // { id:1, name:'kim' }"
          },
          {
            "id": "language-javascript-p07-part-11",
            "title": "async / await - try/catch 에러 처리[error handling]",
            "content": "async function safeFetch(url) {\n  try {\n    var res = await Promise.reject(new Error('네트워크 오류'));\n    return res;\n  } catch (err) {\n    console.error('에러:', err.message);\n    return null;\n  } finally {\n    console.log('요청 종료');\n  }\n}\nsafeFetch('/api/data');",
            "displayContent": "/* async / await - try/catch 에러 처리[error handling] */\nasync function safeFetch(url) { // 실패해도 null로 끝나는 함수\n  try { // await 실패를 잡는 영역\n    var res = await Promise.reject(new Error('네트워크 오류')); // reject → 예외로 throw됨\n    return res; // 실행 안 됨\n  } catch (err) { // reject 이유가 err로\n    console.error('에러:', err.message);  // '에러: 네트워크 오류'\n    return null; // 실패 시 대체값\n  } finally { // 성공·실패 모두\n    console.log('요청 종료');  // 항상 실행[always runs]\n  }\n}\nsafeFetch('/api/data'); // 호출 → 에러 로그 후 종료 로그"
          },
          {
            "id": "language-javascript-p07-part-12",
            "title": "순차 실행[sequential execution]",
            "content": "async function sequential() {\n  var a = await Promise.resolve(1);\n  var b = await Promise.resolve(2);\n  var c = await Promise.resolve(3);\n  return a + b + c;\n}\nsequential().then(v => console.log(v));",
            "displayContent": "/* 순차 실행[sequential execution] */\nasync function sequential() { // 한 줄씩 기다림 → 총 시간 = 합\n  var a = await Promise.resolve(1); // 1이 될 때까지 대기\n  var b = await Promise.resolve(2);  // a 완료 후 실행[after a resolves]\n  var c = await Promise.resolve(3);  // b 완료 후 실행[after b resolves]\n  return a + b + c; // 6\n}\nsequential().then(v => console.log(v));  // 6"
          },
          {
            "id": "language-javascript-p07-part-13",
            "title": "병렬 실행[parallel execution] - Promise.all + await",
            "content": "async function parallel() {\n  var [a, b, c] = await Promise.all([\n    Promise.resolve(10),\n    Promise.resolve(20),\n    Promise.resolve(30),\n  ]);\n  return a + b + c;\n}\nparallel().then(v => console.log(v));",
            "displayContent": "/* 병렬 실행[parallel execution] - Promise.all + await */\nasync function parallel() { // 동시에 시작 → 총 시간 = 가장 느린 것\n  var [a, b, c] = await Promise.all([ // 결과 배열을 바로 구조분해\n    Promise.resolve(10), // a\n    Promise.resolve(20), // b\n    Promise.resolve(30), // c\n  ]);\n  return a + b + c; // 60\n}\nparallel().then(v => console.log(v));  // 60"
          },
          {
            "id": "language-javascript-p07-part-14",
            "title": "비동기 이터레이터[async iterator] (for await...of)",
            "content": "async function* asyncCounter(start, end) {\n  for (var i = start; i <= end; i++) {\n    await new Promise(r => setTimeout(r, 10));\n    yield i;\n  }\n}\n\nasync function runCounter() {\n  for await (var num of asyncCounter(1, 3)) {\n    console.log(num);\n  }\n}\nrunCounter();",
            "displayContent": "/* 비동기 이터레이터[async iterator] (for await...of) */\nasync function* asyncCounter(start, end) { // await와 yield를 함께 쓰는 제너레이터\n  for (var i = start; i <= end; i++) { // start부터 end까지\n    await new Promise(r => setTimeout(r, 10));  // 딜레이[delay] 10ms\n    yield i; // 값을 하나 내줌\n  }\n}\n\nasync function runCounter() { // 소비하는 쪽\n  for await (var num of asyncCounter(1, 3)) { // 값이 준비될 때마다 하나씩\n    console.log(num); // 1, 2, 3\n  }\n}\nrunCounter();\n// 1\n// 2\n// 3"
          },
          {
            "id": "language-javascript-p07-part-15",
            "title": "에러를 값으로 처리하는 패턴[error-as-value pattern]",
            "content": "async function safeAll() {\n  var results = await Promise.all([\n    Promise.resolve('ok').catch(e => e),\n    Promise.reject(new Error('fail')).catch(e => e),\n  ]);\n  console.log(results);\n}\nsafeAll();",
            "displayContent": "/* 에러를 값으로 처리하는 패턴[error-as-value pattern] */\nasync function safeAll() { // 하나 실패해도 전체를 받기\n  var results = await Promise.all([ // 모두 이행으로 바뀌었으니 성공\n    Promise.resolve('ok').catch(e => e), // 성공은 그대로 'ok'\n    Promise.reject(new Error('fail')).catch(e => e), // 실패를 에러 객체 값으로 바꿈\n  ]);\n  console.log(results); // 에러도 배열 요소로 들어옴\n}\nsafeAll();\n// ['ok', Error: fail]"
          }
        ]
      },
      {
        "id": "language-javascript-p08",
        "title": "컬렉션 심볼",
        "fileName": "P08.컬렉션-심볼.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P08.컬렉션-심볼.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p08-part-1",
            "title": "Map - 키-값[key-value] 저장[storage] (키 타입[key type] 제한 없음)",
            "content": "var mapA = new Map();\nmapA.set('name', 'kim');\nmapA.set(42, 'forty-two');\nmapA.set({ id: 1 }, 'objKey');\nmapA.get('name')\nmapA.get(42)\nmapA.has('name')\nmapA.size\nmapA.delete('name');\nmapA.size",
            "displayContent": "/* Map - 키-값[key-value] 저장[storage] (키 타입[key type] 제한 없음) */\nvar mapA = new Map(); // 빈 Map\nmapA.set('name', 'kim'); // 문자열 키\nmapA.set(42, 'forty-two'); // 숫자 키도 그대로 (객체는 문자열로 바뀜)\nmapA.set({ id: 1 }, 'objKey');  // 객체도 키[key] 가능\nmapA.get('name')    // 'kim'\nmapA.get(42)        // 'forty-two'\nmapA.has('name')    // true\nmapA.size           // 3\nmapA.delete('name'); // 키 삭제 → true\nmapA.size           // 2"
          },
          {
            "id": "language-javascript-p08-part-2",
            "title": "Map 생성 - 배열[array]로 초기화[initialize]",
            "content": "var mapB = new Map([['a', 1], ['b', 2], ['c', 3]]);\nmapB.get('b')",
            "displayContent": "/* Map 생성 - 배열[array]로 초기화[initialize] */\nvar mapB = new Map([['a', 1], ['b', 2], ['c', 3]]); // [키, 값] 쌍 배열로 초기화\nmapB.get('b')   // 2"
          },
          {
            "id": "language-javascript-p08-part-3",
            "title": "Map 순회[iteration]",
            "content": "for (var [k, v] of mapB) {\n  console.log(k, v);\n}\n\n[...mapB.keys()]\n[...mapB.values()]\n[...mapB.entries()]\n\nmapB.forEach((v, k) => console.log(k, v));",
            "displayContent": "/* Map 순회[iteration] */\nfor (var [k, v] of mapB) { // 넣은 순서대로 [키, 값]\n  console.log(k, v); // a 1 → b 2 → c 3\n}\n// a 1\n// b 2\n// c 3\n\n[...mapB.keys()]    // ['a', 'b', 'c']\n[...mapB.values()]  // [1, 2, 3]\n[...mapB.entries()] // [['a',1], ['b',2], ['c',3]]\n\nmapB.forEach((v, k) => console.log(k, v));\n// a 1 / b 2 / c 3"
          },
          {
            "id": "language-javascript-p08-part-4",
            "title": "Map ↔ Object 변환[conversion]",
            "content": "var mapFromObj = new Map(Object.entries({ x: 10, y: 20 }));\n\nObject.fromEntries(mapFromObj)",
            "displayContent": "/* Map ↔ Object 변환[conversion] */\nvar mapFromObj = new Map(Object.entries({ x: 10, y: 20 })); // 객체 → [키, 값] 쌍 → Map\n// Map { 'x' => 10, 'y' => 20 }\n\nObject.fromEntries(mapFromObj)\n// { x: 10, y: 20 }"
          },
          {
            "id": "language-javascript-p08-part-5",
            "title": "WeakMap - 약한 참조[weak reference] (GC 대상[GC-eligible], 열거 불가[non-enumerable])",
            "content": "var weakMapA = new WeakMap();\nvar wmKey = {};\nweakMapA.set(wmKey, 'private-data');\nweakMapA.get(wmKey)\nweakMapA.has(wmKey)",
            "displayContent": "/* WeakMap - 약한 참조[weak reference] (GC 대상[GC-eligible], 열거 불가[non-enumerable]) */\nvar weakMapA = new WeakMap(); // 키는 객체만 가능\nvar wmKey = {}; // 키로 쓸 객체\nweakMapA.set(wmKey, 'private-data'); // 객체에 숨은 데이터를 붙임\nweakMapA.get(wmKey)   // 'private-data'\nweakMapA.has(wmKey)   // true\n// wmKey = null; → GC 수거[garbage collection] 시 WeakMap에서도 자동 제거"
          },
          {
            "id": "language-javascript-p08-part-6",
            "title": "Set - 중복 없는 값 컬렉션[unique value collection]",
            "content": "var setA = new Set([1, 2, 3, 2, 1]);\nsetA.size\nsetA.has(2)\nsetA.add(4);\nsetA.delete(1);\n[...setA]",
            "displayContent": "/* Set - 중복 없는 값 컬렉션[unique value collection] */\nvar setA = new Set([1, 2, 3, 2, 1]);  // 중복 자동 제거[automatic deduplication]\nsetA.size    // 3\nsetA.has(2)  // true\nsetA.add(4); // 추가 → {1, 2, 3, 4}\nsetA.delete(1); // 삭제 → {2, 3, 4}\n[...setA]    // [2, 3, 4]"
          },
          {
            "id": "language-javascript-p08-part-7",
            "title": "Set 활용 - 배열 중복 제거[array deduplication]",
            "content": "var dupArr = [1, 2, 2, 3, 3, 3, 4];\nvar uniqArr = [...new Set(dupArr)];",
            "displayContent": "/* Set 활용 - 배열 중복 제거[array deduplication] */\nvar dupArr = [1, 2, 2, 3, 3, 3, 4]; // 중복 있는 배열\nvar uniqArr = [...new Set(dupArr)];  // [1, 2, 3, 4]"
          },
          {
            "id": "language-javascript-p08-part-8",
            "title": "Set 순회[iteration]",
            "content": "var setB = new Set(['X', 'Y', 'Z']);\nfor (var item of setB) { console.log(item); }",
            "displayContent": "/* Set 순회[iteration] */\nvar setB = new Set(['X', 'Y', 'Z']); // 넣은 순서대로 순회\nfor (var item of setB) { console.log(item); }\n// X / Y / Z"
          },
          {
            "id": "language-javascript-p08-part-9",
            "title": "Set 집합 연산[set operation]",
            "content": "var setX = new Set([1, 2, 3, 4]);\nvar setY = new Set([3, 4, 5, 6]);\n\nvar union        = new Set([...setX, ...setY]);\nvar intersection = new Set([...setX].filter(v =>  setY.has(v)));\nvar difference   = new Set([...setX].filter(v => !setY.has(v)));\n\n[...union]\n[...intersection]\n[...difference]",
            "displayContent": "/* Set 집합 연산[set operation] */\nvar setX = new Set([1, 2, 3, 4]); // X\nvar setY = new Set([3, 4, 5, 6]); // Y, 겹치는 값 3·4\n\nvar union        = new Set([...setX, ...setY]);                          // 합집합[union]: {1,2,3,4,5,6}\nvar intersection = new Set([...setX].filter(v =>  setY.has(v)));         // 교집합[intersection]: {3,4}\nvar difference   = new Set([...setX].filter(v => !setY.has(v)));         // 차집합[difference]: {1,2}\n\n[...union]        // [1, 2, 3, 4, 5, 6]\n[...intersection] // [3, 4]\n[...difference]   // [1, 2]"
          },
          {
            "id": "language-javascript-p08-part-11",
            "title": "Symbol - 고유 식별자[unique identifier]",
            "content": "var symA = Symbol('description');\nvar symB = Symbol('description');\nsymA === symB\nsymA.toString()\nsymA.description\ntypeof symA",
            "displayContent": "/* Symbol - 고유 식별자[unique identifier] */\nvar symA = Symbol('description'); // 설명이 같아도\nvar symB = Symbol('description'); // 다른 값\nsymA === symB            // false (항상 고유[always unique])\nsymA.toString()          // 'Symbol(description)'\nsymA.description         // 'description'\ntypeof symA              // 'symbol'"
          },
          {
            "id": "language-javascript-p08-part-12",
            "title": "Symbol을 객체 키[object key]로 사용",
            "content": "var symId = Symbol('id');\nvar symRole = Symbol('role');\nvar symObj = {\n  [symId]: 42,\n  [symRole]: 'admin',\n  name: 'kim',\n};\nsymObj[symId]\nsymObj[symRole]\nObject.keys(symObj)\nObject.getOwnPropertySymbols(symObj)",
            "displayContent": "/* Symbol을 객체 키[object key]로 사용 */\nvar symId = Symbol('id'); // 충돌 없는 키\nvar symRole = Symbol('role'); // 또 하나의 고유 키\nvar symObj = { // 심볼 키 + 일반 키\n  [symId]: 42, // [] 안에 심볼 변수\n  [symRole]: 'admin', // 숨은 키\n  name: 'kim', // 일반 문자열 키\n};\nsymObj[symId]           // 42\nsymObj[symRole]         // 'admin'\nObject.keys(symObj)     // ['name']  (Symbol은 열거[enumeration] 안됨)\nObject.getOwnPropertySymbols(symObj)  // [Symbol(id), Symbol(role)]"
          }
        ]
      },
      {
        "id": "language-javascript-p09",
        "title": "정규식",
        "fileName": "P09.정규식.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P09.정규식.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p09-part-1",
            "title": "생성[creation] - 리터럴[literal] vs 생성자[constructor]",
            "content": "var reLiteral = /hello/gi;\nvar reConstructor = new RegExp('hello', 'gi');\n\nreLiteral.test('Hello World')\nreConstructor.test('HELLO')",
            "displayContent": "/* 생성[creation] - 리터럴[literal] vs 생성자[constructor] */\nvar reLiteral = /hello/gi;                    // 리터럴[literal] 표기 (컴파일 타임)\nvar reConstructor = new RegExp('hello', 'gi'); // 생성자[constructor] (런타임, 동적 패턴)\n\nreLiteral.test('Hello World')   // true\nreConstructor.test('HELLO')     // true"
          },
          {
            "id": "language-javascript-p09-part-2",
            "title": "플래그[flag] (g / i / m / s)",
            "content": "'aBcDeF'.match(/[a-z]/g)\n'aBcDeF'.match(/[a-z]/gi)\n\n'line1\\nline2'.match(/^\\w+/m)\n'line1\\nline2'.match(/^\\w+/gm)\n\n'hello\\nworld'.match(/hello.world/s)",
            "displayContent": "// 플래그[flag] (g / i / m / s)\n\n'aBcDeF'.match(/[a-z]/g)   // ['a', 'c', 'e']       (g: 전체)\n'aBcDeF'.match(/[a-z]/gi)  // ['a', 'B', 'c', 'D', 'e', 'F'] (i: 대소문자 무시)\n\n'line1\\nline2'.match(/^\\w+/m)    // ['line1'] (m 없으면 첫 줄만)\n'line1\\nline2'.match(/^\\w+/gm)   // ['line1', 'line2'] (m: 각 줄의 ^)\n\n'hello\\nworld'.match(/hello.world/s)  // ['hello\\nworld'] (s: . 이 \\n 매치)"
          },
          {
            "id": "language-javascript-p09-part-7",
            "title": "탐욕적[greedy] vs 게으른[lazy] 수량자",
            "content": "'<a><b><c>'.match(/<.+>/)\n'<a><b><c>'.match(/<.+?>/)\n'<a><b><c>'.match(/<.*?>/)",
            "displayContent": "/* 탐욕적[greedy] vs 게으른[lazy] 수량자 */\n'<a><b><c>'.match(/<.+>/)    // ['<a><b><c>'] (greedy: 최대한 매치)\n'<a><b><c>'.match(/<.+?>/)   // ['<a>']       (lazy: 최소한 매치, ? 추가)\n'<a><b><c>'.match(/<.*?>/)   // ['<a>']       (lazy)"
          },
          {
            "id": "language-javascript-p09-part-10",
            "title": "역참조[backreference]",
            "content": "'aabbcc'.match(/(.)\\1/)\n'abab'.match(/(ab)\\1/)",
            "displayContent": "/* 역참조[backreference] */\n'aabbcc'.match(/(.)\\1/)   // ['aa', 'a']  (\\1 = 첫 번째 캡처 그룹 재참조)\n'abab'.match(/(ab)\\1/)    // ['abab', 'ab']"
          },
          {
            "id": "language-javascript-p09-part-12",
            "title": "정규식 메서드[regex methods]",
            "content": "var re1 = /\\d+/g;\nvar str1 = 'abc 123 def 456';\n\nre1.test('abc 123')\nstr1.search(/\\d+/)\nstr1.match(/\\d+/g)\nstr1.replace(/\\d+/g, 'N')",
            "displayContent": "/* 정규식 메서드[regex methods] */\nvar re1 = /\\d+/g; // 숫자 1개 이상, g = 전체 검색\nvar str1 = 'abc 123 def 456'; // 숫자 묶음 2개\n\nre1.test('abc 123')         // true  (패턴 존재 여부[existence])\nstr1.search(/\\d+/)          // 4     (첫 번째 매치 인덱스[index], 없으면 -1)\nstr1.match(/\\d+/g)          // ['123', '456']\nstr1.replace(/\\d+/g, 'N')   // 'abc N def N'"
          },
          {
            "id": "language-javascript-p09-part-13",
            "title": "matchAll - 모든 캡처 그룹 포함 이터레이터[iterator] 반환",
            "content": "var re2 = /(\\d+)/g;\n[...str1.matchAll(re2)].map(m => m[1])\n\n'one1two2three'.split(/\\d/)",
            "displayContent": "// matchAll - 모든 캡처 그룹 포함 이터레이터[iterator] 반환\nvar re2 = /(\\d+)/g; // () = 캡처 그룹 → m[1]\n[...str1.matchAll(re2)].map(m => m[1])  // ['123', '456']\n\n// split\n'one1two2three'.split(/\\d/)  // ['one', 'two', 'three']"
          },
          {
            "id": "language-javascript-p09-part-14",
            "title": "replace + 캡처 그룹 참조",
            "content": "'2024-03-18'.replace(/(\\d{4})-(\\d{2})-(\\d{2})/, '$3/$2/$1')\n'2024-03-18'.replace(/(?<y>\\d{4})-(?<m>\\d{2})-(?<d>\\d{2})/, '$<d>/$<m>/$<y>')\n\n'hello'.replace(/(\\w+)/, '[$&]')",
            "displayContent": "/* replace + 캡처 그룹 참조 */\n// $1 $2... = 캡처 그룹[capture group] 번호 참조\n// $<name>  = 네임드 그룹[named group] 참조\n// $&       = 매치 전체[entire match]\n// $`       = 매치 이전[before match]\n// $'       = 매치 이후[after match]\n\n'2024-03-18'.replace(/(\\d{4})-(\\d{2})-(\\d{2})/, '$3/$2/$1')  // '18/03/2024'\n'2024-03-18'.replace(/(?<y>\\d{4})-(?<m>\\d{2})-(?<d>\\d{2})/, '$<d>/$<m>/$<y>') // '18/03/2024'\n\n'hello'.replace(/(\\w+)/, '[$&]')  // '[hello]' ($&: 전체 매치)"
          },
          {
            "id": "language-javascript-p09-part-17",
            "title": "날짜[date] YYYY-MM-DD",
            "content": "var dateRe = /^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$/;\ndateRe.test('2024-03-18')\ndateRe.test('2024-13-01')",
            "displayContent": "// 날짜[date] YYYY-MM-DD\nvar dateRe = /^\\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\\d|3[01])$/; // 연 4자리 - 월 01~12 - 일 01~31\ndateRe.test('2024-03-18')  // true\ndateRe.test('2024-13-01')  // false"
          },
          {
            "id": "language-javascript-p09-part-18",
            "title": "URL 프로토콜 추출",
            "content": "'https://example.com'.match(/^(https?):\\/\\//)",
            "displayContent": "// URL 프로토콜 추출\n'https://example.com'.match(/^(https?):\\/\\//)\n// ['https://', 'https']"
          },
          {
            "id": "language-javascript-p09-part-19",
            "title": "단어 경계[word boundary]로 정확히 매치",
            "content": "function hasWord(str, word) {\n  return new RegExp(`\\\\b${word}\\\\b`, 'i').test(str);\n}\nhasWord('Thanks for everything', 'thanks')\nhasWord('Thanksgiving is coming', 'thanks')",
            "displayContent": "// 단어 경계[word boundary]로 정확히 매치\nfunction hasWord(str, word) { // 단어 단위로만 포함 여부\n  return new RegExp(`\\\\b${word}\\\\b`, 'i').test(str); // 문자열로 만들 땐 \\\\b, i = 대소문자 무시\n}\nhasWord('Thanks for everything', 'thanks')     // true\nhasWord('Thanksgiving is coming', 'thanks')    // false"
          }
        ]
      },
      {
        "id": "language-javascript-p10-proxy-reflect",
        "title": "Proxy Reflect",
        "fileName": "P10.Proxy-Reflect.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P10.Proxy-Reflect.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p10-proxy-reflect-part-2",
            "title": "기본 트랩[get / set trap]",
            "content": "const user = new Proxy({ age: 30 }, {\n  get(target, prop, receiver) {\n    return prop in target ? Reflect.get(target, prop, receiver) : \"없음\";\n  },\n  set(target, prop, value, receiver) {\n    if (prop === \"age\" && value <= 0) {\n      throw new RangeError(\"age는 양수\");\n    }\n    return Reflect.set(target, prop, value, receiver);\n  },\n});",
            "displayContent": "// 기본 트랩[get / set trap]\nconst user = new Proxy({ age: 30 }, { // 객체 접근을 가로채는 대리 객체\n  get(target, prop, receiver) { // user.age 읽을 때 호출\n    return prop in target ? Reflect.get(target, prop, receiver) : \"없음\"; // Reflect로 원래 동작을 그대로 수행\n  },\n  set(target, prop, value, receiver) { // user.age = 값 할 때 호출\n    if (prop === \"age\" && value <= 0) { // 잘못된 값 검사\n      throw new RangeError(\"age는 양수\"); // 저장하지 않고 에러\n    }\n    return Reflect.set(target, prop, value, receiver); // set 트랩은 성공 여부를 true/false로 반환\n  },\n});"
          },
          {
            "id": "language-javascript-p10-proxy-reflect-part-14",
            "title": "읽기 전용 객체[read-only]",
            "content": "function readOnly(obj) {\n  return new Proxy(obj, {\n    set(target, prop) {\n      throw new Error(`읽기 전용[read-only]: '${prop}' 수정 불가`);\n    },\n    deleteProperty(target, prop) {\n      throw new Error(`읽기 전용[read-only]: '${prop}' 삭제 불가`);\n    }\n  });\n}\nvar frozenConfig = readOnly({ host: 'localhost', port: 3000 });\nfrozenConfig.host",
            "displayContent": "// 읽기 전용 객체[read-only]\nfunction readOnly(obj) { // 원본을 감싼 읽기 전용 버전\n  return new Proxy(obj, { // 쓰기 동작만 가로챔\n    set(target, prop) { // 대입 시도 → 막음\n      throw new Error(`읽기 전용[read-only]: '${prop}' 수정 불가`); // 에러로 거부\n    },\n    deleteProperty(target, prop) { // delete 시도 → 막음\n      throw new Error(`읽기 전용[read-only]: '${prop}' 삭제 불가`); // 에러로 거부\n    }\n  });\n}\nvar frozenConfig = readOnly({ host: 'localhost', port: 3000 }); // 읽기는 그대로 가능\nfrozenConfig.host        // 'localhost'\n// frozenConfig.host = 'x'; // ❌ Error 발생"
          },
          {
            "id": "language-javascript-p10-proxy-reflect-part-16",
            "title": "값 변경 감지[observable]",
            "content": "function observable(obj, onChange) {\n  return new Proxy(obj, {\n    set(target, prop, value, receiver) {\n      var oldValue = target[prop];\n      var result = Reflect.set(target, prop, value, receiver);\n      if (oldValue !== value) onChange(prop, oldValue, value);\n      return result;\n    }\n  });\n}\nvar state = observable({ count: 0 }, (prop, oldVal, newVal) => {\n  console.log(`${prop}: ${oldVal} → ${newVal}`);\n});\nstate.count = 1;\nstate.count = 5;",
            "displayContent": "// 값 변경 감지[observable]\nfunction observable(obj, onChange) { // 값이 바뀌면 알려 주는 객체\n  return new Proxy(obj, { // set만 가로챔\n    set(target, prop, value, receiver) { // 대입될 때마다\n      var oldValue = target[prop]; // 바꾸기 전 값 보관\n      var result = Reflect.set(target, prop, value, receiver); // 실제 저장은 기본 동작으로\n      if (oldValue !== value) onChange(prop, oldValue, value);  // 변경 알림[notify change]\n      return result; // 성공 여부 반환\n    }\n  });\n}\nvar state = observable({ count: 0 }, (prop, oldVal, newVal) => { // 바뀔 때 실행할 콜백 등록\n  console.log(`${prop}: ${oldVal} → ${newVal}`); // 변경 내용 출력\n});\nstate.count = 1;   // 'count: 0 → 1'\nstate.count = 5;   // 'count: 1 → 5'"
          },
          {
            "id": "language-javascript-p10-proxy-reflect-part-17",
            "title": "기본 동작 수행[Reflect]",
            "content": "var refObj = { x: 1 };\n\nReflect.get(refObj, 'x')\nReflect.set(refObj, 'y', 2)\nReflect.has(refObj, 'x')\nReflect.deleteProperty(refObj, 'x')\nReflect.ownKeys(refObj)",
            "displayContent": "// 기본 동작 수행[Reflect] — 트랩 안에서 원래 동작을 그대로 부를 때\n\nvar refObj = { x: 1 }; // 연산자 대신 함수로 다룰 대상\n\nReflect.get(refObj, 'x')             // 1     (refObj.x 와 동일)\nReflect.set(refObj, 'y', 2)          // true  (refObj.y = 2 와 동일)\nReflect.has(refObj, 'x')             // true  ('x' in refObj 와 동일)\nReflect.deleteProperty(refObj, 'x')  // true  (delete refObj.x 와 동일)\nReflect.ownKeys(refObj)              // ['y']"
          }
        ]
      },
      {
        "id": "language-javascript-p11",
        "title": "모듈 브라우저API",
        "fileName": "P11.모듈-브라우저API.yaml",
        "sourcePath": "assets/raw/syntax/javascript/P11.모듈-브라우저API.yaml",
        "language": "javascript",
        "parts": [
          {
            "id": "language-javascript-p11-part-1",
            "title": "JSON 변환[JSON.parse]",
            "content": "const text = JSON.stringify({ id: 1 });\nconst data = JSON.parse(text);",
            "displayContent": "// JSON 변환[JSON.parse]\nconst text = JSON.stringify({ id: 1 }); // 결과: {\"id\":1}\nconst data = JSON.parse(text); // 잘못된 문자열이면 예외. 필요하면 try/catch"
          },
          {
            "id": "language-javascript-p11-part-2",
            "title": "요소 선택[querySelector]",
            "content": "const button = document.querySelector(\"#save\");\nconst items = document.querySelectorAll(\".item\");\nbutton.classList.add(\"active\");",
            "displayContent": "// 요소 선택[querySelector]\nconst button = document.querySelector(\"#save\"); // 첫 요소 하나. 없으면 null\nconst items = document.querySelectorAll(\".item\"); // NodeList 반환. forEach 가능\nbutton.classList.add(\"active\"); // class 추가 → CSS .active 적용"
          },
          {
            "id": "language-javascript-p11-part-3",
            "title": "이벤트 등록[addEventListener]",
            "content": "button.addEventListener(\"click\", (event) => {\n  event.preventDefault();\n  console.log(event.target);\n});",
            "displayContent": "// 이벤트 등록[addEventListener]\nbutton.addEventListener(\"click\", (event) => { // 클릭될 때마다 콜백 실행\n  event.preventDefault(); // 링크 이동, 폼 제출 같은 기본 동작 막기\n  console.log(event.target); // 실제로 클릭된 요소\n});"
          },
          {
            "id": "language-javascript-p11-part-11",
            "title": "이벤트 위임[event delegation]",
            "content": "const list = document.querySelector(\"#todo-list\");\nlist.addEventListener(\"click\", (event) => {\n  const item = event.target.closest(\"[data-id]\");\n  if (!item) return;\n  console.log(item.dataset.id);\n});",
            "displayContent": "// 이벤트 위임[event delegation] — 나중에 추가된 항목도 부모 하나로 처리\nconst list = document.querySelector(\"#todo-list\"); // 항목들의 부모\nlist.addEventListener(\"click\", (event) => { // 자식 클릭이 부모까지 올라옴\n  const item = event.target.closest(\"[data-id]\"); // 클릭한 곳에서 가장 가까운 항목\n  if (!item) return; // 항목 바깥을 누른 경우\n  console.log(item.dataset.id); // data-id 값, 항상 문자열\n});"
          },
          {
            "id": "language-javascript-p11-part-4",
            "title": "브라우저 저장소[localStorage]",
            "content": "localStorage.setItem(\"theme\", \"dark\");\nconst theme = localStorage.getItem(\"theme\");\nlocalStorage.removeItem(\"theme\");",
            "displayContent": "// 브라우저 저장소[localStorage]\nlocalStorage.setItem(\"theme\", \"dark\"); // 문자열만 저장. 객체는 JSON.stringify\nconst theme = localStorage.getItem(\"theme\"); // 없으면 null\nlocalStorage.removeItem(\"theme\"); // 키 삭제"
          },
          {
            "id": "language-javascript-p11-part-12",
            "title": "조회 요청[fetch GET / res.ok]",
            "content": "async function getUser(id) {\n  const res = await fetch(`/api/users/${id}`);\n  if (!res.ok) {\n    throw new Error(`HTTP ${res.status}`);\n  }\n  return res.json();\n}",
            "displayContent": "// 조회 요청[fetch GET / res.ok]\nasync function getUser(id) { // 사용자 한 명 조회\n  const res = await fetch(`/api/users/${id}`); // 응답 헤더가 오면 이행\n  if (!res.ok) { // 404·500도 예외가 아니라서 직접 확인해야 함\n    throw new Error(`HTTP ${res.status}`); // 호출한 쪽 catch로 넘김\n  }\n  return res.json(); // 본문을 JSON으로 읽은 Promise\n}"
          },
          {
            "id": "language-javascript-p11-part-13",
            "title": "저장 요청[fetch POST]",
            "content": "const res = await fetch(\"/api/users\", {\n  method: \"POST\",\n  headers: { \"Content-Type\": \"application/json\" },\n  credentials: \"include\",\n  body: JSON.stringify({ name: \"kim\" }),\n});",
            "displayContent": "// 저장 요청[fetch POST]\nconst res = await fetch(\"/api/users\", { // 두 번째 인자 = 요청 옵션\n  method: \"POST\", // 생략하면 GET\n  headers: { \"Content-Type\": \"application/json\" }, // 본문 형식을 서버에 알림\n  credentials: \"include\", // 다른 출처에도 쿠키를 함께 보냄\n  body: JSON.stringify({ name: \"kim\" }), // 객체를 그대로 넣으면 \"[object Object]\"가 됨\n});"
          },
          {
            "id": "language-javascript-p11-part-14",
            "title": "쿼리 문자열[URLSearchParams]",
            "content": "const params = new URLSearchParams({ q: \"a&b\", page: \"2\" });\nparams.set(\"size\", \"20\");\nparams.toString();\n\nconst query = new URLSearchParams(\"?tab=info&page=3\");\nquery.get(\"tab\");\nNumber(query.get(\"page\"));",
            "displayContent": "// 쿼리 문자열[URLSearchParams]\nconst params = new URLSearchParams({ q: \"a&b\", page: \"2\" }); // 특수 문자를 알아서 인코딩\nparams.set(\"size\", \"20\"); // 추가하거나 덮어씀\nparams.toString(); // 'q=a%26b&page=2&size=20'\n\nconst query = new URLSearchParams(\"?tab=info&page=3\"); // 브라우저에서는 location.search를 넣음\nquery.get(\"tab\"); // 'info'\nNumber(query.get(\"page\")); // 3"
          },
          {
            "id": "language-javascript-p11-part-15",
            "title": "폼·파일 전송[FormData]",
            "content": "const form = document.querySelector(\"#profile-form\");\nform.addEventListener(\"submit\", async (event) => {\n  event.preventDefault();\n  const formData = new FormData(form);\n  console.log(formData.get(\"nickname\"));\n  await fetch(\"/api/profile\", { method: \"POST\", body: formData });\n});",
            "displayContent": "// 폼·파일 전송[FormData]\nconst form = document.querySelector(\"#profile-form\"); // name이 붙은 입력들을 담은 폼\nform.addEventListener(\"submit\", async (event) => { // 버튼 클릭과 Enter 모두 잡힘\n  event.preventDefault(); // 페이지 새로고침 막기\n  const formData = new FormData(form); // name → 값, 파일도 포함\n  console.log(formData.get(\"nickname\")); // name=\"nickname\" 입력값\n  await fetch(\"/api/profile\", { method: \"POST\", body: formData }); // Content-Type은 쓰지 않는다. 브라우저가 boundary까지 붙임\n});"
          },
          {
            "id": "language-javascript-p11-part-5",
            "title": "요청 취소[AbortController]",
            "content": "const controller = new AbortController();\nfetch(\"/api/users\", { signal: controller.signal });\ncontroller.abort();",
            "displayContent": "// 요청 취소[AbortController]\nconst controller = new AbortController(); // 취소 신호 발신기\nfetch(\"/api/users\", { signal: controller.signal }); // signal로 요청과 취소 신호를 연결\ncontroller.abort(); // 진행 중인 fetch가 AbortError로 실패"
          },
          {
            "id": "language-javascript-p11-part-6",
            "title": "깊은 복사[structuredClone]",
            "content": "const original = { user: { name: \"kim\" } };\nconst copy = structuredClone(original);",
            "displayContent": "// 깊은 복사[structuredClone]\nconst original = { user: { name: \"kim\" } }; // 중첩 객체\nconst copy = structuredClone(original); // 중첩 객체까지 복사. 함수는 복사 불가"
          },
          {
            "id": "language-javascript-p11-part-16",
            "title": "날짜[Date / Intl]",
            "content": "const date = new Date(2026, 0, 31);\ndate.getMonth() + 1;\ndate.setDate(date.getDate() + 1);\ndate.toLocaleDateString(\"ko-KR\");\n\nconst format = new Intl.DateTimeFormat(\"ko-KR\", { dateStyle: \"long\" });\nformat.format(date);",
            "displayContent": "// 날짜[Date / Intl]\nconst date = new Date(2026, 0, 31); // 월은 0부터 → 0 = 1월\ndate.getMonth() + 1; // 1\ndate.setDate(date.getDate() + 1); // 하루 뒤. 월이 넘어가면 알아서 2월 1일\ndate.toLocaleDateString(\"ko-KR\"); // '2026. 2. 1.'\n\nconst format = new Intl.DateTimeFormat(\"ko-KR\", { dateStyle: \"long\" }); // 여러 번 쓸 포맷터\nformat.format(date); // '2026년 2월 1일'\n// toISOString()은 UTC라 한국 자정이 전날로 나온다"
          },
          {
            "id": "language-javascript-p11-part-17",
            "title": "타이머와 정리[setTimeout / setInterval]",
            "content": "const timeoutId = setTimeout(() => console.log(\"한 번\"), 1000);\nclearTimeout(timeoutId);\n\nconst intervalId = setInterval(() => console.log(\"반복\"), 1000);\nclearInterval(intervalId);\n\nconst sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));\nawait sleep(300);",
            "displayContent": "// 타이머와 정리[setTimeout / setInterval]\nconst timeoutId = setTimeout(() => console.log(\"한 번\"), 1000); // 1초 뒤 한 번\nclearTimeout(timeoutId); // 실행 전이면 취소\n\nconst intervalId = setInterval(() => console.log(\"반복\"), 1000); // 1초마다. 멈추지 않으면 계속 돈다\nclearInterval(intervalId); // 화면을 떠날 때 반드시 정리\n\nconst sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms)); // await로 기다릴 수 있게 감쌈\nawait sleep(300); // 0.3초 대기"
          },
          {
            "id": "language-javascript-p11-part-7",
            "title": "이름 있는 내보내기[named export]",
            "content": "export const API_URL = \"/api\";\nexport function add(a, b) {\n  return a + b;\n}\nexport class User {\n  constructor(name) {\n    this.name = name;\n  }\n}",
            "displayContent": "// 이름 있는 내보내기[named export]\nexport const API_URL = \"/api\"; // 이름 있는 내보내기. 가져올 때 같은 이름을 {}로\nexport function add(a, b) { // 함수 내보내기\n  return a + b; // 합\n}\nexport class User { // 클래스 내보내기\n  constructor(name) { // 생성자\n    this.name = name; // 필드\n  }\n}"
          },
          {
            "id": "language-javascript-p11-part-8",
            "title": "기본 내보내기[default export]",
            "content": "export default function fetchUser(id) {\n  return { id, name: \"kim\" };\n}",
            "displayContent": "// 기본 내보내기[default export] — 모듈당 하나\nexport default function fetchUser(id) {\n  return { id, name: \"kim\" }; // id: id 축약\n}"
          },
          {
            "id": "language-javascript-p11-part-9",
            "title": "가져오기[import]",
            "content": "import fetchUser from \"./user.js\";\nimport { API_URL, add as sum } from \"./math.js\";\nimport * as math from \"./math.js\";\nconsole.log(API_URL, sum(1, 2), math.add(3, 4));",
            "displayContent": "// 가져오기[import] — 이름·기본·별칭[alias]\nimport fetchUser from \"./user.js\";\nimport { API_URL, add as sum } from \"./math.js\";\nimport * as math from \"./math.js\";\nconsole.log(API_URL, sum(1, 2), math.add(3, 4)); // /api 3 7"
          },
          {
            "id": "language-javascript-p11-part-10",
            "title": "let 콜백 캡처[closure]",
            "content": "const callbacks = [];\nfor (let i = 0; i <= 2; i++) {\n  callbacks[i] = () => i * 2;\n}\nconsole.log(callbacks[0](), callbacks[1](), callbacks[2]());",
            "displayContent": "// let 콜백 캡처[closure] — 반복마다 새 바인딩[binding]\nconst callbacks = [];\nfor (let i = 0; i <= 2; i++) { // let이라 반복마다 i가 따로 생김\n  callbacks[i] = () => i * 2; // 그 회차의 i를 기억 (var면 모두 3)\n}\nconsole.log(callbacks[0](), callbacks[1](), callbacks[2]());\n// 결과: 0 2 4"
          }
        ]
      },
      {
        "id": "language-typescript-p01",
        "title": "기본 패턴",
        "fileName": "P01.기본-패턴.yaml",
        "sourcePath": "assets/raw/syntax/typescript/P01.기본-패턴.yaml",
        "language": "typescript",
        "section": "TypeScript",
        "parts": [
          {
            "id": "language-typescript-p01-part-1",
            "title": "기본 타입[string number boolean]",
            "content": "let name: string = \"kim\";\nlet age: number | null = null;\nlet isLogin: boolean = false;\nconsole.log(name, age, isLogin);",
            "displayContent": "// 기본 타입[string number boolean]\nlet name: string = \"kim\"; // 변수명: 타입 = 값 순서로 읽는다\nlet age: number | null = null; // | 둘 중 하나. null도 허용\nlet isLogin: boolean = false; // true/false만 허용\nconsole.log(name, age, isLogin); // 출력: kim null false"
          },
          {
            "id": "language-typescript-p01-part-2",
            "title": "타입 별칭[type User]",
            "content": "type UserId = number;\ntype UserRole = \"admin\" | \"member\";\n\ntype User = {\n  id: UserId;\n  name: string;\n  role: UserRole;\n  email?: string;\n};\n\nconst user: User = { id: 1, name: \"kim\", role: \"admin\" };\nconsole.log(user.email);",
            "displayContent": "// 타입 별칭[type User]\ntype UserId = number; // 기존 타입에 의미 있는 이름 붙이기\ntype UserRole = \"admin\" | \"member\"; // 문자열 리터럴 유니온. 이 값만 허용\n\ntype User = { // 객체 모양(속성과 타입)을 정의\n  id: UserId; // 위에서 만든 별칭 재사용\n  name: string; // 필수 속성\n  role: UserRole; // \"admin\" 또는 \"member\"만 가능\n  email?: string; // ?는 없어도 되는 속성\n};\n\nconst user: User = { id: 1, name: \"kim\", role: \"admin\" }; // email은 선택이라 생략 가능\nconsole.log(user.email); // 타입은 string | undefined"
          },
          {
            "id": "language-typescript-p01-part-4",
            "title": "배열[User[]]",
            "content": "type User = { id: number; name: string };\n\nconst users: User[] = [\n  { id: 1, name: \"kim\" },\n  { id: 2, name: \"lee\" },\n];\nconst ids: number[] = [1, 2, 3];\nconsole.log(users[0].name, ids);",
            "displayContent": "// 배열[User[]]\ntype User = { id: number; name: string }; // 한 줄로 쓴 객체 타입\n\nconst users: User[] = [ // T[] 요소가 T인 배열\n  { id: 1, name: \"kim\" }, // 각 요소가 User 모양이어야 함\n  { id: 2, name: \"lee\" }, // 속성이 빠지면 컴파일 오류\n];\nconst ids: number[] = [1, 2, 3]; // 숫자 배열\nconsole.log(users[0].name, ids); // users[0]은 User 타입으로 추론 → kim [1, 2, 3]"
          },
          {
            "id": "language-typescript-p01-part-5",
            "title": "유니온[string | number]",
            "content": "type IdOrName = number | string;\nconst ids: IdOrName[] = [1, \"2\", 3];\nconsole.log(ids);",
            "displayContent": "// 유니온[string | number]\ntype IdOrName = number | string; // number 또는 string\nconst ids: IdOrName[] = [1, \"2\", 3]; // 숫자와 문자열이 섞인 배열. 사용 전에 타입을 좁혀야 함\nconsole.log(ids); // [1, \"2\", 3]"
          },
          {
            "id": "language-typescript-p01-part-6",
            "title": "함수 타입[function]",
            "content": "function add(a: number, b: number): number {\n  return a + b;\n}\n\nfunction log(msg: string): void {\n  console.log(msg);\n}\n\nconsole.log(add(2, 3));\nlog(\"ok\");",
            "displayContent": "// 함수 타입[function]\nfunction add(a: number, b: number): number { // 반환 타입은 매개변수 뒤 콜론\n  return a + b; // number 반환\n}\n\nfunction log(msg: string): void { // void 반환값 없음\n  console.log(msg); // 반환 없이 출력만\n}\n\nconsole.log(add(2, 3)); // 5\nlog(\"ok\"); // 숫자를 넘기면 컴파일 오류"
          },
          {
            "id": "language-typescript-p01-part-7",
            "title": "화살표 함수 타입[arrow]",
            "content": "const add: (a: number, b: number) => number = (a, b) => a + b;\nconsole.log(add(2, 3));",
            "displayContent": "// 화살표 함수 타입[arrow]\nconst add: (a: number, b: number) => number = (a, b) => a + b; // 앞은 함수 타입, 뒤는 구현. 인자 타입은 추론됨\nconsole.log(add(2, 3)); // 5"
          },
          {
            "id": "language-typescript-p01-part-8",
            "title": "옵셔널·기본값[optional default]",
            "content": "type SendOptions = { retry?: number };\n\nconst send = (url: string, opts: SendOptions = {}) => {\n  const retry = opts.retry ?? 0;\n  console.log(`send -> ${url} (retry=${retry})`);\n};\n\nsend(\"/ping\");\nsend(\"/ping\", { retry: 3 });",
            "displayContent": "// 옵셔널·기본값[optional default]\ntype SendOptions = { retry?: number }; // retry는 없어도 되는 옵션\n\nconst send = (url: string, opts: SendOptions = {}) => { // opts를 안 넘기면 빈 객체가 기본값\n  const retry = opts.retry ?? 0; // ??는 null/undefined일 때만 기본값. 0은 유지\n  console.log(`send -> ${url} (retry=${retry})`); // 템플릿 문자열로 값 끼워 넣기\n};\n\nsend(\"/ping\"); // retry=0\nsend(\"/ping\", { retry: 3 }); // retry=3"
          },
          {
            "id": "language-typescript-p01-part-9",
            "title": "readonly 필드[readonly]",
            "content": "type User = {\n  readonly id: number;\n  name: string;\n};\n\nconst user: User = { id: 1, name: \"kim\" };\nconsole.log(user.id);",
            "displayContent": "// readonly 필드[readonly]\ntype User = { // 읽기 전용 속성을 가진 타입\n  readonly id: number; // 다시 대입하면 컴파일 오류\n  name: string; // 이건 수정 가능\n};\n\nconst user: User = { id: 1, name: \"kim\" }; // 생성 시에는 id 지정 가능\nconsole.log(user.id); // 읽기는 OK, user.id = 2는 오류"
          },
          {
            "id": "language-typescript-p01-part-10",
            "title": "상태 리터럴[status union]",
            "content": "type Status = \"loading\" | \"success\" | \"error\";\n\nfunction handle(status: Status) {\n  if (status === \"loading\") {\n    console.log(\"wait\");\n  }\n}\n\nhandle(\"loading\");",
            "displayContent": "// 상태 리터럴[status union] — enum 대신 자주 씀\ntype Status = \"loading\" | \"success\" | \"error\";\n\nfunction handle(status: Status) { // 정해진 세 문자열만 받는 함수\n  if (status === \"loading\") { // 오타(\"loding\")는 컴파일 오류로 잡힘\n    console.log(\"wait\"); // 로딩 중 처리\n  }\n}\n\nhandle(\"loading\"); // 허용된 값"
          }
        ]
      },
      {
        "id": "language-typescript-p02",
        "title": "실무 패턴",
        "fileName": "P02.실무-패턴.yaml",
        "sourcePath": "assets/raw/syntax/typescript/P02.실무-패턴.yaml",
        "language": "typescript",
        "section": "TypeScript",
        "parts": [
          {
            "id": "language-typescript-p02-part-1",
            "title": "interface 확장[extends]",
            "content": "interface BaseEntity {\n  id: number;\n  createdAt: string;\n}\n\ninterface Account extends BaseEntity {\n  email: string;\n}\n\nconst acc: Account = {\n  id: 10,\n  createdAt: \"2025-01-01\",\n  email: \"x@y.com\",\n};\nconsole.log(acc.email);",
            "displayContent": "// interface 확장[extends]\ninterface BaseEntity { // 공통 속성 묶음\n  id: number; // 모든 엔티티 공통\n  createdAt: string; // 생성 시각\n}\n\ninterface Account extends BaseEntity { // 상위 속성을 물려받음\n  email: string; // Account에만 추가된 속성\n}\n\nconst acc: Account = { // 상속 속성 + 자기 속성 모두 필요\n  id: 10, // BaseEntity에서 온 속성\n  createdAt: \"2025-01-01\", // BaseEntity에서 온 속성\n  email: \"x@y.com\", // Account 자기 속성\n};\nconsole.log(acc.email); // x@y.com"
          },
          {
            "id": "language-typescript-p02-part-2",
            "title": "교차 타입[&]",
            "content": "type BaseEntity = { id: number; createdAt: string };\ntype Profile = { displayName: string } & BaseEntity;\n\nconst prof: Profile = {\n  id: 11,\n  createdAt: \"2025-02-01\",\n  displayName: \"Kim\",\n};\nconsole.log(prof.displayName);",
            "displayContent": "// 교차 타입[&]\ntype BaseEntity = { id: number; createdAt: string }; // 합칠 공통 타입\ntype Profile = { displayName: string } & BaseEntity; // & 두 타입의 속성을 모두 가짐\n\nconst prof: Profile = { // 양쪽 속성을 모두 채워야 함\n  id: 11, // BaseEntity 쪽\n  createdAt: \"2025-02-01\", // BaseEntity 쪽\n  displayName: \"Kim\", // Profile 쪽\n};\nconsole.log(prof.displayName); // Kim"
          },
          {
            "id": "language-typescript-p02-part-3",
            "title": "제네릭 함수[wrapArray]",
            "content": "function wrapArray<T>(value: T): T[] {\n  return [value];\n}\n\nconst a1 = wrapArray(123);\nconst a2 = wrapArray({ x: 1 });\nconsole.log(a1, a2);",
            "displayContent": "// 제네릭 함수[wrapArray]\nfunction wrapArray<T>(value: T): T[] { // T는 호출할 때 결정되는 타입\n  return [value]; // 받은 값을 배열에 담아 반환\n}\n\nconst a1 = wrapArray(123); // a1의 타입은 number[]로 추론\nconst a2 = wrapArray({ x: 1 }); // T = { x: number } → { x: number }[]\nconsole.log(a1, a2); // [123] [{ x: 1 }]"
          },
          {
            "id": "language-typescript-p02-part-12",
            "title": "제네릭 제약[T extends]",
            "content": "type HasId = { id: number };\n\nfunction findById<T extends HasId>(items: T[], id: number): T | undefined {\n  return items.find((item) => item.id === id);\n}\n\nconst found = findById([{ id: 1, name: \"kim\" }], 1);\nconsole.log(found?.name);",
            "displayContent": "// 제네릭 제약[T extends]\ntype HasId = { id: number }; // 최소한 갖춰야 할 모양\n\nfunction findById<T extends HasId>(items: T[], id: number): T | undefined { // T는 id가 있는 타입만\n  return items.find((item) => item.id === id); // 제약이 있어 item.id를 쓸 수 있음\n}\n\nconst found = findById([{ id: 1, name: \"kim\" }], 1); // T = { id: number; name: string }\nconsole.log(found?.name); // kim"
          },
          {
            "id": "language-typescript-p02-part-4",
            "title": "제네릭 + keyof[getProp]",
            "content": "function getProp<T, K extends keyof T>(obj: T, key: K): T[K] {\n  return obj[key];\n}\n\nconst user = { id: 1, name: \"Lee\", role: \"member\" as const };\nconsole.log(getProp(user, \"name\"));",
            "displayContent": "// 제네릭 + keyof[getProp]\nfunction getProp<T, K extends keyof T>(obj: T, key: K): T[K] { // K는 T의 키만 허용\n  return obj[key]; // 반환 타입 T[K] = 그 키의 값 타입\n}\n\nconst user = { id: 1, name: \"Lee\", role: \"member\" as const }; // string이 아니라 \"member\" 리터럴로 고정\nconsole.log(getProp(user, \"name\")); // Lee — 없는 키 \"age\"는 컴파일 오류"
          },
          {
            "id": "language-typescript-p02-part-5",
            "title": "타입 가드[is string]",
            "content": "function isString(x: unknown): x is string {\n  return typeof x === \"string\";\n}\n\nfunction printLen(x: unknown) {\n  if (isString(x)) {\n    console.log(\"length:\", x.length);\n  } else if (typeof x === \"number\") {\n    console.log(\"double:\", x * 2);\n  }\n}\n\nprintLen(\"abc\");\nprintLen(10);",
            "displayContent": "// 타입 가드[is string]\nfunction isString(x: unknown): x is string { // 타입 가드. true면 이 블록에서 string으로 좁혀짐\n  return typeof x === \"string\"; // 실제 검사는 typeof로\n}\n\nfunction printLen(x: unknown) { // unknown은 확인 전에는 사용할 수 없음\n  if (isString(x)) { // 여기서 x는 string\n    console.log(\"length:\", x.length); // string이라 .length 사용 가능\n  } else if (typeof x === \"number\") { // typeof로도 직접 좁힐 수 있음\n    console.log(\"double:\", x * 2); // 여기서 x는 number\n  }\n}\n\nprintLen(\"abc\"); // length: 3\nprintLen(10); // double: 20"
          },
          {
            "id": "language-typescript-p02-part-11",
            "title": "in으로 좁히기[in narrowing]",
            "content": "type Admin = { name: string; permissions: string[] };\ntype Guest = { name: string; visitedAt: string };\n\nfunction describe(user: Admin | Guest) {\n  if (\"permissions\" in user) {\n    return user.permissions.join(\", \");\n  }\n  return user.visitedAt;\n}",
            "displayContent": "// in으로 좁히기[in narrowing]\ntype Admin = { name: string; permissions: string[] }; // 관리자만 permissions를 가짐\ntype Guest = { name: string; visitedAt: string }; // 손님만 visitedAt을 가짐\n\nfunction describe(user: Admin | Guest) { // 두 모양 중 하나\n  if (\"permissions\" in user) { // 이 속성이 있으면 Admin으로 좁혀짐\n    return user.permissions.join(\", \"); // Admin 전용 속성 사용 가능\n  }\n  return user.visitedAt; // 남은 쪽은 Guest\n}"
          },
          {
            "id": "language-typescript-p02-part-6",
            "title": "판별 유니온[ok]",
            "content": "type ApiOk<T> = { ok: true; data: T };\ntype ApiErr = { ok: false; error: string };\ntype ApiResult<T> = ApiOk<T> | ApiErr;\n\nfunction handleResult<T>(res: ApiResult<T>) {\n  if (res.ok) {\n    console.log(\"data:\", res.data);\n  } else {\n    console.error(\"error:\", res.error);\n  }\n}\n\nhandleResult({ ok: true, data: { id: 1 } });",
            "displayContent": "// 판별 유니온[ok]\ntype ApiOk<T> = { ok: true; data: T }; // 성공: ok가 true 리터럴\ntype ApiErr = { ok: false; error: string }; // 실패: ok가 false 리터럴\ntype ApiResult<T> = ApiOk<T> | ApiErr; // ok 같은 공통 필드로 구분하는 판별 유니온\n\nfunction handleResult<T>(res: ApiResult<T>) { // 성공·실패 둘 다 받는 함수\n  if (res.ok) { // true인 쪽에서만 data에 접근 가능\n    console.log(\"data:\", res.data); // 여기서 res는 ApiOk<T>\n  } else { // ok가 false인 쪽\n    console.error(\"error:\", res.error); // 여기서 res는 ApiErr라 error 접근 가능\n  }\n}\n\nhandleResult({ ok: true, data: { id: 1 } }); // data: { id: 1 } 출력"
          },
          {
            "id": "language-typescript-p02-part-7",
            "title": "as const 리터럴[as const]",
            "content": "const ROLES = [\"admin\", \"member\", \"guest\"] as const;\ntype Role = (typeof ROLES)[number];\n\nfunction createUser(name: string, role: Role) {\n  return { id: Date.now(), name, role };\n}\n\nconsole.log(createUser(\"Park\", \"admin\"));",
            "displayContent": "// as const 리터럴[as const]\nconst ROLES = [\"admin\", \"member\", \"guest\"] as const; // 값이 바뀌지 않는 튜플로 고정\ntype Role = (typeof ROLES)[number]; // 결과: \"admin\" | \"member\" | \"guest\"\n\nfunction createUser(name: string, role: Role) { // role은 세 값 중 하나만\n  return { id: Date.now(), name, role }; // name, role은 { name: name } 축약\n}\n\nconsole.log(createUser(\"Park\", \"admin\")); // \"owner\"를 넘기면 컴파일 오류"
          },
          {
            "id": "language-typescript-p02-part-8",
            "title": "Record / keyof[Record]",
            "content": "type Locale = \"en\" | \"ko\" | \"ja\";\nconst messages: Record<Locale, string> = {\n  en: \"Hello\",\n  ko: \"안녕하세요\",\n  ja: \"こんにちは\",\n};\n\ntype MsgKeys = keyof typeof messages;\nfunction t(key: MsgKeys) {\n  return messages[key];\n}\n\nconsole.log(t(\"ko\"));",
            "displayContent": "// Record / keyof[Record]\ntype Locale = \"en\" | \"ko\" | \"ja\"; // 지원 언어 목록\nconst messages: Record<Locale, string> = { // 모든 Locale 키가 있어야 함. 빠지면 오류\n  en: \"Hello\", // Locale 키마다 값 하나\n  ko: \"안녕하세요\", // ko 키\n  ja: \"こんにちは\", // ja 키\n};\n\ntype MsgKeys = keyof typeof messages; // 값의 타입을 뽑은 뒤 키 유니온으로\nfunction t(key: MsgKeys) { // 있는 키만 받는 번역 함수\n  return messages[key]; // 해당 언어 문자열\n}\n\nconsole.log(t(\"ko\")); // 안녕하세요"
          },
          {
            "id": "language-typescript-p02-part-13",
            "title": "모양을 모르는 객체[Record<string, unknown>]",
            "content": "const payload: Record<string, unknown> = { id: 1, name: \"kim\" };\n\nconst name = payload.name;\nif (typeof name === \"string\") {\n  console.log(name.toUpperCase());\n}",
            "displayContent": "// 모양을 모르는 객체[Record<string, unknown>]\nconst payload: Record<string, unknown> = { id: 1, name: \"kim\" }; // 키는 문자열, 값은 아직 모름\n\nconst name = payload.name; // 타입은 unknown → 바로 쓸 수 없음\nif (typeof name === \"string\") { // 확인하고 나서 사용\n  console.log(name.toUpperCase()); // KIM\n}\n// any로 두면 검사가 꺼져 오타도 통과한다"
          },
          {
            "id": "language-typescript-p02-part-9",
            "title": "typeof로 타입 뽑기[typeof]",
            "content": "const CONFIG = {\n  apiBase: \"/api\",\n  timeoutMs: 3000,\n  features: { metrics: true, beta: false },\n} as const;\n\ntype Config = typeof CONFIG;\ntype FeatureFlags = keyof Config[\"features\"];\n\nfunction isFeatureOn(flag: FeatureFlags) {\n  return CONFIG.features[flag];\n}\n\nconsole.log(isFeatureOn(\"metrics\"));",
            "displayContent": "// typeof로 타입 뽑기[typeof]\nconst CONFIG = { // 설정 값을 먼저 쓰고 타입은 뽑아 쓴다\n  apiBase: \"/api\", // as const → 타입이 \"/api\" 리터럴\n  timeoutMs: 3000, // 타입이 3000 리터럴\n  features: { metrics: true, beta: false }, // 중첩 객체도 읽기 전용\n} as const; // 전체를 읽기 전용 + 리터럴 타입으로 고정\n\ntype Config = typeof CONFIG; // typeof 값에서 타입을 뽑아 정의를 한 곳에 유지\ntype FeatureFlags = keyof Config[\"features\"]; // 결과: \"metrics\" | \"beta\"\n\nfunction isFeatureOn(flag: FeatureFlags) { // \"metrics\" 또는 \"beta\"만\n  return CONFIG.features[flag]; // 해당 플래그 값\n}\n\nconsole.log(isFeatureOn(\"metrics\")); // true"
          }
        ]
      },
      {
        "id": "language-typescript-p03",
        "title": "유틸 API 패턴",
        "fileName": "P03.유틸-API-패턴.yaml",
        "sourcePath": "assets/raw/syntax/typescript/P03.유틸-API-패턴.yaml",
        "language": "typescript",
        "section": "TypeScript",
        "parts": [
          {
            "id": "language-typescript-p03-part-1",
            "title": "Partial - PATCH용[Partial]",
            "content": "type User = {\n  id: number;\n  name: string;\n  email: string;\n};\n\nfunction updateUserPartially(id: number, data: Partial<User>) {\n  console.log(\"PATCH:\", id, data);\n}\n\nupdateUserPartially(1, { name: \"Kim\" });\nupdateUserPartially(1, { email: \"x@y.com\" });",
            "displayContent": "// Partial - PATCH용[Partial]\n// 모든 필드를 optional로 바꿔 \"일부만 수정\"을 허용한다\ntype User = {\n  id: number; // 원본은 모두 필수\n  name: string; // 필수\n  email: string; // 필수\n};\n\nfunction updateUserPartially(id: number, data: Partial<User>) { // Partial<User> → 모든 속성이 ?로 바뀜\n  console.log(\"PATCH:\", id, data); // 받은 일부 필드만 전송\n}\n\nupdateUserPartially(1, { name: \"Kim\" }); // name만 보내도 OK\nupdateUserPartially(1, { email: \"x@y.com\" }); // email만 보내도 OK"
          },
          {
            "id": "language-typescript-p03-part-2",
            "title": "Partial 안 쓸 때[required POST]",
            "content": "type User = {\n  id: number;\n  name: string;\n  email: string;\n};\n\nfunction createUser(u: User) {\n  console.log(\"POST:\", u);\n}\n\ncreateUser({ id: 1, name: \"Kim\", email: \"x@y.com\" });",
            "displayContent": "// Partial 안 쓸 때[required POST]\n// 생성(POST)은 필수 필드를 모두 받는다\ntype User = {\n  id: number; // 필수\n  name: string; // 필수\n  email: string; // 필수\n};\n\nfunction createUser(u: User) { // Partial 없이 원본 타입 그대로\n  console.log(\"POST:\", u); // 전체 객체 전송\n}\n\ncreateUser({ id: 1, name: \"Kim\", email: \"x@y.com\" }); // 하나라도 빠지면 컴파일 오류"
          },
          {
            "id": "language-typescript-p03-part-3",
            "title": "Partial+Pick 조합[PatchUser]",
            "content": "type User = {\n  id: number;\n  name: string;\n  email: string;\n};\n\ntype PatchUser = Partial<Pick<User, \"name\" | \"email\">>;\n\nfunction mergeUser(user: User, patch: PatchUser): User {\n  return { ...user, ...patch };\n}\n\nconst user: User = { id: 1, name: \"Jane\", email: \"j@x.com\" };\nconsole.log(mergeUser(user, { name: \"Jane Park\" }).name);",
            "displayContent": "// Partial+Pick 조합[PatchUser]\n// 수정 가능한 필드만 고르고, 각각 optional로 만든다\ntype User = {\n  id: number; // id는 수정 대상이 아님\n  name: string; // 수정 가능\n  email: string; // 수정 가능\n};\n\ntype PatchUser = Partial<Pick<User, \"name\" | \"email\">>; // 안쪽부터: Pick으로 고르고 → Partial로 모두 선택\n\nfunction mergeUser(user: User, patch: PatchUser): User { // patch에 id를 넣으면 컴파일 오류\n  return { ...user, ...patch }; // 뒤쪽 값이 앞을 덮어쓴 새 객체\n}\n\nconst user: User = { id: 1, name: \"Jane\", email: \"j@x.com\" }; // 원본은 바뀌지 않음\nconsole.log(mergeUser(user, { name: \"Jane Park\" }).name); // Jane Park"
          },
          {
            "id": "language-typescript-p03-part-4",
            "title": "Pick - 화면용 축소[Pick]",
            "content": "type UserDTO = {\n  id: number;\n  name: string;\n  email: string;\n  role: \"admin\" | \"member\";\n};\n\ntype UserVM = Pick<UserDTO, \"id\" | \"name\" | \"role\">;\n\nfunction toUserVM(u: UserDTO): UserVM {\n  return { id: u.id, name: u.name, role: u.role };\n}\n\nconsole.log(toUserVM({ id: 1, name: \"Jane\", email: \"j@x.com\", role: \"member\" }));",
            "displayContent": "// Pick - 화면용 축소[Pick]\ntype UserDTO = { // 서버 응답 타입\n  id: number; // 화면에 필요\n  name: string; // 화면에 필요\n  email: string; // 화면에선 안 씀\n  role: \"admin\" | \"member\"; // 화면에 필요\n};\n\ntype UserVM = Pick<UserDTO, \"id\" | \"name\" | \"role\">; // 필요한 필드만 골라 화면용 타입을 만듦\n\nfunction toUserVM(u: UserDTO): UserVM { // DTO → 화면용 모델 변환\n  return { id: u.id, name: u.name, role: u.role }; // 필요한 필드만 복사\n}\n\nconsole.log(toUserVM({ id: 1, name: \"Jane\", email: \"j@x.com\", role: \"member\" })); // email이 빠진 객체 출력"
          },
          {
            "id": "language-typescript-p03-part-5",
            "title": "Omit - 필드 제외[Omit]",
            "content": "type FullUser = {\n  id: number;\n  name: string;\n  email: string;\n};\n\ntype PublicUser = Omit<FullUser, \"email\">;\n\nconst pub: PublicUser = { id: 1, name: \"Kim\" };\nconsole.log(pub);",
            "displayContent": "// Omit - 필드 제외[Omit]\ntype FullUser = { // 원본 타입\n  id: number; // 남김\n  name: string; // 남김\n  email: string; // Omit으로 뺄 필드\n};\n\ntype PublicUser = Omit<FullUser, \"email\">; // 지정한 필드만 뺌. Pick의 반대\n\nconst pub: PublicUser = { id: 1, name: \"Kim\" }; // email을 넣으면 오류\nconsole.log(pub); // { id: 1, name: \"Kim\" }"
          },
          {
            "id": "language-typescript-p03-part-6",
            "title": "Readonly[Readonly]",
            "content": "type UserCard = { id: number; name: string };\ntype FrozenUser = Readonly<UserCard>;\n\nconst fu: FrozenUser = { id: 1, name: \"Kim\" };\nconsole.log(fu.name);",
            "displayContent": "// Readonly[Readonly]\ntype UserCard = { id: number; name: string }; // 원본 타입\ntype FrozenUser = Readonly<UserCard>; // 모든 속성을 읽기 전용으로. 얕게만 적용\n\nconst fu: FrozenUser = { id: 1, name: \"Kim\" }; // 생성은 OK\nconsole.log(fu.name); // 읽기 OK, fu.name = \"x\"는 오류"
          },
          {
            "id": "language-typescript-p03-part-7",
            "title": "API 응답 껍데기[ApiEnvelope]",
            "content": "type ApiEnvelope<T> = {\n  status: number;\n  data: T;\n  meta?: { requestId: string };\n};\n\ntype UserDTO = { id: number; name: string };\n\nconst detail: ApiEnvelope<UserDTO> = {\n  status: 200,\n  data: { id: 1, name: \"AA\" },\n};\nconsole.log(detail.data.name);",
            "displayContent": "// API 응답 껍데기[ApiEnvelope]\ntype ApiEnvelope<T> = { // 공통 응답 껍데기. data 타입만 바꿔 재사용\n  status: number; // HTTP 상태 코드\n  data: T; // T 자리에 실제 데이터 타입이 들어감\n  meta?: { requestId: string }; // 선택적 부가 정보\n};\n\ntype UserDTO = { id: number; name: string }; // data에 넣을 타입\n\nconst detail: ApiEnvelope<UserDTO> = { // T = UserDTO\n  status: 200, // 성공\n  data: { id: 1, name: \"AA\" }, // UserDTO 모양\n};\nconsole.log(detail.data.name); // AA"
          },
          {
            "id": "language-typescript-p03-part-8",
            "title": "목록 응답[ListResponse]",
            "content": "type ApiEnvelope<T> = { status: number; data: T };\ntype ListResponse<T> = ApiEnvelope<{ items: T[]; total: number }>;\ntype UserDTO = { id: number; name: string };\n\nconst list: ListResponse<UserDTO> = {\n  status: 200,\n  data: { items: [{ id: 1, name: \"AA\" }], total: 1 },\n};\nconsole.log(list.data.total);",
            "displayContent": "// 목록 응답[ListResponse]\ntype ApiEnvelope<T> = { status: number; data: T }; // 공통 껍데기\ntype ListResponse<T> = ApiEnvelope<{ items: T[]; total: number }>; // 제네릭 안에 제네릭을 넣어 목록 응답 표현\ntype UserDTO = { id: number; name: string }; // 목록 요소 타입\n\nconst list: ListResponse<UserDTO> = { // data = { items: UserDTO[]; total: number }\n  status: 200, // 성공\n  data: { items: [{ id: 1, name: \"AA\" }], total: 1 }, // items 배열 + 전체 개수\n};\nconsole.log(list.data.total); // 1"
          },
          {
            "id": "language-typescript-p03-part-10",
            "title": "React Props 명시[Props]",
            "content": "type ButtonProps = {\n  label: string;\n  onClick: () => void;\n  disabled?: boolean;\n};\n\nfunction Button({ label, onClick, disabled = false }: ButtonProps) {\n  console.log(label, disabled);\n  onClick();\n}\n\nButton({ label: \"Save\", onClick: () => console.log(\"click\") });",
            "displayContent": "// React Props 명시[Props]\n// FC<Props> 대신 props 타입을 직접 적는 패턴\ntype ButtonProps = {\n  label: string; // 버튼 글자\n  onClick: () => void; // 인자 없고 반환 없는 함수\n  disabled?: boolean; // 선택\n};\n\nfunction Button({ label, onClick, disabled = false }: ButtonProps) { // 매개변수에서 바로 구조분해 + 기본값\n  console.log(label, disabled); // Save false\n  onClick(); // 받은 함수 실행\n}\n\nButton({ label: \"Save\", onClick: () => console.log(\"click\") }); // disabled 생략 → false"
          },
          {
            "id": "language-typescript-p03-part-11",
            "title": "React 이벤트 타입[ChangeEvent]",
            "content": "import type { ChangeEvent, KeyboardEvent } from \"react\";\n\nconst handleChange = (event: ChangeEvent<HTMLInputElement>) => {\n  console.log(event.target.value);\n};\nconst handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {\n  if (event.key === \"Enter\") console.log(\"submit\");\n};",
            "displayContent": "// React 이벤트 타입[ChangeEvent]\nimport type { ChangeEvent, KeyboardEvent } from \"react\";\n\nconst handleChange = (event: ChangeEvent<HTMLInputElement>) => { // <> 안에 이벤트가 난 요소 타입\n  console.log(event.target.value); // 입력값, 항상 string\n};\nconst handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => { // 키 입력 이벤트\n  if (event.key === \"Enter\") console.log(\"submit\"); // 누른 키 이름으로 비교\n};"
          }
        ]
      },
      {
        "id": "language-typescript-p04",
        "title": "타입 심화",
        "fileName": "P04.타입-심화.yaml",
        "sourcePath": "assets/raw/syntax/typescript/P04.타입-심화.yaml",
        "language": "typescript",
        "section": "TypeScript",
        "parts": [
          {
            "id": "language-typescript-p04-part-1",
            "title": "도달 불가 검사[never]",
            "content": "function assertNever(value: never): never {\n  throw new Error(String(value));\n}",
            "displayContent": "// 도달 불가 검사[never]\nfunction assertNever(value: never): never { // 모든 case를 처리했는지 컴파일 때 확인. 빠지면 오류\n  throw new Error(String(value)); // 실행 중 도달하면 에러 (원래는 오면 안 되는 곳)\n}"
          },
          {
            "id": "language-typescript-p04-part-9",
            "title": "catch의 err는 unknown[instanceof Error]",
            "content": "function toMessage(err: unknown): string {\n  return err instanceof Error ? err.message : String(err);\n}\n\ntry {\n  JSON.parse(\"{\");\n} catch (err) {\n  console.error(toMessage(err));\n}",
            "displayContent": "// catch의 err는 unknown[instanceof Error]\nfunction toMessage(err: unknown): string { // 무엇이든 throw될 수 있어 unknown으로 받음\n  return err instanceof Error ? err.message : String(err); // Error일 때만 message가 있음\n}\n\ntry { // 실패할 수 있는 코드\n  JSON.parse(\"{\"); // 잘못된 JSON → SyntaxError\n} catch (err) { // strict 모드에서 err의 타입은 unknown\n  console.error(toMessage(err)); // err.message를 바로 쓰면 컴파일 오류\n}"
          },
          {
            "id": "language-typescript-p04-part-2",
            "title": "타입 만족 검사[satisfies]",
            "content": "const routes = {\n  home: \"/\",\n  login: \"/login\",\n} satisfies Record<string, string>;",
            "displayContent": "// 타입 만족 검사[satisfies]\nconst routes = { // 경로 표\n  home: \"/\", // 타입이 \"/\" 리터럴로 유지\n  login: \"/login\", // 값이 문자열이 아니면 오류\n} satisfies Record<string, string>; // 형식은 검사하되 home의 구체적 타입은 유지"
          },
          {
            "id": "language-typescript-p04-part-3",
            "title": "반환 타입 추출[ReturnType]",
            "content": "function createUser() {\n  return { id: 1, name: \"kim\" };\n}\n\ntype User = ReturnType<typeof createUser>;",
            "displayContent": "// 반환 타입 추출[ReturnType]\nfunction createUser() { // 반환 타입을 적지 않은 함수\n  return { id: 1, name: \"kim\" }; // 추론: { id: number; name: string }\n}\n\ntype User = ReturnType<typeof createUser>; // 함수의 반환 타입을 뽑음. typeof로 값을 타입으로 바꿈"
          },
          {
            "id": "language-typescript-p04-part-4",
            "title": "비동기 함수 타입[Promise]",
            "content": "async function fetchUser(id: number): Promise<User> {\n  const res = await fetch(`/api/users/${id}`);\n  return res.json();\n}",
            "displayContent": "// 비동기 함수 타입[Promise]\nasync function fetchUser(id: number): Promise<User> { // async 함수는 항상 Promise를 반환\n  const res = await fetch(`/api/users/${id}`); // await → 응답이 올 때까지 기다림\n  return res.json(); // json()은 any 계열이라 실제 형태는 런타임 검증 필요\n}"
          },
          {
            "id": "language-typescript-p04-part-5",
            "title": "비동기 결과 추출[Awaited]",
            "content": "type FetchedUser = Awaited<ReturnType<typeof fetchUser>>;",
            "displayContent": "// 비동기 결과 추출[Awaited]\ntype FetchedUser = Awaited<ReturnType<typeof fetchUser>>; // Promise를 벗긴 안쪽 타입"
          },
          {
            "id": "language-typescript-p04-part-6",
            "title": "null 제거[NonNullable]",
            "content": "type MaybeName = string | null | undefined;\ntype Name = NonNullable<MaybeName>;",
            "displayContent": "// null 제거[NonNullable]\ntype MaybeName = string | null | undefined; // 없을 수도 있는 값\ntype Name = NonNullable<MaybeName>; // 결과: string"
          },
          {
            "id": "language-typescript-p04-part-10",
            "title": "유니온에서 빼고 고르기[Exclude / Extract]",
            "content": "type Status = \"idle\" | \"loading\" | \"success\" | \"error\";\ntype Settled = Exclude<Status, \"idle\" | \"loading\">;\ntype Busy = Extract<Status, \"loading\" | \"saving\">;\n\nconst result: Settled = \"success\";",
            "displayContent": "// 유니온에서 빼고 고르기[Exclude / Extract]\ntype Status = \"idle\" | \"loading\" | \"success\" | \"error\"; // 전체 상태\ntype Settled = Exclude<Status, \"idle\" | \"loading\">; // 빼기 → \"success\" | \"error\"\ntype Busy = Extract<Status, \"loading\" | \"saving\">; // 겹치는 것만 → \"loading\"\n\nconst result: Settled = \"success\"; // \"loading\"을 넣으면 컴파일 오류\n// Omit은 객체의 속성을, Exclude는 유니온의 항목을 뺀다"
          },
          {
            "id": "language-typescript-p04-part-7",
            "title": "인터페이스 구현[implements]",
            "content": "interface Logger {\n  log(message: string): void;\n}\n\nclass ConsoleLogger implements Logger {\n  log(message: string) {\n    console.log(message);\n  }\n}",
            "displayContent": "// 인터페이스 구현[implements]\ninterface Logger { // 로거가 가져야 할 메서드 약속\n  log(message: string): void; // 메서드 시그니처만\n}\n\nclass ConsoleLogger implements Logger { // interface를 빠짐없이 구현했는지 검사. 실행 코드는 물려받지 않음\n  log(message: string) { // 약속한 메서드 구현\n    console.log(message); // 콘솔로 출력하는 구현\n  }\n}"
          },
          {
            "id": "language-typescript-p04-part-8",
            "title": "타입만 가져오기[import type]",
            "content": "import type { User } from \"./types\";\nimport { fetchUser, type UserId } from \"./api\";",
            "displayContent": "// 타입만 가져오기[import type]\nimport type { User } from \"./types\"; // 컴파일 후 사라져 번들에 포함되지 않음\nimport { fetchUser, type UserId } from \"./api\"; // 일반 import 안에서 타입만 표시"
          }
        ]
      },
      {
        "id": "language-react-p01",
        "title": "immer 상태업데이트",
        "fileName": "P01.immer-상태업데이트.yaml",
        "sourcePath": "assets/raw/syntax/react/P01.immer-상태업데이트.yaml",
        "language": "typescript",
        "section": "React",
        "parts": [
          {
            "id": "language-react-p01-part-1",
            "title": "찾아서 일부만 수정[produce + find]",
            "content": "type Task = { id: number; title: string; done: boolean };\n\nconst patchTask = (taskId: number, patch: Partial<Task>) => {\n  setOrg((prev) =>\n    produce(prev, (draft) => {\n      const tasks = _.flatMap(draft.teams, (t) => _.flatMap(t.members, (m) => m.tasks));\n      const task = _.find(tasks, { id: taskId });\n      if (task) _.assign(task, patch);\n    }),\n  );\n};\n\npatchTask(3, { done: true });",
            "displayContent": "// 찾아서 일부만 수정[produce + find]\ntype Task = { id: number; title: string; done: boolean }; // 할 일 하나\n\nconst patchTask = (taskId: number, patch: Partial<Task>) => { // Partial = 일부 필드만 넘겨도 됨\n  setOrg((prev) => // 이전 상태를 받아 다음 상태를 돌려줌\n    produce(prev, (draft) => { // draft = 마음껏 고쳐도 되는 복사본\n      const tasks = _.flatMap(draft.teams, (t) => _.flatMap(t.members, (m) => m.tasks)); // 팀→멤버→할 일을 한 줄 배열로\n      const task = _.find(tasks, { id: taskId }); // 없으면 undefined\n      if (task) _.assign(task, patch); // patch에 있는 필드만 덮어씀\n    }),\n  );\n};\n\npatchTask(3, { done: true }); // 여러 건은 produce 한 번 안에서 반복 → 리렌더도 한 번"
          },
          {
            "id": "language-react-p01-part-3",
            "title": "findIndex + splice 삭제[remove]",
            "content": "type Task = { id: number; title: string; done: boolean };\ntype Member = { id: number; tasks: Task[] };\n\nconst removeTask = (memberId: number, taskId: number) => {\n  setOrg((prev) =>\n    produce(prev, (draft) => {\n      const member = _.find(\n        _.flatMap(draft.teams, (t) => t.members),\n        { id: memberId },\n      ) as Member | undefined;\n      if (!member) return;\n      const idx = _.findIndex(member.tasks, { id: taskId });\n      if (idx >= 0) member.tasks.splice(idx, 1);\n    }),\n  );\n};",
            "displayContent": "// findIndex + splice 삭제[remove]\ntype Task = { id: number; title: string; done: boolean }; // 할 일 하나\ntype Member = { id: number; tasks: Task[] }; // 멤버가 할 일 배열을 가짐\n\nconst removeTask = (memberId: number, taskId: number) => { // 어느 멤버의 어느 할 일인지\n  setOrg((prev) => // 이전 상태 기준\n    produce(prev, (draft) => { // draft를 직접 고쳐도 원본은 그대로, 새 상태가 만들어짐\n      const member = _.find( // 멤버 먼저 찾기\n        _.flatMap(draft.teams, (t) => t.members), // 모든 팀의 멤버를 한 배열로\n        { id: memberId }, // id 일치 조건\n      ) as Member | undefined; // 못 찾을 수도 있음을 타입으로 표시\n      if (!member) return; // 없으면 아무것도 안 바꾸고 끝\n      const idx = _.findIndex(member.tasks, { id: taskId }); // 위치 번호, 없으면 -1\n      if (idx >= 0) member.tasks.splice(idx, 1); // 못 찾으면 -1. splice(-1, 1)이 마지막 요소를 지우지 않게 막음\n    }),\n  );\n};"
          },
          {
            "id": "language-react-p01-part-4",
            "title": "참조 비교[same / new reference]",
            "content": "const same = produce(org, () => {});\nconst next = produce(org, (draft) => {\n  draft.name = \"platform\";\n});\n\nsame === org;\nnext === org;",
            "displayContent": "// 참조 비교[same / new reference] — React는 참조가 바뀌어야 다시 그린다\nconst same = produce(org, () => {}); // draft를 안 고침 → 원본을 그대로 반환\nconst next = produce(org, (draft) => { // 한 곳이라도 고치면 새 객체\n  draft.name = \"platform\"; // 직접 수정처럼 보여도 원본은 그대로\n});\n\nsame === org; // true\nnext === org; // false"
          },
          {
            "id": "language-react-p01-part-6",
            "title": "업데이터 팩토리[makeTaskUpdater]",
            "content": "type Task = { id: number; title: string; done: boolean };\n\nconst makeTaskUpdater = (fn: (task: Task) => void) => (taskId: number) => {\n  setOrg((prev) =>\n    produce(prev, (draft) => {\n      const task = _.find(\n        _.flatMap(draft.teams, (t) => _.flatMap(t.members, (m) => m.tasks)),\n        { id: taskId },\n      );\n      if (task) fn(task);\n    }),\n  );\n};\n\nconst markDone = makeTaskUpdater((task) => {\n  task.done = true;\n});",
            "displayContent": "// 업데이터 팩토리[makeTaskUpdater] — 같은 produce 뼈대를 재사용\ntype Task = { id: number; title: string; done: boolean };\n\nconst makeTaskUpdater = (fn: (task: Task) => void) => (taskId: number) => { // 화살표 2번 = 함수를 돌려주는 함수 (fn을 기억)\n  setOrg((prev) => // 이전 상태 기준\n    produce(prev, (draft) => { // draft 수정\n      const task = _.find( // 대상 찾기\n        _.flatMap(draft.teams, (t) => _.flatMap(t.members, (m) => m.tasks)), // 모든 할 일을 평평하게\n        { id: taskId }, // id 일치\n      );\n      if (task) fn(task); // 바꾸는 방법만 바깥에서 주입\n    }),\n  );\n};\n\nconst markDone = makeTaskUpdater((task) => { // markDone(3) 처럼 id만 넘겨 호출\n  task.done = true; // 주입한 수정 내용\n});"
          }
        ]
      },
      {
        "id": "language-react-p02",
        "title": "훅 컴포넌트",
        "fileName": "P02.훅-컴포넌트.yaml",
        "sourcePath": "assets/raw/syntax/react/P02.훅-컴포넌트.yaml",
        "language": "typescript",
        "section": "React",
        "parts": [
          {
            "id": "language-react-p02-part-1",
            "title": "컴포넌트 props[props]",
            "content": "type GreetingProps = { name: string; age?: number };\n\nfunction Greeting({ name, age = 20 }: GreetingProps) {\n  return <p>{name} ({age})</p>;\n}",
            "displayContent": "// 컴포넌트 props[props]\ntype GreetingProps = { name: string; age?: number }; // ?는 선택 props\n\nfunction Greeting({ name, age = 20 }: GreetingProps) { // 구조분해 기본값. undefined일 때 적용\n  return <p>{name} ({age})</p>; // {} 안은 JS 식 → kim (20)\n}"
          },
          {
            "id": "language-react-p02-part-2",
            "title": "children[children]",
            "content": "function Card({ children }: { children: React.ReactNode }) {\n  return <div className=\"card\">{children}</div>;\n}",
            "displayContent": "// children[children]\nfunction Card({ children }: { children: React.ReactNode }) { // 태그 사이에 넣은 내용이 children으로 전달됨\n  return <div className=\"card\">{children}</div>; // HTML class 대신 className\n}"
          },
          {
            "id": "language-react-p02-part-24",
            "title": "상태 끌어올리기[lifting state up]",
            "content": "function SearchPage() {\n  const [keyword, setKeyword] = useState(\"\");\n  return (\n    <>\n      <SearchBox value={keyword} onChange={setKeyword} />\n      <ResultList keyword={keyword} />\n    </>\n  );\n}",
            "displayContent": "// 상태 끌어올리기[lifting state up] — 형제끼리 같은 값을 쓸 때\nfunction SearchPage() { // 두 자식의 공통 부모\n  const [keyword, setKeyword] = useState(\"\"); // 상태는 부모가 가짐\n  return ( // 값은 아래로, 변경은 콜백으로 위로\n    <> // 감싸는 태그를 남기지 않는 Fragment\n      <SearchBox value={keyword} onChange={setKeyword} /> // 바꾸는 쪽\n      <ResultList keyword={keyword} /> // 읽는 쪽\n    </> // Fragment 끝\n  );\n}"
          },
          {
            "id": "language-react-p02-part-3",
            "title": "상태[useState]",
            "content": "const [count, setCount] = useState(0);\n\n<button onClick={() => setCount((prev) => prev + 1)}>{count}</button>;",
            "displayContent": "// 상태[useState]\nconst [count, setCount] = useState(0); // [현재 값, 변경 함수]. 값이 바뀌면 다시 렌더링\n\n<button onClick={() => setCount((prev) => prev + 1)}>{count}</button>; // 이전 값 기반 갱신은 함수형으로"
          },
          {
            "id": "language-react-p02-part-4",
            "title": "객체 상태 갱신[immutable update]",
            "content": "const [user, setUser] = useState({ name: \"kim\", age: 30 });\n\nsetUser((prev) => ({ ...prev, age: 31 }));",
            "displayContent": "// 객체 상태 갱신[immutable update]\nconst [user, setUser] = useState({ name: \"kim\", age: 30 }); // [현재 값, 바꾸는 함수] 구조분해\n\nsetUser((prev) => ({ ...prev, age: 31 })); // 객체를 직접 고치지 않고 새 객체로 교체해야 변경이 감지됨"
          },
          {
            "id": "language-react-p02-part-19",
            "title": "배열 상태 추가·수정·삭제[array state]",
            "content": "const [todos, setTodos] = useState<Todo[]>([]);\n\nsetTodos((prev) => [...prev, newTodo]);\nsetTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, done: true } : todo)));\nsetTodos((prev) => prev.filter((todo) => todo.id !== id));",
            "displayContent": "// 배열 상태 추가·수정·삭제[array state]\nconst [todos, setTodos] = useState<Todo[]>([]); // 빈 배열은 요소 타입을 적어 줌\n\nsetTodos((prev) => [...prev, newTodo]); // 추가. push는 참조가 그대로라 다시 그리지 않음\nsetTodos((prev) => prev.map((todo) => (todo.id === id ? { ...todo, done: true } : todo))); // 수정. 해당 항목만 새 객체\nsetTodos((prev) => prev.filter((todo) => todo.id !== id)); // 삭제. 남길 것만 고름"
          },
          {
            "id": "language-react-p02-part-5",
            "title": "효과[useEffect]",
            "content": "useEffect(() => {\n  document.title = title;\n}, [title]);",
            "displayContent": "// 효과[useEffect]\nuseEffect(() => { // 렌더링 후 실행되는 부수 효과\n  document.title = title; // 브라우저 탭 제목 변경 (렌더링 밖의 일)\n}, [title]); // 의존성 배열. title이 바뀔 때만 다시 실행"
          },
          {
            "id": "language-react-p02-part-20",
            "title": "의존성 배열 함정[dependency array]",
            "content": "const options = { page, size: 20 };\n\nuseEffect(() => {\n  load({ page, size: 20 });\n}, [page]);",
            "displayContent": "// 의존성 배열 함정[dependency array]\nconst options = { page, size: 20 }; // 렌더할 때마다 새 객체\n\n// useEffect(() => { load(options); }, [options]); // 매번 달라 보여 렌더마다 실행됨\n\nuseEffect(() => { // 객체는 effect 안에서 만든다\n  load({ page, size: 20 }); // page가 바뀔 때만 조회\n}, [page]); // 문자열·숫자 같은 원시 값을 넣는다. 배열을 빼면 매 렌더마다 실행"
          },
          {
            "id": "language-react-p02-part-6",
            "title": "효과 정리[cleanup]",
            "content": "useEffect(() => {\n  const timer = setInterval(tick, 1000);\n  return () => clearInterval(timer);\n}, []);",
            "displayContent": "// 효과 정리[cleanup]\nuseEffect(() => { // 마운트 후 실행\n  const timer = setInterval(tick, 1000); // 1초마다 tick, id를 보관\n  return () => clearInterval(timer); // 정리 함수. 언마운트와 재실행 전에 호출\n}, []); // 빈 배열은 마운트 때 한 번만"
          },
          {
            "id": "language-react-p02-part-7",
            "title": "효과에서 조회[data fetching]",
            "content": "useEffect(() => {\n  const controller = new AbortController();\n  fetch(url, { signal: controller.signal })\n    .then((res) => res.json())\n    .then(setData);\n  return () => controller.abort();\n}, [url]);",
            "displayContent": "// 효과에서 조회[data fetching]\nuseEffect(() => { // url이 바뀔 때마다 조회\n  const controller = new AbortController(); // url이 바뀌면 이전 요청을 취소해 늦은 응답의 덮어쓰기를 막음\n  fetch(url, { signal: controller.signal }) // signal로 취소 가능하게 요청\n    .then((res) => res.json()) // 응답 본문을 JSON으로 → 객체\n    .then(setData); // 그 객체를 state에 저장 → 다시 렌더링\n  return () => controller.abort(); // 다음 실행·언마운트 전에 요청 취소\n}, [url]); // url이 의존성"
          },
          {
            "id": "language-react-p02-part-8",
            "title": "참조[useRef]",
            "content": "const inputRef = useRef<HTMLInputElement>(null);\n\ninputRef.current?.focus();\n\n<input ref={inputRef} />;",
            "displayContent": "// 참조[useRef]\nconst inputRef = useRef<HTMLInputElement>(null); // current가 바뀌어도 다시 렌더링되지 않음\n\ninputRef.current?.focus(); // 렌더링 전에는 null이라 ?.로 접근. 실제로는 효과나 이벤트 안에서\n\n<input ref={inputRef} />; // 렌더링 후 inputRef.current = 이 input 요소"
          },
          {
            "id": "language-react-p02-part-9",
            "title": "값 기억[useMemo]",
            "content": "const visibleItems = useMemo(\n  () => items.filter((item) => item.active),\n  [items],\n);",
            "displayContent": "// 값 기억[useMemo]\nconst visibleItems = useMemo( // 비용 큰 계산 결과를 기억\n  () => items.filter((item) => item.active), // active인 것만 → 결과를 기억\n  [items], // items가 바뀔 때만 다시 계산\n);"
          },
          {
            "id": "language-react-p02-part-10",
            "title": "함수 기억[useCallback]",
            "content": "const handleSave = useCallback(() => {\n  onSave(form);\n}, [form, onSave]);",
            "displayContent": "// 함수 기억[useCallback]\nconst handleSave = useCallback(() => { // 함수 참조를 유지. memo 자식에 넘길 때 효과가 있음\n  onSave(form); // form, onSave를 사용 → 의존성에 넣음\n}, [form, onSave]); // 안에서 쓰는 값은 빠짐없이 넣기"
          },
          {
            "id": "language-react-p02-part-25",
            "title": "자식 다시 그리기 줄이기[memo]",
            "content": "const Row = memo(function Row({ item, onSelect }: RowProps) {\n  return <li onClick={() => onSelect(item.id)}>{item.name}</li>;\n});\n\nconst handleSelect = useCallback((id: number) => setSelectedId(id), []);\n<Row item={item} onSelect={handleSelect} />;",
            "displayContent": "// 자식 다시 그리기 줄이기[memo]\nconst Row = memo(function Row({ item, onSelect }: RowProps) { // props가 같으면 다시 그리지 않음\n  return <li onClick={() => onSelect(item.id)}>{item.name}</li>; // 목록의 한 줄\n});\n\nconst handleSelect = useCallback((id: number) => setSelectedId(id), []); // 함수 참조를 유지해야 memo가 효과 있음\n<Row item={item} onSelect={handleSelect} />; // onSelect에 화살표 함수를 바로 쓰면 매번 새 props"
          },
          {
            "id": "language-react-p02-part-11",
            "title": "컨텍스트[useContext]",
            "content": "const ThemeContext = createContext(\"light\");\n\nconst theme = useContext(ThemeContext);\n\n<ThemeContext.Provider value=\"dark\">{children}</ThemeContext.Provider>;",
            "displayContent": "// 컨텍스트[useContext]\nconst ThemeContext = createContext(\"light\"); // 인자는 Provider가 없을 때의 기본값\n\nconst theme = useContext(ThemeContext); // 가장 가까운 Provider 값 → \"dark\"\n\n<ThemeContext.Provider value=\"dark\">{children}</ThemeContext.Provider>; // 아래 모든 컴포넌트에 props 없이 값을 전달. 값이 바뀌면 구독자가 다시 렌더링"
          },
          {
            "id": "language-react-p02-part-21",
            "title": "Provider와 전용 훅[context hook]",
            "content": "const AuthContext = createContext<Auth | null>(null);\n\nfunction AuthProvider({ children }: { children: React.ReactNode }) {\n  const [user, setUser] = useState<User | null>(null);\n  const value = useMemo(() => ({ user, setUser }), [user]);\n  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;\n}\n\nfunction useAuth() {\n  const auth = useContext(AuthContext);\n  if (!auth) throw new Error(\"AuthProvider 안에서 사용하세요\");\n  return auth;\n}",
            "displayContent": "// Provider와 전용 훅[context hook]\nconst AuthContext = createContext<Auth | null>(null); // Provider 밖에서는 null\n\nfunction AuthProvider({ children }: { children: React.ReactNode }) { // 앱을 감싸는 컴포넌트\n  const [user, setUser] = useState<User | null>(null); // 공유할 상태\n  const value = useMemo(() => ({ user, setUser }), [user]); // user가 같으면 같은 객체 → 불필요한 렌더 방지\n  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>; // 아래 어디서든 읽을 수 있음\n}\n\nfunction useAuth() { // 쓰는 쪽은 이 훅만 부른다\n  const auth = useContext(AuthContext); // 가장 가까운 Provider의 값\n  if (!auth) throw new Error(\"AuthProvider 안에서 사용하세요\"); // 감싸는 걸 잊으면 바로 알려 줌\n  return auth; // null이 빠진 타입\n}"
          },
          {
            "id": "language-react-p02-part-12",
            "title": "리듀서[useReducer]",
            "content": "function reducer(state: State, action: Action): State {\n  switch (action.type) {\n    case \"increment\":\n      return { count: state.count + 1 };\n    default:\n      return state;\n  }\n}\n\nconst [state, dispatch] = useReducer(reducer, { count: 0 });",
            "displayContent": "// 리듀서[useReducer]\nfunction reducer(state: State, action: Action): State { // 상태와 액션을 받아 새 상태를 돌려주는 순수 함수\n  switch (action.type) { // 액션 종류로 분기\n    case \"increment\": // 증가 요청이면\n      return { count: state.count + 1 }; // 새 객체로 반환 (state 직접 수정 금지)\n    default: // 모르는 액션이면\n      return state; // 그대로 → 리렌더 없음\n  }\n}\n\nconst [state, dispatch] = useReducer(reducer, { count: 0 }); // dispatch({ type: \"increment\" })로 변경 요청"
          },
          {
            "id": "language-react-p02-part-13",
            "title": "목록과 key[list key]",
            "content": "<ul>\n  {items.map((item) => (\n    <li key={item.id}>{item.name}</li>\n  ))}\n</ul>;",
            "displayContent": "// 목록과 key[list key]\n<ul> // 목록 컨테이너\n  {items.map((item) => ( // 배열 → <li> 배열로 변환\n    <li key={item.id}>{item.name}</li> // key로 항목을 구분. 순서가 바뀌는 목록에 index는 피함\n  ))}\n</ul>; // 목록 끝"
          },
          {
            "id": "language-react-p02-part-14",
            "title": "조건부 렌더링[conditional rendering]",
            "content": "{isLoading ? <Spinner /> : <List items={items} />}\n{error && <ErrorMessage error={error} />}",
            "displayContent": "// 조건부 렌더링[conditional rendering]\n{isLoading ? <Spinner /> : <List items={items} />} // 둘 중 하나를 그릴 때 삼항\n{error && <ErrorMessage error={error} />} // 있을 때만 그릴 때. 왼쪽이 0이면 0이 그려지니 주의"
          },
          {
            "id": "language-react-p02-part-15",
            "title": "이벤트[event handler]",
            "content": "const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {\n  event.preventDefault();\n  onSubmit();\n};",
            "displayContent": "// 이벤트[event handler]\nconst handleClick = (event: React.MouseEvent<HTMLButtonElement>) => { // 이벤트와 요소 타입을 함께 지정\n  event.preventDefault(); // 폼 제출 같은 기본 동작 막기\n  onSubmit(); // 대신 직접 처리\n};"
          },
          {
            "id": "language-react-p02-part-16",
            "title": "제어 컴포넌트[controlled input]",
            "content": "const [email, setEmail] = useState(\"\");\n\n<input value={email} onChange={(event) => setEmail(event.target.value)} />;",
            "displayContent": "// 제어 컴포넌트[controlled input]\nconst [email, setEmail] = useState(\"\"); // 입력값을 담을 state, 처음엔 빈 문자열\n\n<input value={email} onChange={(event) => setEmail(event.target.value)} />; // 입력값의 기준이 state. onChange가 없으면 입력되지 않음"
          },
          {
            "id": "language-react-p02-part-22",
            "title": "여러 입력을 한 상태로[name]",
            "content": "const [form, setForm] = useState({ email: \"\", password: \"\" });\n\nconst handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {\n  const { name, value } = event.target;\n  setForm((prev) => ({ ...prev, [name]: value }));\n};\n\n<input name=\"email\" value={form.email} onChange={handleChange} />;\n<input name=\"password\" type=\"password\" value={form.password} onChange={handleChange} />;",
            "displayContent": "// 여러 입력을 한 상태로[name]\nconst [form, setForm] = useState({ email: \"\", password: \"\" }); // 필드 이름 = input의 name\n\nconst handleChange = (event: React.ChangeEvent<HTMLInputElement>) => { // 핸들러 하나를 같이 씀\n  const { name, value } = event.target; // 어느 입력의 무슨 값인지\n  setForm((prev) => ({ ...prev, [name]: value })); // 대괄호 = 변수 값을 키로 사용\n};\n\n<input name=\"email\" value={form.email} onChange={handleChange} />; // name이 상태의 키와 같아야 함\n<input name=\"password\" type=\"password\" value={form.password} onChange={handleChange} />; // 같은 핸들러 재사용"
          },
          {
            "id": "language-react-p02-part-23",
            "title": "폼 제출[onSubmit]",
            "content": "const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {\n  event.preventDefault();\n  setSaving(true);\n  try {\n    await saveUser(form);\n  } finally {\n    setSaving(false);\n  }\n};\n\n<form onSubmit={handleSubmit}>\n  <button type=\"submit\" disabled={saving}>저장</button>\n</form>;",
            "displayContent": "// 폼 제출[onSubmit]\nconst handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => { // 버튼 클릭과 Enter 모두 처리\n  event.preventDefault(); // 페이지 새로고침 막기\n  setSaving(true); // 중복 제출 막기 시작\n  try { // 실패해도 버튼을 되살리려고 감쌈\n    await saveUser(form); // 저장 요청\n  } finally { // 성공·실패 모두\n    setSaving(false); // 버튼 다시 활성화\n  }\n};\n\n<form onSubmit={handleSubmit}> // onClick이 아니라 폼의 onSubmit에 연결\n  <button type=\"submit\" disabled={saving}>저장</button> // 저장 중에는 누를 수 없음\n</form>; // 폼 끝"
          },
          {
            "id": "language-react-p02-part-17",
            "title": "커스텀 훅[custom hook]",
            "content": "function useToggle(initial = false) {\n  const [on, setOn] = useState(initial);\n  const toggle = useCallback(() => setOn((prev) => !prev), []);\n  return [on, toggle] as const;\n}",
            "displayContent": "// 커스텀 훅[custom hook]\nfunction useToggle(initial = false) { // use로 시작해야 훅 규칙 검사를 받음\n  const [on, setOn] = useState(initial); // 켜짐 여부\n  const toggle = useCallback(() => setOn((prev) => !prev), []); // 이전 값 반전, 함수 참조는 고정\n  return [on, toggle] as const; // boolean과 함수의 튜플로 추론되게 함\n}"
          },
          {
            "id": "language-react-p02-part-18",
            "title": "지연 로딩[lazy / Suspense]",
            "content": "const Chart = lazy(() => import(\"./Chart\"));\n\n<Suspense fallback={<Spinner />}>\n  <Chart />\n</Suspense>;",
            "displayContent": "// 지연 로딩[lazy / Suspense]\nconst Chart = lazy(() => import(\"./Chart\")); // 처음 그릴 때 코드를 내려받아 초기 번들을 줄임\n\n<Suspense fallback={<Spinner />}> // 로딩 동안 fallback 표시\n  <Chart /> // 코드가 도착하면 렌더링\n</Suspense>; // 로딩 경계 끝"
          }
        ]
      },
      {
        "id": "language-lodash-p01",
        "title": "핵심 메서드",
        "fileName": "P01.핵심-메서드.yaml",
        "sourcePath": "assets/raw/syntax/lodash/P01.핵심-메서드.yaml",
        "language": "javascript",
        "section": "Lodash",
        "parts": [
          {
            "id": "language-lodash-p01-part-1",
            "title": "청크[chunk]",
            "content": "import _ from \"lodash\";\n\nconst pages = _.chunk([1, 2, 3, 4, 5], 2);",
            "displayContent": "// 청크[chunk] — 배열을 고정 길이 묶음으로 나눔\nimport _ from \"lodash\";\n\nconst pages = _.chunk([1, 2, 3, 4, 5], 2);\n// 결과: [[1,2],[3,4],[5]]"
          },
          {
            "id": "language-lodash-p01-part-2",
            "title": "빈값 제거[compact]",
            "content": "import _ from \"lodash\";\n\nconst clean = _.compact([0, 1, false, 2, \"\", 3, null]);",
            "displayContent": "// 빈값 제거[compact] — falsy(false, null, 0, \"\", undefined, NaN) 제거\nimport _ from \"lodash\";\n\nconst clean = _.compact([0, 1, false, 2, \"\", 3, null]);\n// 결과: [1, 2, 3]"
          },
          {
            "id": "language-lodash-p01-part-3",
            "title": "안전 조회[get]",
            "content": "import _ from \"lodash\";\n\nconst user = { profile: { name: \"kim\" } };\nconst name = _.get(user, \"profile.name\", \"guest\");\nconst city = _.get(user, \"profile.city\", \"unknown\");",
            "displayContent": "// 안전 조회[get] — 중첩 경로 + 기본값[default]\nimport _ from \"lodash\";\n\nconst user = { profile: { name: \"kim\" } };\r // city 키는 없음\nconst name = _.get(user, \"profile.name\", \"guest\");\r // 경로에 값이 있으니 \"kim\"\nconst city = _.get(user, \"profile.city\", \"unknown\");\n// 결과: name=\"kim\", city=\"unknown\""
          },
          {
            "id": "language-lodash-p01-part-4",
            "title": "경로 설정[set]",
            "content": "import _ from \"lodash\";\n\nconst draft = {};\n_.set(draft, \"profile.city\", \"seoul\");",
            "displayContent": "// 경로 설정[set] — 중간 객체가 없으면 만들어 둠\nimport _ from \"lodash\";\n\nconst draft = {};\r // 빈 객체에서 시작\n_.set(draft, \"profile.city\", \"seoul\");\n// 결과: { profile: { city: \"seoul\" } }"
          },
          {
            "id": "language-lodash-p01-part-5",
            "title": "일부만 뽑기[pick]",
            "content": "import _ from \"lodash\";\n\nconst user = { id: 1, name: \"kim\", password: \"secret\", role: \"admin\" };\nconst publicUser = _.pick(user, [\"id\", \"name\", \"role\"]);",
            "displayContent": "// 일부만 뽑기[pick]\nimport _ from \"lodash\";\n\nconst user = { id: 1, name: \"kim\", password: \"secret\", role: \"admin\" };\r // 원본 4개 필드\nconst publicUser = _.pick(user, [\"id\", \"name\", \"role\"]);\n// 결과: { id: 1, name: \"kim\", role: \"admin\" }"
          },
          {
            "id": "language-lodash-p01-part-6",
            "title": "일부 제외[omit]",
            "content": "import _ from \"lodash\";\n\nconst user = { id: 1, name: \"kim\", password: \"secret\" };\nconst safe = _.omit(user, [\"password\"]);",
            "displayContent": "// 일부 제외[omit] — 민감 필드 제거에 자주 씀\nimport _ from \"lodash\";\n\nconst user = { id: 1, name: \"kim\", password: \"secret\" };\r // password를 빼고 싶음\nconst safe = _.omit(user, [\"password\"]);\n// 결과: { id: 1, name: \"kim\" }"
          },
          {
            "id": "language-lodash-p01-part-7",
            "title": "깊은 병합[merge]",
            "content": "import _ from \"lodash\";\n\nconst base = { a: 1, nested: { x: 1, y: 2 } };\nconst patch = { nested: { y: 9, z: 3 } };\nconst merged = _.merge({}, base, patch);",
            "displayContent": "// 깊은 병합[merge] — 중첩 객체를 재귀적으로 합침\nimport _ from \"lodash\";\n\nconst base = { a: 1, nested: { x: 1, y: 2 } };\r // 기본값\nconst patch = { nested: { y: 9, z: 3 } };\r // y는 덮고 z는 추가\nconst merged = _.merge({}, base, patch);\n// 결과: { a: 1, nested: { x: 1, y: 9, z: 3 } }"
          },
          {
            "id": "language-lodash-p01-part-16",
            "title": "깊은 복사[cloneDeep]",
            "content": "import _ from \"lodash\";\n\nconst original = { user: { name: \"kim\" } };\nconst copy = _.cloneDeep(original);\ncopy.user.name = \"lee\";\nconsole.log(original.user.name);",
            "displayContent": "// 깊은 복사[cloneDeep]\nimport _ from \"lodash\";\n\nconst original = { user: { name: \"kim\" } }; // 안쪽에 객체가 있음\nconst copy = _.cloneDeep(original); // 안쪽 객체까지 새로 만듦. 스프레드는 겉만 복사\ncopy.user.name = \"lee\"; // 복사본만 바뀜\nconsole.log(original.user.name); // kim"
          },
          {
            "id": "language-lodash-p01-part-17",
            "title": "비었는지 확인[isEmpty]",
            "content": "import _ from \"lodash\";\n\n_.isEmpty([]);\n_.isEmpty({});\n_.isEmpty(null);\n_.isEmpty({ id: 1 });\n_.isEmpty(5);",
            "displayContent": "// 비었는지 확인[isEmpty]\nimport _ from \"lodash\";\n\n_.isEmpty([]); // true\n_.isEmpty({}); // true\n_.isEmpty(null); // true (null·undefined도 안전)\n_.isEmpty({ id: 1 }); // false\n_.isEmpty(5); // true (숫자는 항상 true → 숫자 검사에 쓰지 않는다)"
          },
          {
            "id": "language-lodash-p01-part-18",
            "title": "내용 비교[isEqual]",
            "content": "import _ from \"lodash\";\n\nconst before = { id: 1, tags: [\"a\", \"b\"] };\nconst after = { id: 1, tags: [\"a\", \"b\"] };\nbefore === after;\n_.isEqual(before, after);",
            "displayContent": "// 내용 비교[isEqual]\nimport _ from \"lodash\";\n\nconst before = { id: 1, tags: [\"a\", \"b\"] }; // 저장된 값\nconst after = { id: 1, tags: [\"a\", \"b\"] }; // 폼의 현재 값\nbefore === after; // false (참조 비교라 내용이 같아도 다름)\n_.isEqual(before, after); // true (안쪽까지 내용 비교 → 폼이 바뀌었는지 확인할 때)"
          },
          {
            "id": "language-lodash-p01-part-8",
            "title": "변환[map] 필터[filter]",
            "content": "import _ from \"lodash\";\n\nconst users = [\n  { id: 1, name: \"kim\", active: true },\n  { id: 2, name: \"lee\", active: false },\n];\nconst names = _.map(users, \"name\");\nconst active = _.filter(users, { active: true });",
            "displayContent": "// 변환[map] · 필터[filter]\nimport _ from \"lodash\";\n\nconst users = [\r // 사용자 2명\n  { id: 1, name: \"kim\", active: true },\r // 활성\n  { id: 2, name: \"lee\", active: false },\r // 비활성\n];\nconst names = _.map(users, \"name\");\r // 문자열 = 그 속성만 꺼냄\nconst active = _.filter(users, { active: true });\n// 결과: names=[\"kim\",\"lee\"], active=[{id:1,...}]"
          },
          {
            "id": "language-lodash-p01-part-9",
            "title": "찾기[find] 인덱스[findIndex]",
            "content": "import _ from \"lodash\";\n\nconst users = [\n  { id: 1, name: \"kim\" },\n  { id: 2, name: \"lee\" },\n];\nconst found = _.find(users, { id: 2 });\nconst idx = _.findIndex(users, { id: 2 });",
            "displayContent": "// 찾기[find] · 인덱스[findIndex]\nimport _ from \"lodash\";\n\nconst users = [\r // 찾을 대상\n  { id: 1, name: \"kim\" },\r // index 0\n  { id: 2, name: \"lee\" },\r // index 1\n];\nconst found = _.find(users, { id: 2 });\r // 객체 조건 = 그 값이 같은 첫 요소\nconst idx = _.findIndex(users, { id: 2 });\n// 결과: found={id:2,name:\"lee\"}, idx=1"
          },
          {
            "id": "language-lodash-p01-part-10",
            "title": "그룹화[groupBy]",
            "content": "import _ from \"lodash\";\n\nconst rows = [\n  { dept: \"dev\", name: \"kim\" },\n  { dept: \"dev\", name: \"lee\" },\n  { dept: \"hr\", name: \"park\" },\n];\nconst byDept = _.groupBy(rows, \"dept\");",
            "displayContent": "// 그룹화[groupBy] — 같은 키끼리 배열로 묶을 때\nimport _ from \"lodash\";\n\nconst rows = [\r // 부서별로 묶을 행\n  { dept: \"dev\", name: \"kim\" },\r // dev\n  { dept: \"dev\", name: \"lee\" },\r // dev\n  { dept: \"hr\", name: \"park\" },\r // hr\n];\nconst byDept = _.groupBy(rows, \"dept\");\n// 결과: { dev: [kim,lee], hr: [park] }"
          },
          {
            "id": "language-lodash-p01-part-11",
            "title": "키 맵[keyBy]",
            "content": "import _ from \"lodash\";\n\nconst users = [\n  { id: 1, name: \"kim\" },\n  { id: 2, name: \"lee\" },\n];\nconst byId = _.keyBy(users, \"id\");",
            "displayContent": "// 키 맵[keyBy] — id로 바로 찾을 조회표[lookup]를 만들 때\nimport _ from \"lodash\";\n\nconst users = [ // 배열 → 조회표로\n  { id: 1, name: \"kim\" }, // 키 1\n  { id: 2, name: \"lee\" }, // 키 2\n];\nconst byId = _.keyBy(users, \"id\"); // 키마다 객체 하나. 키가 겹치면 마지막만 남음 → 여러 개면 groupBy\n// 결과: { 1: {id:1,...}, 2: {id:2,...} }"
          },
          {
            "id": "language-lodash-p01-part-12",
            "title": "정렬[sortBy] 중복제거[uniq]",
            "content": "import _ from \"lodash\";\n\nconst scores = [\n  { name: \"lee\", score: 90 },\n  { name: \"kim\", score: 70 },\n];\nconst ranked = _.sortBy(scores, \"score\");\nconst tags = _.uniq([\"js\", \"ts\", \"js\", \"go\"]);",
            "displayContent": "// 정렬[sortBy] · 중복 제거[uniq]\nimport _ from \"lodash\";\n\nconst scores = [\r // 정렬 전 순서 lee, kim\n  { name: \"lee\", score: 90 },\r // 90점\n  { name: \"kim\", score: 70 },\r // 70점\n];\nconst ranked = _.sortBy(scores, \"score\");\r // 오름차순, 원본은 그대로\nconst tags = _.uniq([\"js\", \"ts\", \"js\", \"go\"]);\n// 결과: ranked=kim→lee, tags=[\"js\",\"ts\",\"go\"]"
          },
          {
            "id": "language-lodash-p01-part-19",
            "title": "여러 기준 정렬[orderBy]",
            "content": "import _ from \"lodash\";\n\nconst users = [\n  { name: \"lee\", score: 90 },\n  { name: \"kim\", score: 95 },\n  { name: \"park\", score: 90 },\n];\nconst ranked = _.orderBy(users, [\"score\", \"name\"], [\"desc\", \"asc\"]);\n_.map(ranked, \"name\");",
            "displayContent": "// 여러 기준 정렬[orderBy]\nimport _ from \"lodash\";\n\nconst users = [ // 점수 내림차순, 같으면 이름순으로\n  { name: \"lee\", score: 90 }, // 점수가 park과 같음\n  { name: \"kim\", score: 95 }, // 최고점\n  { name: \"park\", score: 90 }, // 이름순으로 lee 다음\n];\nconst ranked = _.orderBy(users, [\"score\", \"name\"], [\"desc\", \"asc\"]); // 기준과 방향을 순서대로. sortBy는 오름차순만\n_.map(ranked, \"name\"); // ['kim', 'lee', 'park']"
          },
          {
            "id": "language-lodash-p01-part-20",
            "title": "객체 중복 제거[uniqBy]",
            "content": "import _ from \"lodash\";\n\nconst items = [\n  { id: 1, name: \"kim\" },\n  { id: 2, name: \"lee\" },\n  { id: 1, name: \"kim2\" },\n];\nconst unique = _.uniqBy(items, \"id\");\n_.map(unique, \"name\");",
            "displayContent": "// 객체 중복 제거[uniqBy]\nimport _ from \"lodash\";\n\nconst items = [ // id 1이 두 번\n  { id: 1, name: \"kim\" }, // 먼저 나온 것이 남음\n  { id: 2, name: \"lee\" }, // 그대로\n  { id: 1, name: \"kim2\" }, // 버려짐\n];\nconst unique = _.uniqBy(items, \"id\"); // 객체는 참조가 달라 uniq로는 안 지워짐\n_.map(unique, \"name\"); // ['kim', 'lee']"
          },
          {
            "id": "language-lodash-p01-part-21",
            "title": "합계[sumBy]",
            "content": "import _ from \"lodash\";\n\nconst cart = [\n  { price: 1000, qty: 2 },\n  { price: 500, qty: 3 },\n];\n_.sumBy(cart, \"qty\");\n_.sumBy(cart, (item) => item.price * item.qty);",
            "displayContent": "// 합계[sumBy]\nimport _ from \"lodash\";\n\nconst cart = [ // 장바구니\n  { price: 1000, qty: 2 }, // 2000\n  { price: 500, qty: 3 }, // 1500\n];\n_.sumBy(cart, \"qty\"); // 5\n_.sumBy(cart, (item) => item.price * item.qty); // 3500"
          },
          {
            "id": "language-lodash-p01-part-13",
            "title": "케이스 변환[camelCase kebabCase]",
            "content": "import _ from \"lodash\";\n\nconst camel = _.camelCase(\"user_name\");\nconst kebab = _.kebabCase(\"UserName\");",
            "displayContent": "// 케이스 변환[camelCase · kebabCase]\nimport _ from \"lodash\";\n\nconst camel = _.camelCase(\"user_name\");\r // _ 뒤 글자를 대문자로\nconst kebab = _.kebabCase(\"UserName\");\n// 결과: camel=\"userName\", kebab=\"user-name\""
          },
          {
            "id": "language-lodash-p01-part-14",
            "title": "디바운스[debounce]",
            "content": "import _ from \"lodash\";\n\nconst onSearch = _.debounce((q) => {\n  console.log(\"search\", q);\n}, 300);",
            "displayContent": "// 디바운스[debounce] — 입력이 멈춘 뒤 한 번만 실행\nimport _ from \"lodash\";\n\nconst onSearch = _.debounce((q) => {\r // 감싼 함수를 새로 돌려줌\n  console.log(\"search\", q);\r // 마지막 입력으로 한 번 실행\n}, 300);\r // 300ms 동안 입력이 없을 때"
          },
          {
            "id": "language-lodash-p01-part-15",
            "title": "스로틀[throttle]",
            "content": "import _ from \"lodash\";\n\nconst onScroll = _.throttle(() => {\n  console.log(\"scroll\");\n}, 200);",
            "displayContent": "// 스로틀[throttle] — 일정 간격으로만 실행 (스크롤·리사이즈)\nimport _ from \"lodash\";\n\nconst onScroll = _.throttle(() => {\r // 호출이 몰려도 간격을 둠\n  console.log(\"scroll\");\r // 최대 200ms에 한 번\n}, 200);\r // 간격(ms)"
          }
        ]
      },
      {
        "id": "language-lodash-p02",
        "title": "체인 변환",
        "fileName": "P02.체인-변환.yaml",
        "sourcePath": "assets/raw/syntax/lodash/P02.체인-변환.yaml",
        "language": "javascript",
        "section": "Lodash",
        "parts": [
          {
            "id": "language-lodash-p02-part-1",
            "title": "체인 파이프라인[chain]",
            "content": "import _ from \"lodash\";\n\nconst users = [\n  { name: \"lee\", score: 90, active: true },\n  { name: \"kim\", score: 70, active: true },\n  { name: \"park\", score: 80, active: false },\n];\nconst names = _.chain(users)\n  .filter({ active: true })\n  .sortBy(\"score\")\n  .map(\"name\")\n  .value();",
            "displayContent": "// 체인 파이프라인[chain] — filter → sortBy → map → value\nimport _ from \"lodash\";\n\nconst users = [\r // 3명 중 active 2명\n  { name: \"lee\", score: 90, active: true },\r // 통과\n  { name: \"kim\", score: 70, active: true },\r // 통과\n  { name: \"park\", score: 80, active: false },\r // filter에서 빠짐\n];\nconst names = _.chain(users)\r // 체인 시작 → 래퍼로 감쌈\n  .filter({ active: true })\r // active만 → [lee, kim]\n  .sortBy(\"score\")\r // 점수 오름차순 → [kim 70, lee 90]\n  .map(\"name\")\r // 이름만 → [\"kim\", \"lee\"]\n  .value();\n// 결과: [\"kim\", \"lee\"]"
          },
          {
            "id": "language-lodash-p02-part-2",
            "title": "그룹 평균[groupBy mapValues meanBy]",
            "content": "import _ from \"lodash\";\n\nconst scores = [\n  { dept: \"dev\", score: 80 },\n  { dept: \"dev\", score: 90 },\n  { dept: \"hr\", score: 70 },\n];\nconst avgByDept = _.mapValues(_.groupBy(scores, \"dept\"), (rows) =>\n  _.meanBy(rows, \"score\"),\n);",
            "displayContent": "// 그룹 평균[groupBy + mapValues + meanBy]\nimport _ from \"lodash\";\n\nconst scores = [\r // 부서별 점수\n  { dept: \"dev\", score: 80 },\r // dev\n  { dept: \"dev\", score: 90 },\r // dev\n  { dept: \"hr\", score: 70 },\r // hr\n];\nconst avgByDept = _.mapValues(_.groupBy(scores, \"dept\"), (rows) =>\r // 안쪽부터: 부서별 묶음 → 각 묶음을 값으로 변환\n  _.meanBy(rows, \"score\"),\r // 묶음의 score 평균 → dev 85\n);\n// 결과: { dev: 85, hr: 70 }"
          },
          {
            "id": "language-lodash-p02-part-3",
            "title": "조회표 조인[keyBy map]",
            "content": "import _ from \"lodash\";\n\nconst users = [\n  { id: 1, name: \"kim\" },\n  { id: 2, name: \"lee\" },\n];\nconst orders = [\n  { userId: 1, total: 100 },\n  { userId: 2, total: 200 },\n];\nconst byId = _.keyBy(users, \"id\");\nconst joined = _.map(orders, (o) => ({\n  ...o,\n  userName: byId[o.userId]?.name,\n}));",
            "displayContent": "// 조회표 조인[keyBy + map] — id로 이름 붙이기\nimport _ from \"lodash\";\n\nconst users = [\r // id → 이름 원본\n  { id: 1, name: \"kim\" },\r // 1번\n  { id: 2, name: \"lee\" },\r // 2번\n];\nconst orders = [\r // userId만 가진 주문\n  { userId: 1, total: 100 },\r // kim의 주문\n  { userId: 2, total: 200 },\r // lee의 주문\n];\nconst byId = _.keyBy(users, \"id\");\r // { 1: kim, 2: lee } 조회표\nconst joined = _.map(orders, (o) => ({\r // 주문마다 새 객체, ({ = 객체를 바로 반환\n  ...o,\r // 주문 필드 복사\n  userName: byId[o.userId]?.name,\r // 조회표에서 바로 찾음, 없으면 undefined\n}));\n// 결과: [{userId:1,total:100,userName:\"kim\"}, ...]"
          },
          {
            "id": "language-lodash-p02-part-4",
            "title": "평탄화 정리[flatten uniq sort]",
            "content": "import _ from \"lodash\";\n\nconst nested = [\n  [\"js\", \"ts\"],\n  [\"go\", \"js\"],\n  [\"ts\"],\n];\nconst tags = _.sortBy(_.uniq(_.flatten(nested)));",
            "displayContent": "// 평탄화 정리[flatten + uniq + sort]\nimport _ from \"lodash\";\n\nconst nested = [\r // 배열 안의 배열\n  [\"js\", \"ts\"],\r // 중복 있음\n  [\"go\", \"js\"],\r // js 중복\n  [\"ts\"],\r // ts 중복\n];\nconst tags = _.sortBy(_.uniq(_.flatten(nested)));\n// 결과: [\"go\", \"js\", \"ts\"]"
          },
          {
            "id": "language-lodash-p02-part-5",
            "title": "배열→객체[transform]",
            "content": "import _ from \"lodash\";\n\nconst pairs = [\n  [\"a\", 1],\n  [\"b\", 2],\n];\nconst obj = _.transform(\n  pairs,\n  (acc, [k, v]) => {\n    acc[k] = v;\n  },\n  {},\n);",
            "displayContent": "// 배열→객체[transform] — reduce 대신 누적 객체 만들기\nimport _ from \"lodash\";\n\nconst pairs = [\r // [키, 값] 쌍\n  [\"a\", 1],\r // a → 1\n  [\"b\", 2],\r // b → 2\n];\nconst obj = _.transform(\r // 누적 객체를 직접 고쳐 가며 만듦\n  pairs,\r // 순회 대상\n  (acc, [k, v]) => {\r // acc = 누적 객체, 쌍을 k, v로 구조분해\n    acc[k] = v;\r // 반환할 필요 없이 acc만 수정\n  },\n  {},\r // 누적 시작값\n);\n// 결과: { a: 1, b: 2 }"
          }
        ]
      },
      {
        "id": "language-yup-p01",
        "title": "기본 패턴",
        "fileName": "P01.기본-패턴.yaml",
        "sourcePath": "assets/raw/syntax/yup/P01.기본-패턴.yaml",
        "language": "typescript",
        "section": "Yup",
        "parts": [
          {
            "id": "language-yup-p01-part-1",
            "title": "문자열 필수·최소[string required min]",
            "content": "import * as yup from \"yup\";\n\nconst nameSchema = yup.string().required().min(2);",
            "displayContent": "// 문자열 필수[required] · 최소 길이[min]\nimport * as yup from \"yup\";\n\nconst nameSchema = yup.string().required().min(2);\n// 결과: \"ki\" 이상이어야 통과"
          },
          {
            "id": "language-yup-p01-part-12",
            "title": "오류 메시지[message]",
            "content": "import * as yup from \"yup\";\n\nconst nameSchema = yup\n  .string()\n  .trim()\n  .required(\"이름을 입력하세요\")\n  .min(2, \"2자 이상 입력하세요\")\n  .max(20, ({ max }) => `${max}자까지 가능합니다`);",
            "displayContent": "// 오류 메시지[message]\nimport * as yup from \"yup\";\n\nconst nameSchema = yup // 규칙마다 마지막 인자로 메시지를 준다\n  .string() // 문자열\n  .trim() // 앞뒤 공백 제거 후 검사 → \"  \"도 빈 값\n  .required(\"이름을 입력하세요\") // 비었을 때\n  .min(2, \"2자 이상 입력하세요\") // 2자보다 짧을 때\n  .max(20, ({ max }) => `${max}자까지 가능합니다`); // 함수로 쓰면 기준값을 받음"
          },
          {
            "id": "language-yup-p01-part-2",
            "title": "객체 스키마[object]",
            "content": "import * as yup from \"yup\";\n\nconst userSchema = yup.object({\n  name: yup.string().required(),\n  age: yup.number().required().positive().integer(),\n  email: yup.string().email().required(),\n});",
            "displayContent": "// 객체 스키마[object] — name / age / email\nimport * as yup from \"yup\";\n\nconst userSchema = yup.object({\r // 객체 모양과 필드별 규칙 정의\n  name: yup.string().required(),\r // 문자열 → 필수\n  age: yup.number().required().positive().integer(),\r // 숫자 → 필수 → 0보다 큼 → 정수\n  email: yup.string().email().required(),\r // 문자열 → 이메일 형식 → 필수\n});"
          },
          {
            "id": "language-yup-p01-part-3",
            "title": "배열 of[array of]",
            "content": "import * as yup from \"yup\";\n\nconst tagsSchema = yup\n  .array()\n  .of(yup.string().required())\n  .min(1)\n  .required();",
            "displayContent": "// 배열 of[array of]\nimport * as yup from \"yup\";\n\nconst tagsSchema = yup // 태그 배열 스키마\n  .array() // 배열 타입\n  .of(yup.string().required()) // 각 요소 = 필수 문자열\n  .min(1) // 배열에서는 최소 개수 → 1개 이상\n  .required(); // 배열 자체도 필수"
          },
          {
            "id": "language-yup-p01-part-4",
            "title": "필수·널·선택[required nullable optional]",
            "content": "import * as yup from \"yup\";\n\nconst requiredName = yup.string().required();\nconst nullableBio = yup.string().nullable();\nconst optionalNick = yup.string().optional();",
            "displayContent": "// 필수[required] · 널 허용[nullable] · 선택[optional]\nimport * as yup from \"yup\";\n\nconst requiredName = yup.string().required();\r // undefined·null·빈 문자열 거부\nconst nullableBio = yup.string().nullable();\r // null 허용\nconst optionalNick = yup.string().optional();\r // undefined 허용 (값 생략 가능)"
          },
          {
            "id": "language-yup-p01-part-5",
            "title": "email · matches · oneOf",
            "content": "import * as yup from \"yup\";\n\nconst emailSchema = yup.string().email().required();\nconst codeSchema = yup.string().matches(/^[A-Z]{3}$/).required();\nconst roleSchema = yup.string().oneOf([\"admin\", \"member\"]).required();",
            "displayContent": "// 이메일[email] · 정규식[matches] · 허용값[oneOf]\nimport * as yup from \"yup\";\n\nconst emailSchema = yup.string().email().required();\r // a@b.c 형식만\nconst codeSchema = yup.string().matches(/^[A-Z]{3}$/).required();\r // 대문자 정확히 3개 → \"ABC\" 통과\nconst roleSchema = yup.string().oneOf([\"admin\", \"member\"]).required();\r // 목록 안의 값만 허용"
          },
          {
            "id": "language-yup-p01-part-6",
            "title": "숫자 min/max integer positive",
            "content": "import * as yup from \"yup\";\n\nconst ageSchema = yup\n  .number()\n  .required()\n  .integer()\n  .positive()\n  .min(1)\n  .max(120);",
            "displayContent": "// 숫자[number] — min / max / integer / positive\nimport * as yup from \"yup\";\n\nconst ageSchema = yup\r // 메서드마다 규칙을 하나씩 추가\n  .number()\r // 숫자 타입\n  .required()\r // 값 필수\n  .integer()\r // 소수 불가 → 1.5 실패\n  .positive()\r // 0보다 큼\n  .min(1)\r // 1 이상\n  .max(120);\r // 120 이하"
          },
          {
            "id": "language-yup-p01-part-13",
            "title": "빈 숫자 입력[transform / typeError]",
            "content": "import * as yup from \"yup\";\n\nconst priceSchema = yup\n  .number()\n  .transform((value, original) => (original === \"\" ? undefined : value))\n  .typeError(\"숫자를 입력하세요\")\n  .required(\"가격을 입력하세요\");",
            "displayContent": "// 빈 숫자 입력[transform / typeError] — \"\"이 NaN이 되어 알 수 없는 오류가 뜰 때\nimport * as yup from \"yup\";\n\nconst priceSchema = yup // 가격 입력칸\n  .number() // \"\"은 NaN으로 바뀜\n  .transform((value, original) => (original === \"\" ? undefined : value)) // 원래 입력이 비었으면 값 없음으로\n  .typeError(\"숫자를 입력하세요\") // \"abc\"처럼 숫자가 아닐 때\n  .required(\"가격을 입력하세요\"); // 빈 칸일 때 이 메시지가 나옴"
          },
          {
            "id": "language-yup-p01-part-8",
            "title": "폼 스키마[agree boolean]",
            "content": "import * as yup from \"yup\";\n\nconst formSchema = yup.object({\n  email: yup.string().email().required(),\n  agree: yup.boolean().oneOf([true]).required(),\n});",
            "displayContent": "// 폼 스키마[form] — 동의[agree]는 true만 허용\nimport * as yup from \"yup\";\n\nconst formSchema = yup.object({\r // 폼 전체\n  email: yup.string().email().required(),\r // 이메일 필수\n  agree: yup.boolean().oneOf([true]).required(),\r // false면 실패 → 체크해야 통과\n});"
          },
          {
            "id": "language-yup-p01-part-14",
            "title": "조건부 필수[when]",
            "content": "import * as yup from \"yup\";\n\nconst schema = yup.object({\n  isCompany: yup.boolean(),\n  bizNo: yup.string().when(\"isCompany\", {\n    is: true,\n    then: (base) => base.required(\"사업자번호를 입력하세요\"),\n    otherwise: (base) => base.optional(),\n  }),\n});",
            "displayContent": "// 조건부 필수[when]\nimport * as yup from \"yup\";\n\nconst schema = yup.object({ // 사업자일 때만 번호를 요구\n  isCompany: yup.boolean(), // 조건이 되는 필드\n  bizNo: yup.string().when(\"isCompany\", { // isCompany 값을 보고 규칙을 고름\n    is: true, // 이 값이면\n    then: (base) => base.required(\"사업자번호를 입력하세요\"), // 필수. v1부터 함수로 쓴다\n    otherwise: (base) => base.optional(), // 아니면 생략 가능\n  }),\n});"
          },
          {
            "id": "language-yup-p01-part-15",
            "title": "비밀번호 확인[ref]",
            "content": "import * as yup from \"yup\";\n\nconst schema = yup.object({\n  password: yup.string().required().min(8),\n  confirm: yup\n    .string()\n    .required(\"한 번 더 입력하세요\")\n    .oneOf([yup.ref(\"password\")], \"비밀번호가 다릅니다\"),\n});",
            "displayContent": "// 비밀번호 확인[ref]\nimport * as yup from \"yup\";\n\nconst schema = yup.object({ // 두 입력이 같아야 통과\n  password: yup.string().required().min(8), // 기준 필드\n  confirm: yup // 확인 필드\n    .string() // 문자열\n    .required(\"한 번 더 입력하세요\") // 빈 값 거부\n    .oneOf([yup.ref(\"password\")], \"비밀번호가 다릅니다\"), // ref = 다른 필드의 값\n});"
          },
          {
            "id": "language-yup-p01-part-16",
            "title": "직접 만든 규칙[test]",
            "content": "import * as yup from \"yup\";\n\nconst idSchema = yup\n  .string()\n  .required()\n  .test(\n    \"no-space\",\n    \"공백은 쓸 수 없습니다\",\n    (value) => !/\\s/.test(value),\n  );",
            "displayContent": "// 직접 만든 규칙[test]\nimport * as yup from \"yup\";\n\nconst idSchema = yup // 내장 규칙으로 안 되는 검사\n  .string() // 문자열\n  .required() // 필수\n  .test( // 이름, 메시지, 검사 함수 순서\n    \"no-space\", // 규칙 이름\n    \"공백은 쓸 수 없습니다\", // 실패 메시지\n    (value) => !/\\s/.test(value), // true면 통과. async 함수도 가능\n  );"
          },
          {
            "id": "language-yup-p01-part-9",
            "title": "validate · abortEarly",
            "content": "import * as yup from \"yup\";\n\nconst schema = yup.object({\n  name: yup.string().required(),\n  age: yup.number().required().min(18),\n});\n\nawait schema.validate(\n  { name: \"\", age: 10 },\n  { abortEarly: false },\n);",
            "displayContent": "// 검증[validate] — abortEarly: false 면 오류 전부 수집\nimport * as yup from \"yup\";\n\nconst schema = yup.object({\r // 검증 규칙\n  name: yup.string().required(),\r // \"\"이면 실패\n  age: yup.number().required().min(18),\r // 10이면 실패\n});\n\nawait schema.validate(\r // 실패하면 ValidationError를 throw\n  { name: \"\", age: 10 },\r // 둘 다 틀린 입력\n  { abortEarly: false },\r // 첫 오류에서 멈추지 않음 → errors 2개\n);"
          },
          {
            "id": "language-yup-p01-part-10",
            "title": "isValid",
            "content": "import * as yup from \"yup\";\n\nconst schema = yup.object({ name: yup.string().required() });\nconst ok = await schema.isValid({ name: \"kim\" });",
            "displayContent": "// 유효 여부[isValid] — boolean만 필요할 때\nimport * as yup from \"yup\";\n\nconst schema = yup.object({ name: yup.string().required() });\r // name 필수\nconst ok = await schema.isValid({ name: \"kim\" });\n// 결과: true"
          },
          {
            "id": "language-yup-p01-part-11",
            "title": "InferType",
            "content": "import { InferType, object, string } from \"yup\";\n\nconst userSchema = object({\n  name: string().required(),\n});\ntype User = InferType<typeof userSchema>;",
            "displayContent": "// 타입 추론[InferType] — 스키마에서 TS 타입 뽑기\nimport { InferType, object, string } from \"yup\";\n\nconst userSchema = object({\r // 개별 import라 yup. 없이 사용\n  name: string().required(),\r // required → 타입이 string (undefined 제외)\n});\ntype User = InferType<typeof userSchema>;\n// 결과: { name: string }"
          }
        ]
      },
      {
        "id": "language-regex-for-javascript-p01",
        "title": "핵심 패턴",
        "fileName": "P01.핵심-패턴.yaml",
        "sourcePath": "assets/raw/syntax/regex-for-javascript/P01.핵심-패턴.yaml",
        "language": "javascript",
        "section": "RegEx",
        "parts": [
          {
            "id": "language-regex-for-javascript-p01-part-1",
            "title": "리터럴[literal] / 생성자[constructor]",
            "content": "/hello/gi.test('Hello World');\nnew RegExp('hello', 'gi').test('HELLO');",
            "displayContent": "// 리터럴[literal] / 생성자[constructor]\n/hello/gi.test('Hello World');                 // true\nnew RegExp('hello', 'gi').test('HELLO');       // true"
          },
          {
            "id": "language-regex-for-javascript-p01-part-2",
            "title": "플래그[flag]",
            "content": "'aAa'.match(/a/g);\n'aAa'.match(/a/gi);",
            "displayContent": "// 플래그[flag]\n'aAa'.match(/a/g);   // ['a', 'a']\n'aAa'.match(/a/gi);  // ['a', 'A', 'a']"
          },
          {
            "id": "language-regex-for-javascript-p01-part-3",
            "title": "앵커[anchor]",
            "content": "'Hello World'.match(/^Hello/);\n'Hello World'.match(/World$/);",
            "displayContent": "// 앵커[anchor]\n'Hello World'.match(/^Hello/);  // ['Hello']\n'Hello World'.match(/World$/);  // ['World']"
          },
          {
            "id": "language-regex-for-javascript-p01-part-4",
            "title": "문자 클래스[character class]",
            "content": "'ab12'.match(/\\d/g);\n'ab12'.match(/\\w/g);\n'a b'.match(/\\s/g);",
            "displayContent": "// 문자 클래스[character class]\n'ab12'.match(/\\d/g);  // ['1', '2']\n'ab12'.match(/\\w/g);  // ['a', 'b', '1', '2']\n'a b'.match(/\\s/g);   // [' ']"
          },
          {
            "id": "language-regex-for-javascript-p01-part-5",
            "title": "문자셋[character set]",
            "content": "'grey gray'.match(/gr[ae]y/g);\n'hello123'.match(/[^a-z]+/g);",
            "displayContent": "// 문자셋[character set]\n'grey gray'.match(/gr[ae]y/g);   // ['grey', 'gray']\n'hello123'.match(/[^a-z]+/g);    // ['123']"
          },
          {
            "id": "language-regex-for-javascript-p01-part-14",
            "title": "특수 문자 이스케이프[\\. \\( \\?]",
            "content": "'cat cut ct'.match(/c.t/g);\n'b.js bxjs'.match(/b.js/g);\n'b.js bxjs'.match(/b\\.js/g);\n'sum(1)'.match(/sum\\(\\d\\)/);",
            "displayContent": "// 특수 문자 이스케이프[\\. \\( \\?]\n'cat cut ct'.match(/c.t/g);  // ['cat', 'cut'] (. = 아무 글자 하나)\n'b.js bxjs'.match(/b.js/g);  // ['b.js', 'bxjs'] (점을 그대로 쓰면 bxjs도 걸림)\n'b.js bxjs'.match(/b\\.js/g);  // ['b.js'] (\\. = 진짜 점)\n'sum(1)'.match(/sum\\(\\d\\)/);  // ['sum(1)'] (괄호도 \\( \\) 로)"
          },
          {
            "id": "language-regex-for-javascript-p01-part-6",
            "title": "수량자[quantifier]",
            "content": "'gry'.match(/gra*y/);\n'gray'.match(/gra?y/);\n'graaay'.match(/gra+y/);\n'graay'.match(/gra{2}y/);",
            "displayContent": "// 수량자[quantifier]\n'gry'.match(/gra*y/);        // ['gry']\n'gray'.match(/gra?y/);       // ['gray']\n'graaay'.match(/gra+y/);     // ['graaay']\n'graay'.match(/gra{2}y/);    // ['graay']"
          },
          {
            "id": "language-regex-for-javascript-p01-part-7",
            "title": "그룹[group]",
            "content": "'2026-03-18'.match(/(\\d{4})-(\\d{2})-(\\d{2})/);",
            "displayContent": "// 그룹[group]\n'2026-03-18'.match(/(\\d{4})-(\\d{2})-(\\d{2})/);\n// ['2026-03-18', '2026', '03', '18']"
          },
          {
            "id": "language-regex-for-javascript-p01-part-8",
            "title": "네임드 그룹[named group]",
            "content": "var dateMatch = '2026-03-18'.match(/(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/);\ndateMatch.groups.year;\ndateMatch.groups.month;\ndateMatch.groups.day;",
            "displayContent": "// 네임드 그룹[named group]\nvar dateMatch = '2026-03-18'.match(/(?<year>\\d{4})-(?<month>\\d{2})-(?<day>\\d{2})/); // (?<이름>패턴) → groups.year로 꺼냄\ndateMatch.groups.year;   // '2026'\ndateMatch.groups.month;  // '03'\ndateMatch.groups.day;    // '18'"
          },
          {
            "id": "language-regex-for-javascript-p01-part-9",
            "title": "전방탐색[lookahead]",
            "content": "'100px 200em 50px'.match(/\\d+(?=px)/g);\n'100px 200em 50px'.match(/\\d+(?!px|\\d)/g);",
            "displayContent": "// 전방탐색[lookahead] — 뒤에 오는 것을 검사만 하고 결과에는 넣지 않음\n'100px 200em 50px'.match(/\\d+(?=px)/g);  // ['100', '50']\n// (?!…)는 부정. \\d도 함께 막아야 100이 10으로 잘려 걸리지 않는다\n'100px 200em 50px'.match(/\\d+(?!px|\\d)/g);  // ['200']"
          },
          {
            "id": "language-regex-for-javascript-p01-part-10",
            "title": "후방탐색[lookbehind]",
            "content": "'$100 £200 $50'.match(/(?<=\\$)\\d+/g);\n'$100 £200 $50'.match(/(?<![$\\d])\\d+/g);",
            "displayContent": "// 후방탐색[lookbehind] — 앞에 있는 것을 검사만 함\n'$100 £200 $50'.match(/(?<=\\$)\\d+/g);  // ['100', '50']\n// (?<!…)는 부정. $ 뒤도, 숫자 중간도 아닌 곳에서 시작\n'$100 £200 $50'.match(/(?<![$\\d])\\d+/g);  // ['200']"
          },
          {
            "id": "language-regex-for-javascript-p01-part-12",
            "title": "실용 패턴[practical pattern] - 전화번호[phone number]",
            "content": "var phoneRe = /\\d{2,3}[-.\\s]\\d{3,4}[-.\\s]\\d{4}/;\nphoneRe.test('010-1234-5678');",
            "displayContent": "// 실용 패턴[practical pattern] - 전화번호[phone number]\nvar phoneRe = /\\d{2,3}[-.\\s]\\d{3,4}[-.\\s]\\d{4}/; // 2~3자리 구분자 3~4자리 구분자 4자리\nphoneRe.test('010-1234-5678'); // true"
          }
        ]
      },
      {
        "id": "language-regex-for-javascript-p02",
        "title": "실무 추출",
        "fileName": "P02.실무-추출.yaml",
        "sourcePath": "assets/raw/syntax/regex-for-javascript/P02.실무-추출.yaml",
        "language": "javascript",
        "section": "RegEx",
        "parts": [
          {
            "id": "language-regex-for-javascript-p02-part-2",
            "title": "숫자와 확장자 사이 텍스트[capture group]",
            "content": "'123테스트.mp4'.match(/\\d+(.*?)\\.mp4/)[1];",
            "displayContent": "// 숫자와 확장자 사이 텍스트[capture group]\n'123테스트.mp4'.match(/\\d+(.*?)\\.mp4/)[1];\n// 결과: 테스트"
          },
          {
            "id": "language-regex-for-javascript-p02-part-3",
            "title": "여러 줄 함수 호출 찾기[multiline match]",
            "content": "var fnSource = `functionAAAAA(a,\n  b,\n  c)`;\nfnSource.match(/functionAAAAA\\([\\s\\S]*?\\)/)[0];",
            "displayContent": "// 여러 줄 함수 호출 찾기[multiline match] — [\\s\\S]는 줄바꿈 포함 아무 문자\nvar fnSource = `functionAAAAA(a,\n  b,\n  c)`;\nfnSource.match(/functionAAAAA\\([\\s\\S]*?\\)/)[0]; // *? = 가장 짧게 → 첫 ) 에서 멈춤\n// 결과: functionAAAAA(a, ... c) 전체"
          },
          {
            "id": "language-regex-for-javascript-p02-part-4",
            "title": "key=value 반복 추출[matchAll]",
            "content": "var logText = 'A=111,B=222,C=333';\nArray.from(logText.matchAll(/(\\w+)=(\\d+)/g), item => ({\n  key: item[1],\n  value: item[2],\n}));",
            "displayContent": "// key=value 반복 추출[matchAll]\nvar logText = 'A=111,B=222,C=333'; // 키=값 쌍 3개\nArray.from(logText.matchAll(/(\\w+)=(\\d+)/g), item => ({ // 매치마다 두 번째 인자 함수로 변환\n  key: item[1], // 1번 그룹 → 'A'\n  value: item[2], // 2번 그룹 → '111'\n}));\n// 결과: [{ key:'A', value:'111' }, { key:'B', value:'222' }, { key:'C', value:'333' }]"
          },
          {
            "id": "language-regex-for-javascript-p02-part-5",
            "title": "태그 안 내용 추출[lookbehind + lookahead]",
            "content": "'<title>Hello</title>'.match(/(?<=<title>).*?(?=<\\/title>)/)[0];",
            "displayContent": "// 태그 안 내용 추출[lookbehind + lookahead]\n'<title>Hello</title>'.match(/(?<=<title>).*?(?=<\\/title>)/)[0];\n// 결과: Hello"
          }
        ]
      },
      {
        "id": "language-regex-for-javascript-p03",
        "title": "VSCode 실무검색",
        "fileName": "P03.VSCode-실무검색.yaml",
        "sourcePath": "assets/raw/syntax/regex-for-javascript/P03.VSCode-실무검색.yaml",
        "language": "javascript",
        "section": "RegEx",
        "parts": [
          {
            "id": "language-regex-for-javascript-p03-part-1",
            "title": "함수 호출만[\\bAAA\\s*\\(]",
            "content": "var code = \"AAA(); const x = AAA(1);\";\ncode.match(/\\bAAA\\s*\\(/g);",
            "displayContent": "// 함수 호출만[\\bAAA\\s*\\(]\n// VS Code: Ctrl+Shift+F → Regex ON\n// 정의·주석도 같이 잡힐 수 있음\nvar code = \"AAA(); const x = AAA(1);\";\ncode.match(/\\bAAA\\s*\\(/g);\n// 결과: ['AAA(', 'AAA(']"
          },
          {
            "id": "language-regex-for-javascript-p03-part-2",
            "title": "정의부 제외 호출[lookbehind]",
            "content": "var src = \"function AAA() {}\\nAAA();\";\nsrc.match(/(?<!function\\s)\\bAAA\\s*\\(/g);",
            "displayContent": "// 정의부 제외 호출[lookbehind]\n// function AAA( 는 빼고 호출만 (JS/TS용)\nvar src = \"function AAA() {}\\nAAA();\";\nsrc.match(/(?<!function\\s)\\bAAA\\s*\\(/g);\n// 결과: ['AAA(']"
          },
          {
            "id": "language-regex-for-javascript-p03-part-3",
            "title": "주석 줄 제외[negative lookahead]",
            "content": "var code = \"// AAA()\\nAAA()\";\ncode.match(/^(?!\\s*\\/\\/).*?\\bAAA\\s*\\(/m);",
            "displayContent": "// 주석 줄 제외[negative lookahead]\nvar code = \"// AAA()\\nAAA()\"; // 첫 줄은 주석, 둘째 줄이 실제 호출\ncode.match(/^(?!\\s*\\/\\/).*?\\bAAA\\s*\\(/m);\n// 결과: 두 번째 줄의 AAA("
          },
          {
            "id": "language-regex-for-javascript-p03-part-4",
            "title": "확장자 앞 글자[lookaround]",
            "content": "\"123abc.mp4\".match(/(?<=\\d+)[A-Za-z]+(?=\\.)/)[0];",
            "displayContent": "// 확장자 앞 글자[lookaround]\n// 123abc.mp4 → abc\n\"123abc.mp4\".match(/(?<=\\d+)[A-Za-z]+(?=\\.)/)[0];\n// 결과: abc"
          },
          {
            "id": "language-regex-for-javascript-p03-part-6",
            "title": "error 줄만[^ $ m]",
            "content": "var log = \"error: xxx\\ninfo: yyy\\nerror: zzz\";\nlog.match(/^error:.*$/gm);",
            "displayContent": "// error 줄만[^ $ m]\nvar log = \"error: xxx\\ninfo: yyy\\nerror: zzz\";\r // 줄바꿈으로 나뉜 3줄\nlog.match(/^error:.*$/gm);\n// 결과: ['error: xxx', 'error: zzz']"
          },
          {
            "id": "language-regex-for-javascript-p03-part-7",
            "title": "파일명 숫자만[\\d+]",
            "content": "\"img_001.png\".match(/\\d+/)[0];\n\"img_002.png\".match(/\\d+/)[0];",
            "displayContent": "// 파일명 숫자만[\\d+]\n\"img_001.png\".match(/\\d+/)[0];\r // 첫 숫자 묶음 → '001'\n\"img_002.png\".match(/\\d+/)[0];\n// 결과: 001 / 002"
          },
          {
            "id": "language-regex-for-javascript-p03-part-8",
            "title": "실무용 이메일[email]",
            "content": "var emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\nemailRe.test(\"user@email.com\");",
            "displayContent": "// 실무용 이메일[email] — 완벽 검증이 아니라 오타 거르기\nvar emailRe = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;\nemailRe.test(\"user@email.com\");\n// 결과: true"
          },
          {
            "id": "language-regex-for-javascript-p03-part-9",
            "title": "문자열 안 호출 제외[lookbehind]",
            "content": "var src = 'const a = \"AAA()\";\\nAAA();';\nsrc.match(/(?<![\"'`])\\bAAA\\s*\\(/g);",
            "displayContent": "// 문자열 안 호출 제외[lookbehind] — 단순 버전\n// 따옴표 안 AAA()는 빼고, 코드의 AAA()만\nvar src = 'const a = \"AAA()\";\\nAAA();';\nsrc.match(/(?<![\"'`])\\bAAA\\s*\\(/g);\n// 결과: ['AAA(']  (문자열 쪽은 제외 시도)"
          }
        ]
      }
    ]
  },
  {
    "id": "python",
    "label": "Python",
    "folderName": "python",
    "lessons": [
      {
        "id": "language-python-p01",
        "title": "기본 패턴",
        "fileName": "P01.기본-패턴.yaml",
        "sourcePath": "assets/raw/syntax/python/P01.기본-패턴.yaml",
        "language": "python",
        "parts": [
          {
            "id": "language-python-p01-part-1",
            "title": "기본 타입[int float str bool]",
            "content": "user_name = \"kim\"\nuser_age = 30\nscore = 4.5\nis_admin = True\nprint(user_name, user_age, score, is_admin)",
            "displayContent": "# 기본 타입[int float str bool]\nuser_name = \"kim\" # str, 타입 선언 없이 대입\nuser_age = 30 # int\nscore = 4.5 # float\nis_admin = True # 참거짓은 대문자로 시작(True, False)\nprint(user_name, user_age, score, is_admin) # kim 30 4.5 True"
          },
          {
            "id": "language-python-p01-part-2",
            "title": "리스트[list]",
            "content": "skills = [\"python\", \"sql\"]\nprint(skills[0])",
            "displayContent": "# 리스트[list]\nskills = [\"python\", \"sql\"] # 순서 있는 목록, 0번부터\nprint(skills[0])\n# 결과: python"
          },
          {
            "id": "language-python-p01-part-11",
            "title": "자르기[slicing]",
            "content": "nums = [10, 20, 30, 40]\nprint(nums[1:3])\nprint(nums[:2], nums[-1])\nprint(nums[::-1])",
            "displayContent": "# 자르기[slicing]\nnums = [10, 20, 30, 40] # 원본은 바뀌지 않음\nprint(nums[1:3]) # [20, 30] (끝 번호는 포함 안 함)\nprint(nums[:2], nums[-1]) # 앞 2개, 마지막 하나 → [10, 20] 40\nprint(nums[::-1]) # 뒤집기 → [40, 30, 20, 10]"
          },
          {
            "id": "language-python-p01-part-3",
            "title": "딕셔너리[dict = JSON]",
            "content": "user = {\n    \"name\": \"kim\",\n    \"age\": 30,\n    \"skills\": [\"python\", \"sql\"],\n}\nprint(user[\"name\"])",
            "displayContent": "# 딕셔너리[dict = JSON]\n# 실무 데이터는 list + dict 조합이 대부분이다\nuser = {\n    \"name\": \"kim\", # 키: 값\n    \"age\": 30, # 값은 숫자도 가능\n    \"skills\": [\"python\", \"sql\"], # 값으로 리스트도 가능\n}\nprint(user[\"name\"]) # kim"
          },
          {
            "id": "language-python-p01-part-4",
            "title": "None - 값 없음[None]",
            "content": "email = None\nprint(email)",
            "displayContent": "# None - 값 없음[None]\nemail = None # 값 없음. 비교는 is None으로\nprint(email) # None"
          },
          {
            "id": "language-python-p01-part-5",
            "title": "조건문[if]",
            "content": "if user[\"age\"] > 20:\n    print(\"성인\")",
            "displayContent": "# 조건문[if]\nif user[\"age\"] > 20: # 중괄호 대신 콜론과 들여쓰기로 블록을 나눔\n    print(\"성인\") # 들여쓴 줄만 if 블록"
          },
          {
            "id": "language-python-p01-part-12",
            "title": "여러 갈래[elif]",
            "content": "score = 85\nif score >= 90:\n    grade = \"A\"\nelif score >= 80:\n    grade = \"B\"\nelse:\n    grade = \"C\"\nlabel = \"통과\" if score >= 60 else \"재시험\"\nprint(grade, label)",
            "displayContent": "# 여러 갈래[elif]\nscore = 85 # 검사할 값\nif score >= 90: # 위에서부터 차례로 검사\n    grade = \"A\" # 90 이상\nelif score >= 80: # 앞이 거짓일 때만 검사\n    grade = \"B\" # 80 이상 90 미만\nelse: # 모두 거짓\n    grade = \"C\" # 80 미만\nlabel = \"통과\" if score >= 60 else \"재시험\" # 한 줄 조건식: 참일 때 if 조건 else 거짓일 때\nprint(grade, label)\n# 결과: B 통과"
          },
          {
            "id": "language-python-p01-part-6",
            "title": "값 없을 때[if not get]",
            "content": "if not user.get(\"email\"):\n    print(\"이메일 없음\")",
            "displayContent": "# 값 없을 때[if not get] — 실무 핵심\nif not user.get(\"email\"):\n    print(\"이메일 없음\") # 키가 없거나 빈 값이면 실행"
          },
          {
            "id": "language-python-p01-part-7",
            "title": "리스트 순회[for]",
            "content": "for skill in user[\"skills\"]:\n    print(skill)",
            "displayContent": "# 리스트 순회[for]\nfor skill in user[\"skills\"]: # 리스트 요소를 하나씩 skill에\n    print(skill) # python, sql 순서로 출력"
          },
          {
            "id": "language-python-p01-part-8",
            "title": "딕셔너리 순회[items]",
            "content": "for key, value in user.items():\n    print(key, value)",
            "displayContent": "# 딕셔너리 순회[items]\nfor key, value in user.items(): # (키, 값) 쌍을 하나씩 꺼냄\n    print(key, value) # name kim → age 30 → ..."
          },
          {
            "id": "language-python-p01-part-9",
            "title": "함수[def] - 한 역할",
            "content": "def get_user_name(user):\n    return user[\"name\"]\n\nprint(get_user_name(user))",
            "displayContent": "# 함수[def] - 한 역할\ndef get_user_name(user): # def 이름(인자): 로 함수 정의\n    return user[\"name\"] # return이 없으면 None 반환\n\nprint(get_user_name(user)) # kim"
          },
          {
            "id": "language-python-p01-part-13",
            "title": "기본값 함정[mutable default]",
            "content": "def add_item(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items\n\nprint(add_item(\"a\"), add_item(\"b\"))",
            "displayContent": "# 기본값 함정[mutable default]\n# def add_item(item, items=[]): 처럼 쓰면 목록 하나를 모든 호출이 같이 쓴다\ndef add_item(item, items=None): # 기본값은 None으로 두고\n    if items is None: # None 비교는 == 대신 is\n        items = [] # 호출할 때마다 새 목록\n    items.append(item) # 끝에 추가\n    return items # 만든 목록을 돌려줌\n\nprint(add_item(\"a\"), add_item(\"b\"))\n# 결과: ['a'] ['b']"
          },
          {
            "id": "language-python-p01-part-14",
            "title": "타입 힌트[type hints]",
            "content": "def find_user(users: list[dict], name: str) -> dict | None:\n    for user in users:\n        if user[\"name\"] == name:\n            return user\n    return None\n\nprint(find_user([{\"name\": \"kim\"}], \"lee\"))",
            "displayContent": "# 타입 힌트[type hints]\ndef find_user(users: list[dict], name: str) -> dict | None: # 인자와 반환 타입. 실행할 때 강제되지는 않음\n    for user in users: # 하나씩 확인\n        if user[\"name\"] == name: # 이름이 같으면\n            return user # 바로 반환\n    return None # 못 찾음\n\nprint(find_user([{\"name\": \"kim\"}], \"lee\"))\n# 결과: None"
          },
          {
            "id": "language-python-p01-part-10",
            "title": "get 안전 접근[get]",
            "content": "print(user.get(\"name\"))\nprint(user.get(\"email\"))\nprint(user.get(\"email\", \"없음\"))",
            "displayContent": "# get 안전 접근[get]\n# user[\"name\"] = 키가 확실할 때\n# user.get(\"name\") = 없을 수도 있을 때\nprint(user.get(\"name\"))\nprint(user.get(\"email\")) # 키가 없으면 None\nprint(user.get(\"email\", \"없음\")) # 두 번째 인자 = 없을 때 쓸 기본값\n# 결과: kim / None / 없음"
          }
        ]
      },
      {
        "id": "language-python-p02",
        "title": "실무 패턴",
        "fileName": "P02.실무-패턴.yaml",
        "sourcePath": "assets/raw/syntax/python/P02.실무-패턴.yaml",
        "language": "python",
        "parts": [
          {
            "id": "language-python-p02-part-1",
            "title": "예제 데이터[list of dict]",
            "content": "users = [\n    {\"name\": \"kim\", \"age\": 30},\n    {\"name\": \"lee\", \"age\": 20},\n    {\"name\": \"park\", \"age\": 25},\n]",
            "displayContent": "# 예제 데이터[list of dict]\nusers = [ # dict를 담은 리스트 = JSON 배열\n    {\"name\": \"kim\", \"age\": 30}, # users[0]\n    {\"name\": \"lee\", \"age\": 20}, # users[1]\n    {\"name\": \"park\", \"age\": 25}, # users[2]\n]"
          },
          {
            "id": "language-python-p02-part-2",
            "title": "필터[list comprehension]",
            "content": "adults = [u for u in users if u[\"age\"] >= 25]\nadult_names = [u[\"name\"] for u in users if u[\"age\"] >= 25]\nprint(len(adults), adult_names)",
            "displayContent": "# 필터[list comprehension]\nadults = [u for u in users if u[\"age\"] >= 25] # users의 u 중 25세 이상인 u 모음\nadult_names = [u[\"name\"] for u in users if u[\"age\"] >= 25] # 거르면서 이름만 꺼냄\nprint(len(adults), adult_names)\n# 결과: 2 ['kim', 'park']"
          },
          {
            "id": "language-python-p02-part-3",
            "title": "변환[list comprehension]",
            "content": "names = [u[\"name\"] for u in users]\nprint(names)",
            "displayContent": "# 변환[list comprehension]\n# 이름만 리스트로 만들기\nnames = [u[\"name\"] for u in users]\nprint(names)\n# 결과: ['kim', 'lee', 'park']"
          },
          {
            "id": "language-python-p02-part-13",
            "title": "딕셔너리로 만들기[dict comprehension]",
            "content": "age_by_name = {u[\"name\"]: u[\"age\"] for u in users}\nprint(age_by_name[\"kim\"])",
            "displayContent": "# 딕셔너리로 만들기[dict comprehension]\nage_by_name = {u[\"name\"]: u[\"age\"] for u in users} # 키: 값 for … → 이름으로 바로 찾는 조회표\nprint(age_by_name[\"kim\"])\n# 결과: 30"
          },
          {
            "id": "language-python-p02-part-6",
            "title": "값 추가[dict assign]",
            "content": "user = {\"name\": \"kim\"}\nuser[\"email\"] = \"a@a.com\"\nprint(user[\"email\"])",
            "displayContent": "# 값 추가[dict assign]\nuser = {\"name\": \"kim\"} # email 키가 없음\nuser[\"email\"] = \"a@a.com\" # 없는 키에 넣으면 추가, 있으면 덮어씀\nprint(user[\"email\"])\n# 결과: a@a.com"
          },
          {
            "id": "language-python-p02-part-7",
            "title": "정렬[sorted key]",
            "content": "sorted_users = sorted(users, key=lambda u: u[\"age\"], reverse=True)\nprint(sorted_users[0][\"name\"])",
            "displayContent": "# 정렬[sorted key]\nsorted_users = sorted(users, key=lambda u: u[\"age\"], reverse=True) # lambda u: 정렬 기준 = 나이, reverse → 큰 순\nprint(sorted_users[0][\"name\"])\n# 결과: kim"
          },
          {
            "id": "language-python-p02-part-8",
            "title": "예외 처리[try except]",
            "content": "try:\n    age = int(\"abc\")\nexcept ValueError:\n    age = 0\nprint(age)",
            "displayContent": "# 예외 처리[try except]\n# 프로그램이 죽지 않게 막는 장치\ntry:\n    age = int(\"abc\") # 숫자가 아니라 ValueError 발생\nexcept ValueError: # 그 에러가 나면 여기로\n    age = 0 # 기본값으로 대체\nprint(age)\n# 결과: 0"
          },
          {
            "id": "language-python-p02-part-14",
            "title": "예외 던지기[raise]",
            "content": "def parse_age(text):\n    try:\n        age = int(text)\n    except ValueError as err:\n        raise ValueError(f\"나이가 숫자가 아님: {text}\") from err\n    if age < 0:\n        raise ValueError(\"나이는 0 이상\")\n    return age\n\nprint(parse_age(\"30\"))",
            "displayContent": "# 예외 던지기[raise]\ndef parse_age(text): # 잘못된 입력을 알려 주는 함수\n    try: # 실패할 수 있는 변환\n        age = int(text) # 숫자가 아니면 ValueError\n    except ValueError as err: # 원래 예외를 err로 받음\n        raise ValueError(f\"나이가 숫자가 아님: {text}\") from err # from = 원인도 함께 남김\n    if age < 0: # 숫자지만 말이 안 되는 값\n        raise ValueError(\"나이는 0 이상\") # 호출한 쪽에서 except로 처리\n    return age # 정상 값\n\nprint(parse_age(\"30\"))\n# 결과: 30"
          },
          {
            "id": "language-python-p02-part-9",
            "title": "JSON 파싱[json.loads]",
            "content": "import json\n\ndata = json.loads('{\"name\": \"kim\"}')\nprint(data[\"name\"])",
            "displayContent": "# JSON 파싱[json.loads]\n# API / 로그 / 설정 = 거의 다 JSON\nimport json\n\ndata = json.loads('{\"name\": \"kim\"}') # JSON 문자열 → dict\nprint(data[\"name\"]) # kim"
          },
          {
            "id": "language-python-p02-part-10",
            "title": "JSON 문자열화[json.dumps]",
            "content": "import json\n\ntext = json.dumps({\"name\": \"kim\", \"age\": 30})\nprint(text)",
            "displayContent": "# JSON 문자열화[json.dumps]\nimport json\n\ntext = json.dumps({\"name\": \"kim\", \"age\": 30}) # 파이썬 값 → JSON 문자열\nprint(text) # {\"name\": \"kim\", \"age\": 30}"
          },
          {
            "id": "language-python-p02-part-11",
            "title": "클래스 최소[class]",
            "content": "class User:\n    def __init__(self, name):\n        self.name = name\n\nu = User(\"kim\")\nprint(u.name)",
            "displayContent": "# 클래스 최소[class]\n# 실무에서는 데이터 묶음 정도로만 먼저 쓴다\nclass User:\n    def __init__(self, name): # 생성자, self = 만들어지는 객체\n        self.name = name # 객체에 name 속성 저장\n\nu = User(\"kim\") # new 없이 클래스 호출로 생성\nprint(u.name) # kim"
          }
        ]
      },
      {
        "id": "language-python-p03",
        "title": "문자열 파일 비동기",
        "fileName": "P03.문자열-파일-비동기.yaml",
        "sourcePath": "assets/raw/syntax/python/P03.문자열-파일-비동기.yaml",
        "language": "python",
        "parts": [
          {
            "id": "language-python-p03-part-1",
            "title": "포맷 문자열[f-string]",
            "content": "name = \"kim\"\nage = 30\nprint(f\"{name} is {age}\")",
            "displayContent": "# 포맷 문자열[f-string]\nname = \"kim\" # f-string에 넣을 값\nage = 30 # 숫자도 그대로 넣을 수 있음\nprint(f\"{name} is {age}\") # 결과: kim is 30"
          },
          {
            "id": "language-python-p03-part-9",
            "title": "나누고 합치고 다듬기[split / join / strip]",
            "content": "line = \" kim, lee ,park \\n\"\nnames = [name.strip() for name in line.split(\",\")]\nprint(names)\nprint(\"/\".join(names))\nprint(\"a-b-a\".replace(\"a\", \"x\"))",
            "displayContent": "# 나누고 합치고 다듬기[split / join / strip]\nline = \" kim, lee ,park \\n\" # 파일에서 읽은 한 줄\nnames = [name.strip() for name in line.split(\",\")] # 쉼표로 나누고 각각 앞뒤 공백·줄바꿈 제거\nprint(names) # ['kim', 'lee', 'park']\nprint(\"/\".join(names)) # 구분자.join(목록) → kim/lee/park\nprint(\"a-b-a\".replace(\"a\", \"x\")) # 전부 바뀜 → x-b-x"
          },
          {
            "id": "language-python-p03-part-2",
            "title": "파일 읽기[with open]",
            "content": "with open(\"data.txt\", encoding=\"utf-8\") as file:\n    text = file.read()",
            "displayContent": "# 파일 읽기[with open]\nwith open(\"data.txt\", encoding=\"utf-8\") as file: # with 블록이 끝나면 파일이 자동으로 닫힘\n    text = file.read() # 파일 전체를 문자열 하나로"
          },
          {
            "id": "language-python-p03-part-10",
            "title": "파일 쓰기[write]",
            "content": "import json\n\ndata = [{\"name\": \"김\"}]\nwith open(\"users.json\", \"w\", encoding=\"utf-8\") as file:\n    json.dump(data, file, ensure_ascii=False, indent=2)",
            "displayContent": "# 파일 쓰기[write]\nimport json\n\ndata = [{\"name\": \"김\"}] # 저장할 데이터\nwith open(\"users.json\", \"w\", encoding=\"utf-8\") as file: # \"w\"는 기존 내용을 지움. 이어 쓰기는 \"a\"\n    json.dump(data, file, ensure_ascii=False, indent=2) # ensure_ascii=False라야 한글이 그대로 저장됨"
          },
          {
            "id": "language-python-p03-part-11",
            "title": "경로 다루기[pathlib]",
            "content": "from pathlib import Path\n\nbase = Path(\"output\")\nbase.mkdir(parents=True, exist_ok=True)\ntarget = base / \"report.txt\"\ntarget.write_text(\"ok\", encoding=\"utf-8\")\nfor path in base.glob(\"*.txt\"):\n    print(path.name, path.stem, path.suffix)",
            "displayContent": "# 경로 다루기[pathlib]\nfrom pathlib import Path\n\nbase = Path(\"output\") # 문자열 대신 경로 객체\nbase.mkdir(parents=True, exist_ok=True) # 중간 폴더까지 만들고, 이미 있어도 오류 없음\ntarget = base / \"report.txt\" # / 로 경로를 이음. 운영체제마다 다른 구분자를 알아서 처리\ntarget.write_text(\"ok\", encoding=\"utf-8\") # 열고 쓰고 닫기를 한 번에\nfor path in base.glob(\"*.txt\"): # 패턴에 맞는 파일\n    print(path.name, path.stem, path.suffix) # 이름, 확장자 뺀 이름, 확장자\n# 결과: report.txt report .txt"
          },
          {
            "id": "language-python-p03-part-3",
            "title": "인덱스 순회[enumerate]",
            "content": "for index, name in enumerate([\"kim\", \"lee\"]):\n    print(index, name)",
            "displayContent": "# 인덱스 순회[enumerate]\nfor index, name in enumerate([\"kim\", \"lee\"]): # (순번, 값)을 함께 꺼냄. 순번은 0부터\n    print(index, name) # 0 kim → 1 lee"
          },
          {
            "id": "language-python-p03-part-4",
            "title": "묶어 순회[zip]",
            "content": "for name, score in zip([\"kim\", \"lee\"], [90, 80]):\n    print(name, score)",
            "displayContent": "# 묶어 순회[zip]\nfor name, score in zip([\"kim\", \"lee\"], [90, 80]): # 같은 위치끼리 묶음. 짧은 쪽에 맞춰 끝남\n    print(name, score) # kim 90 → lee 80"
          },
          {
            "id": "language-python-p03-part-5",
            "title": "가변 인자[*args / **kwargs]",
            "content": "def log(*args, **kwargs):\n    print(args, kwargs)\n\nlog(1, 2, level=\"info\")",
            "displayContent": "# 가변 인자[*args / **kwargs]\ndef log(*args, **kwargs): # *args 위치 인자 튜플, **kwargs 이름 인자 딕셔너리\n    print(args, kwargs) # 받은 인자를 그대로 확인\n\nlog(1, 2, level=\"info\") # 결과: (1, 2) {'level': 'info'}"
          },
          {
            "id": "language-python-p03-part-6",
            "title": "데이터 클래스[dataclass]",
            "content": "from dataclasses import dataclass\n\n@dataclass\nclass User:\n    name: str\n    age: int = 0",
            "displayContent": "# 데이터 클래스[dataclass]\nfrom dataclasses import dataclass\n\n@dataclass # __init__, __repr__ 등을 자동 생성\nclass User: # 필드만 적으면 생성자가 생김\n    name: str # 타입 힌트가 있는 필드 → User(\"kim\")\n    age: int = 0 # 기본값이 있는 필드는 뒤쪽에 둔다"
          },
          {
            "id": "language-python-p03-part-12",
            "title": "날짜[datetime]",
            "content": "from datetime import datetime, timedelta\n\nstart = datetime.strptime(\"2026-01-31 09:30\", \"%Y-%m-%d %H:%M\")\nend = start + timedelta(days=1, hours=2)\nprint(end.strftime(\"%Y-%m-%d %H:%M\"))\nprint((end - start).days)",
            "displayContent": "# 날짜[datetime]\nfrom datetime import datetime, timedelta\n\nstart = datetime.strptime(\"2026-01-31 09:30\", \"%Y-%m-%d %H:%M\") # 문자열 → 날짜. %m 월, %M 분\nend = start + timedelta(days=1, hours=2) # 더하고 빼기\nprint(end.strftime(\"%Y-%m-%d %H:%M\")) # 날짜 → 문자열\nprint((end - start).days) # 차이의 일수\n# 결과: 2026-02-01 11:30 / 1"
          },
          {
            "id": "language-python-p03-part-13",
            "title": "환경 변수[os.environ]",
            "content": "import os\n\ndebug = os.environ.get(\"DEBUG\", \"false\") == \"true\"\nport = int(os.environ.get(\"PORT\", \"8000\"))\nprint(debug, port)",
            "displayContent": "# 환경 변수[os.environ]\nimport os\n\ndebug = os.environ.get(\"DEBUG\", \"false\") == \"true\" # 값은 항상 문자열이라 직접 비교\nport = int(os.environ.get(\"PORT\", \"8000\")) # 없으면 기본값, 숫자로 변환\nprint(debug, port) # 꼭 있어야 하는 값은 os.environ[\"API_KEY\"] → 없으면 바로 KeyError\n# 결과: False 8000"
          },
          {
            "id": "language-python-p03-part-7",
            "title": "비동기 함수[async def]",
            "content": "import asyncio\n\nasync def main():\n    await asyncio.sleep(1)\n\nasyncio.run(main())",
            "displayContent": "# 비동기 함수[async def]\nimport asyncio\n\nasync def main(): # 호출하면 바로 실행되지 않고 코루틴 반환\n    await asyncio.sleep(1) # await 기다리는 동안 다른 작업에 양보\n\nasyncio.run(main()) # 비동기 함수를 시작하는 진입점"
          },
          {
            "id": "language-python-p03-part-8",
            "title": "집합[set]",
            "content": "tags = {\"py\", \"js\", \"py\"}\ntags.add(\"go\")\nunique = set([\"a\", \"a\", \"b\"])",
            "displayContent": "# 집합[set]\ntags = {\"py\", \"js\", \"py\"} # 중복이 사라짐. 순서 보장 안 됨\ntags.add(\"go\") # 집합에 하나 추가 (이미 있으면 무시)\nunique = set([\"a\", \"a\", \"b\"]) # 빈 집합은 {}가 아니라 set()"
          },
          {
            "id": "language-python-p03-part-14",
            "title": "직접 실행할 때만[if __name__]",
            "content": "def main():\n    print(\"run\")\n\nif __name__ == \"__main__\":\n    main()",
            "displayContent": "# 직접 실행할 때만[if __name__]\ndef main(): # 프로그램의 시작 함수\n    print(\"run\")\n\nif __name__ == \"__main__\": # python app.py로 실행하면 참, 다른 파일이 import하면 거짓\n    main() # import만 했을 때 실행되는 사고를 막음\n# 결과: run"
          }
        ]
      }
    ]
  },
  {
    "id": "rust",
    "label": "Rust",
    "folderName": "rust",
    "lessons": [
      {
        "id": "language-rust-p01",
        "title": "기본 문법",
        "fileName": "P01.기본-문법.yaml",
        "sourcePath": "assets/raw/syntax/rust/P01.기본-문법.yaml",
        "language": "rust",
        "parts": [
          {
            "id": "language-rust-p01-part-1",
            "title": "변수와 가변성[let / let mut]",
            "content": "let user_name = \"kim\";\nlet mut count = 1;\ncount += 1;\nprintln!(\"{} {}\", user_name, count);",
            "displayContent": "// 변수와 가변성[let / let mut]\n// cargo new hello && cargo run 으로 실행한다 (주석만)\nlet user_name = \"kim\";\nlet mut count = 1;\r // mut가 있어야 값을 바꿀 수 있음 (기본은 불변)\ncount += 1;\r // mut라서 가능 → 2\nprintln!(\"{} {}\", user_name, count);\n// 결과: kim 2"
          },
          {
            "id": "language-rust-p01-part-2",
            "title": "기본 타입[i32 u32 f64 bool char]",
            "content": "let score: i32 = 95;\nlet count: u32 = 3;\nlet ratio: f64 = 3.14;\nlet is_ok: bool = true;\nlet grade: char = 'A';\nprintln!(\"{} {} {} {} {}\", score, count, ratio, is_ok, grade);",
            "displayContent": "// 기본 타입[i32 u32 f64 bool char]\nlet score: i32 = 95;\r // 부호 있는 32비트 정수 (기본 정수 타입)\nlet count: u32 = 3;\r // u = 음수 없는 정수\nlet ratio: f64 = 3.14;\r // 64비트 실수\nlet is_ok: bool = true;\r // 참/거짓\nlet grade: char = 'A';\r // 글자 하나는 작은따옴표\nprintln!(\"{} {} {} {} {}\", score, count, ratio, is_ok, grade);\n// 결과: 95 3 3.14 true A"
          },
          {
            "id": "language-rust-p01-part-3",
            "title": "문자열[String / &str]",
            "content": "let label: &str = \"hello\";\nlet text: String = String::from(\"rust\");\nprintln!(\"{} {}\", label, text);",
            "displayContent": "// 문자열[String / &str]\n// &str = 문자열 슬라이스, String = 소유하는 문자열\nlet label: &str = \"hello\";\nlet text: String = String::from(\"rust\");\r // 힙에 저장되고 늘릴 수 있는 문자열\nprintln!(\"{} {}\", label, text);\n// 결과: hello rust"
          },
          {
            "id": "language-rust-p01-part-4",
            "title": "연산[operator]",
            "content": "let sum = 10 + 3;\nlet rem = 10 % 3;\nlet ok = sum > 10 && rem == 1;\nprintln!(\"{} {} {}\", sum, rem, ok);",
            "displayContent": "// 연산[operator]\nlet sum = 10 + 3;\r // 13\nlet rem = 10 % 3;\r // 나머지 1\nlet ok = sum > 10 && rem == 1;\r // 둘 다 true → true\nprintln!(\"{} {} {}\", sum, rem, ok);\n// 결과: 13 1 true"
          },
          {
            "id": "language-rust-p01-part-5",
            "title": "조건문[if / else]",
            "content": "let score = 95;\nif score >= 90 {\n    println!(\"A\");\n} else {\n    println!(\"B\");\n}",
            "displayContent": "// 조건문[if / else]\nlet score = 95;\r // 비교할 값\nif score >= 90 {\r // 조건에 괄호 없음, bool만 허용\n    println!(\"A\");\r // 조건 true라 실행 (! = 매크로)\n} else {\r // 아닐 때\n    println!(\"B\");\r // 이번엔 건너뜀\n}\n// 결과: A"
          },
          {
            "id": "language-rust-p01-part-6",
            "title": "조건 표현식[if expression]",
            "content": "let score = 80;\nlet grade = if score >= 90 { \"A\" } else { \"B\" };\nprintln!(\"{}\", grade);",
            "displayContent": "// 조건 표현식[if expression] - if도 값을 만든다\nlet score = 80;\nlet grade = if score >= 90 { \"A\" } else { \"B\" };\r // 삼항 연산자 대신 if 표현식 — 두 갈래 타입이 같아야 함\nprintln!(\"{}\", grade);\n// 결과: B"
          },
          {
            "id": "language-rust-p01-part-7",
            "title": "반복[loop / while / for]",
            "content": "let mut n = 0;\nwhile n < 3 {\n    n += 1;\n}\nfor i in 0..5 {\n    println!(\"{}\", i);\n}",
            "displayContent": "// 반복[loop / while / for]\nlet mut n = 0;\r // 바뀌는 카운터라 mut\nwhile n < 3 {\r // 조건이 true인 동안\n    n += 1;\r // 1씩 증가\n}\nfor i in 0..5 {\r // 0..5 = 0부터 4까지 (5 미포함)\n    println!(\"{}\", i);\r // {} 자리에 i\n}\n// 결과: 0 1 2 3 4"
          },
          {
            "id": "language-rust-p01-part-8",
            "title": "함수[fn]",
            "content": "fn add(a: i32, b: i32) -> i32 {\n    a + b\n}\n\nlet sum = add(3, 4);\nprintln!(\"{}\", sum);",
            "displayContent": "// 함수[fn] - 마지막 표현식이 반환값 (세미콜론 없음)\nfn add(a: i32, b: i32) -> i32 {\n    a + b\r // 세미콜론이 없으면 이 값이 반환됨\n}\n\nlet sum = add(3, 4);\r // 7\nprintln!(\"{}\", sum);\n// 결과: 7"
          }
        ]
      },
      {
        "id": "language-rust-p02",
        "title": "소유권 구조체",
        "fileName": "P02.소유권-구조체.yaml",
        "sourcePath": "assets/raw/syntax/rust/P02.소유권-구조체.yaml",
        "language": "rust",
        "parts": [
          {
            "id": "language-rust-p02-part-1",
            "title": "이동과 복사[move / copy]",
            "content": "let a = 10;\nlet b = a;\nlet s1 = String::from(\"kim\");\nlet s2 = s1;\nprintln!(\"{} {}\", b, s2);",
            "displayContent": "// 이동과 복사[move / copy]\n// i32는 Copy, String은 이동[move]된다\nlet a = 10;\nlet b = a;\r // 정수는 복사 → a도 계속 사용 가능\nlet s1 = String::from(\"kim\");\r // 힙 문자열\nlet s2 = s1;\r // 소유권이 s2로 이동 → 이후 s1 사용은 컴파일 에러\nprintln!(\"{} {}\", b, s2);\n// 결과: 10 kim"
          },
          {
            "id": "language-rust-p02-part-2",
            "title": "문자열 소유[String vs &str]",
            "content": "let owned = String::from(\"hello\");\nlet borrowed: &str = &owned;\nprintln!(\"{} {}\", owned, borrowed);",
            "displayContent": "// 문자열 소유[String vs &str]\nlet owned = String::from(\"hello\");\r // 소유자\nlet borrowed: &str = &owned;\r // & → 빌려 보기만 (소유권은 그대로)\nprintln!(\"{} {}\", owned, borrowed);\n// 결과: hello hello"
          },
          {
            "id": "language-rust-p02-part-3",
            "title": "불변 참조[reference &]",
            "content": "fn len_of(text: &str) -> usize {\n    text.len()\n}\n\nlet name = String::from(\"rust\");\nprintln!(\"{}\", len_of(&name));",
            "displayContent": "// 불변 참조[reference &]\nfn len_of(text: &str) -> usize {\r // &str로 빌려 받음 → 호출 후에도 원본 사용 가능\n    text.len()\r // 바이트 길이 반환\n}\n\nlet name = String::from(\"rust\");\r // 원본\nprintln!(\"{}\", len_of(&name));\n// 결과: 4"
          },
          {
            "id": "language-rust-p02-part-4",
            "title": "가변 참조[&mut]",
            "content": "fn bump(value: &mut i32) {\n    *value += 1;\n}\n\nlet mut count = 1;\nbump(&mut count);\nprintln!(\"{}\", count);",
            "displayContent": "// 가변 참조[&mut]\nfn bump(value: &mut i32) {\r // &mut → 빌려서 수정까지 가능\n    *value += 1;\r // * 로 참조가 가리키는 값을 수정\n}\n\nlet mut count = 1;\r // 원본도 mut여야 &mut로 빌려줄 수 있음\nbump(&mut count);\r // 가변 참조로 넘김 → 1에서 2\nprintln!(\"{}\", count);\n// 결과: 2"
          },
          {
            "id": "language-rust-p02-part-5",
            "title": "구조체[struct]",
            "content": "#[derive(Debug)]\nstruct User {\n    name: String,\n    age: u32,\n}\n\nlet user = User {\n    name: String::from(\"lee\"),\n    age: 28,\n};\nprintln!(\"{} {}\", user.name, user.age);",
            "displayContent": "// 구조체[struct]\n#[derive(Debug)]\r // {:?}로 출력할 수 있게 자동 구현\nstruct User {\r // 필드 묶음 타입\n    name: String,\r // 소유하는 문자열\n    age: u32,\r // 음수 없는 나이\n}\n\nlet user = User {\r // 필드: 값 으로 생성\n    name: String::from(\"lee\"),\r // &str을 String으로 변환해 넣음\n    age: 28,\r // u32\n};\nprintln!(\"{} {}\", user.name, user.age);\n// 결과: lee 28"
          },
          {
            "id": "language-rust-p02-part-6",
            "title": "메서드[impl]",
            "content": "struct Rect {\n    w: u32,\n    h: u32,\n}\n\nimpl Rect {\n    fn area(&self) -> u32 {\n        self.w * self.h\n    }\n}\n\nlet r = Rect { w: 3, h: 4 };\nprintln!(\"{}\", r.area());",
            "displayContent": "// 메서드[impl]\nstruct Rect {\r // 가로·세로\n    w: u32,\r // 가로\n    h: u32,\r // 세로\n}\n\nimpl Rect {\r // Rect에 메서드 붙이는 블록\n    fn area(&self) -> u32 {\r // &self = 자기 자신을 빌려 읽기\n        self.w * self.h\r // 세미콜론 없음 → 반환값\n    }\n}\n\nlet r = Rect { w: 3, h: 4 };\r // 3 × 4\nprintln!(\"{}\", r.area());\n// 결과: 12"
          },
          {
            "id": "language-rust-p02-part-7",
            "title": "열거형[enum / match]",
            "content": "enum Role {\n    Admin,\n    Member,\n}\n\nlet role = Role::Admin;\nmatch role {\n    Role::Admin => println!(\"admin\"),\n    Role::Member => println!(\"member\"),\n}",
            "displayContent": "// 열거형[enum / match]\nenum Role {\r // 가능한 경우를 나열한 타입\n    Admin,\r // 경우 1\n    Member,\r // 경우 2\n}\n\nlet role = Role::Admin;\r // 타입::값 으로 선택\nmatch role {\r // 모든 경우를 빠짐없이 처리해야 컴파일됨\n    Role::Admin => println!(\"admin\"),\r // 패턴 => 실행할 식\n    Role::Member => println!(\"member\"),\r // 이번엔 실행 안 됨\n}\n// 결과: admin"
          },
          {
            "id": "language-rust-p02-part-8",
            "title": "옵션[Option]",
            "content": "let maybe = Some(10);\nmatch maybe {\n    Some(v) => println!(\"{}\", v),\n    None => println!(\"none\"),\n}",
            "displayContent": "// 옵션[Option] - 값이 있을 수도 없을 수도 있다\nlet maybe = Some(10);\nmatch maybe {\r // Some/None 둘 다 처리 강제 (null 대신)\n    Some(v) => println!(\"{}\", v),\r // 값이 있으면 v로 꺼냄\n    None => println!(\"none\"),\r // 값이 없을 때\n}\n// 결과: 10"
          },
          {
            "id": "language-rust-p02-part-9",
            "title": "결과[Result]",
            "content": "let parsed = \"42\".parse::<i32>();\nmatch parsed {\n    Ok(v) => println!(\"{}\", v),\n    Err(_) => println!(\"parse error\"),\n}",
            "displayContent": "// 결과[Result] - 성공 Ok / 실패 Err\nlet parsed = \"42\".parse::<i32>();\nmatch parsed {\r // 성공·실패를 나눠 처리\n    Ok(v) => println!(\"{}\", v),\r // 성공 값 v\n    Err(_) => println!(\"parse error\"),\r // _ = 에러 내용은 무시\n}\n// 결과: 42"
          }
        ]
      },
      {
        "id": "language-rust-p03",
        "title": "컬렉션 모듈",
        "fileName": "P03.컬렉션-모듈.yaml",
        "sourcePath": "assets/raw/syntax/rust/P03.컬렉션-모듈.yaml",
        "language": "rust",
        "parts": [
          {
            "id": "language-rust-p03-part-1",
            "title": "벡터[Vec]",
            "content": "let mut nums = vec![1, 2, 3];\nnums.push(4);\nprintln!(\"{:?}\", nums);",
            "displayContent": "// 벡터[Vec]\nlet mut nums = vec![1, 2, 3];\r // vec! 매크로로 벡터 생성, 추가하려면 mut\nnums.push(4);\r // 맨 뒤에 추가\nprintln!(\"{:?}\", nums);\n// 결과: [1, 2, 3, 4]"
          },
          {
            "id": "language-rust-p03-part-2",
            "title": "해시맵[HashMap]",
            "content": "use std::collections::HashMap;\n\nlet mut ages = HashMap::new();\nages.insert(\"kim\", 30);\nages.insert(\"lee\", 25);\nprintln!(\"{:?}\", ages.get(\"kim\"));",
            "displayContent": "// 해시맵[HashMap]\nuse std::collections::HashMap;\n\nlet mut ages = HashMap::new();\r // 빈 맵 (타입은 insert로 추론)\nages.insert(\"kim\", 30);\r // 키 kim → 30\nages.insert(\"lee\", 25);\r // 키 lee → 25\nprintln!(\"{:?}\", ages.get(\"kim\"));\n// 결과: Some(30)"
          },
          {
            "id": "language-rust-p03-part-3",
            "title": "반복자[iter / map / filter]",
            "content": "let nums = vec![1, 2, 3, 4];\nlet evens: Vec<i32> = nums\n    .iter()\n    .filter(|n| *n % 2 == 0)\n    .map(|n| n * 10)\n    .collect();\nprintln!(\"{:?}\", evens);",
            "displayContent": "// 반복자[iter / map / filter]\nlet nums = vec![1, 2, 3, 4];\r // 원본 [1, 2, 3, 4]\nlet evens: Vec<i32> = nums\r // 결과 타입을 적어야 collect가 무엇을 만들지 앎\n    .iter()\r // 요소를 빌려 하나씩 꺼내는 반복자\n    .filter(|n| *n % 2 == 0)\r // |n| = 클로저 인자, 짝수만 → 2, 4\n    .map(|n| n * 10)\r // 각각 10배 → 20, 40\n    .collect();\r // 반복자를 Vec로 모음 (여기서 실제 실행)\nprintln!(\"{:?}\", evens);\n// 결과: [20, 40]"
          },
          {
            "id": "language-rust-p03-part-4",
            "title": "모듈[mod / pub]",
            "content": "mod util {\n    pub fn greet(name: &str) -> String {\n        format!(\"hi {}\", name)\n    }\n}\n\nprintln!(\"{}\", util::greet(\"kim\"));",
            "displayContent": "// 모듈[mod / pub]\nmod util {\r // 모듈 = 이름 공간\n    pub fn greet(name: &str) -> String {\r // pub → 모듈 밖에서 호출 가능\n        format!(\"hi {}\", name)\r // println!처럼 쓰되 String을 반환\n    }\n}\n\nprintln!(\"{}\", util::greet(\"kim\"));\n// 결과: hi kim"
          },
          {
            "id": "language-rust-p03-part-5",
            "title": "의존성 예시[Cargo.toml / serde]",
            "content": "use serde::Serialize;\n\n#[derive(Serialize)]\nstruct User {\n    name: String,\n}\n\nlet user = User {\n    name: String::from(\"kim\"),\n};\nprintln!(\"{}\", user.name);",
            "displayContent": "// 의존성 예시[Cargo.toml / serde] - toml은 참고용 주석\n// [dependencies]\n// serde = { version = \"1\", features = [\"derive\"] }\nuse serde::Serialize;\n\n#[derive(Serialize)]\r // serde가 JSON 변환 코드를 자동 생성\nstruct User {\r // 직렬화할 구조체\n    name: String,\r // JSON의 name 키\n}\n\nlet user = User {\r // 인스턴스 생성\n    name: String::from(\"kim\"),\r // 값\n};\nprintln!(\"{}\", user.name);\n// 결과: kim"
          },
          {
            "id": "language-rust-p03-part-6",
            "title": "트레이트 맛보기[trait]",
            "content": "trait Greet {\n    fn hello(&self) -> String;\n}\n\nstruct Guest {\n    name: String,\n}\n\nimpl Greet for Guest {\n    fn hello(&self) -> String {\n        format!(\"hi {}\", self.name)\n    }\n}\n\nlet g = Guest {\n    name: String::from(\"kim\"),\n};\nprintln!(\"{}\", g.hello());",
            "displayContent": "// 트레이트 맛보기[trait] - 공통 동작 약속\ntrait Greet {\n    fn hello(&self) -> String;\r // 구현 없이 시그니처만\n}\n\nstruct Guest {\r // 트레이트를 구현할 타입\n    name: String,\r // 이름\n}\n\nimpl Greet for Guest {\r // Guest에 Greet 약속을 구현\n    fn hello(&self) -> String {\r // 약속한 메서드 구현\n        format!(\"hi {}\", self.name)\r // 반환할 문자열\n    }\n}\n\nlet g = Guest {\r // 인스턴스\n    name: String::from(\"kim\"),\r // 이름 값\n};\nprintln!(\"{}\", g.hello());\n// 결과: hi kim"
          },
          {
            "id": "language-rust-p03-part-7",
            "title": "에러 전파 맛보기[?]",
            "content": "fn parse_score(text: &str) -> Result<i32, std::num::ParseIntError> {\n    let value = text.parse::<i32>()?;\n    Ok(value)\n}\n\nprintln!(\"{:?}\", parse_score(\"90\"));",
            "displayContent": "// 에러 전파 맛보기[?] - Err면 바로 반환\nfn parse_score(text: &str) -> Result<i32, std::num::ParseIntError> {\n    let value = text.parse::<i32>()?;\r // ? → Ok면 값을 꺼내고, Err면 그 에러를 바로 return\n    Ok(value)\r // 성공 값을 Ok로 감싸 반환\n}\n\nprintln!(\"{:?}\", parse_score(\"90\"));\n// 결과: Ok(90)"
          }
        ]
      }
    ]
  },
  {
    "id": "sql",
    "label": "SQL (PostgreSQL)",
    "folderName": "sql",
    "lessons": [
      {
        "id": "language-sql-p01",
        "title": "기본 패턴",
        "fileName": "P01.기본-패턴.yaml",
        "sourcePath": "assets/raw/syntax/sql/P01.기본-패턴.yaml",
        "language": "sql",
        "parts": [
          {
            "id": "language-sql-p01-part-1",
            "title": "테이블 생성[create table]",
            "content": "CREATE TABLE users (\n    user_id      SERIAL PRIMARY KEY,\n    user_name    TEXT NOT NULL,\n    user_age     INTEGER,\n    is_active    BOOLEAN DEFAULT TRUE,\n    created_at   TIMESTAMPTZ DEFAULT NOW()\n);",
            "displayContent": "-- 테이블 생성[create table]\nCREATE TABLE users ( -- 테이블 이름과 컬럼 정의 시작\n    user_id      SERIAL PRIMARY KEY, -- 자동 증가 번호 + 기본 키 (새 문법: GENERATED ALWAYS AS IDENTITY)\n    user_name    TEXT NOT NULL, -- 길이 제한 없는 문자열, 비워 둘 수 없음\n    user_age     INTEGER, -- 정수, NULL 허용\n    is_active    BOOLEAN DEFAULT TRUE, -- 참·거짓. 값을 안 주면 TRUE\n    created_at   TIMESTAMPTZ DEFAULT NOW() -- 시간대 포함 시각, 기본값은 지금\n);"
          },
          {
            "id": "language-sql-p01-part-2",
            "title": "데이터 추가[insert]",
            "content": "INSERT INTO users (user_name, user_age, created_at)\nVALUES ('choi', 28, '2026-03-20'),\n       ('jung', 35, '2026-03-20');",
            "displayContent": "-- 데이터 추가[insert]\nINSERT INTO users (user_name, user_age, created_at) -- 넣을 컬럼 순서. user_id는 빼면 자동 번호\nVALUES ('choi', 28, '2026-03-20'), -- 위 순서대로 값, 문자열은 작은따옴표\n       ('jung', 35, '2026-03-20'); -- 쉼표로 여러 행을 한 번에",
            "sqlView": {
              "kind": "mutation",
              "inputs": [
                {
                  "title": "users (전)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "users (후)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ],
                    [
                      5,
                      "choi",
                      28,
                      "2026-03-20"
                    ],
                    [
                      6,
                      "jung",
                      35,
                      "2026-03-20"
                    ]
                  ],
                  "marked": [
                    4,
                    5
                  ],
                  "tone": "changed"
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-14",
            "title": "넣고 바로 돌려받기[returning]",
            "content": "INSERT INTO users (user_name, user_age)\nVALUES ('choi', 28)\nRETURNING user_id, user_name;",
            "displayContent": "-- 넣고 바로 돌려받기[returning]\nINSERT INTO users (user_name, user_age) -- user_id는 자동 번호\nVALUES ('choi', 28) -- 새 사용자\nRETURNING user_id, user_name; -- 새로 매겨진 id를 다시 조회하지 않고 바로 받음\n-- UPDATE·DELETE 뒤에도 RETURNING을 붙여 바뀐·지운 행을 받는다",
            "sqlView": {
              "kind": "mutation",
              "inputs": [
                {
                  "title": "users (전)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "users (후)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ],
                    [
                      5,
                      "choi",
                      28,
                      null
                    ]
                  ],
                  "marked": [
                    4
                  ],
                  "tone": "changed"
                },
                {
                  "title": "RETURNING 결과",
                  "columns": [
                    "user_id",
                    "user_name"
                  ],
                  "rows": [
                    [
                      5,
                      "choi"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-3",
            "title": "조회[select]",
            "content": "SELECT *\nFROM users;",
            "displayContent": "-- 조회[select]\nSELECT * -- * = 모든 컬럼\nFROM users;\n-- 결과:\n-- 1, kim, 30, 2026-03-18\n-- 2, lee, 25, 2026-03-18",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-4",
            "title": "조건 조회[where]",
            "content": "SELECT user_name, user_age\nFROM users\nWHERE user_age >= 30;",
            "displayContent": "-- 조건 조회[where]\nSELECT user_name, user_age -- 가져올 컬럼\nFROM users -- 대상 테이블\nWHERE user_age >= 30;\n-- 결과:\n-- kim, 30\n-- kang, 41",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ],
                  "marked": [
                    0,
                    3
                  ],
                  "tone": "picked"
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name",
                    "user_age"
                  ],
                  "rows": [
                    [
                      "kim",
                      30
                    ],
                    [
                      "kang",
                      41
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-16",
            "title": "비어 있는 값 찾기[IS NULL]",
            "content": "SELECT user_name, user_age\nFROM users\nWHERE user_age IS NULL;",
            "displayContent": "-- 비어 있는 값 찾기[IS NULL]\nSELECT user_name, user_age -- 나이를 안 적은 사용자\nFROM users -- 전체 사용자 중에서\nWHERE user_age IS NULL; -- = NULL 은 한 행도 안 나온다. 값이 있는 행은 IS NOT NULL",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ],
                  "marked": [
                    2
                  ],
                  "tone": "picked"
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name",
                    "user_age"
                  ],
                  "rows": [
                    [
                      "park",
                      null
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-15",
            "title": "대소문자 무시 검색[ilike]",
            "content": "SELECT user_name\nFROM users\nWHERE user_name ILIKE 'K%';",
            "displayContent": "-- 대소문자 무시 검색[ilike]\nSELECT user_name -- 가져올 컬럼\nFROM users -- 대상 테이블\nWHERE user_name ILIKE 'K%'; -- K로 시작, 소문자 k도 포함 (LIKE 'K%'면 0행). % = 아무 글자 0개 이상\n-- 결과: kim, kang",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ],
                  "marked": [
                    0,
                    3
                  ],
                  "tone": "picked"
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name"
                  ],
                  "rows": [
                    [
                      "kim"
                    ],
                    [
                      "kang"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-5",
            "title": "정렬[order by]",
            "content": "SELECT user_name, user_age\nFROM users\nORDER BY user_age DESC;",
            "displayContent": "-- 정렬[order by]\nSELECT user_name, user_age -- 가져올 컬럼\nFROM users -- 대상 테이블\nORDER BY user_age DESC;\n-- 결과: 나이 내림차순. NULL(park)은 맨 앞 — PostgreSQL은 DESC에서 NULL이 먼저, 뒤로 보내려면 NULLS LAST",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name",
                    "user_age"
                  ],
                  "rows": [
                    [
                      "park",
                      null
                    ],
                    [
                      "kang",
                      41
                    ],
                    [
                      "kim",
                      30
                    ],
                    [
                      "lee",
                      25
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-6",
            "title": "개수 제한[limit]",
            "content": "SELECT *\nFROM users\nORDER BY user_id\nLIMIT 1;",
            "displayContent": "-- 개수 제한[limit]\nSELECT * -- 모든 컬럼\nFROM users -- 대상 테이블\nORDER BY user_id -- 정렬한 뒤 잘라야 결과가 일정\nLIMIT 1; -- PostgreSQL·MySQL·SQLite. 표준·Oracle은 FETCH FIRST 1 ROWS ONLY\n-- 결과: 첫 행 1개",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-17",
            "title": "페이지 나누기[OFFSET]",
            "content": "SELECT user_id, user_name\nFROM users\nORDER BY user_id\nLIMIT 2 OFFSET 2;",
            "displayContent": "-- 페이지 나누기[OFFSET]\nSELECT user_id, user_name -- 목록에 보여 줄 컬럼\nFROM users -- 전체 사용자\nORDER BY user_id -- 순서를 고정해야 페이지끼리 겹치지 않음\nLIMIT 2 OFFSET 2; -- 2개씩 볼 때 2페이지. OFFSET = (페이지 - 1) * 크기",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_id",
                    "user_name"
                  ],
                  "rows": [
                    [
                      3,
                      "park"
                    ],
                    [
                      4,
                      "kang"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-7",
            "title": "수정[update]",
            "content": "UPDATE users\nSET user_age = 31\nWHERE user_id = 1;",
            "displayContent": "-- 수정[update]\nUPDATE users -- 수정할 테이블\nSET user_age = 31 -- 컬럼 = 새 값\nWHERE user_id = 1; -- WHERE를 빼면 모든 행이 바뀜",
            "sqlView": {
              "kind": "mutation",
              "inputs": [
                {
                  "title": "users (전)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "users (후)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      31,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ],
                  "marked": [
                    0
                  ],
                  "tone": "changed"
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-8",
            "title": "삭제[delete]",
            "content": "DELETE FROM users\nWHERE user_id = 2;",
            "displayContent": "-- 삭제[delete]\nDELETE FROM users -- 행을 지울 테이블\nWHERE user_id = 2; -- WHERE를 빼면 모든 행이 삭제됨",
            "sqlView": {
              "kind": "mutation",
              "inputs": [
                {
                  "title": "users (전)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ],
                  "marked": [
                    1
                  ],
                  "tone": "removed"
                }
              ],
              "outputs": [
                {
                  "title": "users (후)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-9",
            "title": "집계[aggregate]",
            "content": "SELECT COUNT(*) AS user_count,\n       ROUND(AVG(user_age), 1) AS avg_age\nFROM users;",
            "displayContent": "-- 집계[aggregate]\nSELECT COUNT(*) AS user_count, -- 행 개수, AS = 결과 컬럼 이름\n       ROUND(AVG(user_age), 1) AS avg_age -- 나이 평균, 소수 첫째 자리까지 (AVG만 쓰면 32.0000000000000000)\nFROM users;\n-- 결과: 4, 32.0 — 나이가 NULL인 park은 평균 계산에서 빠진다",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_count",
                    "avg_age"
                  ],
                  "rows": [
                    [
                      4,
                      "32.0"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-10",
            "title": "그룹화[group by]",
            "content": "SELECT created_at, COUNT(*) AS row_count\nFROM users\nGROUP BY created_at;",
            "displayContent": "-- 그룹화[group by]\nSELECT created_at, COUNT(*) AS row_count -- 날짜별 행 개수\nFROM users -- 대상 테이블\nGROUP BY created_at; -- SELECT의 집계 아닌 컬럼은 GROUP BY에도 있어야 함",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "created_at",
                    "row_count"
                  ],
                  "rows": [
                    [
                      "2026-03-19",
                      2
                    ],
                    [
                      "2026-03-18",
                      2
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-12",
            "title": "서브쿼리[subquery]",
            "content": "SELECT user_name\nFROM users\nWHERE user_id IN (\n    SELECT user_id\n    FROM orders\n    WHERE total_price >= 5000\n);",
            "displayContent": "-- 서브쿼리[subquery]\nSELECT user_name -- 바깥 쿼리\nFROM users -- 사용자 중에서\nWHERE user_id IN ( -- 괄호 안 결과 목록에 있는 id만\n    SELECT user_id -- 안쪽 쿼리가 먼저 실행 → id 목록\n    FROM orders -- 주문 테이블에서\n    WHERE total_price >= 5000 -- 5000 이상 주문한 사람\n);\n-- 결과: kim",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                },
                {
                  "title": "orders",
                  "columns": [
                    "order_id",
                    "user_id",
                    "total_price"
                  ],
                  "rows": [
                    [
                      101,
                      1,
                      3000
                    ],
                    [
                      102,
                      1,
                      7000
                    ],
                    [
                      103,
                      2,
                      5000
                    ],
                    [
                      104,
                      4,
                      1200
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name"
                  ],
                  "rows": [
                    [
                      "kim"
                    ],
                    [
                      "lee"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p01-part-13",
            "title": "공통 테이블 식[CTE]",
            "content": "WITH order_sum AS (\n    SELECT user_id, SUM(total_price) AS total_amount\n    FROM orders\n    GROUP BY user_id\n)\nSELECT u.user_name, o.total_amount\nFROM users u\nJOIN order_sum o\n  ON u.user_id = o.user_id;",
            "displayContent": "-- 공통 테이블 식[CTE]\nWITH order_sum AS ( -- 이름 붙인 임시 결과. 긴 서브쿼리를 읽기 쉽게\n    SELECT user_id, SUM(total_price) AS total_amount -- 사용자별 주문 합계\n    FROM orders -- 주문 테이블\n    GROUP BY user_id -- 사용자별로 묶음\n)\nSELECT u.user_name, o.total_amount -- 본 쿼리: 이름 + 합계\nFROM users u -- 사용자\nJOIN order_sum o -- CTE를 테이블처럼 조인\n  ON u.user_id = o.user_id; -- 같은 사용자끼리 연결",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "orders",
                  "columns": [
                    "order_id",
                    "user_id",
                    "total_price"
                  ],
                  "rows": [
                    [
                      101,
                      1,
                      3000
                    ],
                    [
                      102,
                      1,
                      7000
                    ],
                    [
                      103,
                      2,
                      5000
                    ],
                    [
                      104,
                      4,
                      1200
                    ]
                  ]
                },
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name",
                    "total_amount"
                  ],
                  "rows": [
                    [
                      "kim",
                      10000
                    ],
                    [
                      "lee",
                      5000
                    ],
                    [
                      "kang",
                      1200
                    ]
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        "id": "language-sql-p02",
        "title": "실무 조회",
        "fileName": "P02.실무-조회.yaml",
        "sourcePath": "assets/raw/syntax/sql/P02.실무-조회.yaml",
        "language": "sql",
        "parts": [
          {
            "id": "language-sql-p02-part-1",
            "title": "조건 묶기[condition grouping]",
            "content": "SELECT user_name\nFROM users\nWHERE user_age >= 20\n  AND user_name LIKE 'k%';",
            "displayContent": "-- 조건 묶기[condition grouping]\nSELECT user_name -- 이름만\nFROM users -- 대상 테이블\nWHERE user_age >= 20 -- 첫 조건\n  AND user_name LIKE 'k%';\n-- 결과: kim",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ],
                  "marked": [
                    0,
                    3
                  ],
                  "tone": "picked"
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name"
                  ],
                  "rows": [
                    [
                      "kim"
                    ],
                    [
                      "kang"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-2",
            "title": "범위 조회[between]",
            "content": "SELECT user_name\nFROM users\nWHERE user_age BETWEEN 20 AND 30;",
            "displayContent": "-- 범위 조회[between]\nSELECT user_name -- 이름만\nFROM users -- 대상 테이블\nWHERE user_age BETWEEN 20 AND 30;\n-- 결과: 20~30 사이 사용자",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ],
                  "marked": [
                    0,
                    1
                  ],
                  "tone": "picked"
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name"
                  ],
                  "rows": [
                    [
                      "kim"
                    ],
                    [
                      "lee"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-3",
            "title": "포함 조회[in]",
            "content": "SELECT user_name\nFROM users\nWHERE user_id IN (1, 3, 5);",
            "displayContent": "-- 포함 조회[in]\nSELECT user_name -- 이름만\nFROM users -- 대상 테이블\nWHERE user_id IN (1, 3, 5);\n-- 결과: 지정한 id만 조회",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ],
                  "marked": [
                    0,
                    2
                  ],
                  "tone": "picked"
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name"
                  ],
                  "rows": [
                    [
                      "kim"
                    ],
                    [
                      "park"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-4",
            "title": "널 처리[null handling]",
            "content": "SELECT user_name, COALESCE(user_age, 0) AS safe_age\nFROM users;",
            "displayContent": "-- 널 처리[null handling]\nSELECT user_name, COALESCE(user_age, 0) AS safe_age -- 앞에서부터 NULL이 아닌 첫 값\nFROM users;\n-- 결과: null이면 0 대체",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name",
                    "safe_age"
                  ],
                  "rows": [
                    [
                      "kim",
                      30
                    ],
                    [
                      "lee",
                      25
                    ],
                    [
                      "park",
                      0
                    ],
                    [
                      "kang",
                      41
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-6",
            "title": "그룹 조건[having]",
            "content": "SELECT user_id, COUNT(*) AS order_count\nFROM orders\nGROUP BY user_id\nHAVING COUNT(*) >= 1;",
            "displayContent": "-- 그룹 조건[having]\nSELECT user_id, COUNT(*) AS order_count -- 사용자별 주문 수\nFROM orders -- 주문 테이블\nGROUP BY user_id -- 묶은 뒤 HAVING으로 그룹을 거름\nHAVING COUNT(*) >= 1;\n-- 결과: 주문 1개 이상 사용자",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "orders",
                  "columns": [
                    "order_id",
                    "user_id",
                    "total_price"
                  ],
                  "rows": [
                    [
                      101,
                      1,
                      3000
                    ],
                    [
                      102,
                      1,
                      7000
                    ],
                    [
                      103,
                      2,
                      5000
                    ],
                    [
                      104,
                      4,
                      1200
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_id",
                    "order_count"
                  ],
                  "rows": [
                    [
                      4,
                      1
                    ],
                    [
                      2,
                      1
                    ],
                    [
                      1,
                      2
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-7",
            "title": "케이스[case]",
            "content": "SELECT user_name,\n       CASE\n           WHEN user_age >= 30 THEN 'senior'\n           ELSE 'junior'\n       END AS age_group\nFROM users;",
            "displayContent": "-- 케이스[case]\nSELECT user_name, -- 이름과 계산 컬럼\n       CASE -- if처럼 위에서부터 검사\n           WHEN user_age >= 30 THEN 'senior' -- 30 이상이면 senior\n           ELSE 'junior' -- 나머지\n       END AS age_group -- CASE 끝 + 결과 컬럼 이름\nFROM users;\n-- 결과: 조건에 따라 문자열 분기",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name",
                    "age_group"
                  ],
                  "rows": [
                    [
                      "kim",
                      "senior"
                    ],
                    [
                      "lee",
                      "junior"
                    ],
                    [
                      "park",
                      "junior"
                    ],
                    [
                      "kang",
                      "senior"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-12",
            "title": "조건별 개수를 한 줄에[COUNT FILTER]",
            "content": "SELECT COUNT(*) AS total,\n       COUNT(user_age) AS with_age,\n       COUNT(*) FILTER (WHERE user_age >= 30) AS over_30\nFROM users;",
            "displayContent": "-- 조건별 개수를 한 줄에[COUNT FILTER]\nSELECT COUNT(*) AS total, -- 전체 행\n       COUNT(user_age) AS with_age, -- 컬럼을 세면 NULL은 빠짐\n       COUNT(*) FILTER (WHERE user_age >= 30) AS over_30 -- 조건에 맞는 행만. 다른 DB는 SUM(CASE WHEN …)\nFROM users;",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "total",
                    "with_age",
                    "over_30"
                  ],
                  "rows": [
                    [
                      4,
                      3,
                      2
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-13",
            "title": "월별 집계[date_trunc]",
            "content": "SELECT date_trunc('month', paid_at)::date AS month,\n       SUM(amount) AS total\nFROM payments\nGROUP BY month\nORDER BY month;",
            "displayContent": "-- 월별 집계[date_trunc]\nSELECT date_trunc('month', paid_at)::date AS month, -- 그 달 1일로 자름. ::date = 날짜로 변환\n       SUM(amount) AS total -- 그 달의 합계\nFROM payments -- 결제 기록\nGROUP BY month -- PostgreSQL은 SELECT의 별칭으로 묶을 수 있음\nORDER BY month; -- 오래된 달부터",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "payments",
                  "columns": [
                    "payment_id",
                    "user_id",
                    "amount",
                    "paid_at"
                  ],
                  "rows": [
                    [
                      1,
                      1,
                      3000,
                      "2026-02-10"
                    ],
                    [
                      2,
                      2,
                      5000,
                      "2026-02-25"
                    ],
                    [
                      3,
                      1,
                      7000,
                      "2026-03-20"
                    ],
                    [
                      4,
                      1,
                      1200,
                      "2026-03-28"
                    ],
                    [
                      5,
                      2,
                      4000,
                      "2026-03-31"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "month",
                    "total"
                  ],
                  "rows": [
                    [
                      "2026-02-01",
                      8000
                    ],
                    [
                      "2026-03-01",
                      12200
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-14",
            "title": "최근 며칠[interval]",
            "content": "SELECT payment_id, paid_at\nFROM payments\nWHERE paid_at >= DATE '2026-03-31' - INTERVAL '7 days'\n  AND paid_at < DATE '2026-04-01';",
            "displayContent": "-- 최근 며칠[interval]\nSELECT payment_id, paid_at -- 최근 결제만\nFROM payments -- 결제 기록\nWHERE paid_at >= DATE '2026-03-31' - INTERVAL '7 days' -- 실무에서는 기준일 자리에 NOW()\n  AND paid_at < DATE '2026-04-01'; -- 끝은 '다음 날 미만'으로. BETWEEN은 마지막 날의 시각을 놓치기 쉬움",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "payments",
                  "columns": [
                    "payment_id",
                    "user_id",
                    "amount",
                    "paid_at"
                  ],
                  "rows": [
                    [
                      1,
                      1,
                      3000,
                      "2026-02-10"
                    ],
                    [
                      2,
                      2,
                      5000,
                      "2026-02-25"
                    ],
                    [
                      3,
                      1,
                      7000,
                      "2026-03-20"
                    ],
                    [
                      4,
                      1,
                      1200,
                      "2026-03-28"
                    ],
                    [
                      5,
                      2,
                      4000,
                      "2026-03-31"
                    ]
                  ],
                  "marked": [
                    3,
                    4
                  ],
                  "tone": "picked"
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "payment_id",
                    "paid_at"
                  ],
                  "rows": [
                    [
                      4,
                      "2026-03-28"
                    ],
                    [
                      5,
                      "2026-03-31"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-10",
            "title": "JSON 값 꺼내기[jsonb]",
            "content": "SELECT user_id,\n       meta -> 'city' AS city_json,\n       meta ->> 'city' AS city_text\nFROM profiles;",
            "displayContent": "-- JSON 값 꺼내기[jsonb]\nSELECT user_id, -- 사용자\n       meta -> 'city' AS city_json, -- -> 는 jsonb 그대로 (\"Seoul\", 따옴표 포함)\n       meta ->> 'city' AS city_text -- ->> 는 글자 (Seoul). WHERE·비교에는 이쪽\nFROM profiles; -- meta 컬럼이 jsonb\n-- 결과: 키가 없으면(4번) NULL",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "profiles",
                  "columns": [
                    "user_id",
                    "meta"
                  ],
                  "rows": [
                    [
                      1,
                      "{\"vip\":true,\"city\":\"Seoul\"}"
                    ],
                    [
                      2,
                      "{\"city\":\"Busan\"}"
                    ],
                    [
                      4,
                      "{\"vip\":false}"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_id",
                    "city_json",
                    "city_text"
                  ],
                  "rows": [
                    [
                      1,
                      "\"Seoul\"",
                      "Seoul"
                    ],
                    [
                      2,
                      "\"Busan\"",
                      "Busan"
                    ],
                    [
                      4,
                      null,
                      null
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-11",
            "title": "있으면 수정 없으면 추가[upsert]",
            "content": "INSERT INTO users (user_id, user_name, user_age)\nVALUES (1, 'kim', 31)\nON CONFLICT (user_id)\nDO UPDATE SET user_age = EXCLUDED.user_age;",
            "displayContent": "-- 있으면 수정 없으면 추가[upsert]\nINSERT INTO users (user_id, user_name, user_age) -- 1번은 이미 있다\nVALUES (1, 'kim', 31) -- 넣으려는 값\nON CONFLICT (user_id) -- 기본 키가 겹치면 오류 대신\nDO UPDATE SET user_age = EXCLUDED.user_age; -- EXCLUDED = 넣으려던 새 값으로 수정\n-- 겹치지 않으면 그냥 추가된다",
            "sqlView": {
              "kind": "mutation",
              "inputs": [
                {
                  "title": "users (전)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "users (후)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      31,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ],
                  "marked": [
                    0
                  ],
                  "tone": "changed"
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-15",
            "title": "다른 표를 보고 수정[UPDATE FROM]",
            "content": "UPDATE orders o\nSET total_price = o.total_price - 500\nFROM users u\nWHERE o.user_id = u.user_id\n  AND u.user_name = 'kim';",
            "displayContent": "-- 다른 표를 보고 수정[UPDATE FROM]\nUPDATE orders o -- 바꿀 표\nSET total_price = o.total_price - 500 -- SET 왼쪽에는 별칭을 붙이지 않음\nFROM users u -- 조건에 쓸 표\nWHERE o.user_id = u.user_id -- 연결 조건. 빠뜨리면 모든 행이 바뀜\n  AND u.user_name = 'kim'; -- kim의 주문만",
            "sqlView": {
              "kind": "mutation",
              "inputs": [
                {
                  "title": "orders (전)",
                  "columns": [
                    "order_id",
                    "user_id",
                    "total_price"
                  ],
                  "rows": [
                    [
                      101,
                      1,
                      3000
                    ],
                    [
                      102,
                      1,
                      7000
                    ],
                    [
                      103,
                      2,
                      5000
                    ],
                    [
                      104,
                      4,
                      1200
                    ]
                  ]
                },
                {
                  "title": "users (전)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "orders (후)",
                  "columns": [
                    "order_id",
                    "user_id",
                    "total_price"
                  ],
                  "rows": [
                    [
                      101,
                      1,
                      2500
                    ],
                    [
                      102,
                      1,
                      6500
                    ],
                    [
                      103,
                      2,
                      5000
                    ],
                    [
                      104,
                      4,
                      1200
                    ]
                  ],
                  "marked": [
                    0,
                    1
                  ],
                  "tone": "changed"
                },
                {
                  "title": "users (후)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p02-part-9",
            "title": "롤백[rollback]",
            "content": "BEGIN;\nDELETE FROM users WHERE user_id = 1;\nROLLBACK;",
            "displayContent": "-- 롤백[rollback]\nBEGIN; -- 되돌릴 수 있는 구간 시작\nDELETE FROM users WHERE user_id = 1; -- 이 시점엔 내 세션에서만 지워짐\nROLLBACK; -- BEGIN 이후 변경을 전부 취소 → 표가 그대로",
            "sqlView": {
              "kind": "mutation",
              "inputs": [
                {
                  "title": "users (전)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "users (후)",
                  "columns": [
                    "user_id",
                    "user_name",
                    "user_age",
                    "created_at"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      30,
                      "2026-03-18"
                    ],
                    [
                      2,
                      "lee",
                      25,
                      "2026-03-18"
                    ],
                    [
                      3,
                      "park",
                      null,
                      "2026-03-19"
                    ],
                    [
                      4,
                      "kang",
                      41,
                      "2026-03-19"
                    ]
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        "id": "language-sql-p03",
        "title": "조인 패턴",
        "fileName": "P03.조인-패턴.yaml",
        "sourcePath": "assets/raw/syntax/sql/P03.조인-패턴.yaml",
        "language": "sql",
        "parts": [
          {
            "id": "language-sql-p03-part-1",
            "title": "내부 조인[inner join]",
            "content": "SELECT e.emp_name, d.dept_name\nFROM employees e\nINNER JOIN departments d\n  ON e.dept_id = d.dept_id;",
            "displayContent": "-- 내부 조인[inner join]\n-- 양쪽에 매칭되는 행만 남긴다\nSELECT e.emp_name, d.dept_name\nFROM employees e -- 왼쪽 테이블. e = employees의 별칭\nINNER JOIN departments d -- 양쪽에 모두 있어야 결과에 남음 (INNER는 생략 가능)\n  ON e.dept_id = d.dept_id; -- 연결 조건",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "employees",
                  "columns": [
                    "emp_id",
                    "emp_name",
                    "dept_id"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      10
                    ],
                    [
                      2,
                      "lee",
                      20
                    ],
                    [
                      3,
                      "park",
                      30
                    ],
                    [
                      4,
                      "choi",
                      null
                    ]
                  ]
                },
                {
                  "title": "departments",
                  "columns": [
                    "dept_id",
                    "dept_name",
                    "is_active"
                  ],
                  "rows": [
                    [
                      10,
                      "dev",
                      1
                    ],
                    [
                      20,
                      "sales",
                      1
                    ],
                    [
                      30,
                      "hr",
                      0
                    ],
                    [
                      40,
                      "design",
                      1
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "emp_name",
                    "dept_name"
                  ],
                  "rows": [
                    [
                      "kim",
                      "dev"
                    ],
                    [
                      "lee",
                      "sales"
                    ],
                    [
                      "park",
                      "hr"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p03-part-2",
            "title": "왼쪽 조인[left join]",
            "content": "SELECT e.emp_name, d.dept_name\nFROM employees e\nLEFT JOIN departments d\n  ON e.dept_id = d.dept_id;",
            "displayContent": "-- 왼쪽 조인[left join]\n-- 왼쪽(employees)은 전부, 오른쪽 없으면 NULL\nSELECT e.emp_name, d.dept_name\nFROM employees e\r -- 기준 테이블 (전부 남음)\nLEFT JOIN departments d\r -- 없으면 d 컬럼이 NULL\n  ON e.dept_id = d.dept_id;\r -- 연결 조건",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "employees",
                  "columns": [
                    "emp_id",
                    "emp_name",
                    "dept_id"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      10
                    ],
                    [
                      2,
                      "lee",
                      20
                    ],
                    [
                      3,
                      "park",
                      30
                    ],
                    [
                      4,
                      "choi",
                      null
                    ]
                  ]
                },
                {
                  "title": "departments",
                  "columns": [
                    "dept_id",
                    "dept_name",
                    "is_active"
                  ],
                  "rows": [
                    [
                      10,
                      "dev",
                      1
                    ],
                    [
                      20,
                      "sales",
                      1
                    ],
                    [
                      30,
                      "hr",
                      0
                    ],
                    [
                      40,
                      "design",
                      1
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "emp_name",
                    "dept_name"
                  ],
                  "rows": [
                    [
                      "kim",
                      "dev"
                    ],
                    [
                      "lee",
                      "sales"
                    ],
                    [
                      "park",
                      "hr"
                    ],
                    [
                      "choi",
                      null
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p03-part-3",
            "title": "오른쪽 조인[right join]",
            "content": "SELECT e.emp_name, d.dept_name\nFROM employees e\nRIGHT JOIN departments d\n  ON e.dept_id = d.dept_id;",
            "displayContent": "-- 오른쪽 조인[right join]\n-- 오른쪽(departments)은 전부 유지\nSELECT e.emp_name, d.dept_name\nFROM employees e\r -- 왼쪽\nRIGHT JOIN departments d\r -- 기준이 오른쪽 → 사원 없는 부서도 남음\n  ON e.dept_id = d.dept_id;\r -- 연결 조건",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "employees",
                  "columns": [
                    "emp_id",
                    "emp_name",
                    "dept_id"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      10
                    ],
                    [
                      2,
                      "lee",
                      20
                    ],
                    [
                      3,
                      "park",
                      30
                    ],
                    [
                      4,
                      "choi",
                      null
                    ]
                  ]
                },
                {
                  "title": "departments",
                  "columns": [
                    "dept_id",
                    "dept_name",
                    "is_active"
                  ],
                  "rows": [
                    [
                      10,
                      "dev",
                      1
                    ],
                    [
                      20,
                      "sales",
                      1
                    ],
                    [
                      30,
                      "hr",
                      0
                    ],
                    [
                      40,
                      "design",
                      1
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "emp_name",
                    "dept_name"
                  ],
                  "rows": [
                    [
                      "kim",
                      "dev"
                    ],
                    [
                      "lee",
                      "sales"
                    ],
                    [
                      "park",
                      "hr"
                    ],
                    [
                      null,
                      "design"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p03-part-4",
            "title": "완전 외부 조인[full outer join]",
            "content": "SELECT e.emp_name, d.dept_name\nFROM employees e\nFULL OUTER JOIN departments d\n  ON e.dept_id = d.dept_id;",
            "displayContent": "-- 완전 외부 조인[full outer join]\n-- 양쪽 모두 유지, 없으면 NULL\nSELECT e.emp_name, d.dept_name\nFROM employees e\r -- 왼쪽\nFULL OUTER JOIN departments d\r -- LEFT + RIGHT 결과를 합친 것\n  ON e.dept_id = d.dept_id;\r -- 연결 조건",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "employees",
                  "columns": [
                    "emp_id",
                    "emp_name",
                    "dept_id"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      10
                    ],
                    [
                      2,
                      "lee",
                      20
                    ],
                    [
                      3,
                      "park",
                      30
                    ],
                    [
                      4,
                      "choi",
                      null
                    ]
                  ]
                },
                {
                  "title": "departments",
                  "columns": [
                    "dept_id",
                    "dept_name",
                    "is_active"
                  ],
                  "rows": [
                    [
                      10,
                      "dev",
                      1
                    ],
                    [
                      20,
                      "sales",
                      1
                    ],
                    [
                      30,
                      "hr",
                      0
                    ],
                    [
                      40,
                      "design",
                      1
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "emp_name",
                    "dept_name"
                  ],
                  "rows": [
                    [
                      "kim",
                      "dev"
                    ],
                    [
                      "lee",
                      "sales"
                    ],
                    [
                      "park",
                      "hr"
                    ],
                    [
                      "choi",
                      null
                    ],
                    [
                      null,
                      "design"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p03-part-5",
            "title": "ON 다중 조건[composite key]",
            "content": "SELECT o.order_id, i.item_name\nFROM orders o\nINNER JOIN order_items i\n  ON o.order_id = i.order_id\n AND o.store_id = i.store_id;",
            "displayContent": "-- ON 다중 조건[composite key]\n-- 복합키[composite key]는 AND로 묶는다\nSELECT o.order_id, i.item_name\nFROM orders o\r -- 주문\nINNER JOIN order_items i\r -- 주문 상세\n  ON o.order_id = i.order_id\r -- 키 1\n AND o.store_id = i.store_id;\r -- 키 2 → 둘 다 같아야 연결",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "orders",
                  "columns": [
                    "order_id",
                    "store_id"
                  ],
                  "rows": [
                    [
                      1,
                      "A"
                    ],
                    [
                      2,
                      "A"
                    ],
                    [
                      1,
                      "B"
                    ]
                  ]
                },
                {
                  "title": "order_items",
                  "columns": [
                    "order_id",
                    "store_id",
                    "item_name"
                  ],
                  "rows": [
                    [
                      1,
                      "A",
                      "pen"
                    ],
                    [
                      1,
                      "B",
                      "cup"
                    ],
                    [
                      2,
                      "A",
                      "ink"
                    ],
                    [
                      2,
                      "B",
                      "tape"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "order_id",
                    "item_name"
                  ],
                  "rows": [
                    [
                      1,
                      "pen"
                    ],
                    [
                      1,
                      "cup"
                    ],
                    [
                      2,
                      "ink"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p03-part-6",
            "title": "ON 필터[on filter]",
            "content": "SELECT e.emp_name, d.dept_name\nFROM employees e\nLEFT JOIN departments d\n  ON e.dept_id = d.dept_id\n AND d.is_active = 1;",
            "displayContent": "-- ON 필터[on filter]\n-- WHERE에 오른쪽 컬럼 조건을 쓰면 LEFT가 INNER처럼 된다\n-- 필터는 ON에 두고 왼쪽 행을 지킨다\nSELECT e.emp_name, d.dept_name\nFROM employees e\r -- 사원은 전부 남음\nLEFT JOIN departments d\r -- 부서는 조건 맞을 때만\n  ON e.dept_id = d.dept_id\r -- 연결 조건\n AND d.is_active = 1;\r -- 비활성 부서면 NULL로 붙음 (행은 유지)",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "employees",
                  "columns": [
                    "emp_id",
                    "emp_name",
                    "dept_id"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      10
                    ],
                    [
                      2,
                      "lee",
                      20
                    ],
                    [
                      3,
                      "park",
                      30
                    ],
                    [
                      4,
                      "choi",
                      null
                    ]
                  ]
                },
                {
                  "title": "departments",
                  "columns": [
                    "dept_id",
                    "dept_name",
                    "is_active"
                  ],
                  "rows": [
                    [
                      10,
                      "dev",
                      1
                    ],
                    [
                      20,
                      "sales",
                      1
                    ],
                    [
                      30,
                      "hr",
                      0
                    ],
                    [
                      40,
                      "design",
                      1
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "emp_name",
                    "dept_name"
                  ],
                  "rows": [
                    [
                      "kim",
                      "dev"
                    ],
                    [
                      "lee",
                      "sales"
                    ],
                    [
                      "park",
                      null
                    ],
                    [
                      "choi",
                      null
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p03-part-8",
            "title": "WHERE로 거르면 생기는 일[LEFT JOIN 함정]",
            "content": "SELECT e.emp_name, d.dept_name\nFROM employees e\nLEFT JOIN departments d\n  ON e.dept_id = d.dept_id\nWHERE d.is_active = 1;",
            "displayContent": "-- WHERE로 거르면 생기는 일[LEFT JOIN 함정]\n-- 같은 조건을 WHERE에 두면 부서가 없는 choi와 비활성 부서의 park이 사라진다\nSELECT e.emp_name, d.dept_name\nFROM employees e -- 사원 전체를 보려던 의도\nLEFT JOIN departments d -- 여기까지는 choi도 남아 있음\n  ON e.dept_id = d.dept_id -- 연결 조건\nWHERE d.is_active = 1; -- NULL = 1은 참이 아니라서 빠짐 → 사원을 남기려면 조건을 ON으로",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "employees",
                  "columns": [
                    "emp_id",
                    "emp_name",
                    "dept_id"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      10
                    ],
                    [
                      2,
                      "lee",
                      20
                    ],
                    [
                      3,
                      "park",
                      30
                    ],
                    [
                      4,
                      "choi",
                      null
                    ]
                  ]
                },
                {
                  "title": "departments",
                  "columns": [
                    "dept_id",
                    "dept_name",
                    "is_active"
                  ],
                  "rows": [
                    [
                      10,
                      "dev",
                      1
                    ],
                    [
                      20,
                      "sales",
                      1
                    ],
                    [
                      30,
                      "hr",
                      0
                    ],
                    [
                      40,
                      "design",
                      1
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "emp_name",
                    "dept_name"
                  ],
                  "rows": [
                    [
                      "kim",
                      "dev"
                    ],
                    [
                      "lee",
                      "sales"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p03-part-7",
            "title": "미매칭 행[left join is null]",
            "content": "SELECT e.emp_name\nFROM employees e\nLEFT JOIN departments d\n  ON e.dept_id = d.dept_id\nWHERE d.dept_id IS NULL;",
            "displayContent": "-- 미매칭 행[left join is null]\n-- 부서에 없는 사원만 찾는다\nSELECT e.emp_name\nFROM employees e\r -- 사원 전체\nLEFT JOIN departments d\r -- 부서를 붙여 봄\n  ON e.dept_id = d.dept_id\r -- 연결 조건\nWHERE d.dept_id IS NULL;\r -- 못 붙은 행 = 부서 없는 사원",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "employees",
                  "columns": [
                    "emp_id",
                    "emp_name",
                    "dept_id"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      10
                    ],
                    [
                      2,
                      "lee",
                      20
                    ],
                    [
                      3,
                      "park",
                      30
                    ],
                    [
                      4,
                      "choi",
                      null
                    ]
                  ]
                },
                {
                  "title": "departments",
                  "columns": [
                    "dept_id",
                    "dept_name",
                    "is_active"
                  ],
                  "rows": [
                    [
                      10,
                      "dev",
                      1
                    ],
                    [
                      20,
                      "sales",
                      1
                    ],
                    [
                      30,
                      "hr",
                      0
                    ],
                    [
                      40,
                      "design",
                      1
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "emp_name"
                  ],
                  "rows": [
                    [
                      "choi"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p03-part-9",
            "title": "없는 것 찾기[NOT EXISTS]",
            "content": "SELECT d.dept_name\nFROM departments d\nWHERE NOT EXISTS (\n  SELECT 1 FROM employees e WHERE e.dept_id = d.dept_id\n);",
            "displayContent": "-- 없는 것 찾기[NOT EXISTS]\n-- NOT IN (SELECT dept_id FROM employees)는 목록에 NULL이 하나만 있어도 결과가 0행\nSELECT d.dept_name\nFROM departments d -- 부서 전체\nWHERE NOT EXISTS ( -- 아래 조회에 한 행도 없으면 참\n  SELECT 1 FROM employees e WHERE e.dept_id = d.dept_id -- 이 부서의 사원\n);",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "departments",
                  "columns": [
                    "dept_id",
                    "dept_name",
                    "is_active"
                  ],
                  "rows": [
                    [
                      10,
                      "dev",
                      1
                    ],
                    [
                      20,
                      "sales",
                      1
                    ],
                    [
                      30,
                      "hr",
                      0
                    ],
                    [
                      40,
                      "design",
                      1
                    ]
                  ]
                },
                {
                  "title": "employees",
                  "columns": [
                    "emp_id",
                    "emp_name",
                    "dept_id"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      10
                    ],
                    [
                      2,
                      "lee",
                      20
                    ],
                    [
                      3,
                      "park",
                      30
                    ],
                    [
                      4,
                      "choi",
                      null
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "dept_name"
                  ],
                  "rows": [
                    [
                      "design"
                    ]
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        "id": "language-sql-p04",
        "title": "구조 트랜잭션 분석",
        "fileName": "P04.구조-트랜잭션-분석.yaml",
        "sourcePath": "assets/raw/syntax/sql/P04.구조-트랜잭션-분석.yaml",
        "language": "sql",
        "parts": [
          {
            "id": "language-sql-p04-part-1",
            "title": "중복 제거[DISTINCT]",
            "content": "SELECT DISTINCT user_id\nFROM orders;",
            "displayContent": "-- 중복 제거[DISTINCT]\nSELECT DISTINCT user_id -- 선택한 컬럼 조합의 중복 행 제거\nFROM orders; -- 주문한 사용자 id 목록\n-- 순서는 보장되지 않는다 — 필요하면 ORDER BY user_id",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "orders",
                  "columns": [
                    "order_id",
                    "user_id",
                    "total_price"
                  ],
                  "rows": [
                    [
                      101,
                      1,
                      3000
                    ],
                    [
                      102,
                      1,
                      7000
                    ],
                    [
                      103,
                      2,
                      5000
                    ],
                    [
                      104,
                      1,
                      1200
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_id"
                  ],
                  "rows": [
                    [
                      2
                    ],
                    [
                      1
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p04-part-2",
            "title": "결과 합치기[UNION]",
            "content": "SELECT email FROM users\nUNION\nSELECT email FROM admins;",
            "displayContent": "-- 결과 합치기[UNION]\nSELECT email FROM users -- 첫 결과\nUNION -- 중복을 제거해 합침. 그대로 합치려면 UNION ALL이 빠름\nSELECT email FROM admins; -- 컬럼 수·타입이 같아야 합칠 수 있음\n-- 중복을 지우느라 순서가 섞인다 — 순서가 필요하면 맨 끝에 ORDER BY email",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "email"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      "kim@a.com"
                    ],
                    [
                      2,
                      "lee",
                      "lee@a.com"
                    ],
                    [
                      3,
                      "park",
                      "park@a.com"
                    ]
                  ]
                },
                {
                  "title": "admins",
                  "columns": [
                    "email"
                  ],
                  "rows": [
                    [
                      "root@a.com"
                    ],
                    [
                      "kim@a.com"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "email"
                  ],
                  "rows": [
                    [
                      "lee@a.com"
                    ],
                    [
                      "root@a.com"
                    ],
                    [
                      "park@a.com"
                    ],
                    [
                      "kim@a.com"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p04-part-3",
            "title": "존재 확인[EXISTS]",
            "content": "SELECT u.user_name\nFROM users u\nWHERE EXISTS (\n  SELECT 1 FROM orders o WHERE o.user_id = u.user_id\n);",
            "displayContent": "-- 존재 확인[EXISTS]\nSELECT u.user_name -- 주문한 적 있는 사용자\nFROM users u -- 바깥 행마다 안쪽을 검사\nWHERE EXISTS ( -- 조건에 맞는 행이 하나라도 있으면 참\n  SELECT 1 FROM orders o WHERE o.user_id = u.user_id -- 값은 쓰지 않으므로 1이면 충분\n);",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "users",
                  "columns": [
                    "user_id",
                    "user_name",
                    "email"
                  ],
                  "rows": [
                    [
                      1,
                      "kim",
                      "kim@a.com"
                    ],
                    [
                      2,
                      "lee",
                      "lee@a.com"
                    ],
                    [
                      3,
                      "park",
                      "park@a.com"
                    ]
                  ]
                },
                {
                  "title": "orders",
                  "columns": [
                    "order_id",
                    "user_id",
                    "total_price"
                  ],
                  "rows": [
                    [
                      101,
                      1,
                      3000
                    ],
                    [
                      102,
                      1,
                      7000
                    ],
                    [
                      103,
                      2,
                      5000
                    ],
                    [
                      104,
                      1,
                      1200
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_name"
                  ],
                  "rows": [
                    [
                      "kim"
                    ],
                    [
                      "lee"
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p04-part-4",
            "title": "윈도 함수[ROW_NUMBER OVER]",
            "content": "SELECT user_id, total_price,\n  ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY total_price DESC) AS row_num\nFROM orders;",
            "displayContent": "-- 윈도 함수[ROW_NUMBER OVER]\nSELECT user_id, total_price, -- 원래 컬럼 + 번호 컬럼\n  ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY total_price DESC) AS row_num -- PARTITION BY 사용자별로 나눠 ORDER BY 순으로 번호. 행 수는 줄지 않음\nFROM orders; -- row_num = 1이면 사용자별 최고 주문",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "orders",
                  "columns": [
                    "order_id",
                    "user_id",
                    "total_price"
                  ],
                  "rows": [
                    [
                      101,
                      1,
                      3000
                    ],
                    [
                      102,
                      1,
                      7000
                    ],
                    [
                      103,
                      2,
                      5000
                    ],
                    [
                      104,
                      1,
                      1200
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_id",
                    "total_price",
                    "row_num"
                  ],
                  "rows": [
                    [
                      1,
                      7000,
                      1
                    ],
                    [
                      1,
                      3000,
                      2
                    ],
                    [
                      1,
                      1200,
                      3
                    ],
                    [
                      2,
                      5000,
                      1
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p04-part-10",
            "title": "누적 합과 이전 값[SUM OVER / LAG]",
            "content": "SELECT paid_at, amount,\n  SUM(amount) OVER (ORDER BY paid_at) AS running_total,\n  LAG(amount) OVER (ORDER BY paid_at) AS prev_amount\nFROM payments\nWHERE user_id = 1;",
            "displayContent": "-- 누적 합과 이전 값[SUM OVER / LAG]\nSELECT paid_at, amount, -- 행은 줄지 않고 계산 컬럼만 붙음\n  SUM(amount) OVER (ORDER BY paid_at) AS running_total, -- 처음부터 이 행까지의 합\n  LAG(amount) OVER (ORDER BY paid_at) AS prev_amount -- 바로 앞 행의 값, 첫 행은 NULL\nFROM payments -- 결제 기록\nWHERE user_id = 1; -- 한 사용자만",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "payments",
                  "columns": [
                    "payment_id",
                    "user_id",
                    "amount",
                    "paid_at"
                  ],
                  "rows": [
                    [
                      1,
                      1,
                      3000,
                      "2026-02-10"
                    ],
                    [
                      2,
                      2,
                      5000,
                      "2026-02-25"
                    ],
                    [
                      3,
                      1,
                      7000,
                      "2026-03-20"
                    ],
                    [
                      4,
                      1,
                      1200,
                      "2026-03-28"
                    ],
                    [
                      5,
                      2,
                      4000,
                      "2026-03-31"
                    ]
                  ],
                  "marked": [
                    0,
                    2,
                    3
                  ],
                  "tone": "picked"
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "paid_at",
                    "amount",
                    "running_total",
                    "prev_amount"
                  ],
                  "rows": [
                    [
                      "2026-02-10",
                      3000,
                      3000,
                      null
                    ],
                    [
                      "2026-03-20",
                      7000,
                      10000,
                      3000
                    ],
                    [
                      "2026-03-28",
                      1200,
                      11200,
                      7000
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p04-part-11",
            "title": "그룹마다 최신 한 건[latest per group]",
            "content": "SELECT user_id, paid_at, amount\nFROM (\n  SELECT user_id, paid_at, amount,\n    ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY paid_at DESC) AS row_num\n  FROM payments\n) ranked\nWHERE row_num = 1;",
            "displayContent": "-- 그룹마다 최신 한 건[latest per group]\nSELECT user_id, paid_at, amount -- 사용자별 마지막 결제\nFROM ( -- 순번을 먼저 매겨 표처럼 씀. 윈도 함수는 WHERE에 바로 못 씀\n  SELECT user_id, paid_at, amount, -- 바깥에서 쓸 컬럼\n    ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY paid_at DESC) AS row_num -- 사용자별 최신순 번호\n  FROM payments -- 결제 기록\n) ranked -- 서브쿼리에는 별칭을 붙임\nWHERE row_num = 1; -- 사용자마다 한 행",
            "sqlView": {
              "kind": "query",
              "inputs": [
                {
                  "title": "payments",
                  "columns": [
                    "payment_id",
                    "user_id",
                    "amount",
                    "paid_at"
                  ],
                  "rows": [
                    [
                      1,
                      1,
                      3000,
                      "2026-02-10"
                    ],
                    [
                      2,
                      2,
                      5000,
                      "2026-02-25"
                    ],
                    [
                      3,
                      1,
                      7000,
                      "2026-03-20"
                    ],
                    [
                      4,
                      1,
                      1200,
                      "2026-03-28"
                    ],
                    [
                      5,
                      2,
                      4000,
                      "2026-03-31"
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "결과",
                  "columns": [
                    "user_id",
                    "paid_at",
                    "amount"
                  ],
                  "rows": [
                    [
                      1,
                      "2026-03-28",
                      1200
                    ],
                    [
                      2,
                      "2026-03-31",
                      4000
                    ]
                  ]
                }
              ]
            }
          },
          {
            "id": "language-sql-p04-part-5",
            "title": "인덱스 생성[CREATE INDEX]",
            "content": "CREATE INDEX idx_orders_user_id ON orders (user_id);",
            "displayContent": "-- 인덱스 생성[CREATE INDEX]\nCREATE INDEX idx_orders_user_id ON orders (user_id); -- 조회는 빨라지고 쓰기는 조금 느려짐"
          },
          {
            "id": "language-sql-p04-part-6",
            "title": "테이블 변경[ALTER TABLE]",
            "content": "ALTER TABLE users ADD COLUMN phone VARCHAR(20);\nALTER TABLE users DROP COLUMN phone;",
            "displayContent": "-- 테이블 변경[ALTER TABLE]\nALTER TABLE users ADD COLUMN phone VARCHAR(20); -- 기존 행에는 NULL로 추가\nALTER TABLE users DROP COLUMN phone; -- 데이터까지 사라짐. 운영에서는 백업 후"
          },
          {
            "id": "language-sql-p04-part-7",
            "title": "외래 키[FOREIGN KEY]",
            "content": "CREATE TABLE orders (\n  order_id INT PRIMARY KEY,\n  user_id INT NOT NULL,\n  FOREIGN KEY (user_id) REFERENCES users (user_id)\n);",
            "displayContent": "-- 외래 키[FOREIGN KEY]\nCREATE TABLE orders ( -- users를 참조하는 테이블\n  order_id INT PRIMARY KEY, -- 주문 고유 id\n  user_id INT NOT NULL, -- 주문한 사용자, 필수\n  FOREIGN KEY (user_id) REFERENCES users (user_id) -- users에 없는 user_id는 넣을 수 없음\n);"
          },
          {
            "id": "language-sql-p04-part-12",
            "title": "중복 금지와 함께 삭제[UNIQUE / ON DELETE CASCADE]",
            "content": "CREATE TABLE cart_items (\n  cart_id INT NOT NULL REFERENCES carts (cart_id) ON DELETE CASCADE,\n  product_id INT NOT NULL REFERENCES products (product_id),\n  quantity INT NOT NULL CHECK (quantity > 0),\n  UNIQUE (cart_id, product_id)\n);",
            "displayContent": "-- 중복 금지와 함께 삭제[UNIQUE / ON DELETE CASCADE]\nCREATE TABLE cart_items (\n  cart_id INT NOT NULL REFERENCES carts (cart_id) ON DELETE CASCADE, -- 장바구니를 지우면 항목도 함께 삭제\n  product_id INT NOT NULL REFERENCES products (product_id), -- 기본값은 참조 중이면 삭제 거부\n  quantity INT NOT NULL CHECK (quantity > 0), -- 0 이하는 저장 거부\n  UNIQUE (cart_id, product_id) -- 같은 상품을 두 줄로 담지 못함. ON CONFLICT의 기준이 됨\n);"
          },
          {
            "id": "language-sql-p04-part-8",
            "title": "트랜잭션[BEGIN]",
            "content": "BEGIN;\nUPDATE accounts SET balance = balance - 100 WHERE id = 1;\nUPDATE accounts SET balance = balance + 100 WHERE id = 2;\nCOMMIT;",
            "displayContent": "-- 트랜잭션[BEGIN]\nBEGIN; -- 여기부터 한 덩어리. 전부 성공하거나 전부 취소\nUPDATE accounts SET balance = balance - 100 WHERE id = 1; -- 1번 계좌에서 100 출금\nUPDATE accounts SET balance = balance + 100 WHERE id = 2; -- 2번 계좌에 100 입금\nCOMMIT; -- 확정. 취소하려면 ROLLBACK",
            "sqlView": {
              "kind": "mutation",
              "inputs": [
                {
                  "title": "accounts (전)",
                  "columns": [
                    "id",
                    "balance"
                  ],
                  "rows": [
                    [
                      1,
                      500
                    ],
                    [
                      2,
                      300
                    ]
                  ]
                }
              ],
              "outputs": [
                {
                  "title": "accounts (후)",
                  "columns": [
                    "id",
                    "balance"
                  ],
                  "rows": [
                    [
                      1,
                      400
                    ],
                    [
                      2,
                      400
                    ]
                  ],
                  "marked": [
                    0,
                    1
                  ],
                  "tone": "changed"
                }
              ]
            }
          },
          {
            "id": "language-sql-p04-part-9",
            "title": "실행 계획[EXPLAIN]",
            "content": "EXPLAIN\nSELECT * FROM orders WHERE user_id = 1;",
            "displayContent": "-- 실행 계획[EXPLAIN]\nEXPLAIN -- 실행하지 않고 실행 계획만 봄. 인덱스 사용 여부 확인\nSELECT * FROM orders WHERE user_id = 1; -- Seq Scan이면 인덱스 미사용"
          },
          {
            "id": "language-sql-p04-part-13",
            "title": "실제로 재 보기[EXPLAIN ANALYZE]",
            "content": "EXPLAIN ANALYZE\nSELECT * FROM orders WHERE user_id = 1;",
            "displayContent": "-- 실제로 재 보기[EXPLAIN ANALYZE]\nEXPLAIN ANALYZE -- 진짜 실행하고 걸린 시간을 보여 줌. UPDATE·DELETE는 BEGIN … ROLLBACK 안에서\nSELECT * FROM orders WHERE user_id = 1; -- 큰 표에서 Seq Scan이면 인덱스를 의심"
          }
        ]
      }
    ]
  },
  {
    "id": "yaml",
    "label": "YAML",
    "folderName": "yaml",
    "lessons": [
      {
        "id": "language-yaml-p01",
        "title": "기본 문법",
        "fileName": "P01.기본-문법.yaml",
        "sourcePath": "assets/raw/syntax/yaml/P01.기본-문법.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-yaml-p01-part-1",
            "title": "키와 값[key-value]",
            "content": "name: kim\nage: 30\nratio: 0.5\nactive: true\nmemo: null",
            "displayContent": "# 키와 값[key-value]\nname: kim # 콜론 뒤 공백은 필수. 문자열은 따옴표 없이도 됨\nage: 30 # 숫자로 해석\nratio: 0.5 # 소수도 숫자\nactive: true # 불리언으로 해석\nmemo: null # 값 없음. 비워 두어도 null"
          },
          {
            "id": "language-yaml-p01-part-2",
            "title": "중첩[nesting]",
            "content": "server:\n  port: 8080\n  ssl:\n    enabled: false",
            "displayContent": "# 중첩[nesting]\nserver: # 값 없이 콜론 → 아래가 자식\n  port: 8080 # 들여쓰기로 계층을 나타냄. 탭은 금지, 공백만 허용\n  ssl: # server.ssl\n    enabled: false # server.ssl.enabled = false"
          },
          {
            "id": "language-yaml-p01-part-3",
            "title": "목록[list]",
            "content": "ports:\n  - 80\n  - 443",
            "displayContent": "# 목록[list]\nports: # 아래 - 항목들이 배열 → [80, 443]\n  - 80 # - 뒤 공백 필수. 순서가 있는 값\n  - 443 # 두 번째 항목"
          },
          {
            "id": "language-yaml-p01-part-4",
            "title": "객체 목록[list of objects]",
            "content": "steps:\n  - name: build\n    run: npm run build\n  - name: test\n    run: npm test",
            "displayContent": "# 객체 목록[list of objects]\nsteps: # 객체 배열\n  - name: build # -가 항목 시작. 같은 항목의 키는 들여쓰기를 맞춘다\n    run: npm run build # - 없음 → build 항목의 키\n  - name: test # - → 두 번째 항목 시작\n    run: npm test # test 항목의 키"
          },
          {
            "id": "language-yaml-p01-part-5",
            "title": "한 줄 표기[flow style]",
            "content": "tags: [web, api]\nlimits: { cpu: 1, memory: 512 }",
            "displayContent": "# 한 줄 표기[flow style]\ntags: [web, api] # JSON과 비슷한 표기. 짧을 때만 사용\nlimits: { cpu: 1, memory: 512 } # {} 안은 한 줄 객체"
          },
          {
            "id": "language-yaml-p01-part-6",
            "title": "따옴표가 필요한 값[quoting]",
            "content": "version: \"1.10\"\nanswer: \"yes\"\nport: \"3000:3000\"\ntitle: \"API: 사용자\"",
            "displayContent": "# 따옴표가 필요한 값[quoting]\nversion: \"1.10\" # 따옴표가 없으면 숫자 1.1이 됨\nanswer: \"yes\" # yes는 YAML 1.1 파서(SnakeYAML 등)에서 true\nport: \"3000:3000\" # 콜론이 든 값은 문자열로 고정\ntitle: \"API: 사용자\" # 콜론과 공백이 있으면 따옴표 필수"
          }
        ]
      },
      {
        "id": "language-yaml-p02",
        "title": "실무 패턴",
        "fileName": "P02.실무-패턴.yaml",
        "sourcePath": "assets/raw/syntax/yaml/P02.실무-패턴.yaml",
        "language": "shell",
        "parts": [
          {
            "id": "language-yaml-p02-part-1",
            "title": "여러 줄 문자열[block scalar]",
            "content": "run: |\n  npm ci\n  npm test\nsummary: >\n  한 문단을\n  이어 씁니다",
            "displayContent": "# 여러 줄 문자열[block scalar]\nrun: | # | 줄바꿈 유지. 스크립트에 사용\n  npm ci\n  npm test\nsummary: > # > 줄바꿈을 공백으로 접음. 긴 문장에 사용\n  한 문단을\n  이어 씁니다"
          },
          {
            "id": "language-yaml-p02-part-2",
            "title": "앵커와 별칭[anchor / alias]",
            "content": "defaults: &defaults\n  restart: always\n  logging: json\n\nweb:\n  <<: *defaults\n  image: nginx",
            "displayContent": "# 앵커와 별칭[anchor / alias]\ndefaults: &defaults # & 재사용할 블록에 이름 붙이기\n  restart: always # 공통 설정 1\n  logging: json # 공통 설정 2\n\nweb: # 공통 설정을 받을 서비스\n  <<: *defaults # * 불러오기, << 병합. 파서에 따라 지원 여부가 다름\n  image: nginx # web에만 있는 값 추가"
          },
          {
            "id": "language-yaml-p02-part-3",
            "title": "문서 구분[document separator]",
            "content": "spring:\n  config:\n    activate:\n      on-profile: local\n---\nspring:\n  config:\n    activate:\n      on-profile: prod",
            "displayContent": "# 문서 구분[document separator]\nspring: # 첫 번째 문서\n  config: # 설정 파일 처리\n    activate: # 적용 조건\n      on-profile: local # local일 때 이 문서 적용\n--- # 한 파일에 여러 문서. 프로필별 설정이나 쿠버네티스 매니페스트에서 사용\nspring: # 두 번째 문서 (같은 키를 다시 써도 됨)\n  config: # 같은 구조\n    activate: # 적용 조건\n      on-profile: prod # prod일 때 이 문서 적용"
          }
        ]
      }
    ]
  },
  {
    "id": "container",
    "label": "컨테이너",
    "folderName": "container",
    "lessons": [
      {
        "id": "language-docker-p01",
        "title": "컨테이너 이미지 기본",
        "fileName": "P01.컨테이너-이미지-기본.yaml",
        "sourcePath": "assets/raw/syntax/docker/P01.컨테이너-이미지-기본.yaml",
        "language": "shell",
        "section": "Docker",
        "parts": [
          {
            "id": "language-docker-p01-part-1",
            "title": "실행[docker run]",
            "content": "docker run -d -p 8080:80 --name web nginx",
            "displayContent": "# 실행[docker run]\n# -d 백그라운드, -p 호스트:컨테이너 포트\ndocker run -d -p 8080:80 --name web nginx",
            "sketch": "   my PC (host)              container: web\n  +-------------+           +------------------+\n  | :8080       |---------->| :80   nginx      |\n  +-------------+           +------------------+\n\n-p 8080:80 = 내 PC 8080번 → 컨테이너 80번\n브라우저에서 localhost:8080 으로 접속한다\n-d = 뒤에서 실행, --name web = 이름 붙이기"
          },
          {
            "id": "language-docker-p01-part-9",
            "title": "환경 변수 넘기기[-e / --env-file]",
            "content": "docker run -d -e POSTGRES_PASSWORD=secret -p 5432:5432 --name db postgres:16\ndocker run -d --env-file .env --name api my-app:1.0",
            "displayContent": "# 환경 변수 넘기기[-e / --env-file]\ndocker run -d -e POSTGRES_PASSWORD=secret -p 5432:5432 --name db postgres:16 # -e 이름=값, 여러 번 쓸 수 있음\ndocker run -d --env-file .env --name api my-app:1.0 # 파일에 적은 값을 한꺼번에"
          },
          {
            "id": "language-docker-p01-part-10",
            "title": "쓰고 버리기[--rm]",
            "content": "docker run --rm -it node:22-alpine sh\ndocker run --rm -v \"$PWD\":/app -w /app node:22-alpine npm test",
            "displayContent": "# 쓰고 버리기[--rm]\ndocker run --rm -it node:22-alpine sh # 나가면 컨테이너가 자동 삭제. 버전 시험이나 일회성 명령에\ndocker run --rm -v \"$PWD\":/app -w /app node:22-alpine npm test # 현재 폴더를 연결해 그 안에서 실행, -w 작업 폴더"
          },
          {
            "id": "language-docker-p01-part-2",
            "title": "목록[docker ps]",
            "content": "docker ps\ndocker ps -a",
            "displayContent": "# 목록[docker ps]\ndocker ps # 실행 중인 컨테이너만 (-a는 전체)\ndocker ps -a # -a 멈춘 컨테이너까지"
          },
          {
            "id": "language-docker-p01-part-3",
            "title": "중지·시작·재시작[stop start restart]",
            "content": "docker stop web\ndocker start web\ndocker restart web",
            "displayContent": "# 중지·시작·재시작[stop start restart]\ndocker stop web # 정상 종료 요청 후 대기\ndocker start web # 멈춘 컨테이너 재실행. 새로 만들지 않음\ndocker restart web # 중지 후 다시 시작",
            "sketch": "            stop\n  running --------> exited\n     ^                 |\n     +-----------------+\n            start\n\nrestart = stop 후 start\nexited 상태도 docker ps -a 에는 보인다"
          },
          {
            "id": "language-docker-p01-part-4",
            "title": "삭제[docker rm]",
            "content": "docker rm web\ndocker rm -f web",
            "displayContent": "# 삭제[docker rm]\n# 중지된 컨테이너만 삭제 가능 (-f 강제)\ndocker rm web\ndocker rm -f web # -f = 실행 중이어도 강제로 중지 후 삭제",
            "sketch": "  running --stop--> exited --rm--> (없음)\n  running ------- rm -f -------->  (없음)\n\nrm은 멈춘 컨테이너만 지운다. -f = 돌고 있어도 강제로\n이미지(nginx)는 그대로 남는다"
          },
          {
            "id": "language-docker-p01-part-5",
            "title": "이미지 받기[docker pull]",
            "content": "docker pull nginx\ndocker pull nginx:1.27",
            "displayContent": "# 이미지 받기[docker pull]\ndocker pull nginx # 태그 생략 시 nginx:latest\ndocker pull nginx:1.27 # 태그로 버전 고정. 없으면 latest",
            "sketch": "  Docker Hub                      my PC\n  nginx:latest   ---- pull ---->  nginx:latest\n  nginx:1.27     ---- pull ---->  nginx:1.27\n\n태그를 안 쓰면 :latest\n운영에서는 1.27처럼 버전을 고정하는 편이 안전하다"
          },
          {
            "id": "language-docker-p01-part-6",
            "title": "이미지 목록[docker images]",
            "content": "docker images",
            "displayContent": "# 이미지 목록[docker images]\ndocker images # 내려받은 이미지와 크기 목록"
          },
          {
            "id": "language-docker-p01-part-7",
            "title": "이미지 삭제[docker rmi]",
            "content": "docker rmi nginx\ndocker rmi nginx:1.27",
            "displayContent": "# 이미지 삭제[docker rmi]\ndocker rmi nginx # 그 이미지로 만든 컨테이너가 있으면 실패\ndocker rmi nginx:1.27 # 사용 중인 컨테이너가 있으면 먼저 지워야 함",
            "sketch": "  image nginx  <---- container web (exited)\n\n컨테이너가 쓰고 있는 이미지는 rmi가 거절된다\n먼저 docker rm web → 그다음 docker rmi nginx"
          },
          {
            "id": "language-docker-p01-part-8",
            "title": "이미지 빌드[docker build]",
            "content": "docker build -t my-app:1.0 .",
            "displayContent": "# 이미지 빌드[docker build]\n# -t 태그, . 는 Dockerfile 있는 현재 디렉터리\ndocker build -t my-app:1.0 .",
            "sketch": "  Dockerfile, ./  ---- build ---->  image my-app:1.0\n                                        |\n                                        |  docker run\n                                        v\n                                    container\n\n이미지 = 실행 설계도(읽기 전용), 컨테이너 = 그걸 띄운 것\n마지막 . (./) = 빌드할 폴더(컨텍스트)"
          }
        ]
      },
      {
        "id": "language-docker-p02",
        "title": "접속 볼륨 네트워크 compose",
        "fileName": "P02.접속-볼륨-네트워크-compose.yaml",
        "sourcePath": "assets/raw/syntax/docker/P02.접속-볼륨-네트워크-compose.yaml",
        "language": "shell",
        "section": "Docker",
        "parts": [
          {
            "id": "language-docker-p02-part-1",
            "title": "접속[docker exec]",
            "content": "docker exec -it web bash",
            "displayContent": "# 접속[docker exec]\n# -it 대화형 터미널\ndocker exec -it web bash",
            "sketch": "  my terminal                        container: web\n  $ docker exec -it web bash  -----> root@web:/# ls\n\n이미 돌고 있는 컨테이너 안에서 명령을 실행한다\n-it = 키보드 입력을 받는 터미널로 붙기, 나갈 땐 exit"
          },
          {
            "id": "language-docker-p02-part-12",
            "title": "bash가 없을 때[sh]",
            "content": "docker exec -it web sh\ndocker exec web env",
            "displayContent": "# bash가 없을 때[sh]\n# alpine 이미지에서 \"bash\": executable file not found 오류가 나면\ndocker exec -it web sh # 작은 이미지에는 sh만 있음\ndocker exec web env # 접속하지 않고 명령 하나만. 환경 변수 확인"
          },
          {
            "id": "language-docker-p02-part-2",
            "title": "로그 따라보기[docker logs]",
            "content": "docker logs -f web",
            "displayContent": "# 로그 따라보기[docker logs]\ndocker logs -f web # -f 새 로그를 계속 출력"
          },
          {
            "id": "language-docker-p02-part-13",
            "title": "최근 로그만[--tail / --since]",
            "content": "docker logs --tail 100 -f web\ndocker logs --since 10m web",
            "displayContent": "# 최근 로그만[--tail / --since]\ndocker logs --tail 100 -f web # 마지막 100줄부터 따라보기\ndocker logs --since 10m web # 최근 10분만"
          },
          {
            "id": "language-docker-p02-part-3",
            "title": "볼륨 마운트[-v]",
            "content": "docker run -d -v /data/html:/usr/share/nginx/html --name web nginx",
            "displayContent": "# 볼륨 마운트[-v]\n# 호스트 경로:컨테이너 경로\ndocker run -d -v /data/html:/usr/share/nginx/html --name web nginx",
            "sketch": "  my PC                         container: web\n  /data/html/   <=========>     /usr/share/nginx/html/\n    index.html                    index.html\n\n-v 내 폴더:컨테이너 폴더 = 같은 폴더를 양쪽에서 본다\n내 PC에서 고치면 바로 반영, 컨테이너를 지워도 파일은 남는다"
          },
          {
            "id": "language-docker-p02-part-4",
            "title": "볼륨 관리[volume]",
            "content": "docker volume create app-data\ndocker volume ls",
            "displayContent": "# 볼륨 관리[volume]\ndocker volume create app-data # 컨테이너를 지워도 남는 저장 공간\ndocker volume ls # 볼륨 목록",
            "sketch": "  docker volume: app-data   <=====>   container: db\n                                      /var/lib/postgresql/data\n\n볼륨 = Docker가 관리하는 저장 공간. 경로 대신 이름으로 쓴다\n컨테이너를 지우고 다시 만들어도 데이터가 남는다"
          },
          {
            "id": "language-docker-p02-part-5",
            "title": "네트워크[network]",
            "content": "docker network ls\ndocker network create app-net",
            "displayContent": "# 네트워크[network]\ndocker network ls # 네트워크 목록 (bridge가 기본)\ndocker network create app-net # 같은 네트워크 컨테이너끼리 이름으로 통신",
            "sketch": "  network: app-net\n  +----------------------------------------+\n  |  [web]  -- http://api:3000 -->  [api]  |\n  +----------------------------------------+\n\n같은 네트워크에 붙은 컨테이너끼리는 이름으로 찾는다\nnetwork create = 이런 네트워크를 새로 만든다"
          },
          {
            "id": "language-docker-p02-part-6",
            "title": "네트워크 연결[--network]",
            "content": "docker run -d --network app-net --name web nginx",
            "displayContent": "# 네트워크 연결[--network]\ndocker run -d --network app-net --name web nginx # -d 백그라운드, --name 이름, --network 연결할 네트워크",
            "sketch": "  network: app-net\n  +---------------------------+\n  |  [web]  <-------->  [db]  |\n  +---------------------------+\n\n--network app-net = 이 네트워크에 붙여 실행\nweb 안에서 db라는 이름으로 접속할 수 있다"
          },
          {
            "id": "language-docker-p02-part-7",
            "title": "Compose 기동[compose up]",
            "content": "docker compose up -d",
            "displayContent": "# Compose 기동[compose up]\ndocker compose up -d # -d 백그라운드. compose 파일의 서비스를 모두 띄움",
            "sketch": "  compose.yaml           docker compose up -d\n  services:            --------------------->\n    web                     [web]   [db]\n    db                      network, volume 자동 생성\n\n파일 하나로 여러 컨테이너를 한 번에 띄운다\ndown = 한 번에 내린다 (볼륨은 남김)"
          },
          {
            "id": "language-docker-p02-part-14",
            "title": "코드 변경 반영[compose up --build]",
            "content": "docker compose up -d --build\ndocker compose build --no-cache web",
            "displayContent": "# 코드 변경 반영[compose up --build]\n# up -d만 하면 예전 이미지를 그대로 쓴다\ndocker compose up -d --build # 이미지를 다시 만들고 바뀐 서비스만 교체\ndocker compose build --no-cache web # 캐시 때문에 안 바뀔 때 처음부터"
          },
          {
            "id": "language-docker-p02-part-8",
            "title": "Compose 종료·로그[compose down logs]",
            "content": "docker compose down\ndocker compose logs -f",
            "displayContent": "# Compose 종료·로그[compose down logs]\ndocker compose down # 컨테이너·네트워크 제거. 볼륨은 남음(-v면 삭제)\ndocker compose logs -f # 모든 서비스 로그를 계속 출력"
          },
          {
            "id": "language-docker-p02-part-15",
            "title": "서비스 상태·접속[compose ps / exec]",
            "content": "docker compose ps\ndocker compose exec db psql -U postgres\ndocker compose restart web",
            "displayContent": "# 서비스 상태·접속[compose ps / exec]\ndocker compose ps # 이 프로젝트의 서비스와 상태\ndocker compose exec db psql -U postgres # 컨테이너 이름 대신 서비스 이름으로 접속\ndocker compose restart web # 한 서비스만 재시작. 환경 변수 변경은 up -d로 반영"
          },
          {
            "id": "language-docker-p02-part-9",
            "title": "상세 정보[docker inspect]",
            "content": "docker inspect web",
            "displayContent": "# 상세 정보[docker inspect]\ndocker inspect web # IP, 마운트, 환경 변수 등 전체 설정을 JSON으로"
          },
          {
            "id": "language-docker-p02-part-10",
            "title": "자원 사용[docker stats]",
            "content": "docker stats",
            "displayContent": "# 자원 사용[docker stats]\ndocker stats # 컨테이너별 CPU·메모리 실시간 사용량"
          },
          {
            "id": "language-docker-p02-part-11",
            "title": "디스크·정리[system df prune]",
            "content": "docker system df\ndocker system prune",
            "displayContent": "# 디스크·정리[system df prune]\ndocker system df # 이미지·컨테이너·볼륨이 쓰는 용량\ndocker system prune # 멈춘 컨테이너, 안 쓰는 네트워크·이미지 삭제",
            "sketch": "  prune이 지우는 것\n  - 멈춘 컨테이너\n  - 안 쓰는 네트워크\n  - 이름 없는 이미지 (<none>)\n  - 빌드 캐시\n\n볼륨은 지우지 않는다 (지우려면 --volumes)\nsystem df = 무엇이 용량을 쓰는지 먼저 확인"
          }
        ]
      },
      {
        "id": "language-docker-p03",
        "title": "Dockerfile Compose",
        "fileName": "P03.Dockerfile-Compose.yaml",
        "sourcePath": "assets/raw/syntax/docker/P03.Dockerfile-Compose.yaml",
        "language": "shell",
        "section": "Docker",
        "parts": [
          {
            "id": "language-docker-p03-part-1",
            "title": "Dockerfile 기본[Dockerfile]",
            "content": "FROM node:22-alpine\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci\nCOPY . .\nEXPOSE 3000\nCMD [\"node\", \"server.js\"]",
            "displayContent": "# Dockerfile 기본[Dockerfile]\nFROM node:22-alpine # 기반 이미지. alpine은 크기가 작다\nWORKDIR /app # 이후 명령의 작업 폴더 (없으면 생성)\nCOPY package*.json ./ # 의존성 파일 먼저 복사하면 코드만 바뀔 때 설치 캐시 재사용\nRUN npm ci # RUN은 빌드 때 실행\nCOPY . . # 나머지 소스 전체를 /app으로\nEXPOSE 3000 # 문서용 표시. 실제 공개는 run -p\nCMD [\"node\", \"server.js\"] # 컨테이너 시작 때 실행",
            "sketch": "  +-----------------------------+\n  | CMD node server.js          |  <- 실행 명령 (레이어 아님)\n  | COPY . .                    |  <- 소스가 바뀌면 여기부터 다시\n  | RUN npm ci                  |  <- package.json이 같으면 캐시\n  | COPY package*.json ./       |\n  | WORKDIR /app                |\n  | FROM node:22-alpine         |  <- 바탕 이미지\n  +-----------------------------+\n\n아래부터 한 줄씩 레이어가 쌓인다\n자주 바뀌는 소스 복사를 나중에 두면 npm ci를 캐시로 건너뛴다"
          },
          {
            "id": "language-docker-p03-part-2",
            "title": "멀티 스테이지 빌드[multi-stage]",
            "content": "FROM node:22-alpine AS builder\nWORKDIR /app\nCOPY . .\nRUN npm ci && npm run build\n\nFROM nginx:alpine\nCOPY --from=builder /app/dist /usr/share/nginx/html",
            "displayContent": "# 멀티 스테이지 빌드[multi-stage]\nFROM node:22-alpine AS builder # AS 이 단계에 이름 붙이기\nWORKDIR /app # 작업 폴더\nCOPY . . # 소스 복사\nRUN npm ci && npm run build # 설치 후 빌드 → dist 생성\n\nFROM nginx:alpine # 두 번째 단계만 최종 이미지가 됨\nCOPY --from=builder /app/dist /usr/share/nginx/html # 빌드 결과만 가져와 이미지 크기를 줄임",
            "sketch": "  [builder: node:22-alpine]          [final: nginx:alpine]\n   src + node_modules + dist  ---->  /usr/share/nginx/html\n                      COPY --from=builder\n\n빌드 도구는 builder 단계에만 있고 최종 이미지엔 결과물만 담긴다\n→ 이미지가 훨씬 작아진다"
          },
          {
            "id": "language-docker-p03-part-3",
            "title": "빌드 제외[.dockerignore]",
            "content": "node_modules\ndist\n.git\n.env",
            "displayContent": "# 빌드 제외[.dockerignore]\nnode_modules # 빌드 컨텍스트에서 제외해 빌드를 빠르게\ndist # 빌드 결과물은 이미지 안에서 새로 만듦\n.git # 이력은 이미지에 불필요\n.env # 비밀값이 이미지에 들어가지 않게"
          },
          {
            "id": "language-docker-p03-part-4",
            "title": "Compose 파일[compose.yaml]",
            "content": "services:\n  web:\n    build: .\n    ports:\n      - \"3000:3000\"\n    depends_on:\n      - db\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_PASSWORD: example\n    volumes:\n      - db-data:/var/lib/postgresql/data\n\nvolumes:\n  db-data:",
            "displayContent": "# Compose 파일[compose.yaml]\nservices: # 실행할 컨테이너 목록\n  web: # 서비스 이름 = 다른 서비스가 부를 호스트명\n    build: . # 현재 폴더 Dockerfile로 이미지 빌드\n    ports: # 호스트:컨테이너 포트 연결\n      - \"3000:3000\" # 호스트:컨테이너 포트\n    depends_on: # db를 먼저 시작 (준비 완료까지는 아님)\n      - db # 시작 순서만 보장. 준비 완료까지 기다리지는 않음\n  db: # DB 서비스, web에서 db:5432로 접속\n    image: postgres:16 # 빌드 없이 이미지 사용\n    environment: # 컨테이너 환경 변수\n      POSTGRES_PASSWORD: example # postgres 이미지 필수 값\n    volumes: # 데이터 보관 위치 연결\n      - db-data:/var/lib/postgresql/data # 이름 있는 볼륨으로 DB 데이터 보존\n\nvolumes:\n  db-data: # 이름 있는 볼륨 선언",
            "sketch": "  [web] --build .     :3000 ----> 내 PC :3000\n    |\n    | depends_on (db를 먼저 띄움)\n    v\n  [db] postgres:16  <====>  volume db-data\n\nweb 안에서는 db라는 이름으로 접속한다"
          },
          {
            "id": "language-docker-p03-part-7",
            "title": "준비될 때까지 기다리기[healthcheck]",
            "content": "services:\n  web:\n    build: .\n    depends_on:\n      db:\n        condition: service_healthy\n  db:\n    image: postgres:16\n    environment:\n      POSTGRES_PASSWORD: example\n    healthcheck:\n      test: [\"CMD-SHELL\", \"pg_isready -U postgres\"]\n      interval: 5s\n      retries: 10",
            "displayContent": "# 준비될 때까지 기다리기[healthcheck]\nservices: # 실행할 컨테이너 목록\n  web: # DB가 필요한 앱\n    build: . # 현재 폴더로 빌드\n    depends_on: # 시작 조건\n      db: # 이 서비스가\n        condition: service_healthy # 정상 판정을 받은 뒤 시작. 순서만 적으면 DB가 뜨는 중에 접속해 실패\n  db: # DB 서비스\n    image: postgres:16 # 공식 이미지\n    environment: # 컨테이너 환경 변수\n      POSTGRES_PASSWORD: example # 필수 값\n    healthcheck: # 상태를 스스로 검사\n      test: [\"CMD-SHELL\", \"pg_isready -U postgres\"] # 접속을 받을 수 있는지 확인하는 명령\n      interval: 5s # 5초마다\n      retries: 10 # 10번 실패하면 unhealthy"
          },
          {
            "id": "language-docker-p03-part-5",
            "title": "이미지 태그[docker tag]",
            "content": "docker tag my-app:latest registry.example.com/my-app:1.0.0",
            "displayContent": "# 이미지 태그[docker tag]\ndocker tag my-app:latest registry.example.com/my-app:1.0.0 # 복사가 아니라 같은 이미지에 이름 추가",
            "sketch": "  my-app:latest  ---- tag ---->  registry.example.com/my-app:1.0.0\n        \\                                   /\n         +------ same image (same ID) -----+\n\ntag = 복사가 아니라 같은 이미지에 이름표를 하나 더 붙인다\n올릴 저장소 주소를 이름 앞에 붙여야 push할 수 있다"
          },
          {
            "id": "language-docker-p03-part-6",
            "title": "이미지 올리기[docker push]",
            "content": "docker login registry.example.com\ndocker push registry.example.com/my-app:1.0.0",
            "displayContent": "# 이미지 올리기[docker push]\ndocker login registry.example.com # push 전에 레지스트리 로그인\ndocker push registry.example.com/my-app:1.0.0 # 레지스트리 주소가 든 태그여야 그곳으로 올라감",
            "sketch": "  my PC                                                registry.example.com\n  registry.example.com/my-app:1.0.0  ---- push ---->   my-app:1.0.0\n\nlogin으로 인증한 뒤 올린다\n다른 서버에서는 docker pull 로 같은 이미지를 받는다"
          }
        ]
      },
      {
        "id": "language-kubernetes-p01",
        "title": "확인하기",
        "fileName": "P01.확인하기.yaml",
        "sourcePath": "assets/raw/syntax/kubernetes/P01.확인하기.yaml",
        "language": "shell",
        "section": "Kubernetes",
        "parts": [
          {
            "id": "language-kubernetes-p01-part-1",
            "title": "접속 대상 확인[context]",
            "content": "kubectl config get-contexts\nkubectl config use-context dev",
            "displayContent": "# 접속 대상 확인[context]\nkubectl config get-contexts # 접속할 수 있는 클러스터 목록. 지금 대상에 * 표시\nkubectl config use-context dev # 이제부터 dev 클러스터에 명령을 보냄",
            "sketch": "  my PC                      clusters\n  +---------+           +-------------+\n  | kubectl |---------->| dev      *  |  <- 지금 붙어 있는 곳\n  +---------+     \\     +-------------+\n                   \\    +-------------+\n                    - - | prod        |\n                        +-------------+\n\nkubectl은 * 표시가 있는 클러스터에 명령을 보낸다\n운영에 잘못 보내지 않도록 먼저 확인한다"
          },
          {
            "id": "language-kubernetes-p01-part-2",
            "title": "네임스페이스 고르기[namespace]",
            "content": "kubectl get pods -n shop\nkubectl get pods -A\nkubectl config set-context --current --namespace=shop",
            "displayContent": "# 네임스페이스 고르기[namespace]\nkubectl get pods -n shop # 이번 명령만 shop 네임스페이스에서\nkubectl get pods -A # 모든 네임스페이스. 어디에 있는지 모를 때\nkubectl config set-context --current --namespace=shop # 기본값을 shop으로 바꿔 -n을 생략",
            "sketch": "  cluster: dev\n  +----------------+  +----------------+\n  | default        |  | shop           |\n  | (empty)        |  | shop-api  x3   |\n  +----------------+  +----------------+\n\n네임스페이스 = 클러스터 안의 폴더\n안 적으면 default를 본다. 앱이 안 보이면 여기부터 확인한다"
          },
          {
            "id": "language-kubernetes-p01-part-3",
            "title": "목록 보기[kubectl get]",
            "content": "kubectl get pods\nkubectl get deploy,svc,ingress",
            "displayContent": "# 목록 보기[kubectl get]\nkubectl get pods # 앱이 실제로 돌고 있는 Pod 목록\nkubectl get deploy,svc,ingress # 여러 종류를 쉼표로 이어 한 번에",
            "sketch": "  NAME                  READY   STATUS    RESTARTS   AGE\n  shop-api-7d9f-x2k4q   1/1     Running   0          5m\n\nREADY 1/1 = 컨테이너 1개 중 1개가 요청을 받을 준비가 됨\nRESTARTS가 계속 늘면 앱이 죽고 다시 뜨는 중이다"
          },
          {
            "id": "language-kubernetes-p01-part-4",
            "title": "골라서 자세히 보기[-l / -o wide / -w]",
            "content": "kubectl get pods -l app=shop-api\nkubectl get pods -o wide\nkubectl get pods -w\nkubectl get deploy shop-api -o yaml",
            "displayContent": "# 골라서 자세히 보기[-l / -o wide / -w]\nkubectl get pods -l app=shop-api # 라벨이 app=shop-api인 것만\nkubectl get pods -o wide # 할당된 IP와 어느 서버(노드)에 있는지까지\nkubectl get pods -w # 바뀔 때마다 이어서 출력. 끝내려면 Ctrl+C\nkubectl get deploy shop-api -o yaml # 클러스터에 실제로 적용된 설정 전체"
          },
          {
            "id": "language-kubernetes-p01-part-5",
            "title": "원인 살펴보기[kubectl describe]",
            "content": "kubectl describe pod shop-api-7d9f-x2k4q\nkubectl describe pod -l app=shop-api",
            "displayContent": "# 원인 살펴보기[kubectl describe]\nkubectl describe pod shop-api-7d9f-x2k4q # 이름은 get pods에서 복사. 맨 아래 Events에 실패 이유가 나옴\nkubectl describe pod -l app=shop-api # 이름 대신 라벨로 찾아 모두 보기",
            "sketch": "  kubectl describe pod ...\n  +---------------------------+\n  | Containers:  image, env   |\n  | Last State:  exit code    |\n  | Events:                   |  <- 맨 아래. 여기부터 읽는다\n  |   Failed to pull image    |\n  +---------------------------+"
          },
          {
            "id": "language-kubernetes-p01-part-6",
            "title": "로그 보기[kubectl logs]",
            "content": "kubectl logs -f deploy/shop-api\nkubectl logs deploy/shop-api --tail=100\nkubectl logs deploy/shop-api --since=10m\nkubectl logs -l app=shop-api --prefix --tail=50",
            "displayContent": "# 로그 보기[kubectl logs]\nkubectl logs -f deploy/shop-api # 실시간으로 이어 보기. Pod가 여러 개면 그중 하나만 나옴\nkubectl logs deploy/shop-api --tail=100 # 마지막 100줄만\nkubectl logs deploy/shop-api --since=10m # 최근 10분 것만\nkubectl logs -l app=shop-api --prefix --tail=50 # 라벨이 맞는 모든 Pod. --prefix는 줄 앞에 Pod 이름 표시"
          },
          {
            "id": "language-kubernetes-p01-part-7",
            "title": "죽기 전 로그[--previous]",
            "content": "kubectl logs shop-api-7d9f-x2k4q --previous",
            "displayContent": "# 죽기 전 로그[--previous]\nkubectl logs shop-api-7d9f-x2k4q --previous # 바로 앞에 죽은 컨테이너의 로그. 재시작이 반복될 때 먼저 봄",
            "sketch": "  container #1            container #2\n  [start ... crash]  -->  [start ...]\n        ^                      ^\n  logs --previous            logs\n\n다시 뜬 컨테이너의 로그에는 죽은 이유가 없다"
          },
          {
            "id": "language-kubernetes-p01-part-8",
            "title": "컨테이너 안에서 실행[kubectl exec]",
            "content": "kubectl exec -it deploy/shop-api -- sh\nkubectl exec deploy/shop-api -- env",
            "displayContent": "# 컨테이너 안에서 실행[kubectl exec]\nkubectl exec -it deploy/shop-api -- sh # 안으로 들어가기. -- 뒤가 컨테이너에서 실행할 명령\nkubectl exec deploy/shop-api -- env # 들어가지 않고 환경 변수만 확인. 비밀번호도 보이니 공유 주의"
          },
          {
            "id": "language-kubernetes-p01-part-9",
            "title": "내 PC에서 접속[port-forward]",
            "content": "kubectl port-forward deploy/shop-api 8080:8080\nkubectl port-forward svc/shop-api 8080:80",
            "displayContent": "# 내 PC에서 접속[port-forward]\nkubectl port-forward deploy/shop-api 8080:8080 # 내 PC 포트:앱 포트. localhost:8080으로 열어 봄\nkubectl port-forward svc/shop-api 8080:80 # 서비스[Service] 포트로 연결할 때",
            "sketch": "  my PC                       cluster\n  +----------------+         +-----------------+\n  | localhost:8080 |-------->| shop-api  :8080 |\n  +----------------+         +-----------------+\n\n밖에 공개하지 않은 앱을 내 PC에서만 열어 본다\n명령을 켜 둔 동안만 연결된다"
          }
        ]
      },
      {
        "id": "language-kubernetes-p02",
        "title": "배포와 되돌리기",
        "fileName": "P02.배포와-되돌리기.yaml",
        "sourcePath": "assets/raw/syntax/kubernetes/P02.배포와-되돌리기.yaml",
        "language": "shell",
        "section": "Kubernetes",
        "parts": [
          {
            "id": "language-kubernetes-p02-part-1",
            "title": "바뀔 내용 보고 적용[diff / apply]",
            "content": "kubectl diff -f k8s/\nkubectl apply -f k8s/",
            "displayContent": "# 바뀔 내용 보고 적용[diff / apply]\nkubectl diff -f k8s/ # 지금 클러스터와 다른 줄만 보여 줌. 적용하지 않음\nkubectl apply -f k8s/ # 폴더 안 YAML을 모두 적용. 없으면 만들고 있으면 고침",
            "sketch": "  k8s/*.yaml  -- diff -->   바뀔 줄만 보여 줌 (적용 안 함)\n  k8s/*.yaml  -- apply -->  cluster\n\napply는 여러 번 실행해도 파일에 적힌 상태로 맞춘다"
          },
          {
            "id": "language-kubernetes-p02-part-2",
            "title": "새 버전 배포[set image / rollout status]",
            "content": "kubectl set image deploy/shop-api app=registry.example.com/shop-api:1.1.0\nkubectl rollout status deploy/shop-api --timeout=120s",
            "displayContent": "# 새 버전 배포[set image / rollout status]\nkubectl set image deploy/shop-api app=registry.example.com/shop-api:1.1.0 # 컨테이너 이름=새 이미지. YAML 파일은 안 바뀌니 파일도 고쳐 둠\nkubectl rollout status deploy/shop-api --timeout=120s # 교체가 끝날 때까지 기다림. 2분을 넘기면 실패로 끝남",
            "sketch": "  old  [v1][v1][v1]\n       [v1][v1][v1][v2]   새 Pod를 먼저 띄우고\n       [v1][v1][v2]       준비되면 옛 Pod를 내린다\n  new  [v2][v2][v2]"
          },
          {
            "id": "language-kubernetes-p02-part-3",
            "title": "다시 시작[rollout restart]",
            "content": "kubectl rollout restart deploy/shop-api",
            "displayContent": "# 다시 시작[rollout restart]\nkubectl rollout restart deploy/shop-api # 하나씩 새로 띄움. 환경 변수로 넣은 설정값은 이렇게 해야 반영됨"
          },
          {
            "id": "language-kubernetes-p02-part-4",
            "title": "이전 버전으로 되돌리기[rollout undo]",
            "content": "kubectl rollout history deploy/shop-api\nkubectl rollout undo deploy/shop-api\nkubectl rollout undo deploy/shop-api --to-revision=2",
            "displayContent": "# 이전 버전으로 되돌리기[rollout undo]\nkubectl rollout history deploy/shop-api # 배포 기록과 번호 확인\nkubectl rollout undo deploy/shop-api # 바로 앞 버전으로. YAML 파일도 되돌려야 다음 apply 때 다시 안 바뀜\nkubectl rollout undo deploy/shop-api --to-revision=2 # 기록에서 고른 번호로"
          },
          {
            "id": "language-kubernetes-p02-part-5",
            "title": "개수 바꾸기[kubectl scale]",
            "content": "kubectl scale deploy/shop-api --replicas=5\nkubectl scale deploy/shop-api --replicas=0",
            "displayContent": "# 개수 바꾸기[kubectl scale]\nkubectl scale deploy/shop-api --replicas=5 # 바로 5개로. 파일의 replicas가 3이면 다음 apply 때 3으로 돌아감\nkubectl scale deploy/shop-api --replicas=0 # 설정은 남기고 모두 끔. 서비스가 멈추니 운영에서는 주의"
          },
          {
            "id": "language-kubernetes-p02-part-6",
            "title": "비밀값 만들기[create secret]",
            "content": "kubectl create secret generic shop-api-secret --from-env-file=.env.dev\nkubectl get secret shop-api-secret -o jsonpath='{.data.DB_PASSWORD}' | base64 -d",
            "displayContent": "# 비밀값 만들기[create secret]\nkubectl create secret generic shop-api-secret --from-env-file=.env.dev # 파일의 이름=값을 그대로 담음. 명령 기록에 값이 안 남음\nkubectl get secret shop-api-secret -o jsonpath='{.data.DB_PASSWORD}' | base64 -d # 저장된 값 하나를 원래 글자로 되돌려 확인",
            "sketch": "  .env.dev                     Secret: shop-api-secret\n  DB_PASSWORD=pass1234  --->   DB_PASSWORD: cGFzczEyMzQ=\n\ncGFz... 는 base64로 바꿔 적은 것일 뿐 암호화가 아니다\n누구나 되돌려 읽을 수 있으니 Git에 올리지 않는다"
          },
          {
            "id": "language-kubernetes-p02-part-7",
            "title": "지우기[kubectl delete]",
            "content": "kubectl delete pod shop-api-7d9f-x2k4q\nkubectl delete -f k8s/",
            "displayContent": "# 지우기[kubectl delete]\nkubectl delete pod shop-api-7d9f-x2k4q # 하나만 지움. Deployment가 곧바로 새로 띄움\nkubectl delete -f k8s/ # 파일에 적힌 것을 모두 지움. 되돌릴 수 없으니 접속 대상부터 확인"
          }
        ]
      },
      {
        "id": "language-kubernetes-p03",
        "title": "YAML 쓰기",
        "fileName": "P03.YAML-쓰기.yaml",
        "sourcePath": "assets/raw/syntax/kubernetes/P03.YAML-쓰기.yaml",
        "language": "shell",
        "section": "Kubernetes",
        "parts": [
          {
            "id": "language-kubernetes-p03-part-1",
            "title": "앱 띄우기[Deployment]",
            "content": "apiVersion: apps/v1\nkind: Deployment\nmetadata:\n  name: shop-api\nspec:\n  replicas: 3\n  selector:\n    matchLabels:\n      app: shop-api\n  template:\n    metadata:\n      labels:\n        app: shop-api\n    spec:\n      containers:\n        - name: app\n          image: registry.example.com/shop-api:1.0.0\n          ports:\n            - containerPort: 8080",
            "displayContent": "# 앱 띄우기[Deployment]\napiVersion: apps/v1 # 종류마다 정해진 값. Deployment는 apps/v1\nkind: Deployment # 무엇을 만들지\nmetadata: # 이름표\n  name: shop-api # 명령에서 deploy/shop-api로 부르는 이름\nspec: # 원하는 상태\n  replicas: 3 # 늘 3개를 켜 둠\n  selector: # 내가 관리할 Pod를 찾는 조건\n    matchLabels: # 이 라벨이 붙은 Pod\n      app: shop-api # 아래 template의 라벨과 같아야 함\n  template: # 여기부터 Pod의 모양\n    metadata: # 만들어질 Pod의 이름표\n      labels: # 찾을 때 쓰는 꼬리표\n        app: shop-api # 위 selector와 같은 값\n    spec: # Pod 안의 내용\n      containers: # 실행할 컨테이너 목록\n        - name: app # 컨테이너 이름\n          image: registry.example.com/shop-api:1.0.0 # 버전을 꼭 적음. latest는 무엇이 떴는지 알 수 없음\n          ports: # 앱이 듣는 포트\n            - containerPort: 8080 # 알림용 표시. 실제 연결은 Service가 함",
            "sketch": "  Deployment: shop-api   (replicas: 3)\n       |\n       +--> Pod  [app :8080]\n       +--> Pod  [app :8080]\n       +--> Pod  [app :8080]\n\n하나가 죽으면 새로 띄워 늘 3개를 맞춘다"
          },
          {
            "id": "language-kubernetes-p03-part-2",
            "title": "고정 주소 만들기[Service]",
            "content": "apiVersion: v1\nkind: Service\nmetadata:\n  name: shop-api\nspec:\n  selector:\n    app: shop-api\n  ports:\n    - port: 80\n      targetPort: 8080",
            "displayContent": "# 고정 주소 만들기[Service]\napiVersion: v1 # 서비스는 v1\nkind: Service # 요청을 Pod로 나눠 주는 고정 주소\nmetadata: # 이름표\n  name: shop-api # 클러스터 안에서 http://shop-api로 부르는 이름\nspec: # 원하는 상태\n  selector: # 요청을 보낼 Pod 찾기\n    app: shop-api # Pod의 라벨과 다르면 아무 데도 연결되지 않음\n  ports: # 포트 연결\n    - port: 80 # 서비스가 받는 포트\n      targetPort: 8080 # 앱이 실제로 듣는 포트",
            "sketch": "                        selector: app=shop-api\n  http://shop-api:80 --> [Service] --+--> Pod :8080\n                                     +--> Pod :8080\n                                     +--> Pod :8080\n\nPod는 새로 뜰 때마다 IP가 바뀐다\nService는 바뀌지 않는 이름으로 요청을 나눠 준다"
          },
          {
            "id": "language-kubernetes-p03-part-3",
            "title": "밖에서 들어오는 길[Ingress]",
            "content": "apiVersion: networking.k8s.io/v1\nkind: Ingress\nmetadata:\n  name: shop\nspec:\n  ingressClassName: nginx\n  rules:\n    - host: shop.example.com\n      http:\n        paths:\n          - path: /api\n            pathType: Prefix\n            backend:\n              service:\n                name: shop-api\n                port:\n                  number: 80",
            "displayContent": "# 밖에서 들어오는 길[Ingress]\napiVersion: networking.k8s.io/v1 # 인그레스에 정해진 값\nkind: Ingress # 도메인·경로로 요청을 나누는 입구\nmetadata: # 이름표\n  name: shop # 입구 이름\nspec: # 원하는 상태\n  ingressClassName: nginx # 실제로 처리할 프로그램. 클러스터마다 이름이 다름\n  rules: # 나누는 규칙\n    - host: shop.example.com # 이 도메인으로 온 요청 중\n      http: # 경로 규칙\n        paths: # 위에서 아래로 여러 개를 둘 수 있음\n          - path: /api # 이 경로로 시작하면\n            pathType: Prefix # 앞부분이 같으면 맞는 것으로 봄\n            backend: # 보낼 곳\n              service: # 서비스로 보냄\n                name: shop-api # 서비스 이름\n                port: # 서비스의 포트\n                  number: 80 # targetPort가 아니라 port 값",
            "sketch": "  https://shop.example.com/api/orders\n         |\n         v\n    [Ingress]  /api --> [Service shop-api:80] --> Pod\n\n도메인과 경로를 보고 어느 Service로 보낼지 정한다"
          },
          {
            "id": "language-kubernetes-p03-part-4",
            "title": "설정값 담기[ConfigMap]",
            "content": "apiVersion: v1\nkind: ConfigMap\nmetadata:\n  name: shop-api-config\ndata:\n  LOG_LEVEL: info\n  CACHE_TTL: \"300\"",
            "displayContent": "# 설정값 담기[ConfigMap]\napiVersion: v1 # 컨피그맵은 v1\nkind: ConfigMap # 비밀이 아닌 설정값 묶음\nmetadata: # 이름표\n  name: shop-api-config # 앱에서 불러올 때 쓰는 이름\ndata: # 이름: 값 목록\n  LOG_LEVEL: info # 로그를 얼마나 자세히 남길지\n  CACHE_TTL: \"300\" # 숫자와 true/false는 따옴표로 감쌈. 없으면 적용이 거부됨"
          },
          {
            "id": "language-kubernetes-p03-part-5",
            "title": "환경 변수로 넣기[envFrom / secretKeyRef]",
            "content": "containers:\n  - name: app\n    image: registry.example.com/shop-api:1.0.0\n    envFrom:\n      - configMapRef:\n          name: shop-api-config\n    env:\n      - name: DB_PASSWORD\n        valueFrom:\n          secretKeyRef:\n            name: shop-api-secret\n            key: DB_PASSWORD",
            "displayContent": "# 환경 변수로 넣기[envFrom / secretKeyRef]\ncontainers: # Deployment의 template.spec 안\n  - name: app # 컨테이너 이름\n    image: registry.example.com/shop-api:1.0.0 # 실행할 이미지\n    envFrom: # 묶음을 통째로 환경 변수로\n      - configMapRef: # 컨피그맵에서\n          name: shop-api-config # 안의 값이 모두 들어옴\n    env: # 하나씩 골라 넣기\n      - name: DB_PASSWORD # 앱이 읽을 환경 변수 이름\n        valueFrom: # 값을 다른 곳에서 가져옴\n          secretKeyRef: # 시크릿에서\n            name: shop-api-secret # 시크릿 이름. 없으면 컨테이너가 뜨지 않음\n            key: DB_PASSWORD # 그 안의 키 이름",
            "sketch": "  ConfigMap shop-api-config  --- 전부 ------+\n                                            +--> env in container\n  Secret    shop-api-secret  --- 하나만 ----+"
          },
          {
            "id": "language-kubernetes-p03-part-6",
            "title": "상태 검사[readiness / liveness]",
            "content": "containers:\n  - name: app\n    image: registry.example.com/shop-api:1.0.0\n    readinessProbe:\n      httpGet:\n        path: /health/ready\n        port: 8080\n      periodSeconds: 5\n    livenessProbe:\n      httpGet:\n        path: /health/live\n        port: 8080\n      periodSeconds: 10\n      failureThreshold: 3",
            "displayContent": "# 상태 검사[readiness / liveness]\ncontainers: # Deployment의 template.spec 안\n  - name: app # 컨테이너 이름\n    image: registry.example.com/shop-api:1.0.0 # 실행할 이미지\n    readinessProbe: # 요청을 받을 준비가 됐는지. 없으면 뜨는 중에도 요청이 들어옴\n      httpGet: # 주소를 불러 200번대·300번대면 통과\n        path: /health/ready # 앱이 만들어 둔 준비 확인 주소\n        port: 8080 # 앱이 듣는 포트\n      periodSeconds: 5 # 5초마다 검사\n    livenessProbe: # 멈춰 버렸는지. 실패가 이어지면 다시 시작\n      httpGet: # 같은 방식으로 확인\n        path: /health/live # 여기서 DB까지 검사하면 DB 장애 때 앱이 모두 재시작됨\n        port: 8080 # 앱이 듣는 포트\n      periodSeconds: 10 # 10초마다 검사\n      failureThreshold: 3 # 연달아 3번 실패하면",
            "sketch": "  readiness 실패 --> 요청을 보내지 않는다 (Pod는 그대로)\n  liveness  실패 --> 컨테이너를 다시 시작한다"
          },
          {
            "id": "language-kubernetes-p03-part-7",
            "title": "늦게 뜨는 앱 기다리기[startupProbe]",
            "content": "containers:\n  - name: app\n    image: registry.example.com/shop-api:1.0.0\n    startupProbe:\n      httpGet:\n        path: /health/live\n        port: 8080\n      periodSeconds: 5\n      failureThreshold: 24",
            "displayContent": "# 늦게 뜨는 앱 기다리기[startupProbe]\ncontainers: # Deployment의 template.spec 안\n  - name: app # 컨테이너 이름\n    image: registry.example.com/shop-api:1.0.0 # 실행할 이미지\n    startupProbe: # 통과할 때까지 다른 두 검사를 미룸. 뜨는 중에 재시작되는 문제를 막음\n      httpGet: # 주소를 불러 확인\n        path: /health/live # 살아 있는지 확인 주소\n        port: 8080 # 앱이 듣는 포트\n      periodSeconds: 5 # 5초마다\n      failureThreshold: 24 # 24번까지, 곧 최대 2분을 기다림"
          },
          {
            "id": "language-kubernetes-p03-part-8",
            "title": "메모리와 CPU 정하기[requests / limits]",
            "content": "containers:\n  - name: app\n    image: registry.example.com/shop-api:1.0.0\n    resources:\n      requests:\n        cpu: 100m\n        memory: 256Mi\n      limits:\n        memory: 512Mi",
            "displayContent": "# 메모리와 CPU 정하기[requests / limits]\ncontainers: # Deployment의 template.spec 안\n  - name: app # 컨테이너 이름\n    image: registry.example.com/shop-api:1.0.0 # 실행할 이미지\n    resources: # 쓸 자원\n      requests: # 최소한 이만큼 비어 있는 서버에 배치\n        cpu: 100m # 천분의 100, 곧 CPU 0.1개\n        memory: 256Mi # 약 256MB\n      limits: # 최대치\n        memory: 512Mi # 넘으면 OOMKilled로 강제 종료",
            "sketch": "  requests = 자리를 잡을 때 보장받는 양\n  limits   = 넘으면 안 되는 양\n\n  memory  0 ----- 256Mi ----------- 512Mi --> 넘으면 강제 종료\n                  requests          limits"
          }
        ]
      },
      {
        "id": "language-kubernetes-p04",
        "title": "안 뜰 때",
        "fileName": "P04.안-뜰-때.yaml",
        "sourcePath": "assets/raw/syntax/kubernetes/P04.안-뜰-때.yaml",
        "language": "shell",
        "section": "Kubernetes",
        "parts": [
          {
            "id": "language-kubernetes-p04-part-1",
            "title": "최근 사건 보기[events]",
            "content": "kubectl get events --sort-by=.lastTimestamp\nkubectl events --types=Warning",
            "displayContent": "# 최근 사건 보기[events]\nkubectl get events --sort-by=.lastTimestamp # 시간순으로 정렬. 맨 아래가 가장 최근\nkubectl events --types=Warning # 경고만 골라 보기"
          },
          {
            "id": "language-kubernetes-p04-part-2",
            "title": "이미지를 못 받음[ImagePullBackOff]",
            "content": "kubectl describe pod -l app=shop-api | grep -A 10 Events\nkubectl get deploy shop-api -o jsonpath='{.spec.template.spec.containers[*].image}'\nkubectl create secret docker-registry regcred --docker-server=registry.example.com --docker-username=deploy --docker-password=\"$REGISTRY_TOKEN\"",
            "displayContent": "# 이미지를 못 받음[ImagePullBackOff]\nkubectl describe pod -l app=shop-api | grep -A 10 Events # not found면 이름·태그, unauthorized·denied면 로그인 문제\nkubectl get deploy shop-api -o jsonpath='{.spec.template.spec.containers[*].image}' # 적용된 이미지 이름만 뽑아 오타 확인\nkubectl create secret docker-registry regcred --docker-server=registry.example.com --docker-username=deploy --docker-password=\"$REGISTRY_TOKEN\" # 로그인 정보 저장. YAML의 imagePullSecrets에 regcred를 적어야 쓰임",
            "sketch": "  registry  -- X -->  node\n\n1) 이미지 이름이나 태그가 틀렸다\n2) 비공개 저장소인데 로그인 정보가 없다"
          },
          {
            "id": "language-kubernetes-p04-part-3",
            "title": "켜지자마자 죽음[CrashLoopBackOff]",
            "content": "kubectl logs shop-api-7d9f-x2k4q --previous\nkubectl describe pod shop-api-7d9f-x2k4q | grep -A 5 \"Last State\"",
            "displayContent": "# 켜지자마자 죽음[CrashLoopBackOff]\nkubectl logs shop-api-7d9f-x2k4q --previous # 죽기 직전 로그. 환경 변수 누락이나 DB 접속 실패가 흔함\nkubectl describe pod shop-api-7d9f-x2k4q | grep -A 5 \"Last State\" # 종료 코드 확인. 1은 앱 오류, 137은 강제 종료",
            "sketch": "  start --> crash --> wait 10s --> start --> crash --> wait 20s ...\n\n기다리는 시간이 점점 길어진다 (최대 5분)\n앱이 스스로 끝난 것이라 답은 대부분 로그에 있다"
          },
          {
            "id": "language-kubernetes-p04-part-4",
            "title": "설정을 못 찾음[CreateContainerConfigError]",
            "content": "kubectl describe pod -l app=shop-api | grep \"not found\"\nkubectl get configmap,secret",
            "displayContent": "# 설정을 못 찾음[CreateContainerConfigError]\nkubectl describe pod -l app=shop-api | grep \"not found\" # 없는 ConfigMap·Secret 이름이 나옴\nkubectl get configmap,secret # 같은 네임스페이스에 있는지, 이름이 맞는지 비교"
          },
          {
            "id": "language-kubernetes-p04-part-5",
            "title": "자리를 못 잡음[Pending]",
            "content": "kubectl get events --field-selector reason=FailedScheduling\nkubectl set resources deploy/shop-api --requests=cpu=100m,memory=256Mi",
            "displayContent": "# 자리를 못 잡음[Pending]\nkubectl get events --field-selector reason=FailedScheduling # 배치하지 못한 이유. Insufficient memory면 자리 부족\nkubectl set resources deploy/shop-api --requests=cpu=100m,memory=256Mi # 요청량을 줄여 다시 배치. YAML 파일도 같이 고침"
          },
          {
            "id": "language-kubernetes-p04-part-6",
            "title": "메모리 초과로 종료[OOMKilled]",
            "content": "kubectl describe pod -l app=shop-api | grep OOMKilled\nkubectl top pod -l app=shop-api\nkubectl set resources deploy/shop-api --limits=memory=1Gi",
            "displayContent": "# 메모리 초과로 종료[OOMKilled]\nkubectl describe pod -l app=shop-api | grep OOMKilled # 나오면 메모리 최대치를 넘어 종료된 것\nkubectl top pod -l app=shop-api # 지금 쓰는 CPU·메모리. metrics-server가 설치돼 있어야 함\nkubectl set resources deploy/shop-api --limits=memory=1Gi # 최대치를 올림. 계속 늘어나면 앱의 메모리 누수를 의심"
          },
          {
            "id": "language-kubernetes-p04-part-7",
            "title": "떴는데 접속이 안 됨[endpointslices]",
            "content": "kubectl get endpointslices -l kubernetes.io/service-name=shop-api\nkubectl get svc shop-api -o wide\nkubectl get pods --show-labels\nkubectl describe pod -l app=shop-api | grep \"probe failed\"",
            "displayContent": "# 떴는데 접속이 안 됨[endpointslices]\nkubectl get endpointslices -l kubernetes.io/service-name=shop-api # 연결된 Pod 주소. 비어 있으면 라벨이 안 맞음\nkubectl get svc shop-api -o wide # 서비스가 찾는 라벨(SELECTOR) 확인\nkubectl get pods --show-labels # 실제 라벨과 비교. READY가 0/1인지도 같이 봄\nkubectl describe pod -l app=shop-api | grep \"probe failed\" # 준비 검사가 실패한 이유",
            "sketch": "  Service                       Pod\n  selector: app=shop-api   X    labels: app=shop\n            (이름이 다르면 연결되지 않는다)\n\nREADY가 0/1인 Pod에도 요청을 보내지 않는다"
          }
        ]
      },
      {
        "id": "language-kubernetes-p05",
        "title": "Kustomize Helm",
        "fileName": "P05.Kustomize-Helm.yaml",
        "sourcePath": "assets/raw/syntax/kubernetes/P05.Kustomize-Helm.yaml",
        "language": "shell",
        "section": "Kubernetes",
        "parts": [
          {
            "id": "language-kubernetes-p05-part-1",
            "title": "공통 파일 묶기[Kustomize base]",
            "content": "resources:\n  - deployment.yaml\n  - service.yaml",
            "displayContent": "# 공통 파일 묶기[Kustomize base]\nresources: # base/kustomization.yaml. 함께 적용할 파일 목록\n  - deployment.yaml # 앱 띄우기\n  - service.yaml # 고정 주소",
            "sketch": "  k8s/\n   +- base/                 공통\n   |   +- kustomization.yaml\n   |   +- deployment.yaml\n   |   +- service.yaml\n   +- overlays/\n       +- dev/              환경마다 다른 값만\n       +- prod/"
          },
          {
            "id": "language-kubernetes-p05-part-2",
            "title": "운영 값만 덮어쓰기[Kustomize overlay]",
            "content": "resources:\n  - ../../base\nnamespace: shop-prod\nimages:\n  - name: registry.example.com/shop-api\n    newTag: 1.1.0\nreplicas:\n  - name: shop-api\n    count: 5",
            "displayContent": "# 운영 값만 덮어쓰기[Kustomize overlay]\nresources: # overlays/prod/kustomization.yaml. 바탕이 될 것\n  - ../../base # 공통 파일을 그대로 가져옴\nnamespace: shop-prod # 모두 이 네임스페이스에 넣음\nimages: # 이미지 태그 바꾸기\n  - name: registry.example.com/shop-api # 원본에 적힌 이미지 이름\n    newTag: 1.1.0 # 운영에 올릴 버전\nreplicas: # 개수 바꾸기\n  - name: shop-api # 대상 Deployment 이름\n    count: 5 # 운영은 5개"
          },
          {
            "id": "language-kubernetes-p05-part-3",
            "title": "합쳐 보고 적용[kubectl apply -k]",
            "content": "kubectl kustomize overlays/prod\nkubectl diff -k overlays/prod\nkubectl apply -k overlays/prod",
            "displayContent": "# 합쳐 보고 적용[kubectl apply -k]\nkubectl kustomize overlays/prod # 합친 결과 YAML만 출력. 적용하지 않음\nkubectl diff -k overlays/prod # 지금 클러스터와 다른 줄 확인\nkubectl apply -k overlays/prod # 적용. -f가 아니라 -k"
          },
          {
            "id": "language-kubernetes-p05-part-4",
            "title": "차트로 설치·수정[helm upgrade --install]",
            "content": "helm upgrade --install shop-api ./chart -n shop -f values-prod.yaml\nhelm upgrade --install shop-api ./chart -n shop -f values-prod.yaml --set image.tag=1.1.0",
            "displayContent": "# 차트로 설치·수정[helm upgrade --install]\nhelm upgrade --install shop-api ./chart -n shop -f values-prod.yaml # 없으면 설치, 있으면 수정. -f 환경별 값 파일\nhelm upgrade --install shop-api ./chart -n shop -f values-prod.yaml --set image.tag=1.1.0 # 값 하나만 덮어쓰기. 파일보다 --set이 우선",
            "sketch": "  chart (YAML 틀)  +  values-prod.yaml (값)\n              \\          /\n               v        v\n             release: shop-api  (revision 1, 2, 3 ...)\n\nHelm = YAML 묶음에 값을 끼워 한 번에 설치하는 도구"
          },
          {
            "id": "language-kubernetes-p05-part-5",
            "title": "적용 전 결과 보기[helm template]",
            "content": "helm template shop-api ./chart -f values-prod.yaml\nhelm lint ./chart -f values-prod.yaml",
            "displayContent": "# 적용 전 결과 보기[helm template]\nhelm template shop-api ./chart -f values-prod.yaml # 값을 끼운 최종 YAML만 출력. 적용하지 않음\nhelm lint ./chart -f values-prod.yaml # 차트에 틀린 곳이 있는지 검사"
          },
          {
            "id": "language-kubernetes-p05-part-6",
            "title": "기록 보고 되돌리기[helm rollback]",
            "content": "helm list -n shop\nhelm history shop-api -n shop\nhelm rollback shop-api 2 -n shop",
            "displayContent": "# 기록 보고 되돌리기[helm rollback]\nhelm list -n shop # 설치된 것과 지금 상태\nhelm history shop-api -n shop # 배포 번호와 성공·실패 기록\nhelm rollback shop-api 2 -n shop # 배포 번호 2의 상태로 되돌림"
          }
        ]
      }
    ]
  }
] as LanguageTrack[];
