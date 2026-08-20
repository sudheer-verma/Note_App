const express = require('express');
const cors = require('cors');
const app = express();
require('dotenv').config();

const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const db = require('./db');
const noteRoutes = require('./routers/noteRouter');

app.use('/notes', noteRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});