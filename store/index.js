// Vuex状态管理主文件
import Vue from 'vue';
import Vuex from 'vuex';
import drama from './modules/drama.js';
import category from './modules/category.js';
import favorite from './modules/favorite.js';
import history from './modules/history.js';
import user from './modules/user.js';

Vue.use(Vuex);

export default new Vuex.Store({
  modules: {
    drama,
    category,
    favorite,
    history,
    user
  },
  strict: process.env.NODE_ENV !== 'production'
});