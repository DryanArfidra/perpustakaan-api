import dotenv from 'dotenv';
import { App } from './app';

dotenv.config();

const PORT = process.env.PORT || 3000;

const app = new App().getApp();

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`API Documentation:`);
  console.log(`  Health Check: http://localhost:${PORT}/api/health`);
  console.log(`  Books API: http://localhost:${PORT}/api/books`);
  console.log(`  Members API: http://localhost:${PORT}/api/members`);
});