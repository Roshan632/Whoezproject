import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { PDFDocument } from 'pdf-lib';

interface PDFSection {
    title: string;
    data: Record<string, string>;
}

export const calculateScore = (sections: PDFSection[]) => {
    let score = 0;

    sections.forEach(section => {
        Object.entries(section.data).forEach(([key, value]) => {
            // Tech Debt
            if (key === 'Tech Debt') {
                if (value.includes('Low')) score += 25;
                else if (value.includes('Moderate')) score += 15;
                else if (value.includes('High')) score += 5;
            }
            // IP Ownership
            if (key === 'IP Ownership') {
                if (value === 'Fully Owned') score += 25;
                else if (value === 'Partially Owned') score += 10;
            }
            // Compliance
            if (key === 'Compliance') {
                if (value === 'Compliant') score += 25;
                else if (value === 'Work in Progress') score += 10;
            }
            // Attribution
            if (key === 'Attribution') {
                if (value.includes('Full')) score += 25;
                else if (value.includes('Partial')) score += 15;
                else if (value.includes('No')) score += 5;
            }
        });
    });

    let level = 'EXTREME RISK';
    let color = [200, 30, 30]; // Red

    if (score >= 90) { level = 'SOVEREIGN'; color = [30, 150, 30]; }
    else if (score >= 70) { level = 'STABLE'; color = [0, 0, 0]; }
    else if (score >= 40) { level = 'HIGH RISK'; color = [200, 30, 30]; }

    return { score, level, color };
};

export const generatePDF = async (templateType: 'audit' | 'hr' | 'work', title: string, sections: PDFSection[], filename: string) => {
    // 1. Create content using jsPDF (easier for tables)
    const doc = new jsPDF();
    const primaryColor = [200, 30, 30];
    const { score, level, color: levelColor } = calculateScore(sections);

    let finalY = 35; // Consistent starting height for all reports

    // Note: Score drawing removed per user request

    sections.forEach((section) => {
        if (finalY > 240) {
            doc.addPage();
            finalY = 35;
        }

        doc.setTextColor(0, 0, 0);
        doc.setFontSize(14); // Slightly larger
        doc.setFont('helvetica', 'bold');
        doc.setDrawColor(primaryColor[0], primaryColor[1], primaryColor[2]);
        doc.setLineWidth(1.5);
        doc.line(15, finalY - 7, 25, finalY - 7); // Moved line higher to avoid overlap
        doc.text(section.title.toUpperCase(), 15, finalY);
        finalY += 8;

        autoTable(doc, {
            startY: finalY,
            body: Object.entries(section.data).map(([k, v]) => [k, v]),
            theme: 'plain',
            styles: { fontSize: 10, cellPadding: 3.5, textColor: [40, 40, 40], font: 'helvetica' },
            columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50, textColor: [0, 0, 0] }, 1: { cellWidth: 'auto' } },
            margin: { left: 15, right: 15, top: 40, bottom: 40 },
        });

        finalY = (doc as any).lastAutoTable.finalY + 15; // Increased spacing between sections
    });

    // 2. Hybrid Layering with pdf-lib
    const pdfBytes = doc.output('arraybuffer');
    const contentPdf = await PDFDocument.load(pdfBytes);

    // Load Template (PDF)
    let templateDoc: PDFDocument | null = null;
    let templatePath = '/audit_template.pdf';
    if (templateType === 'hr') templatePath = '/hr_template.pdf';
    if (templateType === 'work') templatePath = '/work_template.pdf';

    const templateUrl = `${templatePath}?t=${Date.now()}`;

    try {
        const response = await fetch(templateUrl);
        if (!response.ok) throw new Error(`Template not found at ${templateUrl}: ${response.status}`);
        const templateBytes = await response.arrayBuffer();
        templateDoc = await PDFDocument.load(templateBytes);
    } catch (e) {
        console.warn(`Could not load PDF template "${templateUrl}". Falling back to clean design. Error:`, e);
    }

    const finalResultDoc = await PDFDocument.create();
    const contentPages = await finalResultDoc.copyPages(contentPdf, contentPdf.getPageIndices());

    for (let i = 0; i < contentPages.length; i++) {
        const page = finalResultDoc.addPage([595.28, 841.89]); // A4

        // 1. Draw template background
        if (templateDoc) {
            const templateIdx = Math.min(i, templateDoc.getPageCount() - 1);
            const [templatePage] = await finalResultDoc.embedPdf(templateDoc, [templateIdx]);
            page.drawPage(templatePage, {
                x: 0, y: 0, width: page.getWidth(), height: page.getHeight(),
            });
        }

        // 2. Overlay content
        const [contentPage] = await finalResultDoc.embedPdf(contentPdf, [i]);
        page.drawPage(contentPage, {
            x: 0, y: 0, width: page.getWidth(), height: page.getHeight(),
        });
    }

    const mergedPdfBytes = await finalResultDoc.save();

    return {
        save: (name: string) => {
            const blob = new Blob([mergedPdfBytes as any], { type: 'application/pdf' });
            const link = document.createElement('a');
            link.href = URL.createObjectURL(blob);
            link.download = name || filename;
            link.click();
        },
        output: (type: string) => {
            if (type === 'blob') return new Blob([mergedPdfBytes as any], { type: 'application/pdf' });
            return mergedPdfBytes;
        }
    };
};

export const sharePDF = async (doc: any, filename: string, title: string, message: string) => {
    const pdfBlob = doc.output('blob');
    const file = new File([pdfBlob], filename, { type: 'application/pdf' });

    if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
            await navigator.share({
                files: [file],
                title: title,
                text: message,
            });
            return true;
        } catch (error) {
            console.error('Error sharing:', error);
            return false;
        }
    } else {
        // Fallback: Download the file
        doc.save(filename);
        return false;
    }
};
