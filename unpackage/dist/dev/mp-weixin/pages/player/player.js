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
  var l0 = _vm.__map(_vm.episodes, function (episode, __i1__) {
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
      dramaId: '',
      currentEpisodeNumber: 1,
      totalEpisodes: 0,
      currentEpisode: {
        id: "1",
        dramaId: "",
        episodeNumber: 1,
        title: "第一集：相遇",
        videoUrl: "/static/mp4/1.mp4",
        duration: 600
      },
      episodes: [],
      playStatus: '初始化中',
      showPlayButton: false,
      videoContext: null,
      videoContexts: {},
      // 存储所有视频的上下文
      touchStartY: 0,
      touchEndY: 0,
      // 轮播图相关状态
      currentSwiperIndex: 0,
      // 新添加的状态
      isPlaying: true,
      isLiked: false,
      likeCount: 1234,
      commentCount: 567,
      showEpisodeList: false,
      showCommentsPanel: false,
      showSpeedMenu: false,
      playbackRate: 1.0,
      playbackRates: [0.5, 0.75, 1.0, 1.25, 1.5, 2.0],
      hidePlayButtonTimer: null,
      // 控制按钮显示/隐藏状态
      showControls: true,
      // 自动隐藏定时器
      hideControlsTimer: null,
      // 视频进度相关属性
      currentTime: 0,
      duration: 0,
      progress: 0,
      // 缓存进度
      bufferedProgress: 0,
      // 评论数据
      comments: [],
      newComment: ""
    };
  },
  /**
   * 页面加载时调用
   * @param {Object} options - 页面参数
   * @param {string} options.id - 剧集ID
   * @param {string} options.dramaId - 剧集ID（备用参数名）
   * @param {string} options.episodeNumber - 集数
   */
  onLoad: function onLoad(options) {
    this.dramaId = options.id || options.dramaId;
    this.currentEpisodeNumber = parseInt(options.episodeNumber) || 1;
    console.log('onLoad - Current episode number:', this.currentEpisodeNumber);
    console.log('onLoad - Current video URL:', this.currentEpisode.videoUrl);
    this.loadEpisodes();
    // 加载评论数据
    this.loadComments();
  },
  /**
   * 页面初次渲染完成时调用
   * 用于初始化视频上下文和启动自动隐藏定时器
   */
  onReady: function onReady() {
    var _this = this;
    // 为所有视频创建上下文
    this.episodes.forEach(function (episode) {
      if (episode && episode.id) {
        var videoId = 'videoPlayer-' + episode.id;
        _this.videoContexts[videoId] = uni.createVideoContext(videoId);
      }
    });
    // 获取当前视频上下文
    if (this.currentEpisode) {
      var videoId = 'videoPlayer-' + this.currentEpisode.id;
      this.videoContext = this.videoContexts[videoId];
      // 不自动播放视频，等待用户操作
      this.isPlaying = false;
    }
    // 启动自动隐藏定时器
    this.resetHideControlsTimer();
  },
  /**
   * 页面卸载时调用
   * 用于清除所有定时器，防止内存泄漏
   */
  onUnload: function onUnload() {
    // 清除定时器
    if (this.hideControlsTimer) {
      clearTimeout(this.hideControlsTimer);
    }
    if (this.hidePlayButtonTimer) {
      clearTimeout(this.hidePlayButtonTimer);
    }
  },
  computed: {
    // 格式化当前时间
    currentTimeFormatted: function currentTimeFormatted() {
      return this.formatTime(this.currentTime);
    },
    // 格式化总时长
    durationFormatted: function durationFormatted() {
      return this.formatTime(this.duration);
    }
  },
  methods: {
    /**
     * 加载剧集数据
     * 先获取短剧详情获取总集数，再获取剧集列表
     * 如果后端数据获取失败，使用本地模拟数据
     */
    loadEpisodes: function loadEpisodes() {
      var _this2 = this;
      // 先获取短剧详情，获取正确的总集数
      uni.request({
        url: "".concat(_index.API_BASE_URL, "/drama/detail/").concat(this.dramaId),
        method: 'GET',
        success: function success(detailRes) {
          console.log('短剧详情请求成功:', detailRes);
          if (detailRes.data && detailRes.data.data) {
            // 设置正确的总集数
            _this2.totalEpisodes = detailRes.data.data.totalEpisodes || 20;
          }

          // 然后获取剧集列表
          uni.request({
            url: "".concat(_index.API_BASE_URL, "/episode/list/").concat(_this2.dramaId),
            method: 'GET',
            success: function success(res) {
              console.log('剧集列表请求成功:', res);
              if (res.data && res.data.data && res.data.data.length > 0) {
                // 使用后端返回的剧集数据
                _this2.episodes = res.data.data;
              } else {
                // 使用本地模拟数据
                _this2.episodes = _this2.getMockEpisodes();
              }
              // 为新加载的剧集创建视频上下文
              _this2.episodes.forEach(function (episode) {
                if (episode && episode.id) {
                  var videoId = 'videoPlayer-' + episode.id;
                  _this2.videoContexts[videoId] = uni.createVideoContext(videoId);
                }
              });
              _this2.updateCurrentEpisode();
              // 打印episodes
              console.log('episodes:', _this2.episodes);
            },
            fail: function fail(err) {
              console.log('剧集列表请求失败:', err);
              // 使用本地模拟数据
              _this2.episodes = _this2.getMockEpisodes();
              _this2.updateCurrentEpisode();
              // 为新加载的剧集创建视频上下文
              _this2.episodes.forEach(function (episode) {
                if (episode && episode.id) {
                  var videoId = 'videoPlayer-' + episode.id;
                  _this2.videoContexts[videoId] = uni.createVideoContext(videoId);
                }
              });
              // 打印episodes
              console.log('episodes:', _this2.episodes);
            }
          });
        },
        fail: function fail(err) {
          console.log('短剧详情请求失败:', err);
          // 使用默认值
          _this2.totalEpisodes = 20;

          // 获取剧集列表
          uni.request({
            url: "".concat(_index.API_BASE_URL, "/episode/list/").concat(_this2.dramaId),
            method: 'GET',
            success: function success(res) {
              console.log('剧集列表请求成功:', res);
              if (res.data && res.data.data && res.data.data.length > 0) {
                // 使用后端返回的剧集数据
                _this2.episodes = res.data.data;
              } else {
                // 使用本地模拟数据
                _this2.episodes = _this2.getMockEpisodes();
              }
              _this2.updateCurrentEpisode();
              // 为新加载的剧集创建视频上下文
              _this2.episodes.forEach(function (episode) {
                if (episode && episode.id) {
                  var videoId = 'videoPlayer-' + episode.id;
                  _this2.videoContexts[videoId] = uni.createVideoContext(videoId);
                }
              });
              // 打印episodes
              console.log('episodes:', _this2.episodes);
            },
            fail: function fail(err) {
              console.log('剧集列表请求失败:', err);
              // 使用本地模拟数据
              _this2.episodes = _this2.getMockEpisodes();
              _this2.updateCurrentEpisode();
              // 为新加载的剧集创建视频上下文
              _this2.episodes.forEach(function (episode) {
                if (episode && episode.id) {
                  var videoId = 'videoPlayer-' + episode.id;
                  _this2.videoContexts[videoId] = uni.createVideoContext(videoId);
                }
              });
              // 打印episodes
              console.log('episodes:', _this2.episodes);
            }
          });
        }
      });
    },
    /**
    * 更新当前剧集信息
    * 根据currentEpisodeNumber查找并更新当前剧集
    * 重置视频播放状态、进度条状态
    * 重新加载评论数据和视频
    */
    updateCurrentEpisode: function updateCurrentEpisode() {
      var _this3 = this;
      var episode = this.episodes.find(function (e) {
        return e.episodeNumber === _this3.currentEpisodeNumber;
      });
      if (episode) {
        // 保存当前剧集信息
        this.currentEpisode = episode;

        // 显示控制按钮
        this.showControls = true;
        // 重置自动隐藏定时器
        this.resetHideControlsTimer();

        // 重置视频播放状态
        this.isPlaying = false;
        this.playbackRate = 1.0;
        this.showSpeedMenu = false;
        this.showEpisodeList = false;
        this.showCommentsPanel = false;
        // 重置进度条和缓存条状态
        this.progress = 0;
        this.bufferedProgress = 0;
        this.currentTime = 0;
        this.duration = 0;

        // 重新加载评论数据
        this.loadComments();

        // 暂停所有视频
        Object.values(this.videoContexts).forEach(function (context) {
          try {
            context.pause();
          } catch (e) {
            // 忽略暂停错误
          }
        });

        // 更新视频上下文
        setTimeout(function () {
          try {
            var videoId = 'videoPlayer-' + episode.id;
            _this3.videoContext = _this3.videoContexts[videoId];
            if (_this3.videoContext) {
              // 设置播放位置为0（从头开始）
              _this3.videoContext.seek(0);
              // 重新设置播放速率
              _this3.videoContext.playbackRate(_this3.playbackRate);
              // 自动播放新的剧集
              _this3.videoContext.play();
              _this3.isPlaying = true;
            }
          } catch (e) {
            console.log('视频播放控制错误:', e);
          }
        }, 200);
      }
    },
    /**
     * 播放上一集
     * 如果当前不是第一集，则切换到上一集
     */
    playPreviousEpisode: function playPreviousEpisode() {
      if (this.currentEpisodeNumber > 1) {
        this.currentEpisodeNumber--;
        this.updateCurrentEpisode();
      }
    },
    /**
     * 播放下一集
     * 如果当前不是最后一集，则切换到下一集
     */
    playNextEpisode: function playNextEpisode() {
      if (this.currentEpisodeNumber < this.totalEpisodes) {
        this.currentEpisodeNumber++;
        this.updateCurrentEpisode();
      }
    },
    /**
     * 播放指定集数
     * @param {number} episodeNumber - 要播放的集数
     */
    playSpecificEpisode: function playSpecificEpisode(episodeNumber) {
      this.currentEpisodeNumber = episodeNumber;
      // 查找对应集数的索引并更新轮播图位置
      var index = this.episodes.findIndex(function (e) {
        return e.episodeNumber === episodeNumber;
      });
      if (index !== -1) {
        this.currentSwiperIndex = index;
      }
      this.updateCurrentEpisode();
      this.showEpisodeList = false;
    },
    /**
     * 获取模拟剧集数据
     * 当后端剧集数据获取失败时使用
     * @returns {Array} 模拟的剧集数据数组
     */
    getMockEpisodes: function getMockEpisodes() {
      var episodes = [];
      for (var i = 1; i <= this.totalEpisodes; i++) {
        // 使用本地mp4文件夹中的视频文件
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
     * 点击进度条跳转
     * @param {Object} e - 点击事件对象
     * @param {Object} e.currentTarget - 当前目标元素
     * @param {number} e.clientX - 点击的X坐标
     * @param {Array} e.touches - 触摸点数组
     */
    onProgressBarClick: function onProgressBarClick(e) {
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      // 阻止事件冒泡和默认行为
      e.stopPropagation();
      e.preventDefault();

      // 获取进度条轨道的位置和尺寸
      var track = e.currentTarget;
      var rect = track.getBoundingClientRect();

      // 计算点击位置相对于进度条的百分比
      var clickX = e.clientX || e.touches[0].clientX;
      var relativeX = Math.max(0, Math.min(clickX - rect.left, rect.width));
      var percent = relativeX / rect.width * 100;
      var value = Math.max(0, Math.min(100, percent));

      // 直接更新进度值，确保UI立即响应
      this.progress = value;

      // 更新缓存进度，确保缓存条跟上点击后的位置
      // 模拟新位置的缓存情况
      this.bufferedProgress = Math.min(value + 10, 100);
      if (this.duration > 0) {
        var seekTime = value * this.duration / 100;
        // 更新当前时间显示
        this.currentTime = seekTime;
        // 跳转到指定位置
        this.videoContext.seek(seekTime);

        // 强制继续播放
        this.videoContext.play();
        // 更新播放状态
        this.isPlaying = true;
      }
    },
    /**
     * 滑块触摸开始
     * @param {Object} e - 触摸事件对象
     * @param {Array} e.touches - 触摸点数组
     * @param {Object} e.touches[0] - 第一个触摸点
     * @param {number} e.touches[0].clientX - 触摸点的X坐标
     */
    onHandleTouchStart: function onHandleTouchStart(e) {
      // 记录触摸开始位置
      this.touchStartX = e.touches[0].clientX;
      this.touchStartProgress = this.progress;
    },
    /**
     * 滑块触摸移动
     * @param {Object} e - 触摸事件对象
     * @param {Array} e.touches - 触摸点数组
     * @param {Object} e.touches[0] - 第一个触摸点
     * @param {number} e.touches[0].clientX - 触摸点的X坐标
     */
    onHandleTouchMove: function onHandleTouchMove(e) {
      var _this4 = this;
      // 计算触摸移动距离
      var touchX = e.touches[0].clientX;
      var deltaX = touchX - this.touchStartX;

      // 获取进度条宽度
      var progressBar = uni.createSelectorQuery().in(this).select('.progress-track');
      progressBar.boundingClientRect(function (rect) {
        if (rect) {
          // 计算新的进度值
          var percentChange = deltaX / rect.width * 100;
          var newValue = _this4.touchStartProgress + percentChange;
          newValue = Math.max(0, Math.min(100, newValue));

          // 更新进度
          _this4.progress = newValue;
          // 更新当前时间显示
          if (_this4.duration > 0) {
            _this4.currentTime = newValue * _this4.duration / 100;
          }
        }
      }).exec();
    },
    /**
     * 滑块触摸结束
     * @param {Object} e - 触摸事件对象
     */
    onHandleTouchEnd: function onHandleTouchEnd(e) {
      // 应用最终进度值
      if (this.duration > 0) {
        var seekTime = this.progress * this.duration / 100;
        this.videoContext.seek(seekTime);
        this.currentTime = seekTime;

        // 更新缓存进度，确保缓存条跟上拖动后的位置
        // 模拟新位置的缓存情况
        this.bufferedProgress = Math.min(this.progress + 10, 100);

        // 强制继续播放
        this.videoContext.play();
        // 更新播放状态
        this.isPlaying = true;
      }
    },
    /**
     * 视频播放错误处理
     * @param {Object} e - 错误事件对象
     * @param {Object} e.detail - 错误详情
     * @param {string} e.detail.errMsg - 错误信息
     */
    onVideoError: function onVideoError(e) {
      var _this5 = this;
      console.log('视频播放错误 - 错误对象:', e);
      console.log('视频播放错误 - 错误类型:', e.detail ? e.detail.errMsg : '未知错误');
      console.log('当前视频URL:', this.currentEpisode.videoUrl);

      // 尝试使用已知能正常工作的视频URL作为回退
      if (this.currentEpisode.videoUrl.startsWith('/static/mp4/')) {
        console.log('尝试使用回退视频URL...');
        this.currentEpisode.videoUrl = 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4';
        uni.showToast({
          title: '本地视频加载失败，使用回退视频',
          icon: 'none'
        });

        // 重新加载视频
        setTimeout(function () {
          var videoId = 'videoPlayer-' + _this5.currentEpisode.id;
          _this5.videoContext = _this5.videoContexts[videoId] || uni.createVideoContext(videoId);
          // 不自动播放，等待用户操作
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
     * @param {Object} e - 加载成功事件对象
     * @param {Object} e.detail - 事件详情
     * @param {number} e.detail.duration - 视频总时长（秒）
     */
    onVideoLoaded: function onVideoLoaded(e) {
      console.log('视频加载成功:', e);
      this.playStatus = '加载成功';
      this.isPlaying = true;
      // 获取视频总时长
      this.duration = e.detail.duration;
      uni.showToast({
        title: '视频加载成功',
        icon: 'success'
      });
    },
    /**
     * 视频播放时间更新事件
     * @param {Object} e - 时间更新事件对象
     * @param {Object} e.detail - 事件详情
     * @param {number} e.detail.currentTime - 当前播放时间（秒）
     */
    onVideoTimeUpdate: function onVideoTimeUpdate(e) {
      // 更新当前播放时间
      this.currentTime = e.detail.currentTime;
      // 计算进度百分比
      if (this.duration > 0) {
        this.progress = this.currentTime / this.duration * 100;
        // 模拟缓存进度（实际项目中应该从视频元素获取真实的缓存数据）
        // 使用平滑的缓存增长逻辑，避免跳动
        var targetBufferedProgress = Math.min(this.progress + 20, 100);
        if (this.bufferedProgress < targetBufferedProgress) {
          // 缓存在播放进度之前，缓慢增长
          this.bufferedProgress += 0.5;
          this.bufferedProgress = Math.min(this.bufferedProgress, targetBufferedProgress);
        }
      }
    },
    /**
     * 视频开始播放事件
     * @param {Object} e - 播放事件对象
     */
    onVideoPlay: function onVideoPlay(e) {
      console.log('视频开始播放:', e);
      this.playStatus = '正在播放';
      this.isPlaying = true;
    },
    /**
    * 播放暂停事件
    * @param {Object} e - 暂停事件对象
    */
    onVideoPause: function onVideoPause(e) {
      console.log('视频暂停:', e);
      this.playStatus = '已暂停';
      this.isPlaying = false;
    },
    // 返回首页
    goBackHome: function goBackHome() {
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      uni.switchTab({
        url: '/pages/index/index'
      });
    },
    // 切换播放/暂停
    togglePlayPause: function togglePlayPause() {
      var _this6 = this;
      // 如果评论面板或剧集列表显示，则关闭它们
      if (this.showCommentsPanel || this.showEpisodeList) {
        this.showCommentsPanel = false;
        this.showEpisodeList = false;
        this.showSpeedMenu = false;
        return;
      }

      // 否则执行正常的播放/暂停逻辑
      if (this.isPlaying) {
        this.videoContext.pause();
      } else {
        this.videoContext.play();
      }
      this.showPlayButton = true;

      // 清除之前的定时器
      clearTimeout(this.hidePlayButtonTimer);

      // 1.5秒后自动隐藏播放按钮
      this.hidePlayButtonTimer = setTimeout(function () {
        _this6.showPlayButton = false;
      }, 1500);

      // 重置控制按钮自动隐藏定时器
      this.resetHideControlsTimer();
    },
    // 点击视频区域
    onVideoClick: function onVideoClick(e) {
      // 如果控制按钮隐藏，则显示它们
      if (!this.showControls) {
        this.showControls = true;
        // 重置自动隐藏定时器
        this.resetHideControlsTimer();
      } else {
        // 如果控制按钮显示，则执行播放/暂停操作
        this.togglePlayPause();
      }
    },
    // 轮播图切换事件
    onSwiperChange: function onSwiperChange(e) {
      var newIndex = e.detail.current;
      var episode = this.episodes[newIndex];
      if (episode && episode.episodeNumber !== this.currentEpisodeNumber) {
        // 暂停所有视频
        Object.values(this.videoContexts).forEach(function (context) {
          try {
            context.pause();
          } catch (e) {
            // 忽略暂停错误
          }
        });
        // 更新剧集信息
        this.currentEpisodeNumber = episode.episodeNumber;
        this.updateCurrentEpisode();
        uni.showToast({
          title: "\u7B2C".concat(this.currentEpisodeNumber, "\u96C6"),
          icon: 'none'
        });
      }
      this.currentSwiperIndex = newIndex;
    },
    // 轮播图过渡事件 - 滑动过程中处理
    onSwiperTransition: function onSwiperTransition(e) {
      // 滑动过程中，确保只有当前集在播放
      // 暂停当前视频，直到滑动完成
      try {
        this.videoContext.pause();
      } catch (e) {
        // 忽略暂停错误
      }
    },
    // 重置自动隐藏定时器
    resetHideControlsTimer: function resetHideControlsTimer() {
      var _this7 = this;
      // 清除之前的定时器
      if (this.hideControlsTimer) {
        clearTimeout(this.hideControlsTimer);
      }
      // 设置新的定时器，2秒后隐藏控制按钮
      this.hideControlsTimer = setTimeout(function () {
        _this7.showControls = false;
      }, 2000);
    },
    // 处理滑动手势
    handleSwipeGesture: function handleSwipeGesture() {
      var _this8 = this;
      var deltaY = this.touchEndY - this.touchStartY;
      var swipeThreshold = 100; // 滑动阈值

      // 启用过渡动画
      this.carouselTransition = 'transform 0.3s ease-out';
      if (Math.abs(deltaY) > swipeThreshold) {
        // 关闭所有弹窗
        this.showEpisodeList = false;
        this.showCommentsPanel = false;
        this.showSpeedMenu = false;
        if (deltaY < 0) {
          // 向上滑动，下一集
          if (this.currentEpisodeNumber < this.totalEpisodes) {
            // 动画切换到下一集
            this.carouselOffset = -window.innerHeight;
            setTimeout(function () {
              _this8.playNextEpisode();
              _this8.carouselOffset = 0;
              uni.showToast({
                title: "\u7B2C".concat(_this8.currentEpisodeNumber, "\u96C6"),
                icon: 'none'
              });
            }, 300);
          }
        } else {
          // 向下滑动，上一集
          if (this.currentEpisodeNumber > 1) {
            // 动画切换到上一集
            this.carouselOffset = window.innerHeight;
            setTimeout(function () {
              _this8.playPreviousEpisode();
              _this8.carouselOffset = 0;
              uni.showToast({
                title: "\u7B2C".concat(_this8.currentEpisodeNumber, "\u96C6"),
                icon: 'none'
              });
            }, 300);
          }
        }
      } else {
        // 滑动距离不足，恢复原位
        this.carouselOffset = 0;
      }
    },
    // 切换点赞状态
    toggleLike: function toggleLike() {
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      this.isLiked = !this.isLiked;
      this.likeCount += this.isLiked ? 1 : -1;
      uni.showToast({
        title: this.isLiked ? '已点赞' : '取消点赞',
        icon: 'success'
      });
    },
    // 隐藏评论面板
    hideComments: function hideComments() {
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      // 确保状态正确更新
      this.showCommentsPanel = false;
      // 确保其他面板不会被意外影响
      this.showSpeedMenu = false;
    },
    // 切换剧集列表
    toggleEpisodeList: function toggleEpisodeList() {
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      // 使用$set确保状态正确更新
      this.$set(this, 'showEpisodeList', !this.showEpisodeList);
      this.$set(this, 'showCommentsPanel', false);
      this.$set(this, 'showSpeedMenu', false);

      // 防止自动隐藏播放按钮
      clearTimeout(this.hidePlayButtonTimer);
      this.showPlayButton = false;
    },
    // 分享功能
    onShare: function onShare() {
      // 重置自动隐藏定时器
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
    // 切换倍速菜单
    toggleSpeedMenu: function toggleSpeedMenu() {
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      this.showSpeedMenu = !this.showSpeedMenu;
      this.showEpisodeList = false;
      this.showCommentsPanel = false;
    },
    // 设置播放速度
    setPlaybackRate: function setPlaybackRate(rate) {
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      this.playbackRate = rate;
      this.videoContext.playbackRate(rate);
      this.showSpeedMenu = false;
      uni.showToast({
        title: "".concat(rate, "x"),
        icon: 'none'
      });
    },
    // 视频播放结束事件
    onVideoEnded: function onVideoEnded() {
      console.log('视频播放结束');
      this.isPlaying = false;

      // 视频播放结束后不再自动播放下一集
      // 只是显示提示信息
      uni.showToast({
        title: '当前集播放完毕',
        icon: 'none'
      });
    },
    // 点赞评论
    likeComment: function likeComment(commentId) {
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      var comment = this.comments.find(function (c) {
        return c.id === commentId;
      });
      if (comment) {
        // 计算新的点赞数
        var newLikeCount = comment.isLiked ? comment.likeCount - 1 : comment.likeCount + 1;
        // 先更新本地状态
        comment.isLiked = !comment.isLiked;
        comment.likeCount = newLikeCount;

        // 调用后端API更新点赞状态
        uni.request({
          url: "".concat(_index.API_BASE_URL, "/comment/like/").concat(commentId),
          method: 'POST',
          data: {
            likeCount: newLikeCount
          },
          success: function success(res) {
            console.log('点赞状态更新成功:', res);
            if (!res.data || !res.data.success) {
              // 如果后端更新失败，恢复本地状态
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
            // 如果网络错误，恢复本地状态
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
    // 发送评论
    sendComment: function sendComment() {
      var _this9 = this;
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      // 去除首尾空格
      var commentContent = this.newComment.trim();

      // 验证评论内容
      if (!commentContent) {
        uni.showToast({
          title: '评论内容不能为空',
          icon: 'none'
        });
        return;
      }

      // 限制评论长度
      if (commentContent.length > 200) {
        uni.showToast({
          title: '评论内容不能超过200字',
          icon: 'none'
        });
        return;
      }

      // 调用后端API发送评论
      uni.request({
        url: "".concat(_index.API_BASE_URL, "/comment/add"),
        method: 'POST',
        data: {
          dramaId: this.dramaId,
          episodeId: this.currentEpisode.id,
          userName: "当前用户",
          // 实际项目中应该从登录状态获取
          content: commentContent
        },
        success: function success(res) {
          console.log('评论发送成功:', res);
          if (res.data && res.data.success) {
            // 清空输入框
            _this9.newComment = "";
            // 重新加载评论数据
            _this9.loadComments();
            // 显示成功提示
            uni.showToast({
              title: '评论成功',
              icon: 'success',
              duration: 1500
            });

            // 自动滚动到顶部查看新评论
            setTimeout(function () {
              // 使用页面滚动到指定位置
              uni.pageScrollTo({
                scrollTop: 0,
                duration: 300
              });
            }, 100);
          } else {
            // 显示失败提示
            uni.showToast({
              title: res.data.message || '评论失败',
              icon: 'none'
            });
          }
        },
        fail: function fail(err) {
          console.log('评论发送失败:', err);
          // 显示失败提示
          uni.showToast({
            title: '网络错误，评论失败',
            icon: 'none'
          });
        }
      });
    },
    // 加载评论数据
    loadComments: function loadComments() {
      var _this10 = this;
      // 从后端加载评论数据
      console.log('加载评论数据，dramaId:', this.dramaId, 'episodeId:', this.currentEpisode.id);
      uni.request({
        url: "".concat(_index.API_BASE_URL, "/comment/drama/").concat(this.dramaId, "/episode/").concat(this.currentEpisode.id),
        method: 'GET',
        success: function success(res) {
          console.log('评论数据加载成功:', res);
          if (res.data && res.data.success && res.data.data) {
            // 更新评论数据
            _this10.comments = res.data.data.map(function (comment) {
              return {
                id: comment.id,
                userName: comment.userName,
                content: comment.content,
                time: comment.timeString,
                likeCount: comment.likeCount,
                isLiked: comment.isLiked
              };
            });
            // 更新评论数量
            _this10.commentCount = res.data.count || _this10.comments.length;
          }
        },
        fail: function fail(err) {
          console.log('评论数据加载失败:', err);
        }
      });
    },
    // 显示评论面板
    showComments: function showComments() {
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      // 确保状态正确更新
      this.showCommentsPanel = true;
      this.showEpisodeList = false;
      this.showSpeedMenu = false;

      // 防止自动隐藏播放按钮
      clearTimeout(this.hidePlayButtonTimer);
      this.showPlayButton = false;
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