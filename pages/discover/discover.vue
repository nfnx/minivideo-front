<template>
  <view class="discover-container">
    <view class="discover-content">
      <!-- 视频Swiper -->
      <view class="section">
        <swiper
          class="swiper video-swiper"
          :current="videoCurrent"
          :autoplay="videoAutoplay"
          :interval="videoInterval"
          :duration="videoDuration"
          :circular="videoCircular"
          :vertical="videoVertical"
          :indicator-dots="videoIndicatorDots"
          @change="onVideoSwiperChange"
        >
          <swiper-item v-for="(item, index) in videoSwiperItems" :key="index">
            <view class="video-swiper-item">
                <!-- 视频组件 -->
              <video
                v-if="index === videoCurrent"
                :id="'video-' + item.id"
                :src="item.videoUrl"
                autoplay="false"
                :loop="false"
                :muted="false"
                object-fit="fill"
                style="width: 100%; height: 200rpx;"
                @click="toggleVideoPlay(index)"
              />
              <view v-else class="video-placeholder">
                <image src="/static/OIP-C.png" mode="aspectFill" class="placeholder-image" />
              </view>
              <view v-if="!isVideoPlaying" class="play-button-overlay" @click="toggleVideoPlay(index)">
                <image src="/static/icons/播放 线性 (1).png" class="play-button" mode="aspectFit" />
              </view>
              <!-- 视频信息 -->
              <text class="video-item-title">{{ item.title }}</text>
              <!-- 功能按钮 -->
              <view class="video-actions">
                <view class="action-button" @click="handleLike">
                  <image :src="episodeLikes[videoOriginIndex] ? '/static/icons/爱心 -已爱.png' : '/static/icons/爱心.png'" class="action-icon" mode="aspectFit" />
                  <text class="action-text">{{ episodeLikeCount || 0 }}</text>
                </view>
                <view class="action-button" @click="handleComment">
                  <image src="/static/icons/评论.png" class="action-icon" mode="aspectFit" />
                  <text class="action-text">{{ comments.length || 0 }}</text>
                </view>
                <view class="action-button" @click="handleFavorite">
                  <image :src="episodeCollects[videoOriginIndex] ? '/static/icons/收藏 -已收藏-copy.png' : '/static/icons/收藏.png'" class="action-icon" mode="aspectFit" />
                  <text class="action-text">{{ episodeIsCollectCount || 0 }}</text>
                </view>
                <view class="action-button" @click="handleShare">
                  <image src="/static/icons/转发.png" class="action-icon" mode="aspectFit" />
                </view>
                <view class="action-button" @click="showEpisodeList">
                  <image src="/static/icons/选集 (3).png" class="action-icon" mode="aspectFit" />
                </view>
              </view>
              <!-- 索引信息 -->
              <text class="swiper-item-info">index: {{ index }}</text>
              <text class="swiper-item-info">videoSwiperIndex: {{ videoSwiperIndex }}</text>
              <text class="swiper-item-info">VideoOriginIndex: {{ getVideoOriginIndex(index) }}</text>
              <text class="swiper-item-info">Current: {{ videoCurrent }}</text>
            </view>
          </swiper-item>
        </swiper>
      </view>
      
      <!-- 评论弹窗 -->
      <view v-if="showCommentModal" class="comment-modal">
        <view class="comment-modal-content">
          <view class="comment-header">
            <text class="comment-title">评论列表</text>
            <text class="comment-close" @click="closeCommentModal">×</text>
          </view>
          <view class="comment-list">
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
      <view v-if="showEpisodeModal" class="episode-modal">
        <view class="episode-modal-content">
          <view class="episode-header">
            <text class="episode-title">选集列表</text>
            <text class="episode-close" @click="closeEpisodeModal">×</text>
          </view>
          <view class="episode-list">
            <view 
              v-for="episode in originVideoDatas" 
              :key="episode.id" 
              class="episode-item"
              :class="{ 'episode-item-active': episode.episodeNumber === videoOriginIndex + 1 }"
              @click="selectEpisode(episode.episodeNumber)"
            >
              <text class="episode-number">第{{ episode.episodeNumber }}集</text>
            </view>
          </view>
        </view>
      </view>
      
      <!-- Swiper控制区域 -->
<!--      <view class="control-section">-->
<!--        <text class="section-title">Swiper控制</text>-->

<!--        <view class="control-group">-->
<!--          <text class="control-label">视频Swiper Current:</text>-->
<!--          <input type="number" v-model="inputVideoCurrent" placeholder="输入0-2" class="control-input" />-->
<!--          <button @click="setVideoCurrent" class="control-button">确定</button>-->
<!--        </view>-->
<!--        -->
<!--        <view class="control-group">-->
<!--          <text class="control-label">直接跳转到集数:</text>-->
<!--          <input type="number" v-model="inputEpisode" placeholder="输入集数" class="control-input" />-->
<!--          <button @click="jumpToEpisode" class="control-button">跳转</button>-->
<!--        </view>-->
<!--      </view>-->
      
    </view>
  </view>
</template>

<script>
import {API_BASE_URL} from "../../api";
import {addFavorite, removeFavorite} from "../../api/favorite";

export default {
  data() {
    return {
      dramaId: 19,

      // 视频Swiper属性
      videoCurrent: 0,
      videoAutoplay: false,
      videoInterval: 3000,
      videoDuration: 500,
      videoCircular: true,
      videoVertical: true,
      videoIndicatorDots: false,

      originVideoDatas: [],

      // 视频Swiper显示数据（只显示3个item）
      videoSwiperItems: [],
      
      // 当前在originVideoDatas中的索引
      videoOriginIndex: 0,
      
      // 当前在videoSwiperItems中的索引（0/1/2）
      videoSwiperIndex: 0,
      
      // 控制输入框
      inputVideoCurrent: '',
      inputEpisode: '',

      // 当前集的评论
      comments: [],

      // 当前集的点赞数
      episodeLikeCount: 0,

      // 当前集是否收藏
      episodeIsCollectCount: 0,
      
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
    }
  },
  onLoad() {
    this.loadOriginVideoDatas();
  },
  methods: {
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

      // 更新轮播索引
      this.videoCurrent = newIndex;
      // 重新初始化3个渲染用item
      this.initVideoSwiperItems();

      console.log('[Video Swiper Change] 切换事件:', e.detail);
      console.log('[Video Swiper Change] videoOriginIndex:', this.videoOriginIndex, 'videoSwiperIndex:', this.videoSwiperIndex);
      console.log('[Video Swiper Change] 当前originVideoDatas数据:', this.originVideoDatas[this.videoOriginIndex]);
      this.logVideoSwiperProps('切换');
    },

    // 获取视频swiper item对应的originIndex
    getVideoOriginIndex(swiperIndex) {
      if (swiperIndex === this.videoSwiperIndex) {
        return this.videoOriginIndex;
      } else if (swiperIndex === (this.videoSwiperIndex + 1) % 3) {
        return (this.videoOriginIndex + 1) % this.originVideoDatas.length;
      } else {
        return (this.videoOriginIndex - 1 + this.originVideoDatas.length) % this.originVideoDatas.length;
      }
    },
    
    // 打印视频Swiper属性
    logVideoSwiperProps(event) {
      console.log(`[Video Swiper ${event}] 属性变化:`, {
        videoCurrent: this.videoCurrent,
        videoAutoplay: this.videoAutoplay,
        videoInterval: this.videoInterval,
        videoDuration: this.videoDuration,
        videoCircular: this.videoCircular,
        videoVertical: this.videoVertical,
        videoIndicatorDots: this.videoIndicatorDots,
        videoOriginIndex: this.videoOriginIndex,
        videoSwiperIndex: this.videoSwiperIndex
      });
    },

    // 获取本集评论
    loadComments() {
      uni.request({
        url: `${API_BASE_URL}/comment/drama/${this.dramaId}/episode/${this.videoOriginIndex + 1}`,
        method: 'GET',
        success: (res) => {
          console.log('评论数据加载成功:', res);
          this.comments = res.data.data;
          console.log(`第${this.videoOriginIndex + 1}集的评论数据:`, this.comments)
        },
        fail: (err) => {
          console.log('评论数据加载失败:', err);
        }
      });
    },
    
    // 设置视频Swiper的Current值
    setVideoCurrent() {
      const value = parseInt(this.inputVideoCurrent);
      if (value >= 0 && value <= 2) {
        this.videoCurrent = value;
        console.log('设置视频Swiper Current:', value);
      } else {
        uni.showToast({
          title: '请输入0-2之间的数字',
          icon: 'none'
        });
      }
    },
    
    // 直接跳转到指定集数
    jumpToEpisode() {
      const episode = parseInt(this.inputEpisode);
      if (isNaN(episode)) {
        uni.showToast({
          title: '请输入有效的集数',
          icon: 'none'
        });
        return;
      }
      
      if (episode < 1 || episode > this.originVideoDatas.length) {
        uni.showToast({
          title: `请输入1-${this.originVideoDatas.length}之间的集数`,
          icon: 'none'
        });
        return;
      }
      
      // 更新源数据索引（集数从1开始，索引从0开始）
      this.videoOriginIndex = episode - 1;
      
      // 重置swiper索引到中间位置
      this.videoSwiperIndex = 1;
      this.videoCurrent = 1;
      
      // 重新初始化swiper items
      this.initVideoSwiperItems();

      console.log('跳转到集数:', episode, 'videoOriginIndex:', this.videoOriginIndex);
      uni.showToast({
        title: `已跳转到第${episode}集`,
        icon: 'success'
      });
    },

    // 显示选集弹窗
    showEpisodeList() {
      this.showEpisodeModal = true;
    },

    // 关闭选集弹窗
    closeEpisodeModal() {
      this.showEpisodeModal = false;
    },

    // 选择集数
    selectEpisode(episodeNumber) {
      this.inputEpisode = episodeNumber;
      this.jumpToEpisode();
      this.closeEpisodeModal();
    },

    // 切换视频播放/暂停
    toggleVideoPlay(index) {
      if (index !== this.videoCurrent) return;

      const videoId = 'video-' + this.videoSwiperItems[index].id;
      const videoContext = uni.createVideoContext(videoId);

      if (this.isVideoPlaying) {
        videoContext.pause();
        this.isVideoPlaying = false;
      } else {
        videoContext.play();
        this.isVideoPlaying = true;
      }
    },

    // 处理评论
    handleComment() {
      // 打开评论弹窗
      this.showCommentModal = true;
    },

    // 关闭评论弹窗
    closeCommentModal() {
      this.showCommentModal = false;
      // 清空新评论输入
      this.newComment = '';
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
            // 发送成功则重新加载评论
            this.loadComments();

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
      uni.share({
        title: '分享视频',
        path: `/pages/discover/discover?dramaId=${this.dramaId}&episode=${episodeNumber}`,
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
            setTimeout(() => {
              this.loadOriginVideoDatas();
            }, 200);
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
            setTimeout(() => {
              this.loadOriginVideoDatas();
            }, 200);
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
    }
  }
}
</script>

<style>
.discover-container {
  width: 100%;
  height: 100vh;
  background-color: #f5f5f5;
  display: flex;
  flex-direction: column;
}

.discover-header {
  padding: 20rpx;
  background-color: #fff;
  border-bottom: 1rpx solid #eee;
}

.discover-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
}

.discover-content {
  flex: 1;
  display: flex;
  flex-direction: column;
  padding: 20rpx;
}

/* 通用section样式 */
.section {
  margin-bottom: 30rpx;
}

.section-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 15rpx;
  padding-left: 10rpx;
  border-left: 4rpx solid #007aff;
}

/* Swiper样式 */
.swiper {
  width: 100%;
  height: 80vh;
  margin-bottom: 20rpx;
  background-color: #fff;
  border-radius: 10rpx;
  overflow: hidden;
}

/* 视频Swiper样式 */
.video-swiper {
  height: 80vh;
}

.video-swiper-item {
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 20rpx;
  box-sizing: border-box;
  background-color: #f5f5f5;
}

.video-item-title {
  font-size: 28rpx;
  font-weight: bold;
  color: #333;
  margin: 15rpx 0;
  text-align: center;
}

/* 视频占位符样式 */
.video-placeholder {
  width: 100%;
  height: 200rpx;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #f0f0f0;
  border-radius: 8rpx;
  overflow: hidden;
}

.placeholder-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* 视频容器样式 */
.video-container {
  width: 100%;
  height: 200rpx;
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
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
  background-color: rgba(0, 0, 0, 0.3);
}

/* 播放按钮 */
.play-button {
  width: 80rpx;
  height: 80rpx;
}

/* 功能按钮样式 */
.video-actions {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  justify-content: flex-end;
  margin: 20rpx 0;
  padding: 15rpx;
  position: absolute;
  right: 20rpx;
  bottom: 20rpx;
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
  width: 32rpx;
  height: 32rpx;
  margin-bottom: 5rpx;
}

.action-text {
  font-size: 22rpx;
  color: #333;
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
  align-items: center;
  z-index: 9999;
}

.comment-modal-content {
  width: 85%;
  max-height: 70vh;
  background-color: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.comment-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  border-bottom: 1rpx solid #f0f0f0;
  background-color: #f8f8f8;
}

.comment-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.comment-close {
  font-size: 40rpx;
  color: #999;
  cursor: pointer;
  padding: 5rpx;
}

.comment-close:hover {
  color: #333;
}

.comment-list {
  flex: 1;
  padding: 20rpx;
  overflow-y: auto;
}

.comment-item {
  padding: 15rpx 0;
  border-bottom: 1rpx solid #f0f0f0;
}

.comment-content {
  font-size: 26rpx;
  color: #333;
  line-height: 1.5;
}

.no-comments {
  text-align: center;
  padding: 40rpx 0;
  color: #999;
  font-size: 24rpx;
}

.comment-input-area {
  display: flex;
  align-items: center;
  padding: 15rpx;
  border-top: 1rpx solid #f0f0f0;
  background-color: #f8f8f8;
}

.comment-input {
  flex: 1;
  height: 60rpx;
  border: 1rpx solid #e0e0e0;
  border-radius: 30rpx;
  padding: 0 20rpx;
  font-size: 24rpx;
  background-color: #fff;
  margin-right: 10rpx;
}

.comment-submit {
  height: 60rpx;
  padding: 0 30rpx;
  background-color: #007aff;
  color: white;
  border: none;
  border-radius: 30rpx;
  font-size: 24rpx;
  font-weight: 500;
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
  align-items: center;
  z-index: 9999;
}

.episode-modal-content {
  width: 85%;
  max-height: 70vh;
  background-color: #fff;
  border-radius: 16rpx;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.episode-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20rpx;
  border-bottom: 1rpx solid #f0f0f0;
  background-color: #f8f8f8;
}

.episode-title {
  font-size: 30rpx;
  font-weight: bold;
  color: #333;
}

.episode-close {
  font-size: 40rpx;
  color: #999;
  cursor: pointer;
  padding: 5rpx;
}

.episode-close:hover {
  color: #333;
}

.episode-list {
  flex: 1;
  padding: 20rpx;
  overflow-y: auto;
  display: flex;
  flex-wrap: wrap;
  gap: 15rpx;
}

.episode-item {
  width: calc(33.33% - 10rpx);
  padding: 20rpx 10rpx;
  background-color: #f5f5f5;
  border-radius: 8rpx;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.episode-item:hover {
  background-color: #e0e0e0;
}

.episode-item-active {
  background-color: #007aff;
  color: white;
}

.episode-item-active:hover {
  background-color: #0066cc;
}

.episode-number {
  font-size: 26rpx;
  font-weight: 500;
}

/* 控制区域样式 */
.control-section {
  margin-bottom: 30rpx;
  padding: 20rpx;
  background-color: #fff;
  border-radius: 10rpx;
  box-shadow: 0 2rpx 10rpx rgba(0, 0, 0, 0.05);
}

.control-group {
  display: flex;
  align-items: center;
  margin-bottom: 20rpx;
  flex-wrap: wrap;
}

.control-label {
  font-size: 26rpx;
  color: #333;
  margin-right: 15rpx;
  min-width: 200rpx;
}

.control-input {
  flex: 1;
  height: 60rpx;
  border: 2rpx solid #e0e0e0;
  border-radius: 8rpx;
  padding: 0 15rpx;
  font-size: 26rpx;
  margin-right: 15rpx;
  margin-bottom: 10rpx;
}

.control-button {
  height: 60rpx;
  padding: 0 30rpx;
  background-color: #007aff;
  color: white;
  border: none;
  border-radius: 8rpx;
  font-size: 26rpx;
  margin-bottom: 10rpx;
}

.control-button:hover {
  background-color: #0066cc;
}



.swiper-item-info {
  font-size: 26rpx;
  font-weight: 500;
  color: rgba(0, 0, 0, 0.7);
  background-color: rgba(255, 255, 255, 0.8);
  padding: 10rpx 18rpx;
  border-radius: 20rpx;
  backdrop-filter: blur(10rpx);
  margin-bottom: 12rpx;
  display: block;
  text-align: center;
  max-width: 300rpx;
  transition: all 0.3s ease;
}

.swiper-item-info:hover {
  background-color: rgba(255, 255, 255, 0.9);
  transform: translateY(-2rpx);
}

/* Swiper信息样式 */
.swiper-info {
  flex: 1;
  background-color: #fff;
  border-radius: 16rpx;
  padding: 30rpx;
  overflow-y: auto;
  margin-top: 20rpx;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.08);
  border: 1rpx solid #f0f0f0;
}

.info-title {
  font-size: 32rpx;
  font-weight: bold;
  color: #333;
  margin-bottom: 25rpx;
  padding-bottom: 15rpx;
  border-bottom: 2rpx solid #f0f0f0;
  display: flex;
  align-items: center;
}

.info-title::before {
  content: "";
  display: inline-block;
  width: 8rpx;
  height: 28rpx;
  background-color: #007aff;
  border-radius: 4rpx;
  margin-right: 12rpx;
}

.info-item {
  font-size: 26rpx;
  color: #666;
  margin-bottom: 18rpx;
  line-height: 40rpx;
  display: flex;
  justify-content: space-between;
  padding: 0 10rpx;
  border-radius: 8rpx;
  transition: all 0.3s ease;
}

.info-item:hover {
  background-color: #f8f8f8;
  padding-left: 20rpx;
}

.info-item span:first-child {
  font-weight: 500;
  color: #555;
}

.info-item span:last-child {
  color: #007aff;
  font-weight: bold;
}

/* 滚动条样式 */
.swiper-info::-webkit-scrollbar {
  width: 6rpx;
}

.swiper-info::-webkit-scrollbar-track {
  background: #f1f1f1;
  border-radius: 3rpx;
}

.swiper-info::-webkit-scrollbar-thumb {
  background: #c1c1c1;
  border-radius: 3rpx;
}

.swiper-info::-webkit-scrollbar-thumb:hover {
  background: #a8a8a8;
}
</style>