const API_BASE =
    window.location.protocol === "file:" ? "http://localhost:8000" : "";

const inputTextEl = document.getElementById("inputText");
const outputTextEl = document.getElementById("outputText");
const convertBtn = document.getElementById("convertBtn");
const convertBtnLabel = convertBtn.querySelector(".btn-label");
const copyBtn = document.getElementById("copyBtn");
const statusMessageEl = document.getElementById("statusMessage");
const targetButtons = document.querySelectorAll(".target-btn");

let copyFeedbackTimer = null;

function setStatus(message, isError = false) {
    statusMessageEl.textContent = message;
    statusMessageEl.classList.toggle("is-error", isError);
}

function setLoading(isLoading) {
    convertBtn.disabled = isLoading;
    convertBtn.classList.toggle("is-loading", isLoading);
    convertBtnLabel.textContent = isLoading ? "변환 중..." : "변환하기";
}

function selectTarget(selectedButton) {
    targetButtons.forEach((btn) => {
        const isSelected = btn === selectedButton;
        btn.classList.toggle("active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
    });
    if (statusMessageEl.classList.contains("is-error")) {
        setStatus("");
    }
}

async function convertTone() {
    const text = inputTextEl.value;
    const target = document.querySelector(".target-btn.active")?.dataset.target;

    if (!text.trim()) {
        setStatus("변환할 내용을 입력해주세요.", true);
        inputTextEl.focus();
        return;
    }

    if (!target) {
        setStatus("받는 사람을 선택해주세요.", true);
        return;
    }

    setLoading(true);
    setStatus("말투를 변환하고 있습니다...");

    try {
        const response = await fetch(`${API_BASE}/api/convert`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text, target_audience: target }),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            const detail = typeof data.detail === "string"
                ? data.detail
                : "변환 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.";
            throw new Error(detail);
        }

        outputTextEl.value = data.converted_text ?? "";
        copyBtn.disabled = !outputTextEl.value;
        setStatus("");
    } catch (error) {
        setStatus(
            error instanceof Error && error.message
                ? error.message
                : "변환 중 오류가 발생했습니다. 잠시 후 다시 시도해주세요.",
            true
        );
    } finally {
        setLoading(false);
    }
}

async function copyResult() {
    const text = outputTextEl.value;
    if (!text) {
        return;
    }

    try {
        await navigator.clipboard.writeText(text);
    } catch {
        outputTextEl.select();
        document.execCommand("copy");
    }

    copyBtn.textContent = "복사 완료";
    copyBtn.classList.add("is-copied");

    if (copyFeedbackTimer) {
        clearTimeout(copyFeedbackTimer);
    }
    copyFeedbackTimer = setTimeout(() => {
        copyBtn.textContent = "복사하기";
        copyBtn.classList.remove("is-copied");
    }, 2000);
}

targetButtons.forEach((button) => {
    button.addEventListener("click", () => selectTarget(button));
});

inputTextEl.addEventListener("input", () => {
    if (statusMessageEl.classList.contains("is-error")) {
        setStatus("");
    }
});

convertBtn.addEventListener("click", convertTone);
copyBtn.addEventListener("click", copyResult);
