const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const authroutes = require('./routes/authroutes');
const connectDB = require('./config/db');
const kitroutes = require('./routes/kitroutes');
const orderroutes = require('./routes/orderroutes');
const dashboardroutes = require('./routes/dashboardroutes');
const userroutes = require('./routes/userroutes');      

dotenv.config();
connectDB();

const app = express();

app.use(express.json());
app.use(cors());
app.use('/api/auth', authroutes);
app.use('/api/kits', kitroutes);
app.use('/api/orders', orderroutes);
app.use('/api/dashboard', dashboardroutes);
app.use('/api/users', userroutes);

app.get('/', (req, res) => {
res.send('Synergy API is running...');
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
console.log('Server running on port ' + PORT);
});