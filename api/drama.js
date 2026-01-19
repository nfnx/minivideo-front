// 短剧相关API
import { request, getApiResult } from './index.js';
import { mockData } from './index.js';

// 获取推荐短剧
export const getRecommendedDramas = async () => {
  const apiCall = request('/drama/recommend', 'GET');
  return getApiResult(apiCall, () => mockData.getRecommendedDramas());
};

// 根据分类获取短剧
export const getDramasByCategory = async (categoryId) => {
  const apiCall = request(`/drama/category/${categoryId}`, 'GET');
  return getApiResult(apiCall, () => mockData.getDramasByCategory(categoryId));
};

// 获取短剧详情
export const getDramaDetail = async (dramaId) => {
  const apiCall = request(`/drama/detail/${dramaId}`, 'GET');
  return getApiResult(apiCall, () => mockData.getDramaById(dramaId));
};

// 搜索短剧
export const searchDramas = async (keyword) => {
  const apiCall = request(`/drama/search?keyword=${encodeURIComponent(keyword)}`, 'GET');
  return getApiResult(apiCall, () => mockData.searchDramas(keyword));
};