// API基础配置和拦截器

// 基础配置
// 注意：在真机调试时，请将 localhost 改为开发机的实际 IP 地址
// const API_BASE_URL = 'http://172.20.10.11:8081/api/v1';
const API_BASE_URL = 'http://192.168.3.244:8081/api/v1';
// const API_BASE_URL = 'http://localhost:8081/api/v1';

// 请求封装
const request = (url, method, data = {}) => {
  return new Promise((resolve, reject) => {
    uni.request({
      url: `${API_BASE_URL}${url}`,
      method,
      data,
      success: (res) => {
        console.log(`${method} ${url} 请求成功:`, res);
        
        // 处理不同的后端返回格式
        // 1. 如果返回的是包含success字段的标准格式
        if (res.data && typeof res.data === 'object') {
          // 如果success为true，返回完整的data对象
          if (res.data.success === true) {
            resolve(res.data);
          }
          // 如果success为false，抛出错误
          else if (res.data.success === false) {
            reject(new Error(res.data?.message || '请求失败'));
          }
          // 2. 如果返回的是直接的数据（如数组或对象），直接返回
          else {
            resolve(res.data);
          }
        }
        // 3. 如果返回的是其他类型的数据，直接返回
        else {
          resolve(res.data);
        }
      },
      fail: (err) => {
        console.log(`${method} ${url} 请求失败:`, err);
        reject(err);
      }
    });
  });
};

// 简化的API结果处理函数
const getApiResult = async (apiCall, fallbackData = null) => {
  try {
    const result = await apiCall;
    // 处理不同的API返回格式
    if (result && typeof result === 'object') {
      if (result.success !== undefined) {
        return result.data;
      }
      // 如果API返回的是包含categories字段的分类格式
      if (result.categories) {
        return result.categories;
      }
      // 如果API返回的是包含list字段的列表格式
      if (result.list) {
        return result.list;
      }
    }
    // 默认直接返回结果
    return result;
  } catch (error) {
    console.log('API调用失败，使用后备数据:', error);
    if (fallbackData !== null) {
      return fallbackData;
    }
    throw error;
  }
};

export { request, getApiResult, API_BASE_URL };