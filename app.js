const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const pdfRoutes = require('./routes/pdfRoutes');

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const limiter = rateLimit({
  windowMs: 1 * 60 * 1000,
  max: 60,
});
app.use(limiter);

app.use('/api/pdf', pdfRoutes);

app.get('/', (req, res) => {
  res.send('LazyPDF API is running');
});

module.exports = app;