# youtube-downloder_cli

Windows x64용 오디오 다운로드 및 변환 도구. 본인이 제작했거나 다운로드 및 이용 권한이 있는 콘텐츠에만 사용하세요.

## 배포 형태

- npm: JavaScript CLI 전용. 인수 없이 실행하면 도움말만 출력하며 대화형 메뉴는 포함되지 않습니다.
- EXE: 기존 콘솔 메뉴 및 CLI 옵션 지원. Node.js 설치 불필요.
- 최초 사용 시 yt-dlp, FFmpeg/FFprobe, Deno를 사용자 데이터 폴더에 내려받습니다. GitHub 릴리스의 SHA-256 digest가 없거나 일치하지 않으면 설치를 중단합니다. Windows PowerShell과 인터넷 연결이 필요합니다.
- yt-dlp는 기본적으로 실행 시 자체 업데이트합니다. EXE 자체 자동 교체와 코드 서명은 구현되어 있지 않습니다.

## 사용법

패키지가 npm에 게시된 이후 설치:

    npm install -g youtube-downloder_cli
    youtube-downloder_cli --help
    youtube-downloder_cli --source aac --format aac-copy "https://youtu.be/VIDEO_ID"
    youtube-downloder_cli --no-convert "https://youtu.be/VIDEO_ID"
    youtube-downloder_cli --format mp3 --output ./audio "https://youtu.be/VIDEO_ID"
    youtube-downloder_cli --version

EXE는 같은 옵션을 지원하며, 인수 없이 실행하면 기존 대화형 메뉴가 표시됩니다.

## 빌드

Node.js 26 (Windows x64):

    npm install
    npm test
    npm run build
    npm run build:exe

npm 배포에는 dist/main.js만 들어가고 EXE는 별도로 build/exe.js를 번들링합니다.

## GitHub 웹 배포

Releases에서 새 릴리스를 만들고 현재 소스가 포함된 브랜치를 대상으로 태그를 생성하세요.

- exe-v1.0.0: EXE 빌드, 버전 내장, SHA-256 생성, 릴리스 첨부.
- npm-v2.0.0: npm 버전을 2.0.0으로 설정하고 npm 게시. npm 릴리스는 웹에서 pre-release로 표시하거나 Latest 지정을 해제하여 EXE Latest 링크를 유지하세요.
- 두 버전은 독립적입니다. 기존 vX.Y.Z 태그도 EXE용으로 지원합니다.
- 릴리스 게시 후 파일을 첨부하므로 Immutable Releases는 사용하지 않습니다.

npm 첫 게시와 패키지 소유권 확보는 사용자가 직접 수행해야 합니다. 이후 npm Trusted Publisher에 실제 저장소 owner/name 및 npm-publish.yml을 설정하세요. 현재 저장소는 private이므로 공개 provenance는 제공되지 않습니다.

## 개발 구조

src/main.ts: npm CLI 진입점
src/exe.ts: EXE 진입점
src/app.ts: 공통 실행 흐름
src/cli.ts: 인수 및 도움말
src/menu.ts: EXE 대화형 입력
src/audio.ts: 다운로드 및 변환
src/formats.ts: 코덱 설정
src/install.ts: 의존성 설치 및 업데이트
src/process.ts: 외부 프로세스
src/config.ts: 경로 및 버전

## 외부 프로그램

Node.js, yt-dlp, FFmpeg 및 Deno는 각 프로젝트 라이선스의 적용을 받습니다. 배포 전 라이선스 고지 및 재배포 조건을 검토해야 합니다. 이 프로젝트 자체의 공개 소스 라이선스는 아직 지정되지 않았습니다.
