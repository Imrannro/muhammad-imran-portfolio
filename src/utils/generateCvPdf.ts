import {
  personalInfo,
  technologyGroups,
  experienceData,
  selectedProjects,
  educationData,
  certificationsData,
} from '../data/portfolioData';

export const downloadOfficialCvPdf = async (
  filename = 'Muhammad_Imran_CV.pdf'
): Promise<void> => {
  const { jsPDF } = await import('jspdf');

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'letter',
  });

  const pageWidth = 215.9;
  const pageHeight = 279.4;
  const margin = 15;
  const contentWidth = pageWidth - margin * 2;
  let y = 16;

  const checkPageBreak = (neededHeight: number): void => {
    if (y + neededHeight > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }
  };

  const drawSectionHeader = (title: string, topPadding = 4.5): void => {
    y += topPadding;
    checkPageBreak(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(20, 21, 19);
    doc.text(title, margin, y);
    y += 1.8;
    doc.setDrawColor(210, 210, 202);
    doc.setLineWidth(0.35);
    doc.line(margin, y, margin + contentWidth, y);
    y += 4.2;
  };

  const addWrappedText = (
    text: string,
    fontSize = 9,
    fontStyle: 'normal' | 'bold' | 'italic' = 'normal',
    color: [number, number, number] = [55, 58, 53],
    lineSpacing = 4.1
  ): void => {
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(color[0], color[1], color[2]);
    const lines = doc.splitTextToSize(text, contentWidth);
    for (const line of lines) {
      checkPageBreak(lineSpacing + 0.5);
      doc.text(line, margin, y);
      y += lineSpacing;
    }
  };

  const addBullet = (text: string, fontSize = 8.8, indent = 4, lineSpacing = 3.9): void => {
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(fontSize);
    doc.setTextColor(55, 58, 53);

    const lines = doc.splitTextToSize(text, contentWidth - indent);
    checkPageBreak(lines.length * lineSpacing + 0.8);
    doc.text('•', margin + 0.8, y);

    for (const line of lines) {
      checkPageBreak(lineSpacing + 0.5);
      doc.text(line, margin + indent, y);
      y += lineSpacing;
    }
  };

  // Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(20, 21, 19);
  doc.text(personalInfo.name.toUpperCase(), margin, y);
  y += 5.5;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(22, 78, 59);
  doc.text(personalInfo.roleTitle, margin, y);
  y += 4.8;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(74, 77, 72);
  doc.text(
    `${personalInfo.location} (${personalInfo.workMode})  |  ${personalInfo.phone}  |  ${personalInfo.email}`,
    margin,
    y
  );
  y += 4.2;
  doc.text(
    `${personalInfo.githubHandle}  |  ${personalInfo.linkedinHandle}  |  ${personalInfo.portfolioDisplay}`,
    margin,
    y
  );
  y += 2;

  // 1. Summary
  drawSectionHeader('SUMMARY', 4);
  addWrappedText(
    `${personalInfo.roleTitle} with a B.S. in Software Engineering from NUML. ${personalInfo.intro}`
  );

  // 2. Technologies
  drawSectionHeader('TECHNOLOGIES', 4);
  technologyGroups.forEach((group) => {
    addBullet(`${group.label}: ${group.items.join(', ')}`);
  });

  // 3. Experience
  drawSectionHeader('EXPERIENCE', 4);
  experienceData.forEach((exp) => {
    checkPageBreak(14);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 21, 19);
    doc.text(exp.role, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(74, 77, 72);
    doc.text(exp.period, margin + contentWidth, y, { align: 'right' });
    y += 4;

    doc.setFont('helvetica', 'italic');
    doc.text(`${exp.organization} — ${exp.location}`, margin, y);
    y += 4;

    exp.points.forEach((pt) => addBullet(pt));
    y += 2;
  });

  // 4. Selected Projects
  drawSectionHeader('SELECTED WORK', 3.5);
  selectedProjects.forEach((proj) => {
    checkPageBreak(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 21, 19);
    doc.text(proj.title, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(74, 77, 72);
    doc.text(proj.category, margin + contentWidth, y, { align: 'right' });
    y += 4;

    doc.setFont('helvetica', 'italic');
    doc.text(`Stack: ${proj.stack.join(', ')}`, margin, y);
    y += 4;

    addBullet(proj.summary);
    if (proj.liveUrl) {
      addBullet(`Live: ${proj.liveUrl}`);
    }
    y += 2;
  });

  // 5. Education
  drawSectionHeader('EDUCATION', 3.5);
  educationData.forEach((edu) => {
    checkPageBreak(12);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(20, 21, 19);
    doc.text(edu.degree, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(74, 77, 72);
    doc.text(edu.period, margin + contentWidth, y, { align: 'right' });
    y += 4;

    doc.text(
      edu.standing ? `${edu.institution} (${edu.standing})` : edu.institution,
      margin,
      y
    );
    y += 4.5;
  });

  // 6. Certifications
  drawSectionHeader('CERTIFICATIONS', 3);
  certificationsData.forEach((cert) => {
    addBullet(
      `${cert.title} — ${cert.issuer} (${cert.issueDate} | ID: ${cert.credentialId})`
    );
  });

  doc.save(filename);
};
