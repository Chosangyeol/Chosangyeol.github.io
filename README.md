# 조상열 포트폴리오 사이트

게임 클라이언트 프로그래머 조상열의 포트폴리오 사이트입니다.

## 파일 구성

| 파일 | 내용 |
|---|---|
| `index.html` | 첫 화면: 소개, 대표 프로젝트, 경력·학력·수상, 연락처 |
| `astella.html` | Astella 상세 페이지 |
| `indgamegem.html` | 빵집전쟁 상세 페이지 |
| `bbib.html` | 삡앤뿝 상세 페이지 |
| `mechaheroes.html` | 메카히어로즈 상세 페이지 |
| `style.css` | 전체 디자인 |
| `script.js` | 유튜브 영상 불러오기 |
| `assets/` | 이미지, 아이콘, 링크 미리보기 이미지(`og-*.jpg`) |
| `404.html` | 없는 주소로 들어왔을 때 보이는 페이지 |
| `favicon.ico` | 브라우저 탭 아이콘 |
| `.nojekyll` | GitHub Pages가 파일을 그대로 쓰게 하는 빈 파일 |

## GitHub Pages에 올리기

1. GitHub에서 새 저장소를 만들고 이름을 **`Chosangyeol.github.io`** 로 정합니다. Public으로 만듭니다.
2. 이 폴더의 파일을 전부 저장소에 올립니다. 웹에서 "Add file → Upload files"로 끌어다 놓아도 됩니다.
3. 저장소 **Settings → Pages**에서 Source를 `Deploy from a branch`, Branch를 `main` / `(root)`로 고르고 저장합니다.
4. 1~2분 뒤 **https://chosangyeol.github.io** 에서 사이트가 열립니다.

## 유튜브 영상 넣기

영상을 유튜브에 **일부 공개**로 올린 뒤, 주소의 영상 ID를 `data-youtube` 안에 넣습니다.

```
https://youtu.be/AbCdEfGhIjk        → ID: AbCdEfGhIjk
https://www.youtube.com/watch?v=AbCdEfGhIjk → ID: AbCdEfGhIjk
```

```html
<div class="video" data-youtube="AbCdEfGhIjk" data-title="Astella 플레이 영상"></div>
```

영상 자리는 8곳입니다.
- `index.html`: 프로젝트 4개 각 1곳
- `astella.html`: 1곳
- `indgamegem.html`: 1곳
- `bbib.html`, `mechaheroes.html`: 각 1곳 (비워 두면 커버 이미지가 보입니다)

ID를 비워 두면 "영상 준비 중"으로 보입니다.

## 스크린샷 넣기

이미지를 `assets/`에 넣고, 아래 자리의 `<div class="shot">…</div>`를 `<img>` 태그로 바꿉니다.
- `astella.html`: 체스 기믹 스크린샷 / GIF
- `indgamegem.html`: 인게임 스크린샷
- `mechaheroes.html`: 인게임 전투 스크린샷

```html
<img src="assets/chess.gif" alt="체스판 기믹 플레이 장면">
```
