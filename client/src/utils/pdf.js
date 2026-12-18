import { jsPDF } from 'jspdf';

const PURPLE = [46, 15, 51], GOLD = [212, 166, 106], GRAY = [90, 90, 90], GREEN = [23, 96, 59], RED = [192, 57, 43];
const total = (r) => r.midterm + r.sessional + r.final;
export const gradeOf = (p) => (p >= 80 ? 'A' : p >= 70 ? 'B' : p >= 60 ? 'C' : p >= 50 ? 'D' : 'F');
const date = (d) => (d ? new Date(d).toLocaleDateString('en-GB') : '-');

async function loadLogo() {
  try {
    const blob = await (await fetch('/logo.png')).blob();
    const url = await new Promise((ok) => { const r = new FileReader(); r.onload = () => ok(r.result); r.readAsDataURL(blob); });
    const size = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok([i.naturalWidth, i.naturalHeight]); i.onerror = no; i.src = url; });
    return { url, ratio: size[0] / size[1] };
  } catch { return null; }
}

function header(doc, y, title, logo) {
  const w = doc.internal.pageSize.getWidth();
  doc.setFillColor(...PURPLE); doc.rect(10, y, w - 20, 22, 'F');
  doc.setFillColor(...GOLD); doc.rect(10, y + 22, w - 20, 1.2, 'F');
  let x = 15;
  if (logo) { const h = 16; doc.addImage(logo.url, 'PNG', 14, y + 3, h * logo.ratio, h); x = 14 + h * logo.ratio + 4; }
  doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(12);
  doc.text('NCBA&E', x, y + 9);
  doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
  doc.text('National College of Business Administration and Economics', x, y + 14);
  doc.setFont('helvetica', 'bold'); doc.setFontSize(11);
  doc.text(title, w - 15, y + 9, { align: 'right' });
  doc.setTextColor(0, 0, 0);
  return y + 30;
}

function infoRows(doc, rows, x, y, colW) {
  doc.setFontSize(10);
  rows.forEach(([k, v], i) => {
    const cx = x + (i % 2) * colW, cy = y + Math.floor(i / 2) * 9;
    doc.setFont('helvetica', 'bold'); doc.setTextColor(...GRAY); doc.text(k, cx, cy);
    doc.setFont('helvetica', 'normal'); doc.setTextColor(0, 0, 0); doc.text(doc.splitTextToSize(String(v ?? '-'), colW - 34)[0], cx + 32, cy);
  });
  return y + Math.ceil(rows.length / 2) * 9;
}

export async function downloadChallan(fee, { detail, email, semester }) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const logo = await loadLogo();
  const w = doc.internal.pageSize.getWidth(), half = 148;
  const no = `CH-${String(fee._id).slice(-8).toUpperCase()}`;
  const paid = fee.status === 'paid';
  ['Student Copy', 'Bank Copy'].forEach((copy, i) => {
    const y0 = i * half + 6;
    let y = header(doc, y0, `FEE CHALLAN - ${copy}`, logo);
    y = infoRows(doc, [
      ['Challan No', no], ['Issue Date', date(fee.createdAt)],
      ['Student Name', detail?.fullName], ['Due Date', date(fee.dueDate)],
      ['Father Name', detail?.fatherName], ['Semester', semester],
      ['Program', detail?.programSelection], ['Email', email],
    ], 14, y + 2, 92);
    y += 6;
    doc.setDrawColor(150); doc.setFillColor(248, 246, 241);
    doc.rect(14, y, w - 28, 26, 'FD');
    doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(...GRAY); doc.text('Description', 18, y + 8);
    doc.setFont('helvetica', 'normal'); doc.setTextColor(0, 0, 0); doc.setFontSize(11); doc.text(doc.splitTextToSize(fee.title, 110)[0], 18, y + 15);
    doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(...GRAY); doc.text('Amount Payable', w - 18, y + 8, { align: 'right' });
    doc.setFontSize(15); doc.setTextColor(...PURPLE); doc.text(`PKR ${fee.amount.toLocaleString()}`, w - 18, y + 17, { align: 'right' });
    doc.setFontSize(10); doc.setTextColor(...(paid ? GREEN : RED)); doc.text(paid ? 'STATUS: PAID' : 'STATUS: UNPAID', w - 18, y + 23, { align: 'right' });
    y += 36;
    doc.setTextColor(...GRAY); doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5);
    doc.text('Please pay before the due date and keep the stamped copy as proof of payment.', 14, y);
    doc.setDrawColor(0); doc.line(14, y + 20, 74, y + 20); doc.line(w - 74, y + 20, w - 14, y + 20);
    doc.text('Bank Stamp & Signature', 14, y + 25); doc.text('Cashier / Authorized Officer', w - 14, y + 25, { align: 'right' });
  });
  doc.setDrawColor(120); doc.setLineDashPattern([2, 2], 0); doc.line(10, half + 3, w - 10, half + 3);
  doc.save(`${no}.pdf`);
}

export async function downloadResult(rows, { detail, email, semester }) {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const logo = await loadLogo();
  const w = doc.internal.pageSize.getWidth();
  let y = header(doc, 8, 'RESULT CARD', logo);
  y = infoRows(doc, [['Student Name', detail?.fullName], ['Father Name', detail?.fatherName], ['Program', detail?.programSelection], ['Semester', semester], ['Email', email], ['Date', date(new Date())]], 14, y + 2, 92) + 6;

  const cols = [['#', 14, 8], ['Subject', 24, 70], ['Midterm', 100, 20], ['Sessional', 122, 22], ['Final', 146, 16], ['Total', 164, 16], ['Grade', 182, 14]];
  const head = (yy) => {
    doc.setFillColor(...PURPLE); doc.rect(12, yy - 6, w - 24, 9, 'F');
    doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(9.5);
    cols.forEach(([t, x]) => doc.text(t, x, yy));
    doc.setTextColor(0, 0, 0);
  };
  head(y); y += 9;
  rows.forEach((r, i) => {
    if (y > 270) { doc.addPage(); y = 20; head(y); y += 9; }
    const t = total(r), g = gradeOf(t);
    if (i % 2) { doc.setFillColor(247, 244, 248); doc.rect(12, y - 5.5, w - 24, 8, 'F'); }
    doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
    doc.text(String(i + 1), 14, y);
    doc.text(doc.splitTextToSize(r.subject?.name || '-', 72)[0], 24, y);
    doc.text(String(r.midterm), 100, y); doc.text(String(r.sessional), 122, y); doc.text(String(r.final), 146, y);
    doc.setFont('helvetica', 'bold'); doc.text(String(t), 164, y);
    doc.setTextColor(...(g === 'F' ? RED : GREEN)); doc.text(g, 182, y); doc.setTextColor(0, 0, 0);
    y += 8;
  });
  const obtained = rows.reduce((s, r) => s + total(r), 0), max = rows.length * 100, pct = max ? Math.round((obtained / max) * 100) : 0;
  const passed = rows.filter((r) => total(r) >= 50).length;
  if (y > 245) { doc.addPage(); y = 20; }
  y += 4; doc.setDrawColor(...GOLD); doc.setLineWidth(0.6); doc.line(12, y, w - 12, y); y += 9;
  doc.setFont('helvetica', 'bold'); doc.setFontSize(10.5);
  doc.text(`Total Marks: ${obtained} / ${max}`, 14, y); doc.text(`Percentage: ${pct}%`, 80, y); doc.text(`Overall Grade: ${gradeOf(pct)}`, 125, y); doc.text(`Passed: ${passed} / ${rows.length}`, 168, y);
  y += 14; doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.setTextColor(...GRAY);
  doc.text('Grading: A 80+, B 70+, C 60+, D 50+, F below 50. This is a computer-generated result card.', 14, y);
  doc.save(`Result-${(detail?.fullName || 'student').replace(/\s+/g, '-')}-Sem${semester}.pdf`);
}
