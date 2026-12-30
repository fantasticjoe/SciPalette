type Cell = string | boolean | number;

function escapeCell(value: Cell) {
  const text = String(value);
  return /[",\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
}

export function studyCsv(header: string[], rows: Cell[][]) {
  const csv = [header, ...rows].map(row => row.map(escapeCell).join(",")).join("\r\n");
  return new Response(csv + "\r\n", { headers: { "Content-Type": "text/csv; charset=utf-8" } });
}
