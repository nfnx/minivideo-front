// 收藏相关状态管理
import { getFavorites, addFavorite, removeFavorite, isFavorited } from '../../api/favorite.js';
import { mockData } from '../../api/index.js';

const state = {
  favorites: [],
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
  SET_FAVORITES(state, favorites) {
    state.favorites = Array.isArray(favorites) ? favorites : [];
  },
  APPEND_FAVORITES(state, favorites) {
    if (Array.isArray(favorites)) {
      state.favorites = [...state.favorites, ...favorites];
    }
  },
  ADD_FAVORITE(state, drama) {
    if (!Array.isArray(state.favorites)) {
      state.favorites = [];
    }
    // 检查是否已存在该短剧
    const index = state.favorites.findIndex(item => item.id === drama.id);
    if (index === -1) {
      state.favorites.push(drama);
    }
  },
  REMOVE_FAVORITE(state, dramaId) {
    if (Array.isArray(state.favorites)) {
      state.favorites = state.favorites.filter(item => item.id !== dramaId);
    } else {
      state.favorites = [];
    }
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
  // 获取收藏列表
  async fetchFavorites({ commit }, { page = 1, pageSize = 10, append = false } = {}) {
    commit('SET_LOADING', true);
    try {
      const result = await getFavorites(page, pageSize);
      
      if (append) {
        commit('APPEND_FAVORITES', result.data);
      } else {
        commit('SET_FAVORITES', result.data);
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
      console.error('获取收藏列表失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 加载更多收藏
  async loadMoreFavorites({ commit, state }) {
    if (state.pagination.currentPage >= state.pagination.totalPages) return;
    
    await this.dispatch('favorite/fetchFavorites', {
      page: state.pagination.currentPage + 1,
      pageSize: state.pagination.pageSize,
      append: true
    });
  },
  
  // 切换收藏状态
  async toggleFavorite({ commit, state }, drama) {
    commit('SET_LOADING', true);
    try {
      const isCurrentlyFavorited = state.favorites.some(item => item.id === drama.id);
      
      if (isCurrentlyFavorited) {
        // 取消收藏
        await removeFavorite(drama.id);
        commit('REMOVE_FAVORITE', drama.id);
      } else {
        // 添加收藏
        await addFavorite(drama.id);
        commit('ADD_FAVORITE', drama);
      }
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('收藏操作失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 检查是否收藏
  checkFavoriteStatus({ state }, dramaId) {
    return state.favorites.some(item => item.id === dramaId);
  }
};

const getters = {
  getFavorites: state => state.favorites,
  isFavorited: state => (dramaId) => state.favorites.some(item => item.id === dramaId),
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