// 历史记录相关API
import { request, getApiResult } from './index.js';
import { storage } from '../data/mockData.js';

// 获取历史记录
export const getHistory = async (page = 1, pageSize = 10) => {
  try {
    const apiCall = request(`/history/list?page=${page}&pageSize=${pageSize}`, 'GET');
    return await getApiResult(apiCall);
  } catch (error) {
    // 后端接口失败时，使用本地存储
    console.log('后端获取历史记录失败，使用本地存储:', error);
    return storage.getPagedHistory(page, pageSize);
  }
};

// 清除历史记录
export const clearHistory = async () => {
  try {
    const apiCall = request('/history/clear', 'POST');
    return await getApiResult(apiCall);
  } catch (error) {
    // 后端接口失败时，使用本地存储
    console.log('后端清除历史记录失败，使用本地存储:', error);
    return storage.clearHistory();
  }
};

// 添加历史记录
export const addHistory = async (drama) => {
  try {
    const apiCall = request('/history/add', 'POST', drama);
    return await getApiResult(apiCall);
  } catch (error) {
    // 后端接口失败时，使用本地存储
    console.log('后端添加历史记录失败，使用本地存储:', error);
    return storage.addHistory(drama);
  }
};