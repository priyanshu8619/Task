const express = require('express');

const requestRouter = express.Router();

module.exports = (requestController) => {
  requestRouter.post('/send', requestController.sendRequest);
  requestRouter.get('/history', requestController.getHistory);
  requestRouter.get('/history/:id', requestController.getHistoryById);
  return requestRouter;
};
