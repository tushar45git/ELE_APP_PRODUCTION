// appbkp.js
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const connectDatabase = require('./config/database');

const app = express();

// Middleware
app.use(bodyParser.json({ limit: '10mb' }));
app.use(bodyParser.urlencoded({ limit: '10mb', extended: true }));
require('dotenv').config({ path: './config/config.env' });

connectDatabase(); // DB connection

app.use(express.json());
app.use(cors({
    origin: '*',
    credentials: true
}));
app.use(morgan('dev'));

// Routes
const electionRoutes = require('./routes/electionRoute');
app.use('/election', electionRoutes);

module.exports = app;  // ✅ Export app only

