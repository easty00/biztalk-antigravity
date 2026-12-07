# STEP 3. 프론트엔드 구현 계획 (`biztalk_antigravity`)

## 1. 목표 및 범위 (Scope Lock)
`PRD_업무말투변환기.md`의 **STEP 3. 프론트엔드 구현**과 완료 체크리스트(프론트엔드 6개 항목)만 구현하며, 제외 기능(로그인, 이력 저장, 과도한 장식, 재시도 로직)은 추가하지 않습니다.

### 완료 기준 (PRD 체크리스트)
- [ ] 텍스트 입력창이 있다 (`#inputText`)
- [ ] 수신 대상 선택 버튼이 있다 (4종: `boss`, `colleague`, `client`, `team`)
- [ ] `[변환하기]` 버튼 클릭 시 `POST /api/convert` API를 호출한다
- [ ] 처리 중 로딩 표시가 나타난다
- [ ] 변환 결과가 화면에 출력된다 (`#outputText`)
- [ ] `[복사하기]` 버튼이 작동한다

---

## 2. 사전 확인 사항 (기존 백엔드 정적/API 연동 구조)
- `backend/main.py`는 이미 `frontend/index.html` (`GET /`), `frontend/css` (`/css`), `frontend/js` (`/js`)를 서빙하도록 구성되어 있으며, `CORSMiddleware` (`allow_origins=["*"]`)가 활성화되어 있습니다.
- 따라서 `index.html`에서는 상대 경로(`css/style.css`, `js/app.js`)를 사용하여 FastAPI 서빙과 정적 파일 직접 열기(Live Server/Vercel) 모두 호환되도록 구성합니다.
- `app.js`의 `API_BASE`는 PRD 명세에 따라 `"http://localhost:8000"`으로 설정합니다(STEP 4 배포 시 실제 백엔드 URL로 교체).

---

## 3. UI/UX 설계 토큰 (`frontend-design` 스킬 반영)
- **색상 팔레트**:
  - 배경(`--bg-canvas`): `#F3F5F8`
  - 작업 시트(`--bg-surface`): `#FFFFFF`
  - 기본 잉크(`--ink-primary`): `#141B29` / 보조 텍스트(`--ink-secondary`): `#526075`
  - 구분선(`--border-line`): `#D8E0EB`
  - 강조색(`--accent-primary`): `#1D4ED8` (선택된 수신 대상 버튼 활성 상태 및 `[변환하기]` 버튼)
  - 상태색: 복사 완료 `#0F766E`, 입력/API 오류 `#B91C1C`
- **타이포그래피**: `'Pretendard Variable', 'Pretendard', 'Noto Sans KR', 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif` (행간 `1.65`, 본문 폭 `max-width: 760px` 좌측 정렬)

---

## 4. 구현 및 검증 단계
1. `docs/plans/step3_plan.md` 저장
2. `frontend/index.html` 작성 (시맨틱 HTML, 수신 대상 4종 버튼, 원문 입력창, 로딩/오류 상태 영역, 결과 출력창, 복사 버튼)
3. `frontend/css/style.css` 작성 (토큰 기반 스타일, `.target-btn.active` 강조, 로딩 스피너, 반응형)
4. `frontend/js/app.js` 작성 (수신 대상 단일 선택, 입력 검증, `POST /api/convert`, 로딩 제어, 클립보드 복사)
5. 로컬 `uvicorn` + Playwright 브라우저 E2E 테스트 및 스크린샷 검증
6. `PRD_업무말투변환기.md` 체크리스트 반영 및 `docs/reports/step3_progress_report.md` 작성
