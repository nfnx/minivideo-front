// 收藏相关API
import { request, getApiResult } from './index.js';
import { mockData } from './index.js';

// 添加收藏
export const addFavorite = async (dramaId) => {
  const apiCall = request('/favorite/add', 'POST', { dramaId });
  return getApiResult(apiCall, () => {
    mockData.storage.addFavorite(dramaId);
    return { success: true };
  });
};

// 移除收藏
export const removeFavorite = async (dramaId) => {
  const apiCall = request('/favorite/remove', 'POST', { dramaId });
  return getApiResult(apiCall, () => {
    mockData.storage.removeFavorite(dramaId);
    return { success: true };
  });
};

// 获取收藏列表
export const getFavorites = async (page = 1, pageSize = 10) => {
  const apiCall = request(`/favorite/list?page=${page}&pageSize=${pageSize}`, 'GET');
  return getApiResult(apiCall, () => mockData.storage.getPagedFavorites(page, pageSize));
};

// 检查是否收藏
export const isFavorited = async (dramaId) => {
  // 由于本地存储可以直接检查，这里不调用后端API
  return mockData.storage.isFavorited(dramaId);
};