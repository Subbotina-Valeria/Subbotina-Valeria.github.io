const en = document.documentElement.lang === "en";
const address = document.querySelector(".email a");
const feedback = document.querySelector("#feedback");
document.querySelector("#copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(address.textContent.trim());
    feedback.textContent = en ? "Email address copied." : "Адрес скопирован.";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(address);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    feedback.textContent = en ? "Address selected. Use your device’s Copy command." : "Адрес выделен. Выберите команду копирования на устройстве.";
  }
});
function updateLanguageLinks() {
  for (const link of document.querySelectorAll(".langs a")) {
    link.hash = location.hash;
  }
}
updateLanguageLinks();
window.addEventListener("hashchange", updateLanguageLinks);
