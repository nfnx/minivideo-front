// 收藏相关API
import { request, getApiResult } from './index.js';

// 添加收藏
export const addFavorite = async (dramaId) => {
  const apiCall = request('/favorite/add', 'POST', { dramaId });
  return await getApiResult(apiCall);
};

// 移除收藏
export const removeFavorite = async (dramaId) => {
  const apiCall = request('/favorite/remove', 'POST', { dramaId });
  return await getApiResult(apiCall);
};

// 获取收藏列表
export const getFavorites = async (page = 1, pageSize = 10) => {
  const apiCall = request(`/favorite/list?page=${page}&pageSize=${pageSize}`, 'GET');
  return await getApiResult(apiCall);
};

// 检查是否收藏
export const isFavorited = async (dramaId) => {
  const apiCall = request(`/favorite/check?dramaId=${dramaId}`, 'GET');
  return await getApiResult(apiCall);
};