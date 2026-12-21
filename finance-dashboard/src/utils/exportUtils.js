const CSV_HEADERS = [
  "Date",
  "Amount",
  "Category",
  "Type",
  "Note",
  "Payment Method",
];

function escapeCsvValue(value) {
  const text = value == null ? "" : String(value);
  const escaped = text.replace(/"/g, '""');

  return /[",\r\n]/.test(text) ? `"${escaped}"` : escaped;
}

/**
 * Convert transactions into RFC 4180-style CSV rows.
 * Values containing commas, quotes, or line breaks are safely quoted.
 */
export function buildTransactionsCsv(records) {
  const rows = records.map((item) => [
    item.date,
    item.amount,
    item.category,
    item.type,
    item.note,
    item.paymentMethod,
  ]);

  return [CSV_HEADERS, ...rows]
    .map((row) => row.map(escapeCsvValue).join(","))
    .join("\r\n");
}

/**
 * Trigger a browser download and release the temporary object URL.
 */
export function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const objectUrl = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = objectUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();

  window.setTimeout(() => URL.revokeObjectURL(objectUrl), 0);
}
