# STEP 1. 환경 준비 구현 계획 (`biztalk_antigravity`)

## 1. 사전 조사 결과 (Research Before Coding)

### 현재 환경 상태
- **Python / Git**: `Python 3.12.10`, `git 2.56.0.windows.3` 설치 확인
- **Git 원격 저장소**: `origin` → `https://github.com/easty00/biztalk-antigravity.git` 연결 확인
- **`.env` 파일**: 루트 경로에 존재 확인 (보안 규칙상 내용 미조회)
- **`.gitignore` 파일**: `.env` 외 `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/` 보완 필요

### 패키지 최신 버전 조사
- `fastapi==0.165.0`
- `uvicorn==0.55.0`
- `langchain==1.5.2`
- `langchain-upstage==0.7.7`
- `python-dotenv==1.2.4`
- `pydantic==2.14.4`

---

## 2. STEP 1 실행 계획 (6단계)

1. GitHub 레포지토리 확인 (`origin` 연결 유지)
2. 디렉토리 구조 생성 (`backend/` 하위 4개 패키지, `frontend/` 하위 2개 폴더, `docs/`)
3. `.gitignore` 보완 (`.env`, `.venv/`, `__pycache__/`, `*.pyc`, `.DS_Store`, `node_modules/`)
4. `.env` 파일 존재 확인
5. `backend/requirements.txt` 작성 (검증된 최신 호환 버전 명시)
6. `.venv` 생성, 의존성 설치, 임포트 검증 및 `PRD_업무말투변환기.md` STEP 1 체크
