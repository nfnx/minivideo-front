(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/watch/watch"],{

/***/ 65:
/*!**********************************************************************************!*\
  !*** D:/uniappProjects/miniVideo/front/main.js?{"page":"pages%2Fwatch%2Fwatch"} ***!
  \**********************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(wx, createPage) {

var _interopRequireDefault = __webpack_require__(/*! @babel/runtime/helpers/interopRequireDefault */ 4);
__webpack_require__(/*! uni-pages */ 26);
var _vue = _interopRequireDefault(__webpack_require__(/*! vue */ 25));
var _watch = _interopRequireDefault(__webpack_require__(/*! ./pages/watch/watch.vue */ 66));
// @ts-ignore
wx.__webpack_require_UNI_MP_PLUGIN__ = __webpack_require__;
createPage(_watch.default);
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/wx.js */ 1)["default"], __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["createPage"]))

/***/ }),

/***/ 66:
/*!***************************************************************!*\
  !*** D:/uniappProjects/miniVideo/front/pages/watch/watch.vue ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _watch_vue_vue_type_template_id_1fdc4fb4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./watch.vue?vue&type=template&id=1fdc4fb4& */ 67);
/* harmony import */ var _watch_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./watch.vue?vue&type=script&lang=js& */ 69);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _watch_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _watch_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _watch_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./watch.vue?vue&type=style&index=0&lang=css& */ 71);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/runtime/componentNormalizer.js */ 32);

var renderjs





/* normalize component */

var component = Object(_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_3__["default"])(
  _watch_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _watch_vue_vue_type_template_id_1fdc4fb4___WEBPACK_IMPORTED_MODULE_0__["render"],
  _watch_vue_vue_type_template_id_1fdc4fb4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null,
  false,
  _watch_vue_vue_type_template_id_1fdc4fb4___WEBPACK_IMPORTED_MODULE_0__["components"],
  renderjs
)

component.options.__file = "pages/watch/watch.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ 67:
/*!**********************************************************************************************!*\
  !*** D:/uniappProjects/miniVideo/front/pages/watch/watch.vue?vue&type=template&id=1fdc4fb4& ***!
  \**********************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_template_id_1fdc4fb4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./watch.vue?vue&type=template&id=1fdc4fb4& */ 68);
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_template_id_1fdc4fb4___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_template_id_1fdc4fb4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_template_id_1fdc4fb4___WEBPACK_IMPORTED_MODULE_0__["recyclableRender"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "components", function() { return _HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_uni_app_loader_page_meta_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_template_id_1fdc4fb4___WEBPACK_IMPORTED_MODULE_0__["components"]; });



/***/ }),

/***/ 68:
/*!**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-uni-app-loader/page-meta.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/uniappProjects/miniVideo/front/pages/watch/watch.vue?vue&type=template&id=1fdc4fb4& ***!
  \**********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns, recyclableRender, components */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "recyclableRender", function() { return recyclableRender; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "components", function() { return components; });
var components
try {
  components = {
    tabBar: function () {
      return __webpack_require__.e(/*! import() | components/tab-bar/tab-bar */ "components/tab-bar/tab-bar").then(__webpack_require__.bind(null, /*! @/components/tab-bar/tab-bar.vue */ 96))
    },
  }
} catch (e) {
  if (
    e.message.indexOf("Cannot find module") !== -1 &&
    e.message.indexOf(".vue") !== -1
  ) {
    console.error(e.message)
    console.error("1. 排查组件名称拼写是否正确")
    console.error(
      "2. 排查组件是否符合 easycom 规范，文档：https://uniapp.dcloud.net.cn/collocation/pages?id=easycom"
    )
    console.error(
      "3. 若组件不符合 easycom 规范，需手动引入，并在 components 中注册该组件"
    )
  } else {
    throw e
  }
}
var render = function () {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  var g0 = _vm.comments.length || 0
  var g1 = _vm.showCommentModal ? _vm.comments.length : null
  if (!_vm._isMounted) {
    _vm.e0 = function ($event) {
      _vm.showCommentModal = true
    }
    _vm.e1 = function ($event) {
      _vm.showEpisodeModal = true
    }
    _vm.e2 = function ($event, n) {
      var _temp = arguments[arguments.length - 1].currentTarget.dataset,
        _temp2 = _temp.eventParams || _temp["event-params"],
        n = _temp2.n
      var _temp, _temp2
      _vm.jumpToEpisode(n)
      _vm.showEpisodeModal = false
    }
  }
  _vm.$mp.data = Object.assign(
    {},
    {
      $root: {
        g0: g0,
        g1: g1,
      },
    }
  )
}
var recyclableRender = false
var staticRenderFns = []
render._withStripped = true



/***/ }),

/***/ 69:
/*!****************************************************************************************!*\
  !*** D:/uniappProjects/miniVideo/front/pages/watch/watch.vue?vue&type=script&lang=js& ***!
  \****************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./watch.vue?vue&type=script&lang=js& */ 70);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_13_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 70:
/*!***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--13-1!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/uniappProjects/miniVideo/front/pages/watch/watch.vue?vue&type=script&lang=js& ***!
  \***********************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.default = void 0;
var _api = __webpack_require__(/*! ../../api */ 40);
var _favorite = __webpack_require__(/*! ../../api/favorite */ 44);
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
//
var tabBar = function tabBar() {
  __webpack_require__.e(/*! require.ensure | components/tab-bar/tab-bar */ "components/tab-bar/tab-bar").then((function () {
    return resolve(__webpack_require__(/*! ../../components/tab-bar/tab-bar.vue */ 96));
  }).bind(null, __webpack_require__)).catch(__webpack_require__.oe);
};
var _default = {
  components: {
    tabBar: tabBar
  },
  data: function data() {
    return {
      // 初始化为1~30的随机数
      dramaId: Math.floor(Math.random() * 30) + 1,
      // 视频Swiper属性
      videoCurrent: 0,
      originVideoDatas: [],
      // 视频Swiper显示数据（只显示3个item）
      videoSwiperItems: [],
      // 当前在originVideoDatas中的索引
      videoOriginIndex: 0,
      // 当前在videoSwiperItems中的索引（0/1/2）
      videoSwiperIndex: 0,
      // 当前集的评论
      comments: [],
      // 当前集的点赞数
      episodeLikeCount: 0,
      // 当前集收藏数
      episodeIsCollectCount: 0,
      // 当前分享数
      episodeShareCount: 0,
      // 弹幕列表
      danmakuList: [],
      danmakuTexts: [],
      // 评论弹窗显示状态
      showCommentModal: false,
      // 新评论内容
      newComment: '',
      // 点赞详情
      episodeLikes: [],
      // 收藏详情
      episodeCollects: [],
      // 总集数
      episodeCount: 0,
      // 选集弹窗显示状态
      showEpisodeModal: false,
      // 视频播放状态
      isVideoPlaying: false,
      // 触摸起始Y坐标
      touchStartY: 0,
      // 触摸移动Y坐标
      touchMoveY: 0,
      // 触摸偏移量
      touchOffset: 0,
      // 是否正在关闭
      isClosing: false,
      // 评论列表滚动位置
      commentScrollTop: 0,
      // 评论列表初始滚动位置
      commentInitialScrollTop: 0,
      // 视频加载状态
      isVideoLoading: true
    };
  },
  onLoad: function onLoad() {
    //dramaI初始化为1~50的随机值
    this.dramaId = Math.floor(Math.random() * 50) + 1;
    this.loadOriginVideoDatas();
  },
  methods: {
    loadOriginVideoDatas: function loadOriginVideoDatas() {
      var _this = this;
      uni.request({
        url: "".concat(_api.API_BASE_URL, "/episode/list/").concat(this.dramaId),
        method: 'GET',
        success: function success(res) {
          console.log('剧集列表请求成功:', res);
          _this.originVideoDatas = res.data.data;
          _this.episodeCount = _this.originVideoDatas.length;
          if (_this.episodeLikes.length === 0) {
            _this.originVideoDatas.forEach(function () {
              _this.episodeLikes.push(false);
            });
            console.log('剧集点赞详情:', _this.episodeLikes);
          }
          if (_this.episodeCollects.length === 0) {
            _this.originVideoDatas.forEach(function () {
              _this.episodeCollects.push(false);
            });
            console.log('剧集收藏详情:', _this.episodeCollects);
          }
          _this.initVideoSwiperItems();
          console.log('剧集列表:', _this.originVideoDatas);
        },
        fail: function fail(err) {
          console.log('剧集列表请求失败:', err);
        }
      });
    },
    // 初始化视频swiperItems（显示3个item：当前、上一、下一）
    initVideoSwiperItems: function initVideoSwiperItems() {
      var videoList = [];
      videoList[this.videoSwiperIndex] = this.originVideoDatas[this.videoOriginIndex];
      var prevOriginIndex = this.videoOriginIndex - 1 === -1 ? this.originVideoDatas.length - 1 : this.videoOriginIndex - 1;
      var prevSwiperIndex = this.videoSwiperIndex - 1 === -1 ? 2 : this.videoSwiperIndex - 1;
      videoList[prevSwiperIndex] = this.originVideoDatas[prevOriginIndex];
      var nextOriginIndex = this.videoOriginIndex + 1 === this.originVideoDatas.length ? 0 : this.videoOriginIndex + 1;
      var nextSwiperIndex = this.videoSwiperIndex + 1 === 3 ? 0 : this.videoSwiperIndex + 1;
      videoList[nextSwiperIndex] = this.originVideoDatas[nextOriginIndex];
      this.videoSwiperItems = videoList;
      console.log('初始化videoSwiperItems:', this.videoSwiperItems);

      // 视频播放
      this.isVideoPlaying = true;

      // 加载本集评论
      this.loadComments();

      // 获取本集点赞数
      this.episodeLikeCount = this.originVideoDatas[this.videoOriginIndex].likeCount;

      // 获取本集收藏状态
      this.episodeIsCollectCount = this.originVideoDatas[this.videoOriginIndex].collect;

      // 获取本集分享数
      this.episodeShareCount = this.originVideoDatas[this.videoOriginIndex].shareCount;

      // 初始化弹幕
      this.danmakuList = [];
    },
    // 视频Swiper切换事件
    onVideoSwiperChange: function onVideoSwiperChange(e) {
      var newIndex = e.detail.current;
      var originVideoDatasLength = this.originVideoDatas.length;
      if (originVideoDatasLength === 0) return;

      // 判断滑动方向：向下滑（下一集）
      if (this.videoSwiperIndex - newIndex === 2 || this.videoSwiperIndex - newIndex === -1) {
        this.videoOriginIndex = this.videoOriginIndex + 1 === originVideoDatasLength ? 0 : this.videoOriginIndex + 1;
        this.videoSwiperIndex = this.videoSwiperIndex + 1 === 3 ? 0 : this.videoSwiperIndex + 1;
      }
      // 向上滑（上一集）
      else if (this.videoSwiperIndex - newIndex === -2 || this.videoSwiperIndex - newIndex === 1) {
        this.videoOriginIndex = this.videoOriginIndex - 1 === -1 ? originVideoDatasLength - 1 : this.videoOriginIndex - 1;
        this.videoSwiperIndex = this.videoSwiperIndex - 1 === -1 ? 2 : this.videoSwiperIndex - 1;
      }

      // 重置加载状态
      this.isVideoLoading = true;

      // 更新轮播索引
      this.videoCurrent = newIndex;
      // 重新初始化3个渲染用item
      this.initVideoSwiperItems();
    },
    // 获取本集评论
    loadComments: function loadComments() {
      var _this2 = this;
      uni.request({
        url: "".concat(_api.API_BASE_URL, "/comment/drama/").concat(this.dramaId, "/episode/").concat(this.videoOriginIndex + 1),
        method: 'GET',
        success: function success(res) {
          console.log('评论数据加载成功:', res);
          _this2.comments = res.data.data;
          // 加载弹幕
          _this2.danmakuTexts = [];
          _this2.comments.forEach(function (itme) {
            return _this2.danmakuTexts.push(itme.content);
          });
          _this2.initDanmaku();
          console.log("\u7B2C".concat(_this2.videoOriginIndex + 1, "\u96C6\u7684\u8BC4\u8BBA\u6570\u636E:"), _this2.comments);
        },
        fail: function fail(err) {
          console.log('评论数据加载失败:', err);
        }
      });
    },
    // 直接跳转到指定集数
    jumpToEpisode: function jumpToEpisode(episodeNumber) {
      // 更新源数据索引（集数从1开始，索引从0开始）
      this.videoOriginIndex = episodeNumber;

      // 重置swiper索引到中间位置
      this.videoSwiperIndex = 1;
      this.videoCurrent = 1;

      // 重置加载状态
      this.isVideoLoading = true;

      // 重新初始化swiper items
      this.initVideoSwiperItems();
      console.log("跳集成功");
    },
    // 切换视频播放/暂停
    toggleVideoPlay: function toggleVideoPlay(index) {
      if (index !== this.videoCurrent) return;
      var videoId = 'video-' + index;
      var videoContext = uni.createVideoContext(videoId);
      if (this.isVideoPlaying) {
        videoContext.pause();
        this.isVideoPlaying = false;
      } else {
        videoContext.play();
        this.isVideoPlaying = true;
      }
      console.log('切换视频播放/暂停:', index);
    },
    // 视频播放结束，自动播放下一集
    handleVideoEnded: function handleVideoEnded() {
      var nextIndex = this.videoOriginIndex + 1;
      if (nextIndex >= this.originVideoDatas.length) {
        this.jumpToEpisode(0);
      } else {
        this.jumpToEpisode(nextIndex);
      }
    },
    // 提交新评论
    submitComment: function submitComment() {
      var _this3 = this;
      if (!this.newComment.trim()) {
        uni.showToast({
          title: '请输入评论内容',
          icon: 'none'
        });
        return;
      }

      // 发送评论
      uni.request({
        url: "".concat(_api.API_BASE_URL, "/comment/add"),
        method: 'POST',
        data: {
          dramaId: this.dramaId,
          episodeId: this.videoOriginIndex + 1,
          userName: "当前用户",
          content: this.newComment
        },
        success: function success(res) {
          if (res.data && res.data.success) {
            // 将新评论添加到弹幕列表
            var trackCount = 5;
            var trackHeight = 30 / trackCount;
            var trackIndex = _this3.danmakuList.length % trackCount;
            var newDanmaku = {
              text: _this3.newComment,
              top: trackIndex * trackHeight,
              duration: 8 + Math.random() * 4,
              delay: 0
            };
            _this3.danmakuList.push(newDanmaku);
            _this3.danmakuTexts.push(_this3.newComment);

            // 手动添加到评论列表
            _this3.comments.push({
              content: _this3.newComment,
              userName: "当前用户"
            });

            // 清空输入框
            _this3.newComment = '';

            // 显示提交成功提示
            uni.showToast({
              title: '评论成功',
              icon: 'success'
            });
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
    },
    // 处理转发
    handleShare: function handleShare() {
      var episodeNumber = this.videoOriginIndex + 1;
      // 显示分享成功
      uni.showToast({
        title: '分享功能开发中 敬情期待！'
      });
      uni.share({
        title: '分享视频',
        path: "/pages/watch/watch?dramaId=".concat(this.dramaId, "&episode=").concat(episodeNumber),
        success: function success(res) {
          console.log('分享成功:', res);
        },
        fail: function fail(err) {
          console.log('分享失败:', err);
        }
      });
    },
    // 处理点赞
    handleLike: function handleLike() {
      var _this4 = this;
      var episodeNumber = this.videoOriginIndex + 1;
      var newLikeCount = 0;
      if (this.episodeLikes[this.videoOriginIndex]) {
        // 取消点赞
        newLikeCount = this.episodeLikeCount - 1;
      } else {
        // 点赞
        newLikeCount = this.episodeLikeCount + 1;
      }

      // 图标变色
      this.episodeLikes[this.videoOriginIndex] = !this.episodeLikes[this.videoOriginIndex];
      uni.request({
        url: "".concat(_api.API_BASE_URL, "/episode/update-like-count/").concat(this.dramaId, "/").concat(episodeNumber),
        method: 'GET',
        data: {
          likeCount: newLikeCount
        },
        success: function success(res) {
          if (res.data && res.data.success) {
            // 更新本地数据
            _this4.episodeLikeCount = newLikeCount;

            //延迟一会再load
            _this4.loadOriginVideoDatas();
            uni.showToast({
              title: _this4.episodeLikes[_this4.videoOriginIndex] ? '点赞成功' : '取消点赞',
              icon: 'success'
            });
          } else {
            uni.showToast({
              title: '操作失败',
              icon: 'none'
            });
          }
        },
        fail: function fail(err) {
          console.log('点赞失败:', err);
          uni.showToast({
            title: '网络错误',
            icon: 'none'
          });
        }
      });
    },
    // 处理收藏
    handleFavorite: function handleFavorite() {
      var _this5 = this;
      var episodeNumber = this.videoOriginIndex + 1;
      var newCollect = 0;
      if (this.episodeCollects[this.videoOriginIndex]) {
        newCollect = this.episodeIsCollectCount - 1;
        (0, _favorite.removeFavorite)(this.dramaId);
      } else {
        newCollect = this.episodeIsCollectCount + 1;
        (0, _favorite.addFavorite)(this.dramaId);
      }
      this.episodeCollects[this.videoOriginIndex] = !this.episodeCollects[this.videoOriginIndex];
      uni.request({
        url: "".concat(_api.API_BASE_URL, "/episode/update-collect/").concat(this.dramaId, "/").concat(episodeNumber),
        method: 'GET',
        data: {
          collect: newCollect
        },
        success: function success(res) {
          if (res.data && res.data.success) {
            // 更新本地数据
            _this5.episodeIsCollectCount = newCollect;
            _this5.loadOriginVideoDatas();
            // setTimeout(() => {
            //
            // }, 200);
            uni.showToast({
              title: _this5.episodeCollects[_this5.videoOriginIndex] ? '收藏成功' : '取消收藏',
              icon: 'success'
            });
          } else {
            uni.showToast({
              title: '操作失败',
              icon: 'none'
            });
          }
        },
        fail: function fail(err) {
          console.log('收藏失败:', err);
          uni.showToast({
            title: '网络错误',
            icon: 'none'
          });
        }
      });
    },
    // 触摸开始
    handleTouchStart: function handleTouchStart(e) {
      this.touchStartY = e.touches[0].clientY;
      this.touchOffset = 0;
      this.commentInitialScrollTop = this.commentScrollTop;
    },
    // 触摸移动
    handleTouchMove: function handleTouchMove(e) {
      this.touchMoveY = e.touches[0].clientY;
      var diff = this.touchMoveY - this.touchStartY;
      if (diff > 0 && this.commentInitialScrollTop <= 0) {
        var damping = 0.4;
        var maxOffset = 300;
        this.touchOffset = Math.min(diff * damping, maxOffset);
      }
    },
    // 评论列表滚动
    handleCommentScroll: function handleCommentScroll(e) {
      this.commentScrollTop = e.detail.scrollTop;
    },
    // 触摸结束
    handleTouchEnd: function handleTouchEnd() {
      var diff = this.touchMoveY - this.touchStartY;
      if (diff > 100) {
        this.closeCommentModal();
        this.closeEpisodeModal();
      } else {
        this.touchOffset = 0;
      }
    },
    // 关闭评论弹窗
    closeCommentModal: function closeCommentModal() {
      var _this6 = this;
      this.isClosing = true;
      setTimeout(function () {
        _this6.showCommentModal = false;
        _this6.newComment = '';
        _this6.isClosing = false;
        _this6.touchOffset = 0;
      }, 300);
    },
    // 关闭选集弹窗
    closeEpisodeModal: function closeEpisodeModal() {
      var _this7 = this;
      this.isClosing = true;
      setTimeout(function () {
        _this7.showEpisodeModal = false;
        _this7.isClosing = false;
        _this7.touchOffset = 0;
      }, 300);
    },
    // 初始化弹幕
    initDanmaku: function initDanmaku() {
      this.danmakuList = [];
      var trackCount = 5;
      var trackHeight = 30 / trackCount;
      this.danmakuList = this.danmakuTexts.map(function (text, index) {
        var trackIndex = index % trackCount;
        return {
          text: text,
          top: trackIndex * trackHeight,
          duration: 8 + Math.random() * 4,
          delay: index * 1.5
        };
      });
      console.log("弹幕列表", this.danmakuList);
    },
    // 视频加载完成
    handleVideoLoaded: function handleVideoLoaded() {
      this.isVideoLoading = false;
      console.log('视频加载完成');
    }
  }
};
exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ 2)["default"]))

/***/ }),

/***/ 71:
/*!************************************************************************************************!*\
  !*** D:/uniappProjects/miniVideo/front/pages/watch/watch.vue?vue&type=style&index=0&lang=css& ***!
  \************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/postcss-loader/src??ref--6-oneOf-1-3!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!../../../../../HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!./watch.vue?vue&type=style&index=0&lang=css& */ 72);
/* harmony import */ var _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__) if(["default"].indexOf(__WEBPACK_IMPORT_KEY__) < 0) (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_HBuilderX_plugins_uniapp_cli_node_modules_mini_css_extract_plugin_dist_loader_js_ref_6_oneOf_1_0_HBuilderX_plugins_uniapp_cli_node_modules_css_loader_dist_cjs_js_ref_6_oneOf_1_1_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_loaders_stylePostLoader_js_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_6_oneOf_1_2_HBuilderX_plugins_uniapp_cli_node_modules_postcss_loader_src_index_js_ref_6_oneOf_1_3_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_vue_loader_lib_index_js_vue_loader_options_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_style_js_watch_vue_vue_type_style_index_0_lang_css___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ 72:
/*!****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/mini-css-extract-plugin/dist/loader.js??ref--6-oneOf-1-0!./node_modules/css-loader/dist/cjs.js??ref--6-oneOf-1-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib/loaders/stylePostLoader.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--6-oneOf-1-2!./node_modules/postcss-loader/src??ref--6-oneOf-1-3!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/vue-loader/lib??vue-loader-options!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/style.js!D:/uniappProjects/miniVideo/front/pages/watch/watch.vue?vue&type=style&index=0&lang=css& ***!
  \****************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

// extracted by mini-css-extract-plugin
    if(false) { var cssReload; }
  

/***/ })

},[[65,"common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../.sourcemap/mp-weixin/pages/watch/watch.js.map