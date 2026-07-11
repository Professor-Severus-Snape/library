import app from './app.js';
import config from './config/index.js';
import { connectMongoDB, initializeMongoDB } from './mongoDB/index.js';

const { PORT } = config;
const PUBLIC_PORT = process.env.PUBLIC_PORT || PORT;

const startServer = async() => {
  try {
    await connectMongoDB(); // подключение к БД
    await initializeMongoDB(); // инициализация БД мóковыми данными, если она была пустой

    app.listen(PORT, () => {
      console.log(`The server is running on http://localhost:${PUBLIC_PORT}.`);
    });
  } catch (error) {
    console.error('Start failed.');
    console.error(error);
    process.exit(1);
  }
};

export default startServer;
