import app from './app';
import { connectDatabase, env } from '@/config';

const startServer = async () => {
  await connectDatabase();
  app.listen(env.PORT, () => {
    console.log(`Server is running in ${env.NODE_ENV} mode on port ${env.PORT}`);
  });
};

startServer();
