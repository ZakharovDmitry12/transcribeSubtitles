const CAPTION_SELECTOR = ".ytp-caption-segment";

document.addEventListener("mouseup", async (event) => {
    if (!(event.target instanceof Element)) {
        return;
    }

    const caption = event.target.closest(CAPTION_SELECTOR);

    if (!caption) {
        return;
    }

    const selectedText =
        globalThis.getSelection()?.toString().trim();

    if (!selectedText) {
        return;
    }

    console.log("Выделенный субтитр:", selectedText);

    await chrome.storage.local.set({
        selectedSubtitle: selectedText
    });
});