const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profiles');
const communityRoutes = require('./routes/community');
const eventRoutes = require('./routes/events');
const messageRoutes = require('./routes/messages');
const ideaRoutes = require('./routes/ideas');
const productRoutes = require('./routes/products');
const connectionRoutes = require('./routes/connections');
const investmentRoutes = require('./routes/investments');
const notificationRoutes = require('./routes/notifications');
const adminRoutes = require('./routes/admin');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes);
app.use('/api/community', communityRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/ideas', ideaRoutes);
app.use('/api/products', productRoutes);
app.use('/api/connections', connectionRoutes);
app.use('/api/investments', investmentRoutes);
app.use('/api/notifications', notificationRoutes);
app.use('/api/admin', adminRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;
