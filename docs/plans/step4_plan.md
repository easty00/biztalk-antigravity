# STEP 4. 배포 구현 계획 (`biztalk_antigravity`)

## 1. 사전 확인 결과
- **Git 원격 저장소**: `origin` (`https://github.com/easty00/biztalk-antigravity.git`) `main` 브랜치가 커밋 `d1ea725`까지 동기화되어 있습니다.
- **배포 방식**: 단일 Vercel 프로젝트에 프론트엔드(`frontend/`)와 백엔드(`backend/` FastAPI)를 함께 통합 배포합니다.
- **Vercel FastAPI 배포 구조**:
  - 루트 `requirements.txt`를 통해 Vercel Python 런타임에 의존성을 제공합니다.
  - `api/index.py`가 `backend/` 경로를 `sys.path`에 추가해 기존 `backend/main.py`의 `app`을 그대로 노출합니다.
  - `vercel.json`의 `rewrites`로 API·문서 경로(`/api/(.*)`, `/health`, `/docs`, `/openapi.json`)는 `/api/index.py`로, 정적 화면(`/`, `/css/(.*)`, `/js/(.*)`)은 `/frontend/`로 라우팅합니다.

---

## 2. 구현 및 검증 순서
1. `docs/plans/step4_plan.md` 저장
2. `frontend/js/app.js`의 `API_BASE`를 동일 오리진(`""`) 기반(로컬 `file:` 프로토콜만 `"http://localhost:8000"`)으로 수정
3. 루트 `requirements.txt`, `api/index.py`, `vercel.json` 생성
4. `.venv`에서 `api/index.py` 임포트/라우트 검증 및 로컬 `uvicorn` + 브라우저 호출 동작 확인
5. `PRD_업무말투변환기.md` 및 `docs/reports/step4_progress_report.md` 업데이트
6. 사용자 승인 후 Git 커밋/푸시 및 Vercel 대시보드(`UPSTAGE_API_KEY` 환경 변수 포함) 배포 안내
