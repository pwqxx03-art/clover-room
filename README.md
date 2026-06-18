# Clover Room 개인 사이트 템플릿 v3

민트색 + 네잎클로버 테마의 정적 개인 홈페이지입니다.  
`index.html`을 더블클릭하면 바로 열립니다.

## 이번 수정 반영 내용

- 첫 화면 Notice 카드에 있던 `내 음악 보기`, `D-Day 보기` 버튼을 제거했습니다.
- 방명록 페이지/방명록 폼을 완전히 제거했습니다.
- 기존처럼 한 페이지에서 휠로 내려가며 보는 방식이 아니라, 메뉴를 누르면 각각의 HTML 페이지로 이동하도록 분리했습니다.
- 메뉴는 `Home / Photo / Music / OC / Peso / Couple`로 정리했습니다.
- D-Day는 오른쪽 카드 하나만 유지했습니다.

## 페이지 구성

- `index.html` : 메인 홈
- `about.html` : 내 소개
- `photo.html` : 사진 보관함
- `music.html` : 나만의 노래
- `oc.html` : 자캐
- `peso.html` : 페소
- `couple.html` : 커플링 기록

## 필요한 이미지 목록

아래 파일명으로 이미지를 넣으면 코드 수정 없이 바로 적용됩니다.

### 메인/프로필

- `assets/images/profile.png` : 왼쪽 프로필 카드 이미지
- `assets/images/hero.png` : 메인 큰 배너 이미지
- `assets/images/about-main.png` : 내 소개 페이지 이미지
- `assets/images/music-cover.png` : 음악 플레이어 커버 이미지
- `assets/images/music-main.png` : 음악 페이지 이미지

### 커플링/D-Day

- `assets/images/couple.png` : 커플링 대표 이미지
- `assets/images/dday-couple.png` : 오른쪽 D-Day 카드 이미지

### 사진 보관함

- `assets/images/photo-01.png`
- `assets/images/photo-02.png`
- `assets/images/photo-03.png`
- `assets/images/photo-04.png`
- `assets/images/photo-05.png`
- `assets/images/photo-06.png`

### 자캐/페소

- `assets/images/oc-main.png` : 자캐 대표 이미지
- `assets/images/oc-sub.png` : 자캐 서브 이미지
- `assets/images/persona-main.png` : 페소 대표 이미지

## 필요한 음악 목록

mp3 파일을 아래 이름으로 넣으면 기본 플레이어에서 작동합니다.

- `assets/music/song-01.mp3`
- `assets/music/song-02.mp3`
- `assets/music/song-03.mp3`

파일명이 다르면 `script.js`의 `playlist` 부분에서 `src`를 바꾸면 됩니다.

## 꼭 바꿀 설정

`script.js` 맨 위에서 수정하세요.

```js
const COUPLE_START_DATE = '2026-01-01';
const COUPLE_NAME = 'COUPLE NAME';
```

예시:

```js
const COUPLE_START_DATE = '2024-05-21';
const COUPLE_NAME = 'HUGO × MOMO';
```

## 온라인에 올리는 방법

처음에는 GitHub Pages / Netlify / Vercel / Firebase Hosting 중 하나로 올리면 됩니다.  
지금 버전은 로그인과 방명록 없이, 개인 아카이브용 정적 사이트로 정리되어 있습니다.


## v4 수정 사항
- 메인 화면의 Welcome Notice 텍스트 카드 제거
- 메인 대표 이미지 영역을 크게 확장
- About 메뉴와 about.html 제거
- 남은 페이지: Home, Photo, Music, OC, Peso, Couple


## v6 수정
- 돌아다니는 미니 캐릭터가 화면 전체가 아니라 바닥 쪽에서만 움직이도록 수정했습니다.
- 캐릭터가 가끔 점프하도록 추가했습니다.
- 말풍선 문구에서 “세휘야!!”를 제거했습니다.

## v8 추가 수정
- 주소창/브라우저 탭 아이콘을 네잎클로버 favicon으로 변경했습니다.
- 추가된 파일:
  - assets/favicon.svg
  - assets/favicon.ico
  - assets/favicon.png
  - assets/apple-touch-icon.png
- GitHub에 업데이트할 때는 위 파일들과 수정된 html 파일들을 함께 올리면 됩니다.
