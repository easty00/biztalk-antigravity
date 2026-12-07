# AGENTS.md — 업무 말투 변환기 (`biztalk_antigravity`)

이 문서는 **업무 말투 변환기** 프로젝트의 개요와, Antigravity가 코드를 설계·작성·검증할 때 반드시 준수해야 할 프로젝트 규칙을 정의합니다.

---

## 1. 프로젝트 개요

- **프로젝트명**: 업무 말투 변환기 (`biztalk_antigravity`)
- **프로젝트 성격**: One Day 실습 프로젝트 (바이브 코딩 기반 MVP 구현)
- **핵심 목적**: 사용자가 전달하고 싶은 내용을 편하게 입력하면, 수신 대상에 맞는 적절한 한국어 비즈니스 말투로 자동 변환해주는 웹 서비스
- **참고 문서**:
  - [개요서_업무말투변환기.md](./개요서_업무말투변환기.md)
  - [PRD_업무말투변환기.md](./PRD_업무말투변환기.md)

### 수신 대상 (`target_audience`) 4종

| 코드 | 대상 | 변환 스타일 |
|---|---|---|
| `boss` | 상사 / 임원 | 격식 있는 경어체, 공손하고 간결한 어조 |
| `colleague` | 타팀 동료 | 정중하면서도 협조적인 업무 어조 |
| `client` | 고객 / 외부 | 친절하고 신뢰감을 주는 서비스 어조 |
| `team` | 팀 내 동료 | 간결하고 실무적인 어조 |

### 기술 스택

| 영역 | 기술 | 비고 |
|---|---|---|
| 프론트엔드 | HTML5 / CSS3 / JavaScript (ES6+) | 프레임워크 없음 (Vanilla JS) |
| 백엔드 | Python 3.11+ / FastAPI / Uvicorn / Pydantic | REST API + Swagger UI(`/docs`) |
| AI 연동 | `langchain`, `langchain-upstage` | Upstage Solar 모델 연동 |
| 환경 변수 | `python-dotenv` | `.env` 내 `UPSTAGE_API_KEY` 관리 |
| 배포 / VCS | Git / GitHub / Vercel | |

---

## 2. 프로젝트 구조

### 현재 구조 (기획 및 에이전트 설정 단계)

```text
biztalk_antigravity/
├── .agents/
│   ├── mcp_config.json                 # MCP 서버 설정 (github, context7, playwright)
│   └── skills/
│       ├── frontend-design/SKILL.md    # UI/UX 디자인 가이드 스킬
│       └── karpathy-guidelines/SKILL.md# 코딩 실수 방지 가이드 스킬
├── .env                                # API 키 보관 (절대 조회/출력/커밋 금지)
├── .gitignore                          # 현재 .env만 포함 (구현 시 Python/OS 항목 보완 필요)
├── AGENTS.md                           # 현재 문서 (프로젝트 규칙)
├── PRD_업무말투변환기.md               # 상세 요구사항 및 API/구현 명세
└── 개요서_업무말투변환기.md            # 서비스 개요 및 실습 흐름
```

### 목표 디렉토리 구조 (`PRD_업무말투변환기.md` 기준)

```text
biztalk_antigravity/
├── .venv/
├── backend/
│   ├── main.py                         # FastAPI 앱, CORS, 정적 파일 라우팅
│   ├── routers/convert.py              # POST /api/convert 라우터
│   ├── services/tone_converter.py      # LangChain + Upstage Solar 연동 로직
│   ├── prompts/templates.py            # 대상별 시스템 프롬프트 템플릿
│   ├── models/schemas.py               # Pydantic 요청/응답 스키마
│   └── requirements.txt                # 의존성 및 최신 버전 명시
├── frontend/
│   ├── index.html
│   ├── css/style.css
│   └── js/app.js
├── docs/
│   ├── plans/                          # 단계별 구현 계획서 (step1_plan.md, step2_plan.md 등)
│   └── reports/                        # 단계별 진척 보고서
├── .env
├── .gitignore
├── AGENTS.md
├── PRD_업무말투변환기.md
└── 개요서_업무말투변환기.md
```

---

## 3. Antigravity 작업 원칙 (필수 준수)

본 프로젝트는 `PRD_업무말투변환기.md`의 **바이브 코딩 3원칙**과 `.agents/skills/karpathy-guidelines/SKILL.md`를 따릅니다.

1. **완료 기준 우선 및 범위 고정 (Scope Lock)**
   - `PRD_업무말투변환기.md`의 체크리스트와 필수 기능(`F-01`~`F-06`)만 구현합니다.
   - **구현 제외 기능 임의 추가 금지**: 로그인/회원, 변환 이력 저장(DB), 과도한 디자인 고도화, 복잡한 에러 재시도 로직, 요청되지 않은 설정/추상화 코드는 작성하지 않습니다.
   - 코드가 불필요하게 길거나 복잡하면 더 단순한 구조로 작성합니다.

2. **조사 먼저, 구현 나중 (Research Before Coding)**
   - 새로운 패키지(`fastapi`, `langchain`, `langchain-upstage` 등)나 Upstage Solar API를 연동하기 전, 반드시 `context7` MCP 또는 공식 문서를 통해 최신 패키지 버전, import 경로, `ChatUpstage` 사용법 및 정확한 모델명을 먼저 확인합니다.
   - 확인한 내용을 사용자에게 먼저 설명하거나 검증한 뒤 구현으로 넘어갑니다.

3. **버그는 분석 먼저, 수정 나중 (Root Cause First)**
   - 에러 발생 시 추측으로 코드를 바로 고치지 않습니다.
   - 에러 원인을 먼저 분석해 설명한 뒤, 요청된 부분만 최소 범위로 수정(Surgical Changes)합니다.
   - 기존 코드 스타일을 유지하고, 수정과 무관한 코드·주석·포맷은 건드리지 않습니다.

4. **불확실성 및 문서 간 차이 확인 (Don't Assume)**
   - 작업 전 가정하지 말고, 명세상 모호하거나 상충하는 부분이 있으면 사용자에게 먼저 확인합니다.
   - **현재 문서상 확인이 필요한 지점**:
     - **LLM 모델명**: 개요서에는 `Solar-Pro3`와 `Solar-Pro4`가 혼재되어 있고, PRD에는 `Solar-Pro4`(`model="solar-Pro4"`)로 표기되어 있습니다. 구현 전 실제 Upstage API에서 지원하는 정확한 모델 ID를 확인하세요.
     - **프론트엔드 서빙 및 배포 방식**: PRD 체크리스트에는 FastAPI의 `index.html` 정적 라우팅과 Vercel 프론트엔드/백엔드 동시 배포가 언급되어 있으며, STEP 4에서는 `frontend/` 연결 및 `API_BASE` URL 분리를 안내합니다. 구현/배포 시 단일 서버 서빙인지 분리 배포인지 확인 후 진행하세요.

5. **목표 기반 검증 (Goal-Driven Execution)**
   - 구현 후 반드시 실행 가능한 검증 기준으로 동작을 확인합니다.
   - 백엔드: `uvicorn main:app --reload --port 8000` 기동 후 `GET /health`, `POST /api/convert`, `/docs`(Swagger UI) 확인.
   - 프론트엔드: 입력 → 수신 대상 선택 → 변환 요청 → 로딩 표시 → 결과 출력 → 클립보드 복사 흐름 확인 (`playwright` MCP 또는 브라우저 테스트 활용).

---

## 4. 구현 세부 규칙

### 백엔드 (FastAPI)

- **엔드포인트**:
  - `GET /health` → `{"status": "ok"}` 반환
  - `POST /api/convert` → 요청 `{ "text": str, "target_audience": str }`, 응답 `{ "converted_text": str, "target_audience": str, "original_text": str }`
- **입력 검증 및 오류 응답**:
  - `text`는 공백 제외 1자 이상 필수, `target_audience`는 `boss` / `colleague` / `client` / `team` 중 하나여야 합니다. 유효하지 않은 입력은 `422` 응답으로 처리합니다.
  - LLM 호출 오류 시 적절한 `500` 에러 메시지로 응답합니다.
- **CORS 및 정적 페이지**:
  - 프론트엔드에서 API 호출이 가능하도록 `CORSMiddleware`를 설정합니다(배포 시 허용 도메인 제한 권장).
  - PRD 체크리스트 기준에 따라 FastAPI에서 정적 페이지(`index.html`) 라우팅을 지원합니다.
- **환경 및 의존성 관리**:
  - 가상환경(`.venv/`)을 사용하고, `backend/requirements.txt`에는 검증된 패키지 버전을 명시합니다.
  - `python-dotenv`로 `.env`의 `UPSTAGE_API_KEY`를 로드합니다.

### 프론트엔드 (HTML / CSS / Vanilla JS)

- 별도 프레임워크나 빌드 도구를 도입하지 않고 순수 HTML/CSS/JS로 작성합니다.
- 필수 UI 요소: 원문 입력창, 수신 대상 버튼 4종(단일 선택, 활성 상태 표시), `[변환하기]` 버튼, API 호출 중 로딩 인디케이터, 변환 결과 영역, `[복사하기]` 버튼.
- UI 개선이나 레이아웃 설계 시 `.agents/skills/frontend-design/SKILL.md`를 참고할 수 있으나, **One Day 핵심 기능 우선** 원칙에 따라 과도한 장식이나 불필요한 컴포넌트를 추가하지 않습니다.

---

## 5. 보안, Git 및 MCP 도구 사용 규칙

### 보안 및 민감 정보 보호

- **`.env` 파일 절대 보호**: `.env` 파일의 내용을 읽거나, 터미널에 출력하거나, 코드/문서에 API 키를 하드코딩하지 않습니다.
- **`.gitignore` 관리**: 현재 `.gitignore`에는 `.env`만 등록되어 있습니다. 백엔드/가상환경 구축 시 `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 등이 누락되지 않도록 보완합니다.
- Git 커밋/푸시 등 이력에 영향을 주는 작업은 사용자 확인 없이 자동 수행하지 않습니다.

### MCP 서버 및 프로젝트 스킬 활용

`.agents/mcp_config.json`에 설정된 도구를 목적에 맞게 활용합니다.

- **`context7`**: `fastapi`, `langchain`, `langchain-upstage`, `pydantic` 등 라이브러리 최신 문서 및 API 스펙 확인
- **`playwright`**: 프론트엔드 UI 렌더링 및 End-to-End 말투 변환 동작 검증
- **`github`**: 원격 저장소 연동 확인 (파괴적 작업·무단 푸시 금지)
- **프로젝트 스킬**:
  - 코드 작성·수정·리뷰 시: [karpathy-guidelines](./.agents/skills/karpathy-guidelines/SKILL.md)
  - 프론트엔드 화면 설계 시: [frontend-design](./.agents/skills/frontend-design/SKILL.md)

## 6. @PRD_업무말투변환기.md 문서와 AGENTS.md 문서 항상 최신화 하기
- 모든 변경사항이 발생하면 (예를 들어 기능이나 요구사항이 변경 되거나, 화면명세가 변경되거나, Source Code가 변경 되거나 라이브러리 버전이 변경되면) 관련된 markdown 문서들도 반드시 업데이트 합니다. 
- 구현이 완료된 사항들은 `@PRD_업무말투변환기.md\2. 완료 체크리스트`에 모두 체크표시를 해서 완료 되었음을 반드시 표시하세요.
- `@PRD_업무말투변환기.md\8. 단계별 구현 순서` 에서도 단계별로 구현이 완료되면 체크표시를 해서 완료 되었음을 반드시 표시하세요.
- 단계별 계획서(`step1_plan.md`, `step2_plan.md` 등)는 `docs/plans/` 폴더에 단계별로 분리하여 남기며, 단일 `plan.md` 파일 내부를 덮어써서 업데이트하지 않습니다. 기타 새로운 문서(진척 보고서 등)는 `docs/` 하위 관련 폴더(예: `docs/reports/`)에 정리합니다.