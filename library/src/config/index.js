try {
  process.loadEnvFile();
} catch {}

export default {
  DB: process.env.DB || 'mongodb://root:example@mongo:27017/',
  PORT: process.env.PORT || 3000,
  MICROSERVICE_URL: process.env.MICROSERVICE_URL || 'http://localhost:4000',
};
