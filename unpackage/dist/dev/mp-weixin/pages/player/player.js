(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/player/player"],{

/***/ 82:
/*!************************************************************************************!*\
  !*** D:/uniappProjects/miniVideo/front/main.js?{"page":"pages%2Fplayer%2Fplayer"} ***!
  \************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _player = _interopRequireDefault(__webpack_require__(/*! ./pages/player/player.vue */ 83));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_player.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 83:
/*!*****************************************************************!*\
  !*** D:/uniappProjects/miniVideo/front/pages/player/player.vue ***!
  \*****************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _player_vue_vue_type_template_id_f78da2b4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./player.vue?vue&type=template&id=f78da2b4& */ 84);
/* harmony import */ var _player_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./player.vue?vue&type=script&lang=js& */ 86);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _player_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _player_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _player_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./player.vue?vue&type=style&index=0&lang=css& */ 88);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 32);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _player_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _player_vue_vue_type_template_id_f78da2b4___WEBPACK_IMPORTED_MODULE_0__["render"],
  _player_vue_vue_type_template_id_f78da2b4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _player_vue_vue_type_template_id_f78da2b4___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/player/player.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 84:
/*!************************************************************************************************!*\
  !*** D:/uniappProjects/miniVideo/front/pages/player/player.vue?vue&type=template&id=f78da2b4& ***!
  \************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_template_id_f78da2b4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./player.vue?vue&type=template&id=f78da2b4& */ 85);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_template_id_f78da2b4___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_template_id_f78da2b4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_template_id_f78da2b4___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_template_id_f78da2b4___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 85:
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/uniappProjects/miniVideo/front/pages/player/player.vue?vue&type=template&id=f78da2b4& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var m1 = Number(_vm.currentEpisode.episodeNumber)
  var l0 = _vm.__map(_vm.originData, function (episode, __i1__) {
    var $orig = _vm.__get_orig(episode)
    var m0 = Number(episode.episodeNumber)
    return {
      $orig: $orig,
      m0: m0,
    }
  })
  var g0 = _vm.comments.length
  var l1 = _vm.__map(_vm.comments, function (comment, __i2__) {
    var $orig = _vm.__get_orig(comment)
    var g1 = comment.userName.charAt(0)
    return {
      $orig: $orig,
      g1: g1,
    }
  })
  var g2 = _vm.newComment.trim()
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        m1: m1,
        l0: l0,
        g0: g0,
        l1: l1,
        g2: g2,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 86:
/*!******************************************************************************************!*\
  !*** D:/uniappProjects/miniVideo/front/pages/player/player.vue?vue&type=script&lang=js& ***!
  \******************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./player.vue?vue&type=script&lang=js& */ 87);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 87:
/*!*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/uniappProjects/miniVideo/front/pages/player/player.vue?vue&type=script&lang=js& ***!
  \*************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _index = __webpack_require__(/*! ../../api/index.js */ 40);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
var _default = {
  data: function data() {
    return {
      // ========== 基础数据 ==========
      dramaId: '',
      // 剧集ID
      currentEpisodeNumber: 1,
      // 当前播放集数
      totalEpisodes: 0,
      // 总集数
      currentEpisode: {
        // 当前剧集详情
        id: "1",
        dramaId: "",
        episodeNumber: 1,
        title: "第一集：相遇",
        videoUrl: "/static/mp4/1.mp4",
        duration: 600
      },
      originData: [],
      // 所有剧集列表（总数据）
      videoData: [],
      // 渲染用的3个剧集（当前/上一/下一）
      originIndex: 0,
      // 当前集在originData的索引
      videoIndex: 0,
      // 当前集在videoData的索引（0/1/2）
      playStatus: '初始化中',
      // 播放状态文本
      showPlayButton: false,
      // 是否显示中央播放按钮
      videoContext: null,
      // 当前视频上下文
      videoContexts: {},
      // 存储所有视频的上下文
      touchStartY: 0,
      // 触摸起始Y坐标
      touchEndY: 0,
      // 触摸结束Y坐标
      touchStartX: 0,
      // 进度条触摸起始X坐标
      touchStartProgress: 0,
      // 进度条触摸起始进度

      // ========== 轮播相关 ==========
      currentSwiperIndex: 0,
      // 当前轮播索引
      circular: false,
      // swiper是否循环（第一集关闭）

      // ========== 播放控制 ==========
      isPlaying: false,
      // 是否正在播放
      isLiked: false,
      // 是否点赞
      likeCount: 1234,
      // 点赞数
      commentCount: 567,
      // 评论数
      showEpisodeList: false,
      // 是否显示选集列表
      showCommentsPanel: false,
      // 是否显示评论面板
      showSpeedMenu: false,
      // 是否显示倍速菜单
      playbackRate: 1.0,
      // 当前播放倍速
      playbackRates: [0.5, 0.75, 1.0, 1.25, 1.5, 2.0],
      // 可选倍速
      hidePlayButtonTimer: null,
      // 隐藏播放按钮定时器
      showControls: true,
      // 是否显示控制栏
      hideControlsTimer: null,
      // 隐藏控制栏定时器

      // ========== 进度条相关 ==========
      currentTime: 0,
      // 当前播放时间（秒）
      duration: 0,
      // 视频总时长（秒）
      progress: 0,
      // 播放进度百分比
      bufferedProgress: 0,
      // 缓存进度百分比

      // ========== 评论相关 ==========
      comments: [],
      // 评论列表
      newComment: "" // 新评论内容
    };
  },
  /**
   * 页面生命周期
   */
  onLoad: function onLoad(options) {
    // 初始化剧集ID和播放集数
    this.dramaId = options.id || options.dramaId;
    this.currentEpisodeNumber = parseInt(options.episodeNumber) || 1;
    console.log('onLoad - Current episode number:', this.currentEpisodeNumber);
    console.log('onLoad - Current video URL:', this.currentEpisode.videoUrl);

    // 加载剧集数据和评论数据
    this.loadEpisodes();
    this.loadComments();
  },
  onReady: function onReady() {
    // 初始化3个视频上下文（videoData）
    this.initVideoContexts();

    // 获取当前视频上下文
    if (this.currentEpisode) {
      var videoId = 'videoPlayer-' + this.currentEpisode.id;
      this.videoContext = this.videoContexts[videoId];
    }

    // 启动自动隐藏定时器
    this.resetHideControlsTimer();
  },
  onUnload: function onUnload() {
    // 清除所有定时器，防止内存泄漏
    if (this.hideControlsTimer) clearTimeout(this.hideControlsTimer);
    if (this.hidePlayButtonTimer) clearTimeout(this.hidePlayButtonTimer);
  },
  /**
   * 计算属性
   */
  computed: {
    // 格式化当前时间为 MM:SS 格式
    currentTimeFormatted: function currentTimeFormatted() {
      return this.formatTime(this.currentTime);
    },
    // 格式化总时长为 MM:SS 格式
    durationFormatted: function durationFormatted() {
      return this.formatTime(this.duration);
    }
  },
  methods: {
    // ======================================
    // ========== 新增核心方法：初始化3个swiper-item数据 ==========
    // ======================================
    initSwiperData: function initSwiperData() {
      var _this = this;
      var originIndex = arguments.length > 0 && arguments[0] !== undefined ? arguments[0] : this.originIndex;
      var originDataLength = this.originData.length;
      if (originDataLength === 0) return;
      var videoList = [];
      videoList[this.videoIndex] = this.originData[originIndex];
      var prevOriginIndex = originIndex - 1 === -1 ? originDataLength - 1 : originIndex - 1;
      var prevVideoIndex = this.videoIndex - 1 === -1 ? 2 : this.videoIndex - 1;
      videoList[prevVideoIndex] = this.originData[prevOriginIndex];
      var nextOriginIndex = originIndex + 1 === originDataLength ? 0 : originIndex + 1;
      var nextVideoIndex = this.videoIndex + 1 === 3 ? 0 : this.videoIndex + 1;
      videoList[nextVideoIndex] = this.originData[nextVideoIndex];
      this.videoData = videoList;
      this.circular = originIndex === 0 ? false : true;

      // 强制更新视图，确保 src 条件判断生效
      this.$nextTick(function () {
        _this.initVideoContexts();
        // 确保当前视频上下文正确
        var currentEpisode = _this.originData[originIndex];
        if (currentEpisode && currentEpisode.id) {
          var videoId = 'videoPlayer-' + currentEpisode.id;
          _this.videoContext = _this.videoContexts[videoId];
        }
      });
    },
    // ======================================
    // ========== 数据加载相关方法（适配新数据结构） ==========
    // ======================================
    /**
     * 加载剧集数据
     * 先获取短剧详情获取总集数，再获取剧集列表
     * 后端数据获取失败时使用本地模拟数据
     */
    loadEpisodes: function loadEpisodes() {
      var _this2 = this;
      // 获取短剧详情（总集数）
      uni.request({
        url: "".concat(_index.API_BASE_URL, "/drama/detail/").concat(this.dramaId),
        method: 'GET',
        success: function success(detailRes) {
          console.log('短剧详情请求成功:', detailRes);
          if (detailRes.data && detailRes.data.data) {
            _this2.totalEpisodes = detailRes.data.data.totalEpisodes || 20;
          }
          _this2.loadEpisodeList(); // 获取剧集列表
        },

        fail: function fail(err) {
          console.log('短剧详情请求失败:', err);
          _this2.totalEpisodes = 20; // 使用默认值
          _this2.loadEpisodeList(); // 获取剧集列表
        }
      });
    },
    /**
     * 加载剧集列表（内部方法）
     */
    loadEpisodeList: function loadEpisodeList() {
      var _this3 = this;
      uni.request({
        url: "".concat(_index.API_BASE_URL, "/episode/list/").concat(this.dramaId),
        method: 'GET',
        success: function success(res) {
          console.log('剧集列表请求成功:', res);
          if (res.data && res.data.data && res.data.data.length > 0) {
            _this3.originData = res.data.data; // 总数据存入originData
          } else {
            _this3.originData = _this3.getMockEpisodes(); // 使用模拟数据
          }
          // 找到当前集在总列表的索引
          _this3.originIndex = _this3.originData.findIndex(function (e) {
            return e.episodeNumber === _this3.currentEpisodeNumber;
          });
          _this3.originIndex = _this3.originIndex === -1 ? 0 : _this3.originIndex;
          // 初始化3个渲染用的剧集
          _this3.initSwiperData(_this3.originIndex);
          // 更新当前剧集
          _this3.updateCurrentEpisode();
          console.log('originData:', _this3.originData);
          console.log('videoData:', _this3.videoData);
        },
        fail: function fail(err) {
          console.log('剧集列表请求失败:', err);
          _this3.originData = _this3.getMockEpisodes(); // 使用模拟数据
          // 找到当前集在总列表的索引
          _this3.originIndex = _this3.originData.findIndex(function (e) {
            return e.episodeNumber === _this3.currentEpisodeNumber;
          });
          _this3.originIndex = _this3.originIndex === -1 ? 0 : _this3.originIndex;
          // 初始化3个渲染用的剧集
          _this3.initSwiperData(_this3.originIndex);
          // 更新当前剧集
          _this3.updateCurrentEpisode();
          console.log('originData:', _this3.originData);
          console.log('videoData:', _this3.videoData);
        }
      });
    },
    /**
     * 初始化所有视频上下文（适配videoData）
     */
    initVideoContexts: function initVideoContexts() {
      var _this4 = this;
      this.videoData.forEach(function (episode, index) {
        if (episode && episode.id) {
          var videoId = 'videoPlayer-' + episode.id;
          _this4.videoContexts[videoId] = uni.createVideoContext(videoId);
          // 非当前集的视频直接暂停并清空进度
          if (index !== _this4.videoIndex) {
            try {
              _this4.videoContexts[videoId].pause();
              _this4.videoContexts[videoId].seek(0);
            } catch (e) {}
          } else {
            // 当前集的视频设置正确的播放状态
            try {
              // 确保当前视频上下文正确
              _this4.videoContext = _this4.videoContexts[videoId];
            } catch (e) {}
          }
        }
      });
    },
    /**
     * 获取模拟剧集数据
     * 后端数据获取失败时的备用方案
     * @returns {Array} 模拟的剧集数据数组
     */
    getMockEpisodes: function getMockEpisodes() {
      var episodes = [];
      for (var i = 1; i <= this.totalEpisodes; i++) {
        episodes.push({
          id: i.toString(),
          dramaId: this.dramaId,
          episodeNumber: i,
          title: "\u7B2C".concat(i, "\u96C6"),
          videoUrl: "/static/mp4/".concat(i, ".mp4"),
          duration: 600,
          watched: i <= this.currentEpisodeNumber
        });
      }
      return episodes;
    },
    // ======================================
    // ========== 剧集切换相关方法（重写核心逻辑） ==========
    // ======================================
    /**
     * 更新当前剧集信息
     * 重置播放状态、进度条、重新加载评论和视频
     */
    updateCurrentEpisode: function updateCurrentEpisode() {
      var _this5 = this;
      var episode = this.originData[this.originIndex];
      if (episode) {
        this.currentEpisode = episode;
        this.currentEpisodeNumber = episode.episodeNumber;

        // 重置状态
        this.showControls = true;
        this.resetHideControlsTimer();
        this.isPlaying = false;
        this.playbackRate = 1.0;
        this.showSpeedMenu = false;
        this.showEpisodeList = false;
        this.showCommentsPanel = false;
        this.progress = 0;
        this.bufferedProgress = 0;
        this.currentTime = 0;
        this.duration = 0;
        this.loadComments();

        // 暂停所有视频
        Object.values(this.videoContexts).forEach(function (context) {
          try {
            context.pause();
          } catch (e) {}
        });

        // 确保 DOM 更新后再获取视频上下文并加载
        this.$nextTick(function () {
          setTimeout(function () {
            try {
              var videoId = 'videoPlayer-' + episode.id;
              if (!_this5.videoContexts[videoId]) {
                _this5.videoContexts[videoId] = uni.createVideoContext(videoId);
              }
              _this5.videoContext = _this5.videoContexts[videoId];
              if (_this5.videoContext) {
                console.log('懒加载：开始加载当前视频:', videoId);
                _this5.videoContext.seek(0);
                _this5.videoContext.playbackRate(_this5.playbackRate);
                _this5.videoContext.play();
                _this5.isPlaying = true;
              }
            } catch (e) {
              console.log('视频播放控制错误:', e);
            }
          }, 300); // 延迟 300ms 确保 src 已赋值
        });
      }
    },
    /**
     * 播放上一集
     */
    playPreviousEpisode: function playPreviousEpisode() {
      // 更新总列表索引（边界处理）
      this.originIndex = this.originIndex - 1 === -1 ? this.originData.length - 1 : this.originIndex - 1;
      // 更新videoIndex（0/1/2循环）
      this.videoIndex = this.videoIndex - 1 === -1 ? 2 : this.videoIndex - 1;
      // 重新初始化3个渲染用剧集
      this.initSwiperData(this.originIndex);
      // 更新轮播索引
      this.currentSwiperIndex = this.videoIndex;
      // 更新当前剧集
      this.updateCurrentEpisode();
    },
    /**
     * 播放下一集
     */
    playNextEpisode: function playNextEpisode() {
      // 更新总列表索引（边界处理）
      this.originIndex = this.originIndex + 1 === this.originData.length ? 0 : this.originIndex + 1;
      // 更新videoIndex（0/1/2循环）
      this.videoIndex = this.videoIndex + 1 === 3 ? 0 : this.videoIndex + 1;
      // 重新初始化3个渲染用剧集
      this.initSwiperData(this.originIndex);
      // 更新轮播索引
      this.currentSwiperIndex = this.videoIndex;
      // 更新当前剧集
      this.updateCurrentEpisode();
    },
    /**
     * 播放指定集数
     * @param {number} episodeNumber - 要播放的集数
     */
    playSpecificEpisode: function playSpecificEpisode(episodeNumber) {
      // 找到指定集在总列表的索引
      var targetIndex = this.originData.findIndex(function (e) {
        return e.episodeNumber === episodeNumber;
      });
      if (targetIndex !== -1) {
        this.originIndex = targetIndex;
        // 重置videoIndex为0（默认当前集在0号位）
        this.videoIndex = 0;
        // 重新初始化3个渲染用剧集
        this.initSwiperData(this.originIndex);
        // 更新轮播索引
        this.currentSwiperIndex = 0;
        // 更新当前剧集
        this.updateCurrentEpisode();
      }
      this.showEpisodeList = false;
    },
    // ======================================
    // ========== 轮播相关方法（重写核心逻辑） ==========
    // ======================================
    /**
     * 轮播图切换事件处理（核心：判断滑动方向，更新索引）
     * @param {Object} e - 事件对象
     */
    onSwiperChange: function onSwiperChange(e) {
      var newIndex = e.detail.current;
      var originDataLength = this.originData.length;
      if (originDataLength === 0) return;

      // 判断滑动方向：向下滑（下一集）
      if (this.videoIndex - newIndex === 2 || this.videoIndex - newIndex === -1) {
        this.originIndex = this.originIndex + 1 === originDataLength ? 0 : this.originIndex + 1;
        this.videoIndex = this.videoIndex + 1 === 3 ? 0 : this.videoIndex + 1;
      }
      // 向上滑（上一集）
      else if (this.videoIndex - newIndex === -2 || this.videoIndex - newIndex === 1) {
        this.originIndex = this.originIndex - 1 === -1 ? originDataLength - 1 : this.originIndex - 1;
        this.videoIndex = this.videoIndex - 1 === -1 ? 2 : this.videoIndex - 1;
      }

      // 更新轮播索引
      this.currentSwiperIndex = newIndex;
      // 重新初始化3个渲染用剧集
      this.initSwiperData(this.originIndex);
      // 提示切换结果
      uni.showToast({
        title: "\u7B2C".concat(this.currentEpisodeNumber, "\u96C6"),
        icon: 'none'
      });
    },
    /**
     * 轮播图过渡事件 - 滑动过程中暂停播放
     * @param {Object} e - 事件对象
     */
    onSwiperTransition: function onSwiperTransition(e) {
      try {
        // 暂停所有视频，避免在滑动过程中多个视频同时播放
        Object.values(this.videoContexts).forEach(function (context) {
          try {
            context.pause();
          } catch (e) {}
        });
      } catch (e) {}
    },
    // ======================================
    // ========== 原有方法（无修改，保留） ==========
    // ======================================
    /**
     * 切换播放/暂停状态
     */
    togglePlayPause: function togglePlayPause() {
      var _this6 = this;
      // 关闭弹窗
      if (this.showCommentsPanel || this.showEpisodeList) {
        this.showCommentsPanel = false;
        this.showEpisodeList = false;
        this.showSpeedMenu = false;
        return;
      }

      // 确保视频上下文正确
      if (!this.videoContext) {
        var videoId = 'videoPlayer-' + this.currentEpisode.id;
        this.videoContext = this.videoContexts[videoId] || uni.createVideoContext(videoId);
        if (!this.videoContext) {
          console.log('无法获取视频上下文');
          return;
        }
      }

      // 切换播放状态
      if (this.isPlaying) {
        try {
          this.videoContext.pause();
        } catch (e) {
          console.log('暂停视频失败:', e);
        }
      } else {
        try {
          this.videoContext.play();
        } catch (e) {
          console.log('播放视频失败:', e);
        }
      }
      this.showPlayButton = true;

      // 自动隐藏播放按钮
      clearTimeout(this.hidePlayButtonTimer);
      this.hidePlayButtonTimer = setTimeout(function () {
        _this6.showPlayButton = false;
      }, 1500);

      // 重置控制栏隐藏定时器
      this.resetHideControlsTimer();
    },
    /**
     * 点击视频区域事件
     * @param {Object} e - 事件对象
     */
    onVideoClick: function onVideoClick(e) {
      // 确保视频上下文正确
      if (!this.videoContext) {
        var videoId = 'videoPlayer-' + this.currentEpisode.id;
        this.videoContext = this.videoContexts[videoId] || uni.createVideoContext(videoId);
      }
      if (!this.showControls) {
        // 显示控制栏
        this.showControls = true;
        this.resetHideControlsTimer();
      } else {
        // 切换播放/暂停
        this.togglePlayPause();
      }
    },
    /**
     * 重置控制栏自动隐藏定时器
     */
    resetHideControlsTimer: function resetHideControlsTimer() {
      var _this7 = this;
      clearTimeout(this.hideControlsTimer);
      this.hideControlsTimer = setTimeout(function () {
        _this7.showControls = false;
      }, 2000);
    },
    /**
     * 切换点赞状态
     */
    toggleLike: function toggleLike() {
      this.resetHideControlsTimer();
      this.isLiked = !this.isLiked;
      this.likeCount += this.isLiked ? 1 : -1;
      uni.showToast({
        title: this.isLiked ? '已点赞' : '取消点赞',
        icon: 'success'
      });
    },
    /**
     * 分享功能
     */
    onShare: function onShare() {
      this.resetHideControlsTimer();
      uni.share({
        provider: 'weixin',
        scene: 'WXSceneSession',
        type: 0,
        title: "\u6211\u6B63\u5728\u770B\u7B2C".concat(this.currentEpisode.episodeNumber, "\u96C6\uFF1A").concat(this.currentEpisode.title),
        desc: '精彩短剧，快来一起看！',
        path: "/pages/player/player?id=".concat(this.dramaId, "&episodeNumber=").concat(this.currentEpisode.episodeNumber),
        imageUrl: '',
        success: function success() {
          uni.showToast({
            title: '分享成功',
            icon: 'success'
          });
        },
        fail: function fail() {
          uni.showToast({
            title: '分享失败',
            icon: 'none'
          });
        }
      });
    },
    /**
     * 切换倍速菜单显示状态
     */
    toggleSpeedMenu: function toggleSpeedMenu() {
      this.resetHideControlsTimer();
      this.showSpeedMenu = !this.showSpeedMenu;
      this.showEpisodeList = false;
      this.showCommentsPanel = false;
    },
    /**
     * 设置播放速度
     * @param {number} rate - 播放倍速
     */
    setPlaybackRate: function setPlaybackRate(rate) {
      this.resetHideControlsTimer();
      this.playbackRate = rate;
      this.videoContext.playbackRate(rate);
      this.showSpeedMenu = false;
      uni.showToast({
        title: "".concat(rate, "x"),
        icon: 'none'
      });
    },
    /**
     * 返回首页
     */
    goBackHome: function goBackHome() {
      this.resetHideControlsTimer();
      uni.switchTab({
        url: '/pages/index/index'
      });
    },
    // ======================================
    // ========== 进度条相关方法 ==========
    // ======================================
    /**
     * 格式化时间为 MM:SS 格式
     * @param {number} seconds - 秒数
     * @returns {string} 格式化后的时间字符串
     */
    formatTime: function formatTime(seconds) {
      if (!seconds || isNaN(seconds)) {
        return '00:00';
      }
      var minutes = Math.floor(seconds / 60);
      var remainingSeconds = Math.floor(seconds % 60);
      return "".concat(minutes.toString().padStart(2, '0'), ":").concat(remainingSeconds.toString().padStart(2, '0'));
    },
    /**
     * 点击进度条跳转播放位置
     * @param {Object} e - 点击事件对象
     */
    onProgressBarClick: function onProgressBarClick(e) {
      this.resetHideControlsTimer();
      e.stopPropagation();
      e.preventDefault();

      // 计算点击位置百分比
      var track = e.currentTarget;
      var rect = track.getBoundingClientRect();
      var clickX = e.clientX || e.touches[0].clientX;
      var relativeX = Math.max(0, Math.min(clickX - rect.left, rect.width));
      var percent = relativeX / rect.width * 100;
      var value = Math.max(0, Math.min(100, percent));

      // 更新进度
      this.progress = value;
      this.bufferedProgress = Math.min(value + 10, 100);
      if (this.duration > 0) {
        var seekTime = value * this.duration / 100;
        this.currentTime = seekTime;
        this.videoContext.seek(seekTime);
        this.videoContext.play();
        this.isPlaying = true;
      }
    },
    /**
     * 进度条滑块触摸开始
     * @param {Object} e - 触摸事件对象
     */
    onHandleTouchStart: function onHandleTouchStart(e) {
      this.touchStartX = e.touches[0].clientX;
      this.touchStartProgress = this.progress;
    },
    /**
     * 进度条滑块触摸移动
     * @param {Object} e - 触摸事件对象
     */
    onHandleTouchMove: function onHandleTouchMove(e) {
      var _this8 = this;
      var touchX = e.touches[0].clientX;
      var deltaX = touchX - this.touchStartX;

      // 计算新进度
      var progressBar = uni.createSelectorQuery().in(this).select('.progress-track');
      progressBar.boundingClientRect(function (rect) {
        if (rect) {
          var percentChange = deltaX / rect.width * 100;
          var newValue = _this8.touchStartProgress + percentChange;
          newValue = Math.max(0, Math.min(100, newValue));
          _this8.progress = newValue;
          if (_this8.duration > 0) {
            _this8.currentTime = newValue * _this8.duration / 100;
          }
        }
      }).exec();
    },
    /**
     * 进度条滑块触摸结束
     * @param {Object} e - 触摸事件对象
     */
    onHandleTouchEnd: function onHandleTouchEnd(e) {
      if (this.duration > 0) {
        var seekTime = this.progress * this.duration / 100;
        this.videoContext.seek(seekTime);
        this.currentTime = seekTime;
        this.bufferedProgress = Math.min(this.progress + 10, 100);
        this.videoContext.play();
        this.isPlaying = true;
      }
    },
    // ======================================
    // ========== 视频事件回调 ==========
    // ======================================
    /**
     * 视频播放错误处理
     * @param {Object} e - 错误事件对象
     */
    onVideoError: function onVideoError(e) {
      var _this9 = this;
      console.log('视频播放错误 - 错误对象:', e);
      console.log('视频播放错误 - 错误类型:', e.detail ? e.detail.errMsg : '未知错误');
      console.log('当前视频URL:', this.currentEpisode.videoUrl);

      // 使用备用视频地址
      if (this.currentEpisode.videoUrl.startsWith('/static/mp4/')) {
        console.log('尝试使用回退视频URL...');
        this.currentEpisode.videoUrl = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
        uni.showToast({
          title: '本地视频加载失败，使用回退视频',
          icon: 'none'
        });

        // 重新初始化视频上下文
        setTimeout(function () {
          var videoId = 'videoPlayer-' + _this9.currentEpisode.id;
          _this9.videoContext = _this9.videoContexts[videoId] || uni.createVideoContext(videoId);
        }, 100);
      } else {
        this.playStatus = '播放错误';
        this.isPlaying = false;
        uni.showToast({
          title: '视频加载失败',
          icon: 'none'
        });
      }
    },
    /**
     * 视频加载成功处理
     * @param {Object} e - 加载事件对象
     */
    onVideoLoaded: function onVideoLoaded(e) {
      console.log('视频加载成功:', e);
      this.playStatus = '加载成功';
      this.duration = e.detail.duration; // 获取总时长
      // 移除自动设置isPlaying为true的逻辑，由播放控制逻辑管理
    },
    /**
     * 视频播放时间更新
     * @param {Object} e - 时间更新事件对象
     */
    onVideoTimeUpdate: function onVideoTimeUpdate(e) {
      this.currentTime = e.detail.currentTime;
      // 更新进度百分比
      if (this.duration > 0) {
        this.progress = this.currentTime / this.duration * 100;
        // 模拟缓存进度
        var targetBufferedProgress = Math.min(this.progress + 20, 100);
        if (this.bufferedProgress < targetBufferedProgress) {
          this.bufferedProgress += 0.5;
          this.bufferedProgress = Math.min(this.bufferedProgress, targetBufferedProgress);
        }
      }
    },
    /**
     * 视频开始播放
     * @param {Object} e - 播放事件对象
     */
    onVideoPlay: function onVideoPlay(e) {
      console.log('视频开始播放:', e);
      this.playStatus = '正在播放';
      this.isPlaying = true;
    },
    /**
     * 视频暂停
     * @param {Object} e - 暂停事件对象
     */
    onVideoPause: function onVideoPause(e) {
      console.log('视频暂停:', e);
      this.playStatus = '已暂停';
      this.isPlaying = false;
    },
    /**
     * 视频播放结束
     */
    onVideoEnded: function onVideoEnded() {
      var _this10 = this;
      console.log('视频播放结束');
      this.isPlaying = false;
      uni.showToast({
        title: '当前集播放完毕',
        icon: 'none',
        duration: 500
      });

      // 自动播放下一集
      if (this.currentEpisodeNumber < this.totalEpisodes) {
        setTimeout(function () {
          _this10.playNextEpisode();
        }, 500); // 延迟500ms切换，让用户看到播放完毕的提示
      }
    },
    // ======================================
    // ========== 选集列表相关方法 ==========
    // ======================================
    /**
     * 切换选集列表显示状态
     */
    toggleEpisodeList: function toggleEpisodeList() {
      this.resetHideControlsTimer();
      this.$set(this, 'showEpisodeList', !this.showEpisodeList);
      this.$set(this, 'showCommentsPanel', false);
      this.$set(this, 'showSpeedMenu', false);
      clearTimeout(this.hidePlayButtonTimer);
      this.showPlayButton = false;
    },
    // ======================================
    // ========== 评论相关方法 ==========
    // ======================================
    /**
     * 显示评论面板
     */
    showComments: function showComments() {
      this.resetHideControlsTimer();
      this.showCommentsPanel = true;
      this.showEpisodeList = false;
      this.showSpeedMenu = false;
      clearTimeout(this.hidePlayButtonTimer);
      this.showPlayButton = false;
    },
    /**
     * 隐藏评论面板
     */
    hideComments: function hideComments() {
      this.resetHideControlsTimer();
      this.showCommentsPanel = false;
      this.showSpeedMenu = false;
    },
    /**
     * 加载评论数据
     */
    loadComments: function loadComments() {
      var _this11 = this;
      console.log('加载评论数据，dramaId:', this.dramaId, 'episodeId:', this.currentEpisode.id);
      uni.request({
        url: "".concat(_index.API_BASE_URL, "/comment/drama/").concat(this.dramaId, "/episode/").concat(this.currentEpisode.id),
        method: 'GET',
        success: function success(res) {
          console.log('评论数据加载成功:', res);
          if (res.data && res.data.success && res.data.data) {
            _this11.comments = res.data.data.map(function (comment) {
              return {
                id: comment.id,
                userName: comment.userName,
                content: comment.content,
                time: comment.timeString,
                likeCount: comment.likeCount,
                isLiked: comment.isLiked
              };
            });
            _this11.commentCount = res.data.count || _this11.comments.length;
          }
        },
        fail: function fail(err) {
          console.log('评论数据加载失败:', err);
        }
      });
    },
    /**
     * 点赞评论
     * @param {string} commentId - 评论ID
     */
    likeComment: function likeComment(commentId) {
      this.resetHideControlsTimer();
      var comment = this.comments.find(function (c) {
        return c.id === commentId;
      });
      if (comment) {
        // 本地更新
        var newLikeCount = comment.isLiked ? comment.likeCount - 1 : comment.likeCount + 1;
        comment.isLiked = !comment.isLiked;
        comment.likeCount = newLikeCount;

        // 后端同步
        uni.request({
          url: "".concat(_index.API_BASE_URL, "/comment/like/").concat(commentId),
          method: 'POST',
          data: {
            likeCount: newLikeCount
          },
          success: function success(res) {
            console.log('点赞状态更新成功:', res);
            if (!res.data || !res.data.success) {
              // 回滚状态
              comment.isLiked = !comment.isLiked;
              comment.likeCount = comment.isLiked ? newLikeCount + 1 : newLikeCount - 1;
              uni.showToast({
                title: '点赞失败',
                icon: 'none'
              });
            }
          },
          fail: function fail(err) {
            console.log('点赞状态更新失败:', err);
            // 回滚状态
            comment.isLiked = !comment.isLiked;
            comment.likeCount = comment.isLiked ? newLikeCount + 1 : newLikeCount - 1;
            uni.showToast({
              title: '网络错误，点赞失败',
              icon: 'none'
            });
          }
        });
      }
    },
    /**
     * 发送评论
     */
    sendComment: function sendComment() {
      var _this12 = this;
      this.resetHideControlsTimer();
      var commentContent = this.newComment.trim();

      // 验证
      if (!commentContent) {
        uni.showToast({
          title: '评论内容不能为空',
          icon: 'none'
        });
        return;
      }
      if (commentContent.length > 200) {
        uni.showToast({
          title: '评论内容不能超过200字',
          icon: 'none'
        });
        return;
      }

      // 发送评论
      uni.request({
        url: "".concat(_index.API_BASE_URL, "/comment/add"),
        method: 'POST',
        data: {
          dramaId: this.dramaId,
          episodeId: this.currentEpisode.id,
          userName: "当前用户",
          content: commentContent
        },
        success: function success(res) {
          console.log('评论发送成功:', res);
          if (res.data && res.data.success) {
            _this12.newComment = ""; // 清空输入
            _this12.loadComments(); // 重新加载评论
            uni.showToast({
              title: '评论成功',
              icon: 'success',
              duration: 1500
            });

            // 滚动到顶部
            setTimeout(function () {
              uni.pageScrollTo({
                scrollTop: 0,
                duration: 300
              });
            }, 100);
          } else {
            uni.showToast({
              title: res.data.message || '评论失败',
              icon: 'none'
            });
          }
        },
        fail: function fail(err) {
          console.log('评论发送失败:', err);
          uni.showToast({
            title: '网络错误，评论失败',
            icon: 'none'
          });
        }
      });
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 88:
/*!**************************************************************************************************!*\
  !*** D:/uniappProjects/miniVideo/front/pages/player/player.vue?vue&type=style&index=0&lang=css& ***!
  \**************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./player.vue?vue&type=style&index=0&lang=css& */ 89);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_player_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 89:
/*!******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/uniappProjects/miniVideo/front/pages/player/player.vue?vue&type=style&index=0&lang=css& ***!
  \******************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[82,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/player/player.js.map