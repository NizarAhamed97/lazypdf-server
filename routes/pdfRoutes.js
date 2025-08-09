const express = require('express');
const upload = require('../middlewares/upload');
const { mergePDFs } = require('../controllers/mergeController');
const { splitPDF } = require('../controllers/splitController');
const compressRoute = require('./pdf/compress');
const rotateRoute = require('./pdf/rotate');
const { pdfToWord, wordToPdf } = require('../controllers/convertController');


const router = express.Router();

router.use('/', compressRoute);
router.use('/', rotateRoute);
router.post('/convert/pdf-to-word', upload.single('file'), pdfToWord);
router.post('/convert/word-to-pdf', upload.single('file'), wordToPdf);
router.post('/merge', upload.array('pdfs', 10), mergePDFs);
router.post('/split', upload.single('pdf'), splitPDF);



module.exports = router;