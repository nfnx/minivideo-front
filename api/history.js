// 历史记录相关API
import { request, getApiResult } from './index.js';

// 获取历史记录
export const getHistory = async (page = 1, pageSize = 10) => {
  const apiCall = request(`/history/list?page=${page}&pageSize=${pageSize}`, 'GET');
  return await getApiResult(apiCall);
};

// 清除历史记录
export const clearHistory = async () => {
  const apiCall = request('/history/clear', 'POST');
  return await getApiResult(apiCall);
};

// 添加历史记录
export const addHistory = async (drama) => {
  const apiCall = request('/history/add', 'POST', drama);
  return await getApiResult(apiCall);
};