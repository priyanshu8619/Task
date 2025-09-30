class RequestController {
  constructor(requestService) {
    this.requestService = requestService;
  }

  sendRequest = async (req, res) => {
    const data = req.body;
    const response = await this.requestService.sendRequest(data);
    res.status(response.status).json(response);
  };

  getHistory = async (req, res) => {
    const { page = 1, limit = 10 } = req.query;
    const history = await this.requestService.getHistory(Number(page), Number(limit));
    res.json(history);
  };

  getHistoryById = async (req, res) => {
    const { id } = req.params;
    const historyItem = await this.requestService.getHistoryById(id);
    if (!historyItem) return res.status(404).json({ message: 'Not found' });
    res.json(historyItem);
  };
}

module.exports = RequestController;
