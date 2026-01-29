<template>
  <view class="discover-container">
    <view class="discover-content">
      <!-- 返回按钮 -->
      <view class="back-button" @click="handleBack">
        <image src="/static/icons/左箭头.png" class="back-icon" mode="aspectFit" />
      </view>
      
      <!-- 视频Swiper -->
      <view class="section">
        <swiper
            class="swiper video-swiper"
            :current="videoCurrent"
            duration="150"
            circular
            vertical
            :indicator-dots="false"
            @change="onVideoSwiperChange"
        >
          <swiper-item v-for="(item, index) in videoSwiperItems" :key="index">
            <view class="video-swiper-item">
              <!-- 视频组件 -->
              <video
                  v-if="index === videoCurrent"
                  :id="'video-' + videoCurrent"
                  :src="item.videoUrl"
                  autoplay="false"
                  :loop="false"
                  :muted="false"
                  object-fit="fill"
                  :controls="true"
                  style="width: 100%; height: 100%;"
                  @click="toggleVideoPlay(videoCurrent)"
                  @ended="handleVideoEnded"
                  @loadedmetadata="handleVideoLoaded"
              />
              <view v-else class="video-placeholder">
                <image src="/static/0.jpg" mode="aspectFill" class="placeholder-image" />
              </view>

              <!-- 加载指示器 -->
              <view v-if="isVideoLoading" class="loading-indicator">
                <view class="loading-spinner"></view>
              </view>

              <!-- 弹幕容器 -->
              <view class="danmaku-container" :class="{ 'paused': !isVideoPlaying }" :key="'danmaku-' + videoOriginIndex">
                <view
                    v-for="(danmaku, index) in danmakuList"
                    :key="index"
                    class="danmaku-item"
                    :style="{
                    top: danmaku.top + '%',
                    animationDuration: danmaku.duration + 's',
                    animationDelay: danmaku.delay + 's'
                  }"
                >
                  <text class="danmaku-text">{{ danmaku.text }}</text>
                </view>
              </view>

              <view v-if="!isVideoPlaying" class="play-button-overlay" @click="toggleVideoPlay(videoCurrent)">
                <image src="/static/icons/播放 线性 (1).png" class="play-button" mode="aspectFit" />
              </view>
              <!-- 视频信息 -->
              <text class="video-item-title">{{ item.title }}</text>
              <!-- 功能按钮 -->
              <view class="video-actions">
                <view class="action-button" @click="handleLike">
                  <image :src="episodeLikes[videoOriginIndex] ? '/static/icons/爱心 (2).png' : '/static/icons/爱心 (3).png'" class="action-icon" mode="aspectFit" />
                  <text class="action-text">{{ episodeLikeCount || 0 }}</text>
                </view>
                <view class="action-button" @click="showCommentModal = true;">
                  <image src="/static/icons/评论 (1).png" class="action-icon" mode="aspectFit" />
                  <text class="action-text">{{ comments.length || 0 }}</text>
                </view>
                <view class="action-button" @click="handleFavorite">
                  <image :src="episodeCollects[videoOriginIndex] ? '/static/icons/收藏 (2).png' : '/static/icons/收藏 (1).png'" class="action-icon" mode="aspectFit" />
                  <text class="action-text">{{ episodeIsCollectCount || 0 }}</text>
                </view>
                <view class="action-button" @click="handleShare">
                  <image src="/static/icons/转发 (1).png" class="action-icon" mode="aspectFit" />
                  <text class="action-text">{{ episodeShareCount || 0 }}</text>
                </view>
                <view class="action-button" @click="showEpisodeModal = true">
                  <image src="/static/icons/选集 icon.png" class="action-icon" mode="aspectFit" />
                </view>
              </view>
            </view>
          </swiper-item>
        </swiper>
      </view>

      <!-- 评论弹窗 -->
      <view v-if="showCommentModal" class="comment-modal" @click="closeCommentModal">
        <view
            class="comment-modal-content"
            :class="{ 'closing': isClosing }"
            :style="{ transform: `translateY(${touchOffset}px)` }"
            @click.stop
            @touchstart="handleTouchStart"
            @touchmove="handleTouchMove"
            @touchend="handleTouchEnd"
        >
          <view class="comment-header">
            <text class="comment-title">评论列表</text>
            <text class="comment-close" @click="closeCommentModal">×</text>
          </view>
          <view class="comment-list" @scroll="handleCommentScroll" scroll-y>
            <view v-for="(comment, index) in comments" :key="index" class="comment-item">
              <text class="comment-content">{{ comment.content }}</text>
            </view>
            <view v-if="comments.length === 0" class="no-comments">
              <text>暂无评论</text>
            </view>
          </view>
          <view class="comment-input-area">
            <input
                type="text"
                v-model="newComment"
                placeholder="写下你的评论..."
                class="comment-input"
            />
            <button @click="submitComment" class="comment-submit">发送</button>
          </view>
        </view>
      </view>

      <!-- 选集弹窗 -->
      <view v-if="showEpisodeModal" class="episode-modal" @click="closeEpisodeModal">
        <view
            class="episode-modal-content"
            :class="{ 'closing': isClosing }"
            :style="{ transform: `translateY(${touchOffset}px)` }"
            @click.stop
            @touchstart="handleTouchStart"
            @touchmove="handleTouchMove"
            @touchend="handleTouchEnd"
        >
          <view class="episode-header">
            <text class="episode-title">选集列表</text>
            <text class="episode-close" @click="closeEpisodeModal">×</text>
          </view>
          <view class="episode-list">
            <view class="episode-grid">
              <view
                  v-for="n in episodeCount"
                  :key="n"
                  class="episode-item"
              >

                <!--                这个n编译到h5就是从1开始，在微信小程序中就是从0开始-->
                <!-- #ifdef H5 -->
                <view
                    class="episode-item-inner"
                    :class="{ 'episode-item-active': n - 1 === videoOriginIndex }"
                    @click="jumpToEpisode(n - 1); showEpisodeModal = false;"
                >
                  <text class="episode-number">第{{ n }}集</text>
                </view>
                <!-- #endif -->

                <!-- #ifdef MP-WEIXIN -->
                <view
                    class="episode-item-inner"
                    :class="{ 'episode-item-active': n === videoOriginIndex }"
                    @click="jumpToEpisode(n); showEpisodeModal = false;"
                >
                  <text class="episode-number">第{{ n + 1 }}集</text>
                </view>
                <!-- #endif -->

              </view>
            </view>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
import {API_BASE_URL} from "../../api";
import {addFavorite, removeFavorite} from "../../api/favorite";
import tabBar from '../../components/tab-bar/tab-bar.vue';

export default {
  data() {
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
      isVideoLoading: true,

      // 传入集数id
      episodeId: 0,
    }
  },
  onLoad(option) {
    // 获取传进来的剧集id 和集数
    this.dramaId = option.dramaId;
    this.episodeId = option.episodeId;
    this.videoOriginIndex = option.episodeId - 1;
    this.loadOriginVideoDatas();


  },
  methods: {
    handleBack() {
      uni.navigateBack()
    },
    loadOriginVideoDatas() {
      uni.request({
        url: `${API_BASE_URL}/episode/list/${this.dramaId}`,
        method: 'GET',
        success: (res) => {
          console.log('剧集列表请求成功:', res);
          this.originVideoDatas = res.data.data;
          this.episodeCount = this.originVideoDatas.length;

          if (this.episodeLikes.length === 0) {
            this.originVideoDatas.forEach(() => { this.episodeLikes.push(false) })
            console.log('剧集点赞详情:', this.episodeLikes);
          }
          if (this.episodeCollects.length === 0) {
            this.originVideoDatas.forEach(() => { this.episodeCollects.push(false) })
            console.log('剧集收藏详情:', this.episodeCollects);
          }

          this.initVideoSwiperItems();
          console.log('剧集列表:', this.originVideoDatas);
        },
        fail: (err) => {
          console.log('剧集列表请求失败:', err);
        }
      });
    },

    // 初始化视频swiperItems（显示3个item：当前、上一、下一）
    initVideoSwiperItems() {
      const videoList = [];
      videoList[this.videoSwiperIndex] = this.originVideoDatas[this.videoOriginIndex];
      const prevOriginIndex = this.videoOriginIndex - 1 === -1 ? this.originVideoDatas.length - 1 : this.videoOriginIndex - 1;
      const prevSwiperIndex = this.videoSwiperIndex - 1 === -1 ? 2 : this.videoSwiperIndex - 1;
      videoList[prevSwiperIndex] = this.originVideoDatas[prevOriginIndex];
      const nextOriginIndex = this.videoOriginIndex + 1 === this.originVideoDatas.length ? 0 : this.videoOriginIndex + 1;
      const nextSwiperIndex = this.videoSwiperIndex + 1 === 3 ? 0 : this.videoSwiperIndex + 1;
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
    onVideoSwiperChange(e) {
      const newIndex = e.detail.current;
      const originVideoDatasLength = this.originVideoDatas.length;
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
    loadComments() {
      uni.request({
        url: `${API_BASE_URL}/comment/drama/${this.dramaId}/episode/${this.videoOriginIndex + 1}`,
        method: 'GET',
        success: (res) => {
          console.log('评论数据加载成功:', res);
          this.comments = res.data.data;
          // 加载弹幕
          this.danmakuTexts = [];
          this.comments.forEach(itme => this.danmakuTexts.push(itme.content));
          this.initDanmaku();
          console.log(`第${this.videoOriginIndex + 1}集的评论数据:`, this.comments)
        },
        fail: (err) => {
          console.log('评论数据加载失败:', err);
        }
      });
    },

    // 直接跳转到指定集数
    jumpToEpisode(episodeNumber) {
      // 更新源数据索引（集数从1开始，索引从0开始）
      this.videoOriginIndex = episodeNumber;

      // 重置swiper索引到中间位置
      this.videoSwiperIndex = 1;
      this.videoCurrent = 1;

      // 重置加载状态
      this.isVideoLoading = true;

      // 重新初始化swiper items
      this.initVideoSwiperItems();

      console.log("跳集成功")
    },

    // 切换视频播放/暂停
    toggleVideoPlay(index) {
      if (index !== this.videoCurrent) return;

      const videoId = 'video-' + index;
      const videoContext = uni.createVideoContext(videoId);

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
    handleVideoEnded() {
      const nextIndex = this.videoOriginIndex + 1;
      if (nextIndex >= this.originVideoDatas.length) {
        this.jumpToEpisode(0);
      } else {
        this.jumpToEpisode(nextIndex);
      }
    },

    // 提交新评论
    submitComment() {
      if (!this.newComment.trim()) {
        uni.showToast({
          title: '请输入评论内容',
          icon: 'none'
        });
        return;
      }

      // 发送评论
      uni.request({
        url: `${API_BASE_URL}/comment/add`,
        method: 'POST',
        data: {
          dramaId: this.dramaId,
          episodeId: this.videoOriginIndex + 1,
          userName: "当前用户",
          content: this.newComment
        },
        success: (res) => {
          if (res.data && res.data.success) {
            // 将新评论添加到弹幕列表
            const trackCount = 5;
            const trackHeight = 30 / trackCount;
            const trackIndex = this.danmakuList.length % trackCount;

            const newDanmaku = {
              text: this.newComment,
              top: trackIndex * trackHeight,
              duration: 8 + Math.random() * 4,
              delay: 0
            };

            this.danmakuList.push(newDanmaku);
            this.danmakuTexts.push(this.newComment);

            // 手动添加到评论列表
            this.comments.push({
              content: this.newComment,
              userName: "当前用户"
            });

            // 清空输入框
            this.newComment = '';

            // 显示提交成功提示
            uni.showToast({
              title: '评论成功',
              icon: 'success'
            });
          } else {
            uni.showToast({ title: res.data.message || '评论失败', icon: 'none' });
          }
        },
        fail: (err) => {
          console.log('评论发送失败:', err);
          uni.showToast({ title: '网络错误，评论失败', icon: 'none' });
        }
      });
    },

    // 处理转发
    handleShare() {
      const episodeNumber = this.videoOriginIndex + 1;
      // 显示分享成功
      uni.showToast({
        title: '分享功能开发中 敬情期待！',
      })
      uni.share({
        title: '分享视频',
        path: `/pages/watch/watch?dramaId=${this.dramaId}&episode=${episodeNumber}`,
        success: (res) => {
          console.log('分享成功:', res);
        },
        fail: (err) => {
          console.log('分享失败:', err);
        }
      });
    },

    // 处理点赞
    handleLike() {
      const episodeNumber = this.videoOriginIndex + 1;
      let newLikeCount = 0;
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
        url: `${API_BASE_URL}/episode/update-like-count/${this.dramaId}/${episodeNumber}`,
        method: 'GET',
        data: {
          likeCount: newLikeCount
        },
        success: (res) => {
          if (res.data && res.data.success) {
            // 更新本地数据
            this.episodeLikeCount = newLikeCount;

            //延迟一会再load
            this.loadOriginVideoDatas();

            uni.showToast({
              title: this.episodeLikes[this.videoOriginIndex] ? '点赞成功' : '取消点赞',
              icon: 'success'
            });
          } else {
            uni.showToast({
              title: '操作失败',
              icon: 'none'
            });
          }
        },
        fail: (err) => {
          console.log('点赞失败:', err);
          uni.showToast({
            title: '网络错误',
            icon: 'none'
          });
        }
      });
    },

    // 处理收藏
    handleFavorite() {
      const episodeNumber = this.videoOriginIndex + 1;
      let newCollect = 0;
      if (this.episodeCollects[this.videoOriginIndex]) {
        newCollect = this.episodeIsCollectCount - 1;
        removeFavorite(this.dramaId)
      } else {
        newCollect = this.episodeIsCollectCount + 1;
        addFavorite(this.dramaId);
      }

      this.episodeCollects[this.videoOriginIndex] = !this.episodeCollects[this.videoOriginIndex];

      uni.request({
        url: `${API_BASE_URL}/episode/update-collect/${this.dramaId}/${episodeNumber}`,
        method: 'GET',
        data: {
          collect: newCollect
        },
        success: (res) => {
          if (res.data && res.data.success) {
            // 更新本地数据
            this.episodeIsCollectCount = newCollect;
            this.loadOriginVideoDatas();
            // setTimeout(() => {
            //
            // }, 200);
            uni.showToast({
              title: this.episodeCollects[this.videoOriginIndex] ? '收藏成功' : '取消收藏',
              icon: 'success'
            });
          } else {
            uni.showToast({
              title: '操作失败',
              icon: 'none'
            });
          }
        },
        fail: (err) => {
          console.log('收藏失败:', err);
          uni.showToast({
            title: '网络错误',
            icon: 'none'
          });
        }
      });
    },

    // 触摸开始
    handleTouchStart(e) {
      this.touchStartY = e.touches[0].clientY;
      this.touchOffset = 0;
      this.commentInitialScrollTop = this.commentScrollTop;
    },

    // 触摸移动
    handleTouchMove(e) {
      this.touchMoveY = e.touches[0].clientY;
      const diff = this.touchMoveY - this.touchStartY;

      if (diff > 0 && this.commentInitialScrollTop <= 0) {
        const damping = 0.4;
        const maxOffset = 300;
        this.touchOffset = Math.min(diff * damping, maxOffset);
      }
    },

    // 评论列表滚动
    handleCommentScroll(e) {
      this.commentScrollTop = e.detail.scrollTop;
    },

    // 触摸结束
    handleTouchEnd() {
      const diff = this.touchMoveY - this.touchStartY;
      if (diff > 100) {
        this.closeCommentModal();
        this.closeEpisodeModal();
      } else {
        this.touchOffset = 0;
      }
    },

    // 关闭评论弹窗
    closeCommentModal() {
      this.isClosing = true;
      setTimeout(() => {
        this.showCommentModal = false;
        this.newComment = '';
        this.isClosing = false;
        this.touchOffset = 0;
      }, 300);
    },

    // 关闭选集弹窗
    closeEpisodeModal() {
      this.isClosing = true;
      setTimeout(() => {
        this.showEpisodeModal = false;
        this.isClosing = false;
        this.touchOffset = 0;
      }, 300);
    },

    // 初始化弹幕
    initDanmaku() {
      this.danmakuList = [];
      const trackCount = 5;
      const trackHeight = 30 / trackCount;
      this.danmakuList = this.danmakuTexts.map((text, index) => {
        const trackIndex = index % trackCount;
        return {
          text: text,
          top: trackIndex * trackHeight,
          duration: 8 + Math.random() * 4,
          delay: index * 1.5
        };
      });
      console.log("弹幕列表",this.danmakuList)
    },

    // 视频加载完成
    handleVideoLoaded() {
      this.isVideoLoading = false;
      console.log('视频加载完成');
    }
  }
}
</script>

<style>
page {
  overflow: hidden;
}

.discover-container {
  width: 100%;
  min-height: 100vh;
  background-color: #000;
  display: flex;
  flex-direction: column;
  padding-bottom: 120rpx;
}

.discover-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* 返回按钮样式 */
.back-button {
  position: absolute;
  top: 40rpx;
  left: 30rpx;
  z-index: 100;
  padding: 10rpx;
}

.back-icon {
  width: 40rpx;
  height: 40rpx;
}

/* 通用section样式 */
.section {
  margin-bottom: 30rpx;
}

/* Swiper样式 */
.swiper {
  width: 100%;
  height: 100vh;
  background-color: #000;
  overflow: hidden;
}

/* 视频Swiper样式 */
.video-swiper {
  height: 100vh;
}

.video-swiper-item {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  background-color: #000;
}

.video-item-title {
  position: absolute;
  top: 65rpx;
  left: 0;
  right: 0;
  font-size: 32rpx;
  font-weight: bold;
  color: #fff;
  text-align: center;
  text-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.5);
  z-index: 10;
}

/* 弹幕容器 */
.danmaku-container {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
  z-index: 5;
  pointer-events: none;
}

.danmaku-container.paused .danmaku-item {
  animation-play-state: paused;
}

.danmaku-item {
  position: absolute;
  white-space: nowrap;
  animation: danmakuMove linear forwards;
  animation-fill-mode: forwards;
  transform: translateX(100vw);
}

.danmaku-text {
  font-size: 28rpx;
  color: #fff;
  text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.8);
  padding: 4rpx 12rpx;
  background-color: rgba(0, 0, 0, 0.3);
  border-radius: 20rpx;
}

@keyframes danmakuMove {
  from {
    transform: translateX(100vw);
  }
  to {
    transform: translateX(-100%);
  }
}

/* 视频占位符样式 */
.video-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #000;
  overflow: hidden;
}

.placeholder-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 播放按钮覆盖层 */
.play-button-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 5;
}

/* 播放按钮 */
.play-button {
  width: 80rpx;
  height: 80rpx;
}

/* 加载指示器样式 */
.loading-indicator {
  position: absolute;
  bottom: 60rpx;
  left: 20rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 20;
}

.loading-spinner {
  width: 60rpx;
  height: 60rpx;
  border: 6rpx solid rgba(255, 255, 255, 0.3);
  border-top: 6rpx solid #fff;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

/* 功能按钮样式 */
.video-actions {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: absolute;
  right: 20rpx;
  bottom: 80rpx;
  z-index: 20;
}

.action-button {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 8rpx 15rpx;
  margin-bottom: 10rpx;
  cursor: pointer;
  transition: all 0.3s ease;
  background-color: transparent;
  border-radius: 20rpx;
}

.action-button:last-child {
  margin-bottom: 0;
}

.action-button:hover {
  transform: scale(1.05);
  background-color: transparent;
}

.action-icon {
  width: 56rpx;
  height: 56rpx;
  margin-bottom: 8rpx;
}

.action-text {
  font-size: 28rpx;
  color: #f5f5f5;
  font-weight: 500;
}

/* 评论弹窗样式 */
.comment-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  z-index: 9999;
}

.comment-modal-content {
  width: 100%;
  height: 50vh;
  background-color: #fff;
  border-radius: 32rpx 32rpx 0 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease-out;
  transition: transform 0.3s ease-out;
}

.comment-modal-content.closing {
  animation: slideDown 0.3s ease-out forwards;
}

@keyframes slideUp {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}

@keyframes slideDown {
  from {
    transform: translateY(0);
  }
  to {
    transform: translateY(100%);
  }
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 40rpx;
  border-bottom: 1rpx solid #f0f0f0;
  background-color: #fff;
}

.comment-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.comment-close {
  font-size: 48rpx;
  color: #999;
  cursor: pointer;
  padding: 10rpx;
  line-height: 1;
}

.comment-close:hover {
  color: #333;
}

.comment-list {
  flex: 1;
  padding: 20rpx 30rpx;
  overflow-y: auto;
  background-color: #f8f8f8;
}

.comment-item {
  display: flex;
  padding: 24rpx 0;
  background-color: #fff;
  border-radius: 16rpx;
  margin-bottom: 16rpx;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.comment-content {
  font-size: 28rpx;
  color: #333;
  line-height: 1.6;
  flex: 1;
  padding: 0 20rpx;
}

.no-comments {
  text-align: center;
  padding: 80rpx 0;
  color: #999;
  font-size: 28rpx;
  background-color: #fff;
  border-radius: 16rpx;
  margin: 20rpx;
}

.comment-input-area {
  display: flex;
  align-items: center;
  padding: 20rpx 30rpx;
  border-top: 1rpx solid #f0f0f0;
  background-color: #fff;
  padding-bottom: calc(20rpx + env(safe-area-inset-bottom));
}

.comment-input {
  flex: 1;
  height: 72rpx;
  border: 2rpx solid #e0e0e0;
  border-radius: 36rpx;
  padding: 0 30rpx;
  font-size: 28rpx;
  background-color: #f8f8f8;
  margin-right: 20rpx;
  transition: all 0.3s ease;
}

.comment-input:focus {
  border-color: #007aff;
  background-color: #fff;
}

.comment-submit {
  height: 72rpx;
  padding: 0 40rpx;
  background: linear-gradient(135deg, #007aff 0%, #0056b3 100%);
  color: white;
  border: none;
  border-radius: 36rpx;
  font-size: 28rpx;
  font-weight: 500;
  box-shadow: 0 4rpx 12rpx rgba(0, 122, 255, 0.3);
  transition: all 0.3s ease;
  display: flex;
  justify-content: center;
  align-items: center;
}

.comment-submit:active {
  transform: scale(0.95);
  box-shadow: 0 2rpx 6rpx rgba(0, 122, 255, 0.3);
}

.comment-submit:hover {
  background-color: #0066cc;
}

/* 选集弹窗样式 */
.episode-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: flex-end;
  z-index: 9999;
}

.episode-modal-content {
  width: 100%;
  height: 50vh;
  background-color: #fff;
  border-radius: 32rpx 32rpx 0 0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  animation: slideUp 0.3s ease-out;
  transition: transform 0.3s ease-out;
}

.episode-modal-content.closing {
  animation: slideDown 0.3s ease-out forwards;
}

.episode-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30rpx 40rpx;
  border-bottom: 1rpx solid #f0f0f0;
  background-color: #fff;
}

.episode-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.episode-close {
  font-size: 48rpx;
  color: #999;
  cursor: pointer;
  padding: 10rpx;
  line-height: 1;
}

.episode-close:hover {
  color: #333;
}

.episode-list {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  padding: 30rpx;
  background-color: #f8f8f8;
  flex: 1;
  overflow-y: auto;
}

.episode-grid {
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  box-sizing: border-box;
}

.episode-item {
  width: 25%;
  padding: 16rpx;
  box-sizing: border-box;
}

.episode-item-inner {
  padding: 28rpx 8rpx;
  background-color: #fff;
  border-radius: 16rpx;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
  font-size: 30rpx;
  color: #333;
  font-weight: 500;
  border: 2rpx solid transparent;
  box-sizing: border-box;
}

.episode-item:active .episode-item-inner {
  transform: scale(0.95);
}

.episode-item-inner.episode-item-active {
  background: linear-gradient(135deg, #007aff 0%, #0056b3 100%);
  color: white;
  box-shadow: 0 4rpx 16rpx rgba(0, 122, 255, 0.4);
  border-color: #007aff;
}

.episode-number {
  font-size: 30rpx;
  font-weight: 600;
  letter-spacing: 1rpx;
}

.info-item span:first-child {
  font-weight: 500;
  color: #555;
}

.info-item span:last-child {
  color: #007aff;
  font-weight: bold;
}
</style>