// 历史记录相关状态管理
import { getHistory, addHistory, clearHistory } from '../../api/history.js';

const state = {
  history: [],
  loading: false,
  error: null,
  // 分页相关状态
  pagination: {
    currentPage: 1,
    pageSize: 10,
    totalItems: 0,
    totalPages: 1
  }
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
    if (state.history.length > 100) {
      state.history = state.history.slice(0, 100);
    }
  },
  APPEND_HISTORY(state, history) {
    // 确保state.history和history都是数组
    if (!Array.isArray(state.history)) {
      state.history = [];
    }
    if (!Array.isArray(history)) {
      history = [];
    }
    state.history = [...state.history, ...history];
  },
  CLEAR_HISTORY(state) {
    state.history = [];
  },
  SET_LOADING(state, loading) {
    state.loading = loading;
  },
  SET_ERROR(state, error) {
    state.error = error;
  },
  // 分页相关mutations
  SET_PAGINATION(state, pagination) {
    state.pagination = { ...state.pagination, ...pagination };
  },
  RESET_PAGINATION(state) {
    state.pagination = {
      currentPage: 1,
      pageSize: 10,
      totalItems: 0,
      totalPages: 1
    };
  }
};

const actions = {
  // 获取历史记录
  async fetchHistory({ commit }, { page = 1, pageSize = 10, append = false } = {}) {
    commit('SET_LOADING', true);
    try {
      const result = await getHistory(page, pageSize);
      
      if (append) {
        commit('APPEND_HISTORY', result.data);
      } else {
        commit('SET_HISTORY', result.data);
        commit('RESET_PAGINATION');
      }
      
      commit('SET_PAGINATION', {
        currentPage: result.currentPage,
        pageSize: result.pageSize,
        totalItems: result.totalItems,
        totalPages: result.totalPages
      });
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
      commit('RESET_PAGINATION');
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('清除历史记录失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 加载更多历史记录
  async loadMoreHistory({ commit, state }) {
    if (state.pagination.currentPage >= state.pagination.totalPages) return;
    
    await this.dispatch('history/fetchHistory', {
      page: state.pagination.currentPage + 1,
      pageSize: state.pagination.pageSize,
      append: true
    });
  }
};

const getters = {
  getHistory: state => state.history,
  isLoading: state => state.loading,
  getError: state => state.error,
  getPagination: state => state.pagination,
  hasMoreResults: state => state.pagination.currentPage < state.pagination.totalPages
};

export default {
  namespaced: true,
  state,
  mutations,
  actions,
  getters
};