import { jsPDF } from 'jspdf';

export function downloadIshaanResume() {
  const doc = new jsPDF({
    orientation: 'p',
    unit: 'pt',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth(); // ~595.28 pt
  const margin = 45;
  const contentWidth = pageWidth - margin * 2;
  let y = 50;

  // Header - Name
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(20, 20, 20);
  doc.text('ISHAAN ANAND', pageWidth / 2, y, { align: 'center' });
  y += 22;

  // Contact Info
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(50, 50, 50);
  doc.text('+91-9540911119  |  ishaananand0316@gmail.com  |  LinkedIn', pageWidth / 2, y, { align: 'center' });
  y += 26;

  // Section Header helper
  const addSectionHeader = (title: string) => {
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(0, 0, 0);
    doc.text(title.toUpperCase(), margin, y);
    y += 4;
    doc.setDrawColor(180, 180, 180);
    doc.setLineWidth(0.75);
    doc.line(margin, y, margin + contentWidth, y);
    y += 16;
  };

  // ABOUT ME
  addSectionHeader('ABOUT ME');
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(40, 40, 40);
  const aboutText =
    'B. Tech CSE (IoT) student with a strong interest in Web Development and C++. Built interactive web applications and developed efficient problem-solving skills through C++ programming. Skilled in frontend technologies, backend fundamentals, data structures, and end-to-end project development.';
  const splitAbout = doc.splitTextToSize(aboutText, contentWidth);
  doc.text(splitAbout, margin, y);
  y += splitAbout.length * 13 + 18;

  // EDUCATION
  addSectionHeader('EDUCATION');
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(20, 20, 20);
  doc.text('Manipal University Jaipur', margin, y);
  doc.text('Jaipur, India', margin + contentWidth, y, { align: 'right' });
  y += 14;

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(60, 60, 60);
  doc.text('B. Tech CSE - (IoT and Intelligent Systems)', margin, y);
  doc.text('2023 to 2027', margin + contentWidth, y, { align: 'right' });
  y += 24;

  // TECHNICAL SKILLS
  addSectionHeader('TECHNICAL SKILLS');

  const skillsList = [
    { label: 'Programming Languages:', val: 'C/C++, Javascript, MySQL' },
    { label: 'Frameworks & Technologies (Web Development)', val: '' },
    { label: '  • Frontend:', val: 'React.js, HTML5, CSS3, Tailwind CSS' },
    { label: '  • Backend:', val: 'Node.js, Express.js' },
    { label: '  • Database:', val: 'MongoDB, MySQL' },
    { label: '  • Tools & APIs:', val: 'REST APIs, WebSockets, Maps API' },
    { label: '  • Version Control:', val: 'Git, GitHub' },
  ];

  skillsList.forEach((item) => {
    doc.setFont('Helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(30, 30, 30);
    doc.text(item.label, margin, y);
    if (item.val) {
      const labelWidth = doc.getTextWidth(item.label) + 6;
      doc.setFont('Helvetica', 'normal');
      doc.setTextColor(50, 50, 50);
      doc.text(item.val, margin + labelWidth, y);
    }
    y += 14;
  });
  y += 14;

  // PROJECTS
  addSectionHeader('PROJECTS');
  doc.setFont('Helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(20, 20, 20);
  doc.text('CYBERFLIX: Multimedia Content Review & Recommendation System', margin, y);
  doc.text('JAN 2025-APRIL 2025', margin + contentWidth, y, { align: 'right' });
  y += 15;

  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(40, 40, 40);

  const projectBullets = [
    'A full-stack multimedia platform designed to solve content overload through personalized recommendations and user-driven reviews.',
    'Implemented a custom match score algorithm to recommend content based on user genre preferences and rating patterns.',
    'Developed features like OTP-based authentication, search, watchlist (MyList), and multi-criteria rating system.',
    'Tools Used: C++, JavaScript, React, Node.js, Express.js, MongoDB',
  ];

  projectBullets.forEach((bullet) => {
    const bulletText = `•  ${bullet}`;
    const lines = doc.splitTextToSize(bulletText, contentWidth - 10);
    doc.text(lines, margin + 5, y);
    y += lines.length * 13 + 3;
  });
  y += 18;

  // CERTIFICATIONS
  addSectionHeader('CERTIFICATIONS');
  doc.setFont('Helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(40, 40, 40);

  const certs = [
    '•  C Programming – University of California (Coursera)',
    '•  C++ Programming Part A – University of California (Coursera)',
    '•  C++ Programming Part B – University of California (Coursera)',
  ];

  certs.forEach((cert) => {
    doc.text(cert, margin + 5, y);
    y += 15;
  });

  doc.save('Ishaan_Anand_Resume.pdf');
}
