import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export const generateRevenueReport = (data) => {
  const doc = new jsPDF();
  const dateStr = new Date().toLocaleDateString();

  // 1. Header & Title
  doc.setFontSize(20);
  doc.setTextColor(15, 23, 42); // Slate-900
  doc.text("Financial Revenue Report", 14, 22);
  
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated on: ${dateStr}`, 14, 30);
  doc.text(`Period: ${data.period.start} to ${data.period.end}`, 14, 35);

  // 2. Overview Stats Boxes (Summary)
  autoTable(doc, {
    startY: 45,
    head: [['Metric', 'Value']],
    body: [
      ['Total GMV', `PHP ${data.revenue.totalGMV.toLocaleString()}`],
      ['Platform Revenue', `PHP ${data.revenue.totalRevenue.toLocaleString()}`],
      ['Total Bookings', data.revenue.totalBookings.toString()],
      ['Therapist Earnings', `PHP ${data.revenue.therapistEarnings.toLocaleString()}`],
      ['Total Cash Inflow', `PHP ${data.cashFlow.totalCashIn.toLocaleString()}`],
    ],
    theme: 'striped',
    headStyles: { fillStyle: [79, 70, 229] }, // Indigo-600
  });

  // 3. Footer
  const pageCount = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i);
    doc.setFontSize(8);
    doc.text(
      `Confidential - Page ${i} of ${pageCount}`,
      doc.internal.pageSize.getWidth() / 2,
      doc.internal.pageSize.getHeight() - 10,
      { align: 'center' }
    );
  }

  // 4. Save/Download
  doc.save(`Revenue_Report_${data.period.start}_to_${data.period.end}.pdf`);
};