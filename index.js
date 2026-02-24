require('dotenv').config();
const express = require("express");
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/authRoutes');

app.use('/auth', authRoutes);

const userRoutes = require('./routes/userRoutes');

app.use('/users', userRoutes);

const ticketRoutes = require('./routes/ticketRoutes');

app.use('/tickets', ticketRoutes);

const commentRoutes = require('./routes/commentRoutes');
app.use('/', commentRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server started running`);
});