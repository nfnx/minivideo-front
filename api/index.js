// API基础配置和拦截器
import * as mockData from '../data/mockData.js';

// 基础配置
const API_BASE_URL = 'http://localhost:8081/api/v1';

// 请求封装
const request = (url, method, data = {}) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${API_BASE_URL}${url}`,
      method,
      data,
      success: (res) => {
        console.log(`${method} ${url} 请求成功:`, res);
        // 检查是否成功，这里根据实际后端返回格式调整
        if (res.data && res.data.success) {
          resolve(res.data);
        } else {
          reject(new Error(res.data?.message || '请求失败'));
        }
      },
      fail: (err) => {
        console.log(`${method} ${url} 请求失败:`, err);
        reject(err);
      }
    });
  });
};

// 获取真实API或使用模拟数据
const getApiResult = async (apiCall, mockFn, params = {}) => {
  try {
    const result = await apiCall;
    return result;
  } catch (error) {
    console.log('API调用失败，使用模拟数据:', error);
    return mockFn(params);
  }
};

export { request, getApiResult, mockData };