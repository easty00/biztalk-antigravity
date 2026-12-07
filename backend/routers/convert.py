from fastapi import APIRouter, HTTPException

from models.schemas import ConvertRequest, ConvertResponse
from services.tone_converter import convert_tone

router = APIRouter(tags=["convert"])


@router.post("/convert", response_model=ConvertResponse)
def convert_message(request: ConvertRequest) -> ConvertResponse:
    """Convert user text into the selected business tone."""
    try:
        converted_text = convert_tone(request.text, request.target_audience)
    except Exception as exc:
        raise HTTPException(
            status_code=500,
            detail="LLM API 호출 중 오류가 발생했습니다.",
        ) from exc

    return ConvertResponse(
        converted_text=converted_text,
        target_audience=request.target_audience,
        original_text=request.text,
    )
