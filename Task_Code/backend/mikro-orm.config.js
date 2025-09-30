require('dotenv').config();
const { RequestHistory } = require('./schema/RequestHistory');
const { MongoDriver } = require('@mikro-orm/mongodb');

module.exports = {
  entities: [RequestHistory],
  dbName: 'rest_client_app',
  driver: MongoDriver,
  clientUrl: process.env.MONGO_URI,
  debug: true,
};
