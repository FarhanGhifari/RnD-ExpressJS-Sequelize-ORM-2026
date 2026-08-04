require("dotenv").config();

const config = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: process.env.PORT || 3000,
  database: {
    host: process.env.DB_HOST || "127.0.0.1",
    username: process.env.DB_USERNAME || "postgres",
    password: process.env.DB_PASSWORD || "",
    dbname: process.env.DB_NAME || "rnd_sequelize",
    port: process.env.DB_PORT || 5432,
    dialect: process.env.DB_DIALECT || "postgres",
  },
};

module.exports = config;
