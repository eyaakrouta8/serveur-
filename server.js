const express = require('express');

const app = express();
app.use(express.json());

// Import routes
const stagesRoutes = require('./routes/stages');
const entreprisesRoutes = require('./routes/entreprises');
const etudiantsRoutes = require('./routes/etudiants');
const authRoutes = require('./routes/auth');

// Use routes
app.use('/stages', stagesRoutes);
app.use('/entreprises', entreprisesRoutes);
app.use('/etudiants', etudiantsRoutes);
app.use('/api/auth', authRoutes);

// Test route
app.get('/', (req, res) => res.send("Backend Gestion-Stages"));

// START SERVER 🔥
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
