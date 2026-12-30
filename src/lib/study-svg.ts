export function xml(text: string) {
  return text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// Round shared edges once so adjacent fills meet without hairlines at every stop.
export function swatchStrip(colors: string[], width: number, y: number, height: number, font: number) {
  const edge = (i: number) => Math.round(i * width / colors.length);
  return colors.map((color, i) => {
    const left = edge(i);
    const right = edge(i + 1);
    return `<rect x="${left}" y="${y}" width="${right - left}" height="${height}" fill="${color}"/>
      <text x="${(left + right) / 2}" y="${y + height + 22}" text-anchor="middle" font-family="monospace" font-size="${font}">${color}</text>`;
  }).join("");
}
