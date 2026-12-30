import { safeCopyText } from "./art2pal/clipboard";
import { simulatePaletteColorVision, type ColorVisionMode } from "./color-vision";
import { rgbToGrayscaleLuminance } from "./grayscale-contrast";

/** Only the preview changes. Clipboard values always come from the original HEX list. */
export function bindStudySwatches(root: HTMLElement, mode: HTMLSelectElement) {
  function simulate() {
    for (const card of root.querySelectorAll<HTMLElement>("[data-study], [data-reference]")) {
      const chips = Array.from(card.querySelectorAll<HTMLElement>("[data-color], [data-reference-color]"));
      const original = chips.map(chip => chip.dataset.color ?? chip.dataset.referenceColor!);
      const colors = mode.value === "grayscale"
        ? original.map(hex => "#" + rgbToGrayscaleLuminance(hex).toString(16).padStart(2, "0").repeat(3))
        : simulatePaletteColorVision(original, mode.value as ColorVisionMode);
      colors.forEach((color, i) => {
        card.style.setProperty("--swatch-" + i, color);
        chips[i].title = "Original " + original[i];
      });
    }
  }

  for (const button of root.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
    const card = button.closest("article")!;
    const code = card.querySelector("code")!;
    const status = card.querySelector<HTMLElement>('[role="status"]')!;
    let timer: number;
    button.addEventListener("click", async () => {
      const copied = await safeCopyText(code.textContent ?? "");
      code.toggleAttribute("data-manual", !copied);
      status.textContent = copied ? "Copied" : "Select the original values below.";
      window.clearTimeout(timer);
      if (copied) timer = window.setTimeout(() => { status.textContent = ""; }, 2200);
    });
  }

  mode.addEventListener("change", simulate);
  if (mode.value !== "normal") simulate();
}
