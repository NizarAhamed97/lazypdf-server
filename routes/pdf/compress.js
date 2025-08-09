const express = require('express');
const multer = require('multer');
const fs = require('fs-extra');
const { v4: uuidv4 } = require('uuid');
const { exec } = require('child_process');
const path = require('path');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/compress', upload.single('pdf'), async (req, res) => {
    try {
        if (!req.file) return res.status(400).send('No file uploaded');

        const inputPath = req.file.path;
        const outputFilename = `${uuidv4()}.pdf`;
        const outputPath = path.join('uploads', outputFilename);

        const cmd = `gs -sDEVICE=pdfwrite -dCompatibilityLevel=1.4 -dPDFSETTINGS=/ebook -dAutoRotatePages=/None -dNOPAUSE -dQUIET -dBATCH -sOutputFile=${outputPath} ${inputPath}`;

        exec(cmd, async (err) => {
            if (err) {
                console.error('Compression error:', err);
                return res.status(500).send('Compression failed');
            }

            const fileBuffer = await fs.readFile(outputPath);
            res.set({
                'Content-Type': 'application/pdf',
                'Content-Disposition': 'attachment; filename=compressed.pdf',
            });
            res.send(fileBuffer);

            // Cleanup
            await fs.remove(inputPath);
            await fs.remove(outputPath);
        });
    } catch (err) {
        console.error(err);
        res.status(500).send('Server error');
    }
});

module.exports = router;
