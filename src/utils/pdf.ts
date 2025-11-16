import jsPDF from "jspdf";
import { Recommendation } from "./analyzer";

export function exportPdfReport(name: string, email: string, url: string, recommendations: Recommendation[]) {
  const doc = new jsPDF({ unit: "pt", format: "a4" });

  const margin = 40;
  let y = margin;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Hearth Beacon Marketing — Website Analysis", margin, y);
  y += 24;

  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text(`Requested by: ${name} <${email}>`, margin, y);
  y += 18;
  doc.text(`URL: ${url}`, margin, y);
  y += 24;

  recommendations.forEach((r, idx) => {
    if (y > 760) {
      doc.addPage();
      y = margin;
    }
    doc.setFont("helvetica", "bold");
    doc.text(`${idx + 1}. [${r.category}] ${r.title}`, margin, y);
    y += 16;

    doc.setFont("helvetica", "normal");
    const descLines = doc.splitTextToSize(`${r.description}  (Severity: ${r.severity} · Difficulty: ${r.difficulty})`, 515);
    doc.text(descLines, margin, y);
    y += descLines.length * 14 + 4;

    if (r.before || r.after) {
      if (r.before) {
        const beforeLines = doc.splitTextToSize(`Before: ${r.before}`, 515);
        doc.text(beforeLines, margin, y);
        y += beforeLines.length * 14;
      }
      if (r.after) {
        const afterLines = doc.splitTextToSize(`After: ${r.after}`, 515);
        doc.text(afterLines, margin, y);
        y += afterLines.length * 14;
      }
    }

    y += 8;
  });

  doc.save("hearth-beacon-analysis.pdf");
}
