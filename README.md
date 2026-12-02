# 김재미 | AI 영상 콘텐츠 제작자

설치나 빌드 없이 실행하는 HTML·CSS·JavaScript 포트폴리오입니다.
사이트에 필요한 이미지, 영상, 로컬 폰트를 이 저장소에 포함합니다.

## 수정할 파일

| 파일 | 역할 |
| --- | --- |
| `index.html` | 소개 문구, 프로젝트 정보, 출간 이력, 링크 |
| `styles.css` | 색상, 레이아웃, 모바일 반응형 스타일 |
| `app.js` | 영상 재생 창, 이미지 확대, 제작 과정 탭 |
| `assets/` | 이미지와 영상 |
| `assets/fonts/` | Barlow Condensed 폰트 및 OFL 라이선스 |
| `CLAUDE.md` | 후속 편집 시 지킬 내용과 확인 항목 |

## GitHub Pages 배포

저장소 Settings → Pages에서 `Deploy from a branch`, `main`, `/(root)`로 설정합니다.
설정 후에는 `main`에 반영된 내용이 자동 배포됩니다. `.nojekyll`을 유지합니다.
별도 패키지 설치나 빌드 명령은 필요하지 않습니다.

## 영상 교체

현재 영상은 2026년 11월 29일의 46초 작업본입니다. 완성본으로 바꿀 때는
`assets/post-credits-workprint.mp4`와 함께 HTML의 재생 시간, 날짜, 작업본 표기를 수정합니다.
영상이 달라지면 썸네일과 제작 과정 스틸도 해당 영상에 맞게 확인합니다.

## 로컬 확인

```sh
python3 -m http.server 8000
node --check app.js
```

첫 명령 실행 후 브라우저에서 `http://localhost:8000`을 엽니다.
모바일 화면에서 메뉴, 가로 넘침, 영상 재생, 출간 이력 링크를 확인합니다.

사이트의 이미지·영상·글에 별도 오픈소스 사용 허락을 부여하지 않습니다.
포함된 Barlow Condensed 폰트는 `assets/fonts/OFL.txt`의 라이선스를 따릅니다.
