// server/services/pdfService.js - PDFKit Sederhana
import PDFDocument from 'pdfkit';

function parseMarkdownToText(markdown) {
  if (!markdown) return '';
  
  let text = markdown;
  text = text.replace(/\*\*(.*?)\*\*/g, '$1');
  text = text.replace(/\*(.*?)\*/g, '$1');
  text = text.replace(/^#{1,6}\s+/gm, '');
  text = text.replace(/^-\s+(.*)$/gm, '• $1');
  text = text.replace(/\n{3,}/g, '\n\n');
  
  return text;
}

async function generatePDFBuffer(content, keyword, articles = []) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margins: {
        top: 85,
        bottom: 70,
        left: 100,
        right: 70
      }
    });

    const chunks = [];
    let pageNum = 1;
    
    doc.on('data', chunks.push.bind(chunks));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    // Cover
    doc.fontSize(24).font('Helvetica-Bold').text('DRAFT SKRIPSI', { align: 'center' });
    doc.moveDown(2);
    doc.fontSize(16).text(keyword, { align: 'center', underline: true });
    doc.moveDown(3);
    doc.fontSize(12).font('Helvetica').text('Draft ini dihasilkan oleh SkripsiAssist', { align: 'center' });
    doc.text('AI-Powered Research Assistant', { align: 'center' });
    doc.moveDown(1);
    doc.text(`Tanggal: ${new Date().toLocaleDateString('id-ID')}`, { align: 'center' });
    doc.moveDown(2);
    doc.fontSize(10).text('*Draft ini bersifat sementara dan perlu dikembangkan lebih lanjut*', { align: 'center', italic: true });
    
    // Nomor halaman cover
    doc.fontSize(10).font('Helvetica').text('1', doc.page.width - 50, doc.page.height - 30, { align: 'right' });
    
    // ========== BAB 1 ==========
    doc.addPage();
    pageNum++;
    
    doc.fontSize(16).font('Helvetica-Bold').text('BAB I', { align: 'center' });
    doc.moveDown(0.5);
    doc.text('PENDAHULUAN', { align: 'center' });
    doc.moveDown(2);
    doc.fontSize(12).font('Helvetica');
    
    const bab1Text = parseMarkdownToText(content.bab1 || '');
    const bab1Lines = bab1Text.split('\n');
    for (const line of bab1Lines) {
      if (line.trim()) {
        doc.text(line, { align: 'justify' });
        doc.moveDown(0.3);
      } else {
        doc.moveDown(0.5);
      }
    }
    
    doc.fontSize(10).font('Helvetica').text(String(pageNum), doc.page.width - 50, doc.page.height - 30, { align: 'right' });
    
    // ========== BAB 2 ==========
    doc.addPage();
    pageNum++;
    
    doc.fontSize(16).font('Helvetica-Bold').text('BAB II', { align: 'center' });
    doc.moveDown(0.5);
    doc.text('TINJAUAN PUSTAKA', { align: 'center' });
    doc.moveDown(2);
    doc.fontSize(12).font('Helvetica');
    
    const bab2Text = parseMarkdownToText(content.bab2 || '');
    const bab2Lines = bab2Text.split('\n');
    for (const line of bab2Lines) {
      if (line.trim()) {
        doc.text(line, { align: 'justify' });
        doc.moveDown(0.3);
      } else {
        doc.moveDown(0.5);
      }
    }
    
    doc.fontSize(10).font('Helvetica').text(String(pageNum), doc.page.width - 50, doc.page.height - 30, { align: 'right' });
    
    // ========== BAB 3 ==========
    doc.addPage();
    pageNum++;
    
    doc.fontSize(16).font('Helvetica-Bold').text('BAB III', { align: 'center' });
    doc.moveDown(0.5);
    doc.text('METODE PENELITIAN', { align: 'center' });
    doc.moveDown(2);
    doc.fontSize(12).font('Helvetica');
    
    const bab3Text = parseMarkdownToText(content.bab3 || '');
    const bab3Lines = bab3Text.split('\n');
    for (const line of bab3Lines) {
      if (line.trim()) {
        doc.text(line, { align: 'justify' });
        doc.moveDown(0.3);
      } else {
        doc.moveDown(0.5);
      }
    }
    
    doc.fontSize(10).font('Helvetica').text(String(pageNum), doc.page.width - 50, doc.page.height - 30, { align: 'right' });
    
    // ========== DAFTAR PUSTAKA ==========
    if (articles && articles.length > 0) {
      doc.addPage();
      pageNum++;
      
      doc.fontSize(16).font('Helvetica-Bold').text('DAFTAR PUSTAKA', { align: 'center' });
      doc.moveDown(2);
      doc.fontSize(10).font('Helvetica');
      
      for (let i = 0; i < articles.length; i++) {
        const article = articles[i];
        const authors = article.authors || 'Penulis tidak diketahui';
        const year = article.year || 'n.d.';
        const title = article.title || 'Judul tidak tersedia';
        const journal = article.journal || 'Jurnal tidak diketahui';
        
        let citation = `${i + 1}. ${authors} (${year}). ${title}. ${journal}.`;
        citation = citation.replace('Unknown authors', 'Penulis tidak diketahui');
        citation = citation.replace('Unknown journal', 'Jurnal tidak diketahui');
        citation = citation.replace('No title', 'Judul tidak tersedia');
        
        doc.text(citation, { align: 'justify' });
        doc.moveDown(0.5);
      }
      
      doc.fontSize(10).font('Helvetica').text(String(pageNum), doc.page.width - 50, doc.page.height - 30, { align: 'right' });
    }
    
    doc.end();
  });
}

export { generatePDFBuffer };