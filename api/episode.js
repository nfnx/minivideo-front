// 剧集相关API
import { request, getApiResult } from './index.js';
import { mockData } from './index.js';

// 获取剧集列表
export const getEpisodes = async (dramaId) => {
  const apiCall = request(`/episode/list/${dramaId}`, 'GET');
  return getApiResult(apiCall, () => mockData.generateEpisodes(dramaId, 20));
};