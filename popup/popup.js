const button = document.querySelector("#toggleButton")

chrome.storage.local.get("isEnabled", (result) => {
    const isEnabled = result.isEnabled ?? false;

    updateButton(isEnabled);
})

async function initializeButton() {
    const { isEnabled = false } =
        await chrome.storage.local.get("isEnabled");

    updateButton(isEnabled);
}

button.addEventListener("click", async () => {
    const isEnabled = button.getAttribute("aria-pressed") !== "true";
    updateButton(isEnabled);
    
    await chrome.storage.local.set({
        isEnabled: isEnabled
    });
});

function updateButton(isEnabled) {
    button.setAttribute("aria-pressed", String(isEnabled));
    button.textContent = isEnabled ? "Включено" : "Выключено";
}
initializeButton();