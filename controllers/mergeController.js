const fs = require('fs');
const { PDFDocument } = require('pdf-lib');
const path = require('path');

exports.mergePDFs = async (req, res) => {
  try {
    const files = req.files;

    const mergedPdf = await PDFDocument.create();

    for (const file of files) {
      const pdfBytes = fs.readFileSync(file.path);
      const pdf = await PDFDocument.load(pdfBytes);
      const copiedPages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
      copiedPages.forEach((page) => mergedPdf.addPage(page));
    }

    const mergedBytes = await mergedPdf.save();
    const outputPath = path.join('uploads', `merged-${Date.now()}.pdf`);
    fs.writeFileSync(outputPath, mergedBytes);

    res.download(outputPath, () => {
      files.forEach(file => fs.unlinkSync(file.path));
      fs.unlinkSync(outputPath);
    });
  } catch (error) {
    console.error('Merge error:', error);
    res.status(500).json({ error: 'Failed to merge PDFs' });
  }
};