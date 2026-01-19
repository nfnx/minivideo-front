// 历史记录相关API
import { request, getApiResult } from './index.js';
import { mockData } from './index.js';

// 获取历史记录
export const getHistory = async () => {
  const apiCall = request('/history/list', 'GET');
  return getApiResult(apiCall, () => mockData.storage.getHistory());
};

// 清除历史记录
export const clearHistory = async () => {
  const apiCall = request('/history/clear', 'POST');
  return getApiResult(apiCall, () => {
    mockData.storage.clearHistory();
    return { success: true };
  });
};

// 添加历史记录
export const addHistory = async (drama) => {
  // 由于本地存储可以直接添加，这里不调用后端API
  return mockData.storage.addHistory(drama);
};