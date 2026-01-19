// 历史记录相关API
import { request, getApiResult } from './index.js';
import { mockData } from './index.js';

// 获取历史记录
export const getHistory = async (page = 1, pageSize = 10) => {
  const apiCall = request(`/history/list?page=${page}&pageSize=${pageSize}`, 'GET');
  return getApiResult(apiCall, () => mockData.storage.getPagedHistory(page, pageSize));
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