from typing import Literal

from pydantic import BaseModel, Field, field_validator

TargetAudience = Literal["boss", "colleague", "client", "team"]


class ConvertRequest(BaseModel):
    """Request schema for business tone conversion."""

    text: str = Field(..., min_length=1, description="변환할 원문 텍스트")
    target_audience: TargetAudience = Field(
        ..., description="수신 대상 (boss / colleague / client / team)"
    )

    @field_validator("text")
    @classmethod
    def validate_non_empty_text(cls, value: str) -> str:
        if not value.strip():
            raise ValueError("text 필드는 공백 제외 1자 이상이어야 합니다.")
        return value


class ConvertResponse(BaseModel):
    """Response schema for business tone conversion."""

    converted_text: str
    target_audience: TargetAudience
    original_text: str
