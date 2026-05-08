import { jsPDF } from "jspdf";

export function exportIncidentReport(incidents = []) {
  const doc = new jsPDF();

  doc.setFontSize(16);
  doc.text("SOC INCIDENT REPORT", 10, 10);

  let y = 20;

  incidents.forEach((incident, index) => {
    doc.setFontSize(12);
    doc.text(`Incident ${index + 1}`, 10, y);
    y += 8;

    doc.setFontSize(10);
    doc.text(`IP: ${incident.ip}`, 10, y);
    y += 6;

    doc.text(`Risk: ${incident.avgRisk ?? 0}`, 10, y);
    y += 6;

    doc.text(`Blocked: ${incident.blocked ? "YES" : "NO"}`, 10, y);
    y += 10;

    (incident.chain || []).forEach((e, i) => {
      doc.text(`${i + 1}. ${e.type} - ${e.time}`, 12, y);
      y += 5;

      if (y > 270) {
        doc.addPage();
        y = 20;
      }
    });

    y += 10;
  });

  doc.save("soc-report.pdf");
}