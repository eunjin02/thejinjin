# 진진 (jinjin)

글로벌 비즈니스 & AI 전환(AX) 스튜디오 **진진**의 공식 웹사이트입니다.

- 웹사이트: <https://thejinjin.com> (연결 전: <https://eunjin02.github.io/thejinjin/>)
- 문의: <info@thejinjin.com>

## 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 페이지 마크업 (한국어 기본, `data-i18n` 키로 영문 전환) |
| `styles.css` | 디자인 시스템·레이아웃·반응형·모션 |
| `script.js` | 한/영 전환, 스크롤 리빌, 모바일 메뉴, 헤더 상태 |

빌드 도구나 프레임워크 없이 정적 파일 세 개로 동작합니다. GitHub Pages(`main` 브랜치 루트)에서 그대로 호스팅됩니다.

## 서비스

1. **AX · AI 업무 자동화 컨설팅** — 워크플로우 진단·설계, 에이전트 시스템, 실무 교육
2. **한–스페인 글로벌 비즈니스 · 전시·행사** — 진출·방한 사절단, B2B 매칭, 컨벤션 기획
3. **브랜드 디자인 · 디지털 마케팅** — 아이덴티티, 웹·랜딩페이지, 콘텐츠 전략

## 수정 방법

- 문구: `script.js`의 `I18N.ko` / `I18N.en`, 그리고 `index.html`의 기본 마크업을 함께 고칩니다.
- 색·타이포: `styles.css` 상단 `:root` 변수(`--ink`, `--paper`, `--terra` 등)만 바꾸면 전체 톤이 바뀝니다.
- 연락처: `index.html`의 `mailto:` 링크 2곳과 `script.js`의 `mailto` 조합 부분을 함께 변경합니다.

## 배포

```bash
git add -A && git commit -m "Update site" && git push
```

GitHub Pages가 `main` 브랜치를 자동으로 다시 빌드합니다(보통 1분 이내).
