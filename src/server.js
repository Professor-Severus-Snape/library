import app from './app.js';
import config from './config/index.js';

const startServer = async() => {
  try {
    app.listen(config.PORT, () =>
      console.log(
        `The server is running on http://localhost:${config.PORT}/api`,
      ),
    );
  } catch (error) {
    console.error(error);
  }
};

export default startServer;
