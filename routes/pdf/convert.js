const express = require('express');
const upload = require('../../middlewares/upload');
const { pdfToWord, wordToPDF } = require('../../controllers/convertController');

const router = express.Router();

// Route: PDF → Word
router.post('/convert/pdf-to-word', upload.single('file'), pdfToWord);

// Route: Word → PDF
router.post('/convert/word-to-pdf', upload.single('file'), wordToPDF);

module.exports = router;
