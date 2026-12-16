# youtube-downloder-cli

**YouTube Audio Downloader & Converter**

[![CI](https://github.com/teong-geuri/toutube-downloder/actions/workflows/ci.yml/badge.svg)](https://github.com/teong-geuri/toutube-downloder/actions/workflows/ci.yml)
[![GitHub Release](https://img.shields.io/github/v/release/teong-geuri/toutube-downloder)](https://github.com/teong-geuri/toutube-downloder/releases)
[![npm](https://img.shields.io/npm/v/youtube-downloder-cli)](https://www.npmjs.com/package/youtube-downloder-cli)
![npm Downloads](https://img.shields.io/npm/dm/youtube-downloder-cli)
![Platform](https://img.shields.io/badge/Platform-Windows%20x64-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![License](https://img.shields.io/badge/License-MIT-green)

TypeScript 기반의 Windows 오디오 다운로드 및 변환 CLI 프로그램입니다.

## Features

- YouTube 및 YouTube Music URL 지원
- 원본 오디오 코덱 및 변환 여부 선택
- 다중 URL 처리
- AAC-LC 및 다양한 오디오 포맷 지원
- yt-dlp 자동 설치 및 업데이트
- FFmpeg, FFprobe, Deno 자동 설치
- 최초 다운로드 시 SHA-256 무결성 검사
- Windows Portable EXE 및 npm JavaScript CLI 지원
- 독립적인 배포 버전 관리
- GitHub Actions 기반 CI/CD

## Distribution

| Feature | Windows EXE | npm CLI |
|---|---|---|
| Distribution | GitHub Releases | npm Registry |
| Interactive Menu | Supported | Not supported |
| CLI Arguments | Supported | Supported |
| Node.js Required | No | Yes |
| Platform | Windows x64 | Windows x64 |
| Version Tag | `exe-vX.Y.Z` | `npm-vX.Y.Z` |

## Installation

### Windows EXE

- [Download Latest EXE](https://github.com/teong-geuri/toutube-downloder/releases/latest/download/youtube-downloder-cli.exe)
- [All GitHub Releases](https://github.com/teong-geuri/toutube-downloder/releases)

Node.js를 별도로 설치할 필요가 없습니다. EXE는 대화형 콘솔 및 CLI 인수를 모두 지원합니다.

```powershell
.\youtube-downloder-cli.exe
```

저장소가 비공개인 경우 다운로드하려면 저장소 접근 권한이 필요합니다.

### npm CLI

Node.js 22.13.0 이상이 필요합니다. 패키지가 npm Registry에 게시된 후 다음 명령으로 설치할 수 있습니다.

```powershell
npm install -g youtube-downloder-cli
```

설치 없이 실행:

```powershell
npx youtube-downloder-cli@latest --help
```

npm 버전에는 대화형 콘솔 메뉴가 포함되지 않으며, 인수 없이 실행하면 도움말을 출력합니다.

## Usage

다음 예제는 npm CLI 기준입니다. EXE에서는 `youtube-downloder-cli` 대신 `.\youtube-downloder-cli.exe`를 사용하면 됩니다. `URL`은 다운로드 및 이용 권한을 확보한 콘텐츠의 주소로 대체합니다.

### Help and Version

```powershell
youtube-downloder-cli --help
youtube-downloder-cli --version
```

### AAC Conversion

```powershell
youtube-downloder-cli --format aac "URL"
```

### MP3 Conversion

```powershell
youtube-downloder-cli --format mp3 "URL"
```

### Opus Conversion

```powershell
youtube-downloder-cli --format opus "URL"
```

### Original Audio

```powershell
youtube-downloder-cli --no-convert "URL"
```

### AAC Stream Copy

```powershell
youtube-downloder-cli --source aac --format aac-copy "URL"
```

### Custom Output Directory

```powershell
youtube-downloder-cli --output ./audio "URL"
```

### Multiple URLs

```powershell
youtube-downloder-cli --format aac "URL1" "URL2"
```

## CLI Options

| Option | Description |
|---|---|
| `--source`, `-s` | 원본 오디오 코덱 선택 (기본값: `best`) |
| `--format`, `-f` | 출력 오디오 포맷 선택 (기본값: `aac`) |
| `--no-convert` | 원본 오디오 유지 |
| `--output`, `-o` | 출력 폴더 지정 (기본값: `./output`) |
| `--update` | yt-dlp 업데이트만 실행 |
| `--no-update` | 자동 업데이트 생략 |
| `--version`, `-v` | 버전 확인 |
| `--help`, `-h` | 도움말 출력 |

## Source Codecs

| Value | Description |
|---|---|
| `best` | Best available audio |
| `aac` | AAC audio only |
| `opus` | Opus audio only |

## Supported Audio Formats

| Format | Codec | Container | Encoding |
|---|---|---|---|
| `original` | Original | Original | No conversion |
| `aac` | AAC-LC | ADTS | 320 kbps target |
| `m4a` | AAC-LC | MPEG-4 | 320 kbps target |
| `mp3` | MP3 | MP3 | 320 kbps target |
| `opus` | Opus | Ogg | 160 kbps target |
| `flac` | FLAC | FLAC | Lossless encoding |
| `wav` | PCM 16-bit | WAV | Uncompressed |
| `ogg` | Vorbis | Ogg | Quality 6 |
| `aac-copy` | AAC | ADTS | Stream copy |

`aac-copy`에는 `--source aac` 옵션이 필요합니다. 재인코딩으로 원본 오디오의 음질이 향상되지는 않습니다.

## Automatic Dependencies

프로그램은 필요한 외부 프로그램이 설치되어 있지 않을 경우 자동으로 다운로드합니다.

- yt-dlp
- FFmpeg
- FFprobe
- Deno

기본 설치 경로:

```text
%LOCALAPPDATA%\youtube-downloder-cli\bin\
```

외부 프로그램의 최초 다운로드 시 GitHub 릴리스에서 제공하는 SHA-256 digest를 검증합니다. 검증 정보가 없거나 해시가 일치하지 않으면 설치를 중단합니다.

## System Requirements

- Windows x64
- Internet connection
- Windows PowerShell
- Node.js 22.13.0+ (npm CLI)
- Node.js 26 (development and EXE build)

## Development

### Clone Repository

```powershell
git clone https://github.com/teong-geuri/toutube-downloder.git
cd toutube-downloder
```

### Install Dependencies

```powershell
npm ci
```

### Lint and Type Check

```powershell
npm run lint
npm run lint:fix
npm run typecheck
npm run check
```

### Test

```powershell
npm test
```

### Build JavaScript

```powershell
npm run build
```

Output: `dist/main.js`

### Build Windows EXE

```powershell
"1.0.0" | Set-Content exe-version.txt -Encoding ascii
npm run build:exe
```

Output: `youtube-downloder-cli.exe`

### Verify npm Package

```powershell
npm pack --dry-run
```

## Project Structure

```text
toutube-downloder/
├── .github/
│   └── workflows/
│       ├── ci.yml
│       ├── release.yml
│       └── npm-publish.yml
├── src/
│   ├── main.ts       # npm CLI entry point
│   ├── exe.ts        # EXE entry point
│   ├── app.ts        # Application logic
│   ├── cli.ts        # CLI arguments
│   ├── menu.ts       # Interactive console
│   ├── audio.ts      # Audio processing
│   ├── formats.ts    # Audio format settings
│   ├── install.ts    # Dependency management
│   ├── process.ts    # Process execution
│   └── config.ts     # Configuration and version
├── package.json
├── package-lock.json
├── eslint.config.mjs
├── tsconfig.json
├── sea-config.json
├── exe-version.txt
└── README.md
```

## Release Management

Windows EXE와 npm CLI는 독립적인 버전 체계를 사용합니다. 아래 절차는 해당 자동 배포 워크플로우가 저장소에 적용된 이후를 기준으로 합니다.

| Tag | Distribution | Artifact |
|---|---|---|
| `exe-v1.0.0` | GitHub Releases | EXE + SHA256SUMS.txt |
| `npm-v1.0.0` | npm Registry | JavaScript CLI package |

### Windows EXE Release

```powershell
git tag exe-v1.0.1
git push origin exe-v1.0.1
```

GitHub Actions가 다음 작업을 수행하도록 구성합니다.

1. 잠금 파일 기반 의존성 설치
2. 보안 취약점 검사
3. ESLint 및 TypeScript 검사
4. EXE 버전 적용
5. Windows EXE 빌드
6. EXE 버전 검증
7. SHA-256 체크섬 생성
8. GitHub Release 생성 또는 첨부 파일 업로드
9. 가장 높은 안정 EXE 버전을 Latest Release로 지정

GitHub 웹에서 `exe-vX.Y.Z` 태그로 릴리스를 게시하는 방식도 지원하도록 구성할 수 있습니다. 기존 릴리스 첨부 파일을 교체하는 워크플로우는 Immutable Releases와 호환되지 않습니다.

### npm Release

```powershell
git tag npm-v1.0.1
git push origin npm-v1.0.1
```

또는 GitHub Actions의 **Publish npm CLI** 워크플로우에서 버전을 입력하여 수동으로 실행합니다.

JavaScript 패키지만 npm Registry에 게시하며, npm 배포용 GitHub Release는 생성하지 않습니다. 동일한 npm 버전은 재게시할 수 없습니다.

자동 게시 전 npm 패키지 소유권 확보와 Trusted Publishing (OIDC) 설정이 필요합니다.

## Update

### Windows EXE

[Latest GitHub Release](https://github.com/teong-geuri/toutube-downloder/releases/latest)에서 최신 EXE를 다운로드하여 기존 파일을 교체합니다.

현재 EXE 자체의 자동 교체 기능은 제공하지 않습니다.

### npm CLI

```powershell
npm update -g youtube-downloder-cli
```

### yt-dlp

```powershell
youtube-downloder-cli --update
```

yt-dlp는 기본적으로 프로그램 실행 시 자동으로 업데이트됩니다.

## Security

- 외부 프로그램 최초 다운로드 시 SHA-256 무결성 검사
- npm audit 기반 의존성 검사
- ESLint 정적 분석 및 TypeScript 타입 검사
- package-lock.json 기반 재현 가능한 의존성 설치
- npm Trusted Publishing (OIDC) 기반 배포 설정

현재 Windows EXE에는 공인 코드 서명이 적용되어 있지 않습니다. SHA-256 체크섬은 파일 무결성 확인용이며 코드 서명을 대체하지 않습니다.

## Third-party Software

- [Node.js](https://nodejs.org/)
- [yt-dlp](https://github.com/yt-dlp/yt-dlp)
- [FFmpeg](https://ffmpeg.org/)
- [Deno](https://deno.com/)

외부 프로그램은 각각의 라이선스 조건을 따릅니다. 재배포 시 각 프로젝트의 라이선스 및 고지 의무를 확인해야 합니다.

## Disclaimer

본 프로그램은 직접 제작했거나 다운로드 및 이용 권한을 확보한 콘텐츠에만 사용해야 합니다. 관련 법률 및 서비스 이용약관을 준수해야 합니다.

## License

This project is licensed under the MIT License.

See the [LICENSE](LICENSE) file for details.

Copyright (c) 2026 teong-geuri
