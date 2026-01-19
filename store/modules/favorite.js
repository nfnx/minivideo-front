// 收藏相关状态管理
import { getFavorites, addFavorite, removeFavorite, isFavorited } from '../../api/favorite.js';
import { mockData } from '../../api/index.js';

const state = {
  favorites: [],
  loading: false,
  error: null
};

const mutations = {
  SET_FAVORITES(state, favorites) {
    state.favorites = Array.isArray(favorites) ? favorites : [];
  },
  ADD_FAVORITE(state, dramaId) {
    if (!state.favorites.includes(dramaId)) {
      state.favorites.push(dramaId);
    }
  },
  REMOVE_FAVORITE(state, dramaId) {
    state.favorites = state.favorites.filter(id => id !== dramaId);
  },
  SET_LOADING(state, loading) {
    state.loading = loading;
  },
  SET_ERROR(state, error) {
    state.error = error;
  }
};

const actions = {
  // 获取收藏列表
  async fetchFavorites({ commit }) {
    commit('SET_LOADING', true);
    try {
      const favoriteIds = await getFavorites();
      commit('SET_FAVORITES', favoriteIds);
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('获取收藏列表失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 添加收藏
  async toggleFavorite({ commit, state }, dramaId) {
    commit('SET_LOADING', true);
    try {
      if (state.favorites.includes(dramaId)) {
        // 取消收藏
        await removeFavorite(dramaId);
        commit('REMOVE_FAVORITE', dramaId);
      } else {
        // 添加收藏
        await addFavorite(dramaId);
        commit('ADD_FAVORITE', dramaId);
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
    return state.favorites.includes(dramaId);
  }
};

const getters = {
  getFavorites: state => state.favorites,
  isFavorited: state => (dramaId) => state.favorites.includes(dramaId),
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