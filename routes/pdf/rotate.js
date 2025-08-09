const express = require('express');
const multer = require('multer');
const fs = require('fs-extra');
const { v4: uuidv4 } = require('uuid');
const { PDFDocument, degrees } = require('pdf-lib');
const path = require('path');

const router = express.Router();
const upload = multer({ dest: 'uploads/' });

router.post('/rotate', upload.single('pdf'), async (req, res) => {
    try {
        const { angle, pages } = req.body;
        const rotateAngle = parseInt(angle);

        if (!req.file || !rotateAngle || ![90, 180, 270].includes(rotateAngle)) {
            return res.status(400).send('Missing or invalid data');
        }

        const filePath = req.file.path;
        const fileBuffer = await fs.readFile(filePath);

        const pdfDoc = await PDFDocument.load(fileBuffer);
        const allPages = pdfDoc.getPages();

        let targetPages = [];

        if (pages) {
            // Parse string like "1,2,4"
            targetPages = pages
                .split(',')
                .map(p => parseInt(p.trim()) - 1)
                .filter(p => p >= 0 && p < allPages.length);
        } else {
            // Rotate all pages
            targetPages = allPages.map((_, i) => i);
        }

        targetPages.forEach(i => {
            const page = allPages[i];
            const current = page.getRotation().angle;
            page.setRotation(degrees(current + rotateAngle));
        });

        const rotatedBuffer = await pdfDoc.save();

        res.set({
            'Content-Type': 'application/pdf',
            'Content-Disposition': 'attachment; filename=rotated.pdf',
        });
        res.send(rotatedBuffer);

        // Clean up
        await fs.remove(filePath);
    } catch (err) {
        console.error('Rotation error:', err);
        res.status(500).send('Rotate failed');
    }
});

module.exports = router;
