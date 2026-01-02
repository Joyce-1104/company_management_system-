const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const compression = require('compression');
const dotenv = require('dotenv');

const authRoutes = require('./routes/authRoutes');
const companyRoutes = require('./routes/companyRoutes');

dotenv.config();

const app = express();

// ✅ CORS (ONLY ONE - KEEP THIS)
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

app.use(helmet());
app.use(compression());
app.use(express.json({ limit: '5mb' }));
app.use(express.urlencoded({ extended: true }));

// Test Route
app.get('/', (req, res) =>
  res.json({ success: true, message: 'Bluestock backend running' })
);

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/company', companyRoutes);

const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);

module.exports = app;
