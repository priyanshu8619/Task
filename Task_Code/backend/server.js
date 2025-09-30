require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { MikroORM } = require('@mikro-orm/core');
const mikroConfig = require('./mikro-orm.config');
const { RequestHistory } = require('./schema/RequestHistory');
const RequestService = require('./service/requestService');
const RequestController = require('./controller/requestController');
const createRequestRouter = require('./router/requestRouter');

const app = express();
app.use(cors());
app.use(express.json());

(async () => {
  const orm = await MikroORM.init(mikroConfig);
  const em = orm.em.fork();

  const requestService = new RequestService(em);
  const requestController = new RequestController(requestService);

  app.use('/api/request', createRequestRouter(requestController));

  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
})();
