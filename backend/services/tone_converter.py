from pathlib import Path

from dotenv import load_dotenv
from langchain_core.messages import HumanMessage, SystemMessage
from langchain_upstage import ChatUpstage

from prompts.templates import PROMPTS

_ENV_PATH = Path(__file__).resolve().parents[2] / ".env"
load_dotenv(dotenv_path=_ENV_PATH)

MODEL_NAME = "solar-pro-4"


def convert_tone(text: str, target_audience: str) -> str:
    """Convert input text into the selected business tone using Upstage Solar."""
    system_prompt = PROMPTS[target_audience]
    llm = ChatUpstage(model=MODEL_NAME)
    response = llm.invoke(
        [
            SystemMessage(content=system_prompt),
            HumanMessage(content=text),
        ]
    )
    return str(response.content).strip()
