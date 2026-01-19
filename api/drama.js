// 短剧相关API
import { request, getApiResult } from './index.js';
import { getRecommendedDramas, getPagedRecommendedDramas, getPagedDramasByCategory, getDramaById, searchDramas, getPagedSearchDramas } from '../data/mockData.js';

// 获取推荐短剧
export const getRecommendedDramasApi = async (page = 1, pageSize = 10) => {
  const apiCall = request(`/drama/recommend?page=${page}&pageSize=${pageSize}`, 'GET');
  return getApiResult(apiCall, () => getPagedRecommendedDramas(page, pageSize));
};

// 根据分类获取短剧
export const getDramasByCategoryApi = async (categoryId, page = 1, pageSize = 10) => {
  const apiCall = request(`/drama/category/${categoryId}?page=${page}&pageSize=${pageSize}`, 'GET');
  return getApiResult(apiCall, () => getPagedDramasByCategory(categoryId, page, pageSize));
};

// 获取短剧详情
export const getDramaDetail = async (dramaId) => {
  const apiCall = request(`/drama/detail/${dramaId}`, 'GET');
  return getApiResult(apiCall, () => getDramaById(dramaId));
};

// 搜索短剧
export const searchDramasApi = async (keyword, page = 1, pageSize = 10) => {
  const apiCall = request(`/drama/search?keyword=${encodeURIComponent(keyword)}&page=${page}&pageSize=${pageSize}`, 'GET');
  return getApiResult(apiCall, () => getPagedSearchDramas(keyword, page, pageSize));
};