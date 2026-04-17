import express, { Request, Response, NextFunction } from 'express';
import jobsRouter from './routes/jobs';

const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// API Routes
app.use('/api/jobs', jobsRouter);

// Basic health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({ status: 'OK' });
});

// Global 404 handler for unknown routes
app.use((req: Request, res: Response) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Global error handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Unhandled Exception:', err);
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON payload' });
  }
  res.status(500).json({ error: 'Internal Server Error' });
});

export default app;
