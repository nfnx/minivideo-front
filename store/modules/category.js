// 分类相关状态管理
import { getCategories } from '../../api/category.js';

const state = {
  categories: [],
  selectedCategory: null,
  loading: false,
  error: null
};

const mutations = {
  SET_CATEGORIES(state, categories) {
    // 确保categories是数组，且不包含null或undefined的值
    state.categories = Array.isArray(categories) ? categories.filter(Boolean) : [];
  },
  SET_SELECTED_CATEGORY(state, category) {
    state.selectedCategory = category;
  },
  SET_LOADING(state, loading) {
    state.loading = loading;
  },
  SET_ERROR(state, error) {
    state.error = error;
  }
};

const actions = {
  // 获取分类列表
  async fetchCategories({ commit }) {
    commit('SET_LOADING', true);
    try {
      const categories = await getCategories();
      commit('SET_CATEGORIES', categories);
    } catch (error) {
      commit('SET_ERROR', error.message);
      console.error('获取分类列表失败:', error);
    } finally {
      commit('SET_LOADING', false);
    }
  },
  
  // 设置选中的分类
  selectCategory({ commit }, category) {
    commit('SET_SELECTED_CATEGORY', category);
  }
};

const getters = {
  getCategories: state => state.categories,
  getSelectedCategory: state => state.selectedCategory,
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