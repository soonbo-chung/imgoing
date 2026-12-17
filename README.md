# 메모장

브라우저에서 동작하는 간단한 메모장입니다. 서버 없이 HTML, CSS, JavaScript만 사용하며 GitHub Pages로 배포합니다.

## 기능

- 메모 추가, 수정, 삭제 (입력하면 자동 저장)
- 제목·내용 검색
- 메모를 `.txt` 파일로 내려받기
- 다크 모드 자동 적용, 모바일 화면 지원
- 단축키: `Ctrl+Alt+N` 새 메모

## 데이터 저장 위치

메모는 **사용하는 브라우저의 localStorage에만** 저장됩니다.

- 서버로 전송되지 않습니다.
- 다른 기기나 다른 브라우저와 동기화되지 않습니다.
- 브라우저의 사이트 데이터를 지우면 메모도 함께 지워집니다. 중요한 메모는 `.txt 저장`으로 따로 보관하세요.

## 로컬에서 실행

`index.html`을 브라우저로 열면 됩니다.

## GitHub Pages 배포

1. GitHub에서 새 저장소를 만듭니다 (예: `notepad`, Public).
2. 이 폴더에서 원격 저장소를 연결하고 올립니다.

   ```bash
   git remote add origin https://github.com/<계정명>/notepad.git
   git push -u origin main
   ```

3. 저장소의 **Settings → Pages**에서 **Source**를 `Deploy from a branch`, 브랜치를 `main` / `/ (root)`로 지정하고 저장합니다.
4. 잠시 후 `https://<계정명>.github.io/notepad/`에서 열립니다.

## 파일 구성

| 파일 | 내용 |
| --- | --- |
| `index.html` | 화면 구조 |
| `style.css` | 스타일 (라이트/다크, 반응형) |
| `app.js` | 메모 저장·검색·삭제 로직 |
| `.nojekyll` | GitHub Pages의 Jekyll 처리를 끔 |
