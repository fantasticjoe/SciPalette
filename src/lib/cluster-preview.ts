// A deterministic small-mark test. Points are synthetic and unrelated to the paper's data.
function drawGroups(card: HTMLElement, canvas: HTMLCanvasElement) {
  const count = Number(card.dataset.size);
  const rows = Math.ceil(count / 6);
  const columns = Math.ceil(count / rows);
  const width = 360;
  const height = 54 * rows + 12;
  canvas.width = width * 2;
  canvas.height = height * 2;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(2, 2);
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "bold 12px system-ui, sans-serif";
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  ctx.lineJoin = "round";

  // Hold positions fixed when switching vision modes so only the colors change.
  let seed = 31415;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 2 ** 32;
  }

  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / columns);
    const inRow = Math.min(columns, count - row * columns);
    const x = width / 2 + (i % columns - (inRow - 1) / 2) * (width / columns);
    const y = 33 + row * 54 + (random() - 0.5) * 8;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((random() - 0.5) * 1.9);
    ctx.fillStyle = card.style.getPropertyValue("--swatch-" + i).trim();
    for (let dot = 0; dot < 96; dot++) {
      const u = (random() + random() - 1) * 26;
      const v = (random() + random() - 1) * 18 + Math.sin(u / 9) * 5;
      ctx.beginPath();
      ctx.arc(u, v, 1.45, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.strokeText(String(i + 1), x, y);
    ctx.fillText(String(i + 1), x, y);
  }
}

export function bindClusterPreviews(root: HTMLElement, mode: HTMLSelectElement) {
  function render(details: HTMLDetailsElement) {
    const canvas = details.querySelector("canvas")!;
    if (details.open) drawGroups(details.closest("article")!, canvas);
    else canvas.width = canvas.height = 0;
  }
  for (const details of root.querySelectorAll<HTMLDetailsElement>("[data-clusters]")) {
    details.addEventListener("toggle", () => render(details));
  }
  mode.addEventListener("change", () => {
    root.querySelectorAll<HTMLDetailsElement>("[data-clusters][open]").forEach(render);
  });
}
