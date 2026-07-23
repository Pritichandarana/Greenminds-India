import "server-only";

function escapeCell(value: string): string {
  // Guard against spreadsheet formula injection, then quote.
  const guarded = /^[=+\-@\t]/.test(value) ? `'${value}` : value;
  return `"${guarded.replaceAll('"', '""')}"`;
}

export function toCsv(headers: string[], rows: (string | null | undefined)[][]): string {
  const lines = [headers.map(escapeCell).join(",")];
  for (const row of rows) {
    lines.push(row.map((cell) => escapeCell(cell ?? "")).join(","));
  }
  // BOM so Excel opens UTF-8 correctly.
  return `﻿${lines.join("\r\n")}`;
}

export function csvResponse(fileName: string, csv: string): Response {
  return new Response(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${fileName}"`,
      "Cache-Control": "no-store",
    },
  });
}
