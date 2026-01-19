// 用户相关状态管理

const state = {
  userInfo: null,
  isLoggedIn: false,
  loading: false,
  error: null
};

const mutations = {
  SET_USER_INFO(state, userInfo) {
    state.userInfo = userInfo;
    state.isLoggedIn = !!userInfo;
  },
  SET_LOADING(state, loading) {
    state.loading = loading;
  },
  SET_ERROR(state, error) {
    state.error = error;
  },
  LOGOUT(state) {
    state.userInfo = null;
    state.isLoggedIn = false;
  }
};

const actions = {
  // 登录
  async login({ commit }, userData) {
    commit('SET_LOADING', true);
    try {
      // 这里模拟登录，实际应该调用后端登录API
      // const response = await loginApi(userData);
      const mockUserInfo = {
        id: '123456789',
        name: '微信用户',
        avatar: ''
      };
      commit('SET_USER_INFO', mockUserInfo);
      // 保存登录状态到本地存储
      uni.setStorageSync('userInfo', mockUserInfo);
      return mockUserInfo;
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('登录失败:', error);
      throw error;
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 登出
  logout({ commit }) {
    commit('LOGOUT');
    // 清除本地存储的登录状态
    uni.removeStorageSync('userInfo');
  },
  
  // 从本地存储恢复用户信息
  restoreUserInfo({ commit }) {
    const userInfo = uni.getStorageSync('userInfo');
    if (userInfo) {
      commit('SET_USER_INFO', userInfo);
    }
  }
};

const getters = {
  getUserInfo: state => state.userInfo,
  isLoggedIn: state => state.isLoggedIn,
  isLoading: state => state.loading,
  getError: state => state.error
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
};