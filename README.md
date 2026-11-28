# 🎄 Christmas Magic (크리스마스 인터랙티브 원페이지)

> **눈꽃이 내리는 겨울밤, 따뜻한 온기와 즐거움이 가득한 크리스마스 인터랙티브 원페이지 웹사이트**  
> Pure Vanilla HTML, CSS, JavaScript 및 Web Audio API로 구현되어 외부 의존성 없이 가볍고 빠르게 동작합니다.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/ko/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/ko/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)](https://developer.mozilla.org/ko/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

---

## ✨ 주요 기능 (Key Features)

### 1. 🎅 상단 인터랙티브 산타클로스
- **생동감 넘치는 애니메이션**: 살랑살랑 흔들리는 방울 모자, 인사하는 손(`👋`), 둥실둥실 플로팅 효과
- **말풍선 대사 인터랙션**: 산타를 클릭하면 7가지 따뜻한 성탄 덕담 대사가 순환 표시됩니다.
- **Ho-Ho-Ho 사운드**: Web Audio API로 합성된 정겨운 산타 웃음소리와 바운스 이펙트 + 축하 꽃가루 폭죽

### 2. ❄️ Canvas 3D 스노우폴 & 산타 썰매
- **부드러운 눈 내리는 효과**: 깊이감과 속도가 서로 다른 150여 개의 눈송이 파티클
- **마우스 바람 효과**: 마우스 커서 위치에 따라 눈송이가 바람을 타고 부드럽게 방향을 바꿉니다.
- **하늘을 가로지르는 산타 썰매**: 밤하늘 위를 은하수처럼 가로지르는 루돌프와 산타 실루엣

### 3. ⏰ 성탄절 실시간 D-Day 카운트다운
- 올해 크리스마스(12월 25일 00:00)까지 남은 일, 시간, 분, 초를 매초 실시간 계산
- 크리스마스 당일에는 축하 메시지 자동 전환

### 4. 🎶 Web Audio API 캐롤 BGM 플레이어
- 외부 mp3 파일 없이 **순수 브라우저 오디오 신디사이저**로 연주되는 맑고 청아한 오르골/벨 사운드
- **수록곡**:
  - `Jingle Bells 🔔`
  - `We Wish You a Merry Christmas 🌟`
  - `Silent Night (고요한 밤 거룩한 밤) 🌙`
- 곡 변경, 재생/일시정지 토글 지원

### 5. 🎄 반짝이는 인터랙티브 매직 트리
- **조명 모드 5종**: 웜 골드, 레인보우, 로맨틱 핑크, 오로라 그린, 전등 소등
- **오너먼트 연주**: 트리의 방울과 장식을 클릭하면 실로폰/차임벨 음계 소리와 함께 파티클 발생
- 꼭대기 황금 별을 클릭하면 스페셜 사운드와 함께 축복 메시지 팝업

### 6. 🎁 비밀 선물 상자 언박싱 & 행운 포춘 (Lucky Fortune)
- 3D CSS 선물 상자를 클릭하면 리본 뚜껑이 열리며 화면 가득 알록달록한 컨페티 폭죽 발사
- 따뜻한 6가지 크리스마스 행운 메시지와 한정판 홀리데이 쿠폰 제공
- 다른 선물 뽑기 및 클립보드 복사 기능

### 7. 💌 모두의 소원 트리 & 메시지 벽 (Wishes Wall)
- 닉네임, 메시지, 카드 테마(레드, 그린, 골드, 블루)를 선택해 트리에 소원 카드 등록
- `localStorage` 자동 저장 지원 (브라우저를 새로고침하거나 재방문해도 소원 유지)

### 8. 🎨 나만의 크리스마스 엽서 제작기 (Card Creator)
- 받는 사람, 전할 메시지, 보내는 사람 실시간 양방향 프리뷰
- 4가지 카드 테마 스타일(루비 레드, 윈터 포레스트, 미드나잇 골드, 스노우 화이트)
- 메신저용 텍스트 복사 및 **인쇄 / PDF 저장** 기능 완벽 지원

---

## 📂 프로젝트 구조 (Directory Structure)

```text
my-github/
├── index.html       # 웹사이트 시맨틱 구조 및 레이아웃
├── style.css        # 크리스마스 테마 디자인, 애니메이션, 반응형 미디어 쿼리
├── script.js        # 캔버스 애니메이션, Web Audio API 사운드, 인터랙션 로직
├── .gitignore       # .env 및 환경 변수 파일 제외 설정
└── README.md        # 프로젝트 설명 문서
```

---

## 🚀 빠른 시작 (Getting Started)

별도의 빌드 도구나 Node 패키지 설치가 필요 없습니다.

1. 저장소를 클론합니다:
   ```bash
   git clone https://github.com/anerjin/my-github.git
   cd my-github
   ```

2. 웹 브라우저에서 `index.html` 파일을 바로 엽니다:
   - 파일 탐색기에서 `index.html` 더블 클릭
   - 또는 VS Code 확장 프로그램 `Live Server`로 실행

---

## 📱 반응형 지원 (Responsive Design)

- 데스크톱, 노트북, 태블릿, 모바일 기기(iOS, Android)의 모든 해상도에 최적화된 반응형 UI 레이아웃을 제공합니다.

---

## 📜 라이선스 (License)

이 프로젝트는 [MIT License](LICENSE)에 따라 자유롭게 수정하고 배포할 수 있습니다.

Wishing you a Merry Christmas and a Happy New Year! 🎅🎄✨
