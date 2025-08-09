const fs = require('fs');
const path = require('path');
const { PDFDocument } = require('pdf-lib');

exports.splitPDF = async (req, res) => {
  try {
    const file = req.file;
    const { from, to } = req.body;

    if (!from || !to) {
      return res.status(400).json({ error: 'Specify page range (from, to)' });
    }

    const pdfBytes = fs.readFileSync(file.path);
    const pdfDoc = await PDFDocument.load(pdfBytes);

    const splitPdf = await PDFDocument.create();
    const totalPages = pdfDoc.getPageCount();
    const start = Math.max(0, parseInt(from) - 1);
    const end = Math.min(parseInt(to), totalPages);

    const pagesToCopy = await splitPdf.copyPages(pdfDoc, Array.from({ length: end - start }, (_, i) => i + start));
    pagesToCopy.forEach((page) => splitPdf.addPage(page));

    const outputPath = path.join('uploads', `split-${Date.now()}.pdf`);
    fs.writeFileSync(outputPath, await splitPdf.save());

    res.download(outputPath, () => {
      fs.unlinkSync(file.path);
      fs.unlinkSync(outputPath);
    });
  } catch (error) {
    console.error('Split error:', error);
    res.status(500).json({ error: 'Failed to split PDF' });
  }
};
