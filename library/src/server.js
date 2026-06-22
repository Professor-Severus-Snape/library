import app from './app.js';
import config from './config/index.js';

const { PORT } = config;
const PUBLIC_PORT = process.env.PUBLIC_PORT || PORT;

const startServer = () => {
  try {
    app.listen(PORT, () => {
      console.log(`The server is running on http://localhost:${PUBLIC_PORT}`);
    });
  } catch (error) {
    console.error(error);
  }
};

export default startServer;
