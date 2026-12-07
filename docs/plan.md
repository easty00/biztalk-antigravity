# 구현 계획서 (`biztalk_antigravity`)

## STEP 1. 환경 준비 — 완료
- 디렉토리 구조(`backend/`, `frontend/`, `docs/`), `.gitignore`, `backend/requirements.txt`, `.venv` 생성 및 의존성 설치(`fastapi==0.165.0`, `uvicorn==0.55.0`, `langchain==1.5.2`, `langchain-upstage==0.7.7`, `python-dotenv==1.2.4`, `pydantic==2.14.4`) 완료.

---

## STEP 2. 백엔드 구현 계획

### 1. 사전 조사 결과 (`Research Before Coding`)
- **설치된 `ChatUpstage` (`langchain-upstage==0.7.7`) 확인**:
  - `langchain_upstage.ChatUpstage`는 `BaseChatOpenAI`를 상속하며 `model="..."` 파라미터(`model_name`의 alias)를 사용합니다.
  - 환경변수 `UPSTAGE_API_KEY`를 자동 참조(`secret_from_env("UPSTAGE_API_KEY")`)하며, 기본 `base_url`은 `https://api.upstage.ai/v1/solar`입니다.
- **Upstage 공식 모델명 확인**:
  - `PRD_업무말투변환기.md`에는 `model="solar-Pro4"`, `개요서_업무말투변환기.md`에는 `Solar-Pro3`/`Solar-Pro4`가 혼재되어 있습니다.
  - Upstage 공식 문서 기준 플래그십 모델의 실제 API 모델 ID는 **`solar-pro-4`**(또는 스냅샷 `solar-pro-4-260806`)이며, `solar-pro3`는 구버전(Deprecated)으로 안내됩니다.

### 2. 구현 순서 (6단계)
1. **`backend/models/schemas.py` (+ `__init__.py`)**
   - `ConvertRequest`: `text`(공백 제외 1자 이상 검증, 미충족 시 `422`), `target_audience`(`boss` / `colleague` / `client` / `team` Literal 검증, 미충족 시 `422`)
   - `ConvertResponse`: `converted_text`, `target_audience`, `original_text`
2. **`backend/prompts/templates.py`**
   - `PROMPTS` 딕셔너리에 수신 대상 4종(`boss`, `colleague`, `client`, `team`)별 시스템 프롬프트 템플릿 정의 (PRD §5 기준)
3. **`backend/services/tone_converter.py`**
   - `python-dotenv`로 루트 `.env`의 `UPSTAGE_API_KEY` 로드
   - `ChatUpstage(model=...)` 초기화 및 `SystemMessage` + `HumanMessage` 기반 말투 변환 함수 구현
4. **`backend/routers/convert.py`**
   - `POST /api/convert` 엔드포인트 구현 (`ConvertRequest` → `tone_converter` 호출 → `ConvertResponse` 반환)
   - LLM/API 호출 실패 시 `500` (`"LLM API 호출 중 오류가 발생했습니다."`) 반환
5. **`backend/main.py`**
   - FastAPI 앱 생성 (Swagger UI `/docs` 기본 제공)
   - `CORSMiddleware` 설정
   - `GET /health` (`{"status": "ok"}`) 엔드포인트 구현
   - `/api` prefix로 `convert.router` 등록
   - `frontend/index.html` 정적 페이지 라우팅(`GET /` 및 정적 리소스) 지원 (STEP 3 파일 생성 전에도 서버가 오류 없이 기동되도록 안전하게 처리)
6. **검증 및 문서화**
   - `uvicorn main:app --port 8000` 기동 후 `GET /health`, `GET /docs`, `POST /api/convert` 입력 검증(`422`) 및(승인 시) Upstage API 실호출 검증
   - `PRD_업무말투변환기.md` 체크리스트 및 STEP 2 상태 갱신
   - `docs/reports/step2_progress_report.md` 진척 보고서 작성

### 3. 변경 예정 파일
- 생성:
  - `backend/__init__.py` (필요 시), `backend/models/__init__.py`, `backend/models/schemas.py`
  - `backend/prompts/__init__.py`, `backend/prompts/templates.py`
  - `backend/services/__init__.py`, `backend/services/tone_converter.py`
  - `backend/routers/__init__.py`, `backend/routers/convert.py`
  - `backend/main.py`
  - `docs/reports/step2_progress_report.md`
- 수정:
  - `PRD_업무말투변환기.md` (STEP 2 완료 체크 및 모델명/구조 변경 시 반영)
  - `AGENTS.md` (필요 시 모델명/변경사항 반영)
