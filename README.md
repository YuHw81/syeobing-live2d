# 셔빙 (Syeobing) · LangCore Live2D 캐릭터 패키지

라일락 세일러 베레모 소녀 **셔빙**을 [LangCore Live2D Studio](https://github.com/Misakago/langcore-live2d-studio)에서
웹캠과 마이크로 움직일 수 있게 만든 캐릭터 패키지입니다.

![셔빙](characters/syeobing/avatar.png)

## 바로 해 보기

| 방법 | 주소 |
| --- | --- |
| 공개 데모 (셔빙이 기본으로 열림) | https://yuhw81.github.io/syeobing-live2d/ |
| 공식 Studio에서 불러오기 | https://langcore-live2d-studio.togetherconsider.workers.dev/?pkg=YuHw81/syeobing-live2d |

- 왼쪽 **페이스트래킹 → 트래킹 시작**을 누르고 카메라 권한을 허용하면 얼굴을 따라 움직입니다.
- 같은 곳의 **음성** 버튼을 켜고 마이크 권한을 허용하면 말할 때 입이 움직입니다.
- PC의 Chrome 또는 Edge 최신 버전을 권장합니다.

## 내 PC에서 모든 기능 쓰기

웹 주소로 여는 방식에서는 iPhone VTube Studio 연동, OBS 브리지, 데스크톱 펫, 에이전트 기능이 동작하지 않습니다.
이 기능들은 Studio를 내 PC에서 직접 실행해야 쓸 수 있습니다.

준비물: [Node.js](https://nodejs.org/) 22 이상, [Git](https://git-scm.com/)

```bash
git clone https://github.com/Misakago/langcore-live2d-studio.git
cd langcore-live2d-studio
npm install
npm run dev
```

브라우저에서 http://localhost:5173/?pkg=YuHw81/syeobing-live2d 를 엽니다.
iPhone VTube Studio 연동은 iPhone과 PC가 같은 Wi-Fi에 있어야 합니다.

## 저장소 구성

| 경로 | 내용 |
| --- | --- |
| `langcore.json` | Studio가 `?pkg=`로 읽는 패키지 목록 |
| `characters/syeobing/` | `pack.json`, `rig.json`, `avatar.png`, `parts/` (레이어 25장, 파일 이름의 해시는 내용이 바뀌면 함께 바뀌어 CDN에 예전 이미지가 남지 않게 함) |
| `tools/build-demo.mjs` | Studio에 캐릭터를 넣고 기본 캐릭터로 지정하는 스크립트 |
| `.github/workflows/pages.yml` | `main`에 푸시하면 데모를 빌드해 GitHub Pages에 배포 |

## 공개 데모의 빌드와 소스 코드

공개 데모는 [Misakago/langcore-live2d-studio](https://github.com/Misakago/langcore-live2d-studio) (AGPL-3.0)의
커밋 `ba5e0d0`에 다음 두 가지만 바꿔서 빌드한 것입니다.

1. 이 저장소의 셔빙 캐릭터를 추가하고 기본 캐릭터로 지정
2. 앱 안의 GitHub 링크를 이 저장소로 변경

그 밖의 Studio 코드는 고치지 않았습니다. 데모의 소스 코드는 위 커밋과 이 저장소의 `tools/build-demo.mjs`입니다.
같은 빌드를 직접 만들려면 다음을 실행합니다.

```bash
git clone https://github.com/Misakago/langcore-live2d-studio.git studio
git -C studio checkout ba5e0d0c071e2b4125379a43a117dff8f69e9dc2
node tools/build-demo.mjs studio
cd studio && npm ci && npm run build
```

Studio 버전을 올리려면 `.github/workflows/pages.yml`의 `STUDIO_REF`를 원하는 커밋으로 바꿔 푸시하면 됩니다.
Actions 탭의 **Run workflow**에서 `studio_ref`를 넣어 한 번만 다른 버전으로 빌드해 볼 수도 있습니다.

## 라이선스

- **캐릭터 그림** (`characters/`): 저작권자가 모든 권리를 가집니다. Studio에서 개인적·비상업적으로 움직여 보는 것만 허용하며,
  재배포·수정·상업적 이용·AI 학습은 허락 없이 할 수 없습니다. 자세한 내용은 [LICENSE.md](LICENSE.md)를 보세요.
- **빌드 스크립트** (`tools/`, `.github/`): MIT License
- **LangCore Live2D Studio**: AGPL-3.0, Misakago와 기여자들

## English

Syeobing is a character package for [LangCore Live2D Studio](https://github.com/Misakago/langcore-live2d-studio).
Try the [live demo](https://yuhw81.github.io/syeobing-live2d/), or open any Studio with
`?pkg=YuHw81/syeobing-live2d`. The character art is all rights reserved: personal, non-commercial use inside
the Studio only (see [LICENSE.md](LICENSE.md)). The build scripts are MIT.
