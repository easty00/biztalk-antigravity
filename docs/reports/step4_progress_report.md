# STEP 4. 배포 준비 진척 상황 보고서

- **작성 일시**: 2026-12-07
- **대상 단계**: `PRD_업무말투변환기.md` — 8. 단계별 구현 순서 > **STEP 4. 배포**
- **관련 계획서**: [step4_plan.md](../plans/step4_plan.md)

---

## 1. 전체 프로젝트 진척 현황

| 단계 | 상태 | 비고 |
|---|---|---|
| STEP 1. 환경 준비 | ✅ 완료 | 디렉토리, `.gitignore`, `backend/requirements.txt`, `.venv` 및 패키지 설치 완료 |
| STEP 2. 백엔드 구현 | ✅ 완료 | FastAPI 백엔드 5개 핵심 모듈 구현 및 로컬 `uvicorn` + Upstage API 실연동 검증 통과 |
| STEP 3. 프론트엔드 구현 | ✅ 완료 | `frontend/` 하위 HTML/CSS/JS 구현 및 Playwright 브라우저 E2E 검증 완료 |
| STEP 4. 배포 | 🔄 준비 완료 (실배포 대기) | 단일 Vercel 통합 배포 설정 및 로컬 검증 완료, GitHub 푸시 및 Vercel 대시보드 배포 대기 |

---

## 2. STEP 4 구현 내역

1. **Vercel Python 진입점 ([api/index.py](../../api/index.py))**
   - `backend/` 디렉토리를 `sys.path`에 추가하여 기존 `backend/main.py`의 `app`을 그대로 노출
2. **루트 의존성 명세 ([requirements.txt](../../requirements.txt))**
   - Vercel Python 런타임이 루트에서 패키지를 설치할 수 있도록 `backend/requirements.txt`와 동일한 고정 버전 명시
3. **Vercel 통합 라우팅 ([vercel.json](../../vercel.json))**
   - `/api/(.*)`, `/health`, `/docs`, `/openapi.json` → `/api/index.py`
   - `/`, `/css/(.*)`, `/js/(.*)` → `/frontend/index.html`, `/frontend/css/$1`, `/frontend/js/$1`
   - `functions["api/index.py"].includeFiles`: `"backend/**"`
4. **프론트엔드 API 오리진 대응 ([app.js](../../frontend/js/app.js))**
   - `API_BASE`를 `window.location.protocol === "file:" ? "http://localhost:8000" : ""`로 수정하여 로컬 FastAPI 및 Vercel 배포 도메인 모두 동일 오리진(`/api/convert`)으로 동작하도록 개선

---

## 3. 로컬 검증 결과

- **`vercel.json` 및 `api/index.py` 검증**:
  - `rewrites`: 7개 규칙 파싱 성공
  - `api.index.app` 임포트 성공, OpenAPI 경로 `['/api/convert', '/health']` 확인
- **브라우저 E2E 재검증 (Playwright + 로컬 `uvicorn`)**:
  - 동일 오리진(`API_BASE = ""`) 상태에서 `타팀 동료`(`colleague`) 선택 후 `"오늘 오후 회의 시간 3시로 옮길 수 있을까요?"` 변환 요청
  - `POST /api/convert` `200 OK` 및 콘솔 에러 없음 확인

---

## 4. 남은 수동 배포 절차

1. 변경된 배포 설정 파일을 GitHub `origin/main`에 커밋 및 푸시
2. [Vercel Dashboard](https://vercel.com/new)에서 `easty00/biztalk-antigravity` 레포지토리 Import (Framework Preset: `Other`, Root Directory: `.`)
3. Vercel Project **Settings → Environment Variables**에 `UPSTAGE_API_KEY` 등록 (`.env` 값 사용)
4. 배포 완료 후 생성된 URL에서 `/` 접속, `/health` 확인 및 실제 말투 변환 테스트
