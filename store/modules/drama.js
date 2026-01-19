// 短剧相关状态管理
import { getRecommendedDramas, getDramasByCategory, getDramaDetail, searchDramas } from '../../api/drama.js';

const state = {
  recommendedDramas: [],
  categoryDramas: [],
  currentDrama: null,
  searchResults: [],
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
  SET_RECOMMENDED_DRAMAS(state, dramas) {
    state.recommendedDramas = Array.isArray(dramas) ? dramas : [];
  },
  SET_CATEGORY_DRAMAS(state, dramas) {
    state.categoryDramas = Array.isArray(dramas) ? dramas : [];
  },
  SET_CURRENT_DRAMA(state, drama) {
    state.currentDrama = drama;
  },
  SET_SEARCH_RESULTS(state, results) {
    state.searchResults = Array.isArray(results) ? results : [];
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
  },
  INCREMENT_CURRENT_PAGE(state) {
    if (state.pagination.currentPage < state.pagination.totalPages) {
      state.pagination.currentPage++;
    }
  }
};

const actions = {
  // 获取推荐短剧
  async fetchRecommendedDramas({ commit }) {
    commit('SET_LOADING', true);
    try {
      const dramas = await getRecommendedDramas();
      commit('SET_RECOMMENDED_DRAMAS', dramas);
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('获取推荐短剧失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 根据分类获取短剧
  async fetchDramasByCategory({ commit }, categoryId) {
    commit('SET_LOADING', true);
    try {
      const dramas = await getDramasByCategory(categoryId);
      commit('SET_CATEGORY_DRAMAS', dramas);
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('根据分类获取短剧失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 获取短剧详情
  async fetchDramaDetail({ commit }, dramaId) {
    commit('SET_LOADING', true);
    try {
      const drama = await getDramaDetail(dramaId);
      commit('SET_CURRENT_DRAMA', drama);
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('获取短剧详情失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 搜索短剧
  async searchDramas({ commit, state }, { keyword, page = 1, pageSize = 10 }) {
    commit('SET_LOADING', true);
    try {
      // 重置分页
      if (page === 1) {
        commit('RESET_PAGINATION');
      }
      
      const results = await searchDramas(keyword, page, pageSize);
      
      // 更新搜索结果
      commit('SET_SEARCH_RESULTS', page === 1 ? results.data : [...state.searchResults, ...results.data]);
      
      // 更新分页信息
      commit('SET_PAGINATION', {
        currentPage: page,
        pageSize: pageSize,
        totalItems: results.total,
        totalPages: Math.ceil(results.total / pageSize)
      });
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('搜索短剧失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 加载更多搜索结果
  async loadMoreSearchResults({ commit, state, dispatch }, keyword) {
    if (state.pagination.currentPage >= state.pagination.totalPages) return;
    
    const nextPage = state.pagination.currentPage + 1;
    await dispatch('searchDramas', {
      keyword,
      page: nextPage,
      pageSize: state.pagination.pageSize
    });
  }
};

const getters = {
  getRecommendedDramas: state => state.recommendedDramas,
  getCategoryDramas: state => state.categoryDramas,
  getCurrentDrama: state => state.currentDrama,
  getSearchResults: state => state.searchResults,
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