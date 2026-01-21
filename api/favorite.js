// 收藏相关API
import { request, getApiResult } from './index.js';
import { storage } from '../data/mockData.js';

// 添加收藏
export const addFavorite = async (dramaId) => {
  try {
    const apiCall = request('/favorite/add', 'POST', { dramaId });
    return await getApiResult(apiCall);
  } catch (error) {
    // 后端接口失败时，使用本地存储
    console.log('后端添加收藏失败，使用本地存储:', error);
    return storage.addFavorite(dramaId);
  }
};

// 移除收藏
export const removeFavorite = async (dramaId) => {
  try {
    const apiCall = request('/favorite/remove', 'POST', { dramaId });
    return await getApiResult(apiCall);
  } catch (error) {
    // 后端接口失败时，使用本地存储
    console.log('后端移除收藏失败，使用本地存储:', error);
    return storage.removeFavorite(dramaId);
  }
};

// 获取收藏列表
export const getFavorites = async (page = 1, pageSize = 10) => {
  try {
    const apiCall = request(`/favorite/list?page=${page}&pageSize=${pageSize}`, 'GET');
    return await getApiResult(apiCall);
  } catch (error) {
    // 后端接口失败时，使用本地存储
    console.log('后端获取收藏列表失败，使用本地存储:', error);
    return storage.getPagedFavorites(page, pageSize);
  }
};

// 检查是否收藏
export const isFavorited = async (dramaId) => {
  try {
    const apiCall = request(`/favorite/check?dramaId=${dramaId}`, 'GET');
    return await getApiResult(apiCall);
  } catch (error) {
    // 后端接口失败时，使用本地存储
    console.log('后端检查收藏状态失败，使用本地存储:', error);
    return storage.isFavorited(dramaId);
  }
};