// 分类相关API
import { request, getApiResult } from './index.js';
import { mockData } from './index.js';

// 获取分类列表
export const getCategories = async () => {
  const apiCall = request('/category/list', 'GET');
  return getApiResult(apiCall, () => mockData.categories);
};