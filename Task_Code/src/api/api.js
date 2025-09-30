import axios from 'axios';

const BASE_URL = 'http://localhost:5000/api/request';

export const sendRequest = async (data) => {
  const res = await axios.post(`${BASE_URL}/send`, data);
  return res.data;
};

export const getHistory = async (page = 1, limit = 10) => {
  const res = await axios.get(`${BASE_URL}/history?page=${page}&limit=${limit}`);
  return res.data;
};

export const getHistoryById = async (id) => {
  const res = await axios.get(`${BASE_URL}/history/${id}`);
  return res.data;
};
