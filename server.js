require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const todoRoutes = require('./routes/todoRoutes');

const app = express();
const PORT = 5001;

mongoose.connect(process.env.MONGODB_URL).then(() => console.log('Connected to MongoDB'))
	.catch((err) => console.error('MongoDB connection error:', err));

app.use(cors());
app.use(express.json())
app.use('/api/todos', todoRoutes);
app.listen(PORT, () => console.log(`server running on http://localhost:${PORT}`));