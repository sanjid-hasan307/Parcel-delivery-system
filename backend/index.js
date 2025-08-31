require('dotenv').config();
const express = require('express');
const dbConnect = require('./dbConnect');

const app = express();
const port = process.env.PORT || 8080;

const userRoutes = require('./routes/userRoutes');
const adminRoutes = require('./routes/adminRoutes');
const parcelRoutes = require('./routes/parcelRoutes'); 


dbConnect();

app.use(express.json());
app.use('/uploads', express.static('uploads'));

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use('/api/users', userRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/parcel-requests', parcelRoutes); 

const supportRoutes = require('./routes/supportRoutes');
const transactionRoutes = require('./routes/transactionRoutes');
const reviewRoutes = require('./routes/reviewRoutes');
const rewardRoutes = require('./routes/rewardRoutes');

app.use('/api/support', supportRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/reviews', reviewRoutes);
app.use('/api/rewards', rewardRoutes);

app.use((err, req, res, next) => {
  
  res.status(500).send('Something broke!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

