# Swagger UI `POST /api/convert` 자동화 테스트 결과 보고서

- **테스트 일시**: 2026-12-04 17:40 (KST)
- **테스트 대상 URL**: `http://localhost:8000/docs` (FastAPI Swagger UI)
- **테스트 엔드포인트**: `POST /api/convert`
- **테스트 도구**: Playwright (Chromium Headless, 로컬 실행)
  > 참고: 현재 세션에 Playwright MCP 도구가 로드되어 있지 않아 사전 승인 후 로컬 Playwright(Chromium) 스크립트로 동일한 Swagger UI 브라우저 자동화 테스트를 수행했습니다.
- **백엔드 환경**: `uvicorn main:app --host 127.0.0.1 --port 8000` + Upstage Solar (`solar-pro-4`)

---

## 1. 테스트 개요

동일한 원문 입력(`text`)에 대해 [schemas.py](../../backend/models/schemas.py)에 정의된 4가지 수신 대상(`target_audience`: `boss`, `colleague`, `client`, `team`)별로 Swagger UI에서 `Try it out` → 요청 JSON 입력 → `Execute` 흐름을 자동 실행하여 HTTP 상태 코드, 응답 시간, 응답 JSON 구조(`converted_text`, `target_audience`, `original_text`), 말투 변환 품질을 검증했습니다.

- **공통 입력 원문 (`text`)**:
  > `"내일까지 보고서 제출하기 좀 힘들 것 같은데 하루만 미뤄도 될까요?"`

---

## 2. 요약 결과표

| # | `target_audience` | 대상 | HTTP 상태 | 응답 시간 (ms) | 스키마 일치 | 결과 | 스크린샷 |
|---|---|---|---|---:|:---:|:---:|---|
| 1 | `boss` | 상사 / 임원 | `200 OK` | 2,512 | ✅ | PASS | [post_convert_boss.png](./post_convert_boss.png) |
| 2 | `colleague` | 타팀 동료 | `200 OK` | 3,608 | ✅ | PASS | [post_convert_colleague.png](./post_convert_colleague.png) |
| 3 | `client` | 고객 / 외부 | `200 OK` | 1,723 | ✅ | PASS | [post_convert_client.png](./post_convert_client.png) |
| 4 | `team` | 팀 내 동료 | `200 OK` | 1,284 | ✅ | PASS | [post_convert_team.png](./post_convert_team.png) |

- **총 테스트 건수**: 4건
- **성공 / 실패**: 4건 성공 (`100%`) / 0건 실패
- **평균 응답 시간**: 2,282 ms (최소 1,284 ms ~ 최대 3,608 ms)

---

## 3. `target_audience`별 상세 테스트 결과

### 3-1. `boss` (상사 / 임원)

- **요청 Payload**:
  ```json
  {
    "text": "내일까지 보고서 제출하기 좀 힘들 것 같은데 하루만 미뤄도 될까요?",
    "target_audience": "boss"
  }
  ```
- **HTTP 상태 / 응답 시간**: `200 OK` / `2,512 ms`
- **응답 JSON**:
  ```json
  {
    "converted_text": "팀장님, 내일 제출 예정인 보고서 작업 중 예상보다 시간이 더 소요될 것 같아 일정을 하루 늦춰도 될지 여쭙습니다. 가능하시면 모레까지 제출해도 될지 검토 부탁드립니다. 업무에 차질이 없도록 조치하겠습니다. 감사합니다.",
    "target_audience": "boss",
    "original_text": "내일까지 보고서 제출하기 좀 힘들 것 같은데 하루만 미뤄도 될까요?"
  }
  ```
- **검증 소견**: 상사 보고에 적합한 격식 있고 공손한 경어체(`여쭙습니다`, `검토 부탁드립니다`)와 간결한 문장으로 변환되었습니다.
- **캡처**: ![boss 테스트 결과](./post_convert_boss.png)

---

### 3-2. `colleague` (타팀 동료)

- **요청 Payload**:
  ```json
  {
    "text": "내일까지 보고서 제출하기 좀 힘들 것 같은데 하루만 미뤄도 될까요?",
    "target_audience": "colleague"
  }
  ```
- **HTTP 상태 / 응답 시간**: `200 OK` / `3,608 ms`
- **응답 JSON**:
  ```json
  {
    "converted_text": "안녕하세요, [동료 이름/직함]님.\n\n다름이 아니라 현재 진행 중인 보고서 제출 일정에 대해 말씀드리고자 연락드렸습니다. \n준비 과정에서 예상보다 확인과 정리에 시간이 조금 더 필요하여, 부득이하게 내일 마감 일정을 하루 늦춰도 괜찮을지 여쭤보고자 합니다. \n\n하루만 더 시간을 주시면 내용을 더욱 꼼꼼하게 최종 점검하여 결과물을 보내드릴 수 있을 것 같습니다. \n일정 조정으로 인해 불편을 드리게 되어 죄송합니다. 가능하다면 [다음 날 날짜/요일]까지 제출해도 될지 검토 부탁드립니다.\n\n바쁘시겠지만 양해해 주시면 감사하겠습니다. 필요하시면 추가로 진행 상황이나 중간 내용을 먼저 공유해 드릴 수도 있습니다. \n항상 협조해 주셔서 감사합니다.",
    "target_audience": "colleague",
    "original_text": "내일까지 보고서 제출하기 좀 힘들 것 같은데 하루만 미뤄도 될까요?"
  }
  ```
- **검증 소견**: 타팀 동료에게 보내는 정중하고 협조적인 업무 어조로 변환되었습니다. 다만 `[동료 이름/직함]님`, `[다음 날 날짜/요일]`과 같은 대괄호 플레이스홀더가 포함되어 출력되는 특성이 관찰되었습니다.
- **캡처**: ![colleague 테스트 결과](./post_convert_colleague.png)

---

### 3-3. `client` (고객 / 외부)

- **요청 Payload**:
  ```json
  {
    "text": "내일까지 보고서 제출하기 좀 힘들 것 같은데 하루만 미뤄도 될까요?",
    "target_audience": "client"
  }
  ```
- **HTTP 상태 / 응답 시간**: `200 OK` / `1,723 ms`
- **응답 JSON**:
  ```json
  {
    "converted_text": "안녕하세요. 요청해주신 보고서 제출과 관련하여, 부득이한 사정으로 인해 내일 제출이 다소 어려울 것으로 예상됩니다. \n\n고객님의 업무에 불편을 드리지 않도록, 제출 기한을 하루만 연장해 주실 수 있는지 정중히 요청드리고자 합니다. 소중한 일정을 미루게 되어 진심으로 죄송하며, 연장해 주신다면 더 완성도 높은 보고서를 준비하여 기한 내에 제출할 수 있도록 최선을 다하겠습니다.\n\n검토해 주시면 감사하겠습니다. 신뢰와 양해를 부탁드리며, 필요하신 부분이 있다면 언제든지 말씀해 주세요.",
    "target_audience": "client",
    "original_text": "내일까지 보고서 제출하기 좀 힘들 것 같은데 하루만 미뤄도 될까요?"
  }
  ```
- **검증 소견**: 외부 고객 응대에 어울리는 정중하고 친절하며 신뢰감을 주는 서비스 어조로 변환되었습니다.
- **캡처**: ![client 테스트 결과](./post_convert_client.png)

---

### 3-4. `team` (팀 내 동료)

- **요청 Payload**:
  ```json
  {
    "text": "내일까지 보고서 제출하기 좀 힘들 것 같은데 하루만 미뤄도 될까요?",
    "target_audience": "team"
  }
  ```
- **HTTP 상태 / 응답 시간**: `200 OK` / `1,284 ms`
- **응답 JSON**:
  ```json
  {
    "converted_text": "팀원 여러분, 현재 정리 중인 보고서의 최종 검토에 시간이 좀 더 필요해 내일까지의 제출이 어려울 것 같습니다. 하루만 연장해도 괜찮을지 확인 부탁드립니다. 가능하시다면 피드백 주시면 조정하고, 불가하다면 현재 중간본이라도 먼저 공유드리겠습니다.",
    "target_audience": "team",
    "original_text": "내일까지 보고서 제출하기 좀 힘들 것 같은데 하루만 미뤄도 될까요?"
  }
  ```
- **검증 소견**: 팀 내 협업 맥락에 맞는 간결하고 실무적인 어조(중간본 공유 대안 제시 포함)로 변환되었습니다.
- **캡처**: ![team 테스트 결과](./post_convert_team.png)

---

## 4. 종합 결론 및 참고 사항

1. **기능 정상 동작**: Swagger UI(`http://localhost:8000/docs`)에서 `POST /api/convert` 엔드포인트가 4가지 `target_audience` 값 모두에 대해 HTTP `200 OK` 및 `ConvertResponse` 스키마(`converted_text`, `target_audience`, `original_text`)를 정상 반환했습니다.
2. **CORS 헤더 확인**: Swagger UI 응답 헤더에 `access-control-allow-origin: *` 및 `content-type: application/json`이 정상 포함됨을 확인했습니다.
3. **개선 참고(선택)**: `colleague` 응답에 `[동료 이름/직함]님`, `[다음 날 날짜/요일]` 같은 대괄호 플레이스홀더가 생성되므로, 바로 복사·전송 가능한 출력이 필요하다면 추후 [templates.py](../../backend/prompts/templates.py)에서 플레이스홀더 사용 지양 지침 추가를 검토할 수 있습니다.
