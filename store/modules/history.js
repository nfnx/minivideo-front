// 历史记录相关状态管理
import { getHistory, addHistory, clearHistory } from '../../api/history.js';

const state = {
  history: [],
  loading: false,
  error: null
};

const mutations = {
  SET_HISTORY(state, history) {
    state.history = Array.isArray(history) ? history : [];
  },
  ADD_HISTORY_ITEM(state, item) {
    // 确保state.history是数组
    if (!Array.isArray(state.history)) {
      state.history = [];
    }
    // 移除已存在的相同记录
    state.history = state.history.filter(i => i.id !== item.id);
    // 添加到历史记录开头
    state.history.unshift(item);
    // 限制历史记录数量
    if (state.history.length > 20) {
      state.history = state.history.slice(0, 20);
    }
  },
  CLEAR_HISTORY(state) {
    state.history = [];
  },
  SET_LOADING(state, loading) {
    state.loading = loading;
  },
  SET_ERROR(state, error) {
    state.error = error;
  }
};

const actions = {
  // 获取历史记录
  async fetchHistory({ commit }) {
    commit('SET_LOADING', true);
    try {
      const history = await getHistory();
      commit('SET_HISTORY', history);
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('获取历史记录失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 添加历史记录
  async addHistoryItem({ commit }, item) {
    try {
      await addHistory(item);
      commit('ADD_HISTORY_ITEM', item);
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('添加历史记录失败:', error);
    }
  },
  
  // 清除历史记录
  async clearHistory({ commit }) {
    commit('SET_LOADING', true);
    try {
      await clearHistory();
      commit('CLEAR_HISTORY');
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('清除历史记录失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  }
};

const getters = {
  getHistory: state => state.history,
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