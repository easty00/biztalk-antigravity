# STEP 2. 백엔드 구현 계획 (`biztalk_antigravity`)

## 1. 사전 조사 결과 (`Research Before Coding`)
- **설치된 `ChatUpstage` (`langchain-upstage==0.7.7`) 확인**:
  - `langchain_upstage.ChatUpstage`는 `BaseChatOpenAI`를 상속하며 `model="..."` 파라미터(`model_name`의 alias)를 사용합니다.
  - 환경변수 `UPSTAGE_API_KEY`를 자동 참조(`secret_from_env("UPSTAGE_API_KEY")`)하며, 기본 `base_url`은 `https://api.upstage.ai/v1/solar`입니다.
- **Upstage 공식 모델명 확인**:
  - `PRD_업무말투변환기.md`에는 `model="solar-Pro4"`, `개요서_업무말투변환기.md`에는 `Solar-Pro3`/`Solar-Pro4`가 혼재되어 있습니다.
  - Upstage 공식 문서 기준 플래그십 모델의 실제 API 모델 ID는 **`solar-pro-4`**(또는 스냅샷 `solar-pro-4-260806`)이며, `solar-pro3`는 구버전(Deprecated)으로 안내됩니다.

## 2. 구현 순서 (6단계)
1. **`backend/models/schemas.py`** — `ConvertRequest` / `ConvertResponse` (공백 제외 1자 이상 및 4종 `target_audience` 검증 → `422`)
2. **`backend/prompts/templates.py`** — 수신 대상 4종(`boss`, `colleague`, `client`, `team`)별 시스템 프롬프트 정의
3. **`backend/services/tone_converter.py`** — `python-dotenv`로 루트 `.env` 로드 후 `ChatUpstage(model="solar-pro-4")` 호출 구현
4. **`backend/routers/convert.py`** — `POST /api/convert` 라우터 및 LLM 오류 시 `500` 응답 처리
5. **`backend/main.py`** — FastAPI 앱, `CORSMiddleware`, `GET /health`, `/api` 라우터 등록, `frontend/index.html` 정적 페이지 라우팅(`GET /`) 및 Swagger UI(`/docs`)
6. **검증 및 문서화** — 로컬 라우트/유효성 검증 및(사용자 승인 후) Upstage API 실호출 검증, `PRD_업무말투변환기.md` 및 `docs/reports/` 진척 보고서 작성

## 3. 변경 예정 파일
- 생성: `backend/models/`, `backend/prompts/`, `backend/services/`, `backend/routers/`, `backend/main.py`, `docs/reports/step2_progress_report.md`
- 수정: `PRD_업무말투변환기.md`, `AGENTS.md`
