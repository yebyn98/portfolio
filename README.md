# 옥예빈 포트폴리오

## 폴더 구조

```
portfolio/
├── index.html          ← 메인 진입점 (여기서 열기)
├── css/
│   ├── global.css      ← 공통 변수, 레이아웃, 타이포그래피
│   ├── nav.css         ← 상단 네비게이션 스타일
│   ├── main.css        ← 메인 포트폴리오 페이지 전용
│   └── projects.css    ← 프로젝트 상세 페이지 공통
├── js/
│   ├── nav.js          ← 페이지 전환 함수 go(id)
│   └── loader.js       ← 프로젝트 HTML 동적 로드
└── pages/
    ├── hyundai.html    ← 현대 오토에버 프로젝트
    ├── lig1.html       ← LIG 전술 통제 시스템
    ├── lig2.html       ← LIG 장비 점검 시스템
    ├── myway.html      ← MyWay 프로젝트
    └── minie.html      ← Minie 프로젝트
```

## 실행 방법

### 방법 1 — VS Code Live Server (권장)
1. VS Code에서 portfolio 폴더 열기
2. index.html 우클릭 → "Open with Live Server"
3. 브라우저에서 자동 실행

### 방법 2 — Python 로컬 서버
```bash
cd portfolio
python3 -m http.server 8080
# 브라우저에서 http://localhost:8080 접속
```

### ⚠ 주의
- `index.html`을 그냥 더블클릭하면 fetch()가 보안 정책으로 막혀 프로젝트 페이지가 로드되지 않습니다.
- 반드시 Live Server 또는 로컬 서버를 통해 실행하세요.

## PDF 출력
브라우저에서 `Ctrl+P` → 대상: PDF로 저장 → 여백: 없음, 배경 그래픽: 체크
