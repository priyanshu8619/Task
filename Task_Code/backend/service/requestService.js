const axios = require('axios');
const { ObjectId } = require('@mikro-orm/mongodb');

class RequestService {
  constructor(em) {
    this.em = em;
  }

  async sendRequest(data) {
    const { method, url, body, headers } = data;
    try {
      const response = await axios({
        method,
        url,
        headers,
        data: body,
      });

      // Save request history
      const requestHistory = this.em.create('RequestHistory', {
        method,
        url,
        body,
        headers,
        status: response.status,
      });
      await this.em.persistAndFlush(requestHistory);

      return { data: response.data, status: response.status };
    } catch (error) {
      return {
        data: error.response?.data || error.message,
        status: error.response?.status || 500,
      };
    }
  }

  async getHistory(page = 1, limit = 10) {
    const skip = (page - 1) * limit;
    return await this.em.find('RequestHistory', {}, { limit, offset: skip, orderBy: { createdAt: 'DESC' } });
  }

  async getHistoryById(id) {
  return await this.em.findOne('RequestHistory', { _id: new ObjectId(id) });
}
}

module.exports = RequestService;
