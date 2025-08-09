const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

// Convert Word to PDF
const wordToPDF = (req, res) => {
    const file = req.file;

    if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    const inputPath = path.resolve(file.path);
    const outputDir = path.dirname(inputPath);

    exec(`soffice --headless --convert-to pdf "${inputPath}" --outdir "${outputDir}"`, (err, stdout, stderr) => {
        if (err) {
            return res.status(500).json({ error: 'Conversion failed', details: stderr });
        }

        const outputFilename = file.originalname.replace(path.extname(file.originalname), '.pdf');
        const outputPath = path.join(outputDir, outputFilename);

        res.download(outputPath, (downloadErr) => {
            fs.unlinkSync(inputPath);
            if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
            if (downloadErr) console.error('Download error:', downloadErr);
        });
    });
};

// Convert PDF to Word
const pdfToWord = (req, res) => {
    const file = req.file;

    if (!file) {
        return res.status(400).json({ error: 'No file uploaded' });
    }

    const inputPath = path.resolve(file.path);
    const outputDir = path.dirname(inputPath);

    exec(`soffice --headless --convert-to docx "${inputPath}" --outdir "${outputDir}"`, (err, stdout, stderr) => {
        if (err) {
            return res.status(500).json({ error: 'Conversion failed', details: stderr });
        }

        const outputFilename = file.originalname.replace(path.extname(file.originalname), '.docx');
        const outputPath = path.join(outputDir, outputFilename);
        if (!fs.existsSync(outputPath)) {
            console.error('File not found after conversion:', outputPath);
            return res.status(500).json({ error: 'Converted file missing' });
        }

        res.download(outputPath, (downloadErr) => {
            fs.unlinkSync(inputPath);
            if (fs.existsSync(outputPath)) fs.unlinkSync(outputPath);
            if (downloadErr) console.error('Download error:', downloadErr);
        });
    });
};

module.exports = { wordToPDF, pdfToWord };
