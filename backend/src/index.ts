import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import authRoutes from './routes/authRoutes';
import snippetRoutes from './routes/snippetRoutes';
import noteRoutes from './routes/noteRoutes';
import knowledgeRoutes from './routes/knowledgeRoutes';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);
app.use('/api/snippets', snippetRoutes);
app.use('/api/notes', noteRoutes);
app.use('/api/knowledge', knowledgeRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Java Learning Web App API is running' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
