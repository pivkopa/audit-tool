import express from 'express';
import mongoose from 'mongoose';
import 'dotenv/config';
import taskRoutes from './routes/taskRoutes.js';

const app = express();

app.use('/api/tasks', taskRoutes);
const PORT = process.env.PORT || 3000;

async function connectToDatabase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/task-practice');
    console.log("✅ SUCCESS: Connected to MongoDB!");
  } catch (error) {
    console.error("❌ ERROR:", error);
    process.exit(1);
  }
}

connectToDatabase();

app.get('/', (req, res) => {
  res.send('<h1>Task Manager API is using ES Modules!</h1>');
});

app.listen(PORT, () => {
  console.log(`🚀 Server is running on http://localhost:${PORT}`);
});
