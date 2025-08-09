const express = require('express');
const upload = require('../middlewares/upload');
const { mergePDFs } = require('../controllers/mergeController');
const { splitPDF } = require('../controllers/splitController');
const compressRoute = require('./pdf/compress');
const rotateRoute = require('./pdf/rotate');
const convertRoute = require('./pdf/convert');


const router = express.Router();

router.use('/', compressRoute);
router.use('/', rotateRoute);
router.use('/', convertRoute);
router.post('/merge', upload.array('pdfs', 10), mergePDFs);
router.post('/split', upload.single('pdf'), splitPDF);



module.exports = router;