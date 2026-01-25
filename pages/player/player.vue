<template>
	<view class="player-container">
		<!-- 视频轮播组件 -->
		<swiper 
			class="video-swiper" 
			:vertical="true" 
			:current="currentSwiperIndex" 
			@change="onSwiperChange"
			@transition="onSwiperTransition"
			:duration="300"
			:circular="false"
			:indicator-dots="false"
		>
			<!-- 视频播放器列表 -->
			<swiper-item v-for="(episode, index) in episodes" :key="episode.id">
				<view class="video-player" @click="onVideoClick">
					<!-- 视频组件 -->
					<video
						:id="'videoPlayer-' + episode.id"
						:src="episode.videoUrl"
						class="video"
						@error="onVideoError"
						@loadedmetadata="onVideoLoaded"
						@play="onVideoPlay"
						@pause="onVideoPause"
						@ended="onVideoEnded"
						@timeupdate="onVideoTimeUpdate"
						object-fit="cover"
						controls="false"
						preload="metadata"
						show-progress="false"
						hide-progress="true"
						show-center-play-btn="false"
						show-play-btn="false"
						show-fullscreen-btn="false"
						show-volume-btn="false"
						autoplay="false"
						hide-fullscreen-btn="true"
						hide-play-btn="true"
						hide-volume-btn="true"
					></video>
					
					<!-- 视频覆盖层 -->
					<view class="video-overlay" :class="{ 'controls-hidden': !showControls }">
						<!-- 顶部导航栏 -->
						<view class="top-bar" v-if="showControls">
							<!-- 返回首页按钮 -->
							<view class="back-home-button" @click="goBackHome">
								<text class="back-icon">←</text>
								<text class="back-text">首页</text>
							</view>
							<!-- 剧集标题 -->
							<view class="episode-title">
								<text>第{{ currentEpisode.episodeNumber }}集</text>
							</view>
							<!-- 占位 -->
							<view class="placeholder"></view>
						</view>
						
						<!-- 中央播放/暂停按钮 -->
						<view class="play-pause-center" :class="{ 'show': showPlayButton }" @click.stop="togglePlayPause" v-if="showControls">
							<text class="play-icon">{{ isPlaying ? '❚❚' : '▶' }}</text>
						</view>
						
						<!-- 右侧功能按钮栏 -->
						<view class="right-controls" v-if="showControls">
							<!-- 点赞按钮 -->
							<view class="control-item" @click.stop="toggleLike">
								<text class="control-icon">{{ isLiked ? '❤️' : '🤍' }}</text>
								<text class="control-text">{{ likeCount }}</text>
							</view>
							<!-- 评论按钮 -->
							<view class="control-item" @click.stop="showComments">
								<text class="control-icon">💬</text>
								<text class="control-text">{{ commentCount }}</text>
							</view>
							<!-- 转发按钮 -->
							<view class="control-item" @click.stop="onShare">
								<text class="control-icon">🔄</text>
								<text class="control-text">分享</text>
							</view>
							<!-- 选集按钮 -->
							<view class="control-item" @click.stop="toggleEpisodeList">
								<text class="control-icon">📺</text>
								<text class="control-text">选集</text>
							</view>
						</view>
						
						<!-- 底部控制栏 -->
						<view class="bottom-bar" v-if="showControls">
							<!-- 剧集信息 -->
							<view class="episode-info">
								<text class="episode-name">{{ currentEpisode.title }}</text>
								<text class="episode-desc">精彩内容，不容错过</text>
							</view>
							
							<!-- 进度条 -->
							<view class="progress-container" @click.stop>
								<!-- 当前时间 -->
								<text class="time-text">{{ currentTimeFormatted }}</text>
								
								<!-- 自定义进度条 -->
							<view class="progress-bar">
								<!-- 背景轨道 -->
								<view class="progress-track" @click.stop="onProgressBarClick">
									<!-- 缓存部分 -->
									<view class="progress-buffered" :style="{ width: bufferedProgress + '%' }"></view>
									<!-- 已播放部分 -->
									<view class="progress-played" :style="{ width: progress + '%' }"></view>
									<!-- 滑块 -->
									<view class="progress-handle" :style="{ left: progress + '%' }" @touchstart.stop="onHandleTouchStart" @touchmove.stop="onHandleTouchMove" @touchend.stop="onHandleTouchEnd"></view>
								</view>
							</view>
												
								<!-- 总时长 -->
								<text class="time-text">{{ durationFormatted }}</text>
							</view>
							
							<!-- 倍速选择按钮 -->
							<view class="speed-control" @click.stop="toggleSpeedMenu">
								<text class="speed-text">{{ playbackRate }}x</text>
								<!-- 倍速选择菜单 -->
								<view class="speed-menu" v-if="showSpeedMenu">
										<view 
											v-for="rate in playbackRates" 
											:key="rate"
											class="speed-item"
											:class="{ 'active': playbackRate === rate }"
											@click.stop="setPlaybackRate(rate)"
										>
											<text>{{ rate }}x</text>
										</view>
									</view>
							</view>
						</view>
					</view>
				</view>
			</swiper-item>
		</swiper>
		
		<!-- 剧集选择列表 -->
		<view class="episode-list-container" :class="{ 'show': showEpisodeList }">
			<view class="episode-list-header">
					<text class="list-title">选集</text>
					<text class="close-btn" @click.stop="toggleEpisodeList">✕</text>
				</view>
			<view class="episode-scroll">
				<view class="episode-grid">
					<view
						v-for="episode in episodes"
						:key="episode.id"
						class="episode-item"
						:class="{ 
								'current': Number(episode.episodeNumber) === Number(currentEpisode.episodeNumber), 
								'watched': episode.watched 
							}"
						@click="playSpecificEpisode(episode.episodeNumber)"
					>
						<text class="episode-number">{{ episode.episodeNumber }}</text>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 评论弹窗 -->
		<view class="comments-container" :class="{ 'show': showCommentsPanel }">
			<view class="comments-header">
					<text class="comments-title">评论 ({{ commentCount }})</text>
					<text class="close-btn" @click="hideComments">✕</text>
				</view>
			<view class="comments-list">
				<view v-if="comments.length === 0" class="no-comments">
					<text>暂无评论，快来抢沙发吧！</text>
				</view>
				<view v-for="comment in comments" :key="comment.id" class="comment-item">
					<view class="comment-avatar">
						<text class="avatar-text">{{ comment.userName.charAt(0) }}</text>
					</view>
					<view class="comment-content">
						<view class="comment-header">
							<text class="comment-username">{{ comment.userName }}</text>
							<text class="comment-time">{{ comment.time }}</text>
						</view>
						<text class="comment-text">{{ comment.content }}</text>
						<view class="comment-actions">
							<text class="like-btn" @click="likeComment(comment.id)">
								{{ comment.isLiked ? '❤️' : '🤍' }} {{ comment.likeCount }}
							</text>
						</view>
					</view>
				</view>
			</view>
			<view class="comment-input-area">
				<input 
					type="text" 
					placeholder="写下你的评论..." 
					class="comment-input" 
					v-model="newComment" 
					@confirm="sendComment"
					:style="{ zIndex: 9999 }"
					autocomplete="off"
					spellcheck="false"
				/>
				<button class="send-btn" @click="sendComment" :disabled="!newComment.trim()" :style="{ zIndex: 9999 }">发送</button>
			</view>
		</view>
	</view>
</template>

<script>
	import { API_BASE_URL } from '../../api/index.js';
	export default {
		data() {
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
			videoContexts: {}, // 存储所有视频的上下文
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
				}
			},
		/**
		 * 页面加载时调用
		 * @param {Object} options - 页面参数
		 * @param {string} options.id - 剧集ID
		 * @param {string} options.dramaId - 剧集ID（备用参数名）
		 * @param {string} options.episodeNumber - 集数
		 */
		onLoad(options) {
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
		onReady() {
      // 为所有视频创建上下文
      this.episodes.forEach(episode => {
        if (episode && episode.id) {
          const videoId = 'videoPlayer-' + episode.id;
          this.videoContexts[videoId] = uni.createVideoContext(videoId);
        }
      });
      // 获取当前视频上下文
      if (this.currentEpisode) {
        const videoId = 'videoPlayer-' + this.currentEpisode.id;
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
		onUnload() {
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
			currentTimeFormatted() {
				return this.formatTime(this.currentTime);
			},
			// 格式化总时长
			durationFormatted() {
				return this.formatTime(this.duration);
			}
		},
		methods: {
			/**
			 * 加载剧集数据
			 * 先获取短剧详情获取总集数，再获取剧集列表
			 * 如果后端数据获取失败，使用本地模拟数据
			 */
			loadEpisodes() {
				// 先获取短剧详情，获取正确的总集数
				uni.request({
					url: `${API_BASE_URL}/drama/detail/${this.dramaId}`,
					method: 'GET',
					success: (detailRes) => {
						console.log('短剧详情请求成功:', detailRes);
						if (detailRes.data && detailRes.data.data) {
							// 设置正确的总集数
							this.totalEpisodes = detailRes.data.data.totalEpisodes || 20;
						}
						
						// 然后获取剧集列表
					uni.request({
						url: `${API_BASE_URL}/episode/list/${this.dramaId}`,
						method: 'GET',
						success: (res) => {
							console.log('剧集列表请求成功:', res);
							if (res.data && res.data.data && res.data.data.length > 0) {
								// 使用后端返回的剧集数据
								this.episodes = res.data.data;
							} else {
								// 使用本地模拟数据
								this.episodes = this.getMockEpisodes();
							}
							// 为新加载的剧集创建视频上下文
							this.episodes.forEach(episode => {
								if (episode && episode.id) {
									const videoId = 'videoPlayer-' + episode.id;
									this.videoContexts[videoId] = uni.createVideoContext(videoId);
								}
							});
							this.updateCurrentEpisode();
							// 打印episodes
							console.log('episodes:', this.episodes);
						},
							fail: (err) => {
								console.log('剧集列表请求失败:', err);
								// 使用本地模拟数据
								this.episodes = this.getMockEpisodes();
								this.updateCurrentEpisode();
								// 为新加载的剧集创建视频上下文
								this.episodes.forEach(episode => {
									if (episode && episode.id) {
										const videoId = 'videoPlayer-' + episode.id;
										this.videoContexts[videoId] = uni.createVideoContext(videoId);
									}
								});
								// 打印episodes
								console.log('episodes:', this.episodes);
							}
						});
					},
					fail: (err) => {
						console.log('短剧详情请求失败:', err);
						// 使用默认值
						this.totalEpisodes = 20;
						
						// 获取剧集列表
					uni.request({
						url: `${API_BASE_URL}/episode/list/${this.dramaId}`,
						method: 'GET',
						success: (res) => {
							console.log('剧集列表请求成功:', res);
							if (res.data && res.data.data && res.data.data.length > 0) {
								// 使用后端返回的剧集数据
								this.episodes = res.data.data;
							} else {
								// 使用本地模拟数据
								this.episodes = this.getMockEpisodes();
							}
							this.updateCurrentEpisode();
							// 为新加载的剧集创建视频上下文
							this.episodes.forEach(episode => {
								if (episode && episode.id) {
									const videoId = 'videoPlayer-' + episode.id;
									this.videoContexts[videoId] = uni.createVideoContext(videoId);
								}
							});
							// 打印episodes
							console.log('episodes:', this.episodes);
						},
							fail: (err) => {
								console.log('剧集列表请求失败:', err);
								// 使用本地模拟数据
								this.episodes = this.getMockEpisodes();
								this.updateCurrentEpisode();
								// 为新加载的剧集创建视频上下文
								this.episodes.forEach(episode => {
									if (episode && episode.id) {
										const videoId = 'videoPlayer-' + episode.id;
										this.videoContexts[videoId] = uni.createVideoContext(videoId);
									}
								});
								// 打印episodes
								console.log('episodes:', this.episodes);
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
		updateCurrentEpisode() {
        const episode = this.episodes.find(e => e.episodeNumber === this.currentEpisodeNumber);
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
          Object.values(this.videoContexts).forEach(context => {
            try {
              context.pause();
            } catch (e) {
              // 忽略暂停错误
            }
          });
					
          // 更新视频上下文
          setTimeout(() => {
            try {
              const videoId = 'videoPlayer-' + episode.id;
              this.videoContext = this.videoContexts[videoId];
              if (this.videoContext) {
                // 设置播放位置为0（从头开始）
                this.videoContext.seek(0);
                // 重新设置播放速率
                this.videoContext.playbackRate(this.playbackRate);
                // 自动播放新的剧集
                this.videoContext.play();
                this.isPlaying = true;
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
			playPreviousEpisode() {
				if (this.currentEpisodeNumber > 1) {
					this.currentEpisodeNumber--;
					this.updateCurrentEpisode();
				}
			},
			/**
			 * 播放下一集
			 * 如果当前不是最后一集，则切换到下一集
			 */
			playNextEpisode() {
				if (this.currentEpisodeNumber < this.totalEpisodes) {
					this.currentEpisodeNumber++;
					this.updateCurrentEpisode();
				}
			},
			/**
			 * 播放指定集数
			 * @param {number} episodeNumber - 要播放的集数
			 */
			playSpecificEpisode(episodeNumber) {
				this.currentEpisodeNumber = episodeNumber;
				// 查找对应集数的索引并更新轮播图位置
				const index = this.episodes.findIndex(e => e.episodeNumber === episodeNumber);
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
			getMockEpisodes() {
				const episodes = [];
				for (let i = 1; i <= this.totalEpisodes; i++) {
					// 使用本地mp4文件夹中的视频文件
					episodes.push({
						id: i.toString(),
						dramaId: this.dramaId,
						episodeNumber: i,
						title: `第${i}集`,
						videoUrl: `/static/mp4/${i}.mp4`,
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
			formatTime(seconds) {
				if (!seconds || isNaN(seconds)) {
					return '00:00';
				}
				const minutes = Math.floor(seconds / 60);
				const remainingSeconds = Math.floor(seconds % 60);
				return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
			},

			/**
			 * 点击进度条跳转
			 * @param {Object} e - 点击事件对象
			 * @param {Object} e.currentTarget - 当前目标元素
			 * @param {number} e.clientX - 点击的X坐标
			 * @param {Array} e.touches - 触摸点数组
			 */
			onProgressBarClick(e) {
								// 重置自动隐藏定时器
								this.resetHideControlsTimer();
								// 阻止事件冒泡和默认行为
								e.stopPropagation();
								e.preventDefault();
								
								// 获取进度条轨道的位置和尺寸
								const track = e.currentTarget;
								const rect = track.getBoundingClientRect();
								
								// 计算点击位置相对于进度条的百分比
								const clickX = e.clientX || e.touches[0].clientX;
								const relativeX = Math.max(0, Math.min(clickX - rect.left, rect.width));
								const percent = (relativeX / rect.width) * 100;
								const value = Math.max(0, Math.min(100, percent));
								
								// 直接更新进度值，确保UI立即响应
								this.progress = value;
								
								// 更新缓存进度，确保缓存条跟上点击后的位置
								// 模拟新位置的缓存情况
								this.bufferedProgress = Math.min(value + 10, 100);
								
								if (this.duration > 0) {
									const seekTime = (value * this.duration) / 100;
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
			onHandleTouchStart(e) {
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
			onHandleTouchMove(e) {
				// 计算触摸移动距离
				const touchX = e.touches[0].clientX;
				const deltaX = touchX - this.touchStartX;
				
				// 获取进度条宽度
				const progressBar = uni.createSelectorQuery().in(this).select('.progress-track');
				progressBar.boundingClientRect((rect) => {
					if (rect) {
						// 计算新的进度值
						const percentChange = (deltaX / rect.width) * 100;
						let newValue = this.touchStartProgress + percentChange;
						newValue = Math.max(0, Math.min(100, newValue));
						
						// 更新进度
						this.progress = newValue;
						// 更新当前时间显示
						if (this.duration > 0) {
							this.currentTime = (newValue * this.duration) / 100;
						}
					}
				}).exec();
			},
			
			/**
			 * 滑块触摸结束
			 * @param {Object} e - 触摸事件对象
			 */
			onHandleTouchEnd(e) {
				// 应用最终进度值
				if (this.duration > 0) {
					const seekTime = (this.progress * this.duration) / 100;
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
			onVideoError(e) {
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
				setTimeout(() => {
					const videoId = 'videoPlayer-' + this.currentEpisode.id;
					this.videoContext = this.videoContexts[videoId] || uni.createVideoContext(videoId);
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
			onVideoLoaded(e) {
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
			onVideoTimeUpdate(e) {
				// 更新当前播放时间
				this.currentTime = e.detail.currentTime;
				// 计算进度百分比
				if (this.duration > 0) {
					this.progress = (this.currentTime / this.duration) * 100;
					// 模拟缓存进度（实际项目中应该从视频元素获取真实的缓存数据）
					// 使用平滑的缓存增长逻辑，避免跳动
					const targetBufferedProgress = Math.min(this.progress + 20, 100);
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
			onVideoPlay(e) {
				console.log('视频开始播放:', e);
				this.playStatus = '正在播放';
				this.isPlaying = true;
			},

      /**
			 * 播放暂停事件
			 * @param {Object} e - 暂停事件对象
			 */
			onVideoPause(e) {
				console.log('视频暂停:', e);
				this.playStatus = '已暂停';
				this.isPlaying = false;
			},

			// 返回首页
      goBackHome() {
      // 重置自动隐藏定时器
      this.resetHideControlsTimer();
      uni.switchTab({
        url: '/pages/index/index'
      });
    },
      // 切换播放/暂停
      togglePlayPause() {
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
        this.hidePlayButtonTimer = setTimeout(() => {
          this.showPlayButton = false;
        }, 1500);

        // 重置控制按钮自动隐藏定时器
        this.resetHideControlsTimer();
      },
      // 点击视频区域
      onVideoClick(e) {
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
      onSwiperChange(e) {
        const newIndex = e.detail.current;
        const episode = this.episodes[newIndex];
        if (episode && episode.episodeNumber !== this.currentEpisodeNumber) {
          // 暂停所有视频
          Object.values(this.videoContexts).forEach(context => {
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
            title: `第${this.currentEpisodeNumber}集`,
            icon: 'none'
          });
        }
        this.currentSwiperIndex = newIndex;
      },
      
      // 轮播图过渡事件 - 滑动过程中处理
      onSwiperTransition(e) {
        // 滑动过程中，确保只有当前集在播放
        // 暂停当前视频，直到滑动完成
        try {
          this.videoContext.pause();
        } catch (e) {
          // 忽略暂停错误
        }
      },
      // 重置自动隐藏定时器
      resetHideControlsTimer() {
        // 清除之前的定时器
        if (this.hideControlsTimer) {
          clearTimeout(this.hideControlsTimer);
        }
        // 设置新的定时器，2秒后隐藏控制按钮
        this.hideControlsTimer = setTimeout(() => {
          this.showControls = false;
        }, 2000);
      },
			// 处理滑动手势
			handleSwipeGesture() {
				const deltaY = this.touchEndY - this.touchStartY;
				const swipeThreshold = 100; // 滑动阈值
				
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
							setTimeout(() => {
								this.playNextEpisode();
								this.carouselOffset = 0;
								uni.showToast({
									title: `第${this.currentEpisodeNumber}集`,
									icon: 'none'
								});
							}, 300);
						}
					} else {
						// 向下滑动，上一集
						if (this.currentEpisodeNumber > 1) {
							// 动画切换到上一集
							this.carouselOffset = window.innerHeight;
							setTimeout(() => {
								this.playPreviousEpisode();
								this.carouselOffset = 0;
								uni.showToast({
									title: `第${this.currentEpisodeNumber}集`,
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
      toggleLike() {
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
      hideComments() {
        // 重置自动隐藏定时器
        this.resetHideControlsTimer();
        // 确保状态正确更新
        this.showCommentsPanel = false;
        // 确保其他面板不会被意外影响
        this.showSpeedMenu = false;
      },

      // 切换剧集列表
      toggleEpisodeList() {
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
      onShare() {
        // 重置自动隐藏定时器
        this.resetHideControlsTimer();
        uni.share({
          provider: 'weixin',
          scene: 'WXSceneSession',
          type: 0,
          title: `我正在看第${this.currentEpisode.episodeNumber}集：${this.currentEpisode.title}`,
          desc: '精彩短剧，快来一起看！',
          path: `/pages/player/player?id=${this.dramaId}&episodeNumber=${this.currentEpisode.episodeNumber}`,
          imageUrl: '',
          success: () => {
            uni.showToast({
              title: '分享成功',
              icon: 'success'
            });
          },
          fail: () => {
            uni.showToast({
              title: '分享失败',
              icon: 'none'
            });
          }
        });
      },

      // 切换倍速菜单
      toggleSpeedMenu() {
        // 重置自动隐藏定时器
        this.resetHideControlsTimer();
        this.showSpeedMenu = !this.showSpeedMenu;
        this.showEpisodeList = false;
        this.showCommentsPanel = false;
      },

      // 设置播放速度
      setPlaybackRate(rate) {
        // 重置自动隐藏定时器
        this.resetHideControlsTimer();
        this.playbackRate = rate;
        this.videoContext.playbackRate(rate);
        this.showSpeedMenu = false;
        uni.showToast({
          title: `${rate}x`,
          icon: 'none'
        });
      },

      // 视频播放结束事件
      onVideoEnded() {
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
      likeComment(commentId) {
        // 重置自动隐藏定时器
        this.resetHideControlsTimer();
        const comment = this.comments.find(c => c.id === commentId);
        if (comment) {
          // 计算新的点赞数
          const newLikeCount = comment.isLiked ? comment.likeCount - 1 : comment.likeCount + 1;
          // 先更新本地状态
          comment.isLiked = !comment.isLiked;
          comment.likeCount = newLikeCount;

          // 调用后端API更新点赞状态
          uni.request({
            url: `${API_BASE_URL}/comment/like/${commentId}`,
            method: 'POST',
            data: {
              likeCount: newLikeCount
            },
            success: (res) => {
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
            fail: (err) => {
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
      sendComment() {
        // 重置自动隐藏定时器
        this.resetHideControlsTimer();
        // 去除首尾空格
        const commentContent = this.newComment.trim();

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
          url: `${API_BASE_URL}/comment/add`,
          method: 'POST',
          data: {
            dramaId: this.dramaId,
            episodeId: this.currentEpisode.id,
            userName: "当前用户", // 实际项目中应该从登录状态获取
            content: commentContent
          },
          success: (res) => {
            console.log('评论发送成功:', res);
            if (res.data && res.data.success) {
              // 清空输入框
              this.newComment = "";
              // 重新加载评论数据
              this.loadComments();
              // 显示成功提示
              uni.showToast({
                title: '评论成功',
                icon: 'success',
                duration: 1500
              });

              // 自动滚动到顶部查看新评论
              setTimeout(() => {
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
          fail: (err) => {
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
      loadComments() {
        // 从后端加载评论数据
        console.log('加载评论数据，dramaId:', this.dramaId, 'episodeId:', this.currentEpisode.id);
        uni.request({
          url: `${API_BASE_URL}/comment/drama/${this.dramaId}/episode/${this.currentEpisode.id}`,
          method: 'GET',
          success: (res) => {
            console.log('评论数据加载成功:', res);
            if (res.data && res.data.success && res.data.data) {
              // 更新评论数据
              this.comments = res.data.data.map(comment => ({
                id: comment.id,
                userName: comment.userName,
                content: comment.content,
                time: comment.timeString,
                likeCount: comment.likeCount,
                isLiked: comment.isLiked
              }));
              // 更新评论数量
              this.commentCount = res.data.count || this.comments.length;
            }
          },
          fail: (err) => {
            console.log('评论数据加载失败:', err);
          }
        });
      },

      // 显示评论面板
      showComments() {
        // 重置自动隐藏定时器
        this.resetHideControlsTimer();
        // 确保状态正确更新
        this.showCommentsPanel = true;
        this.showEpisodeList = false;
        this.showSpeedMenu = false;

        // 防止自动隐藏播放按钮
        clearTimeout(this.hidePlayButtonTimer);
        this.showPlayButton = false;
      },
		}
	}
</script>

<style>
	/* 全局样式重置 */
	* {
		margin: 0;
		padding: 0;
		box-sizing: border-box;
	}
	
	/* 主容器 */
	.player-container {
		width: 100vw;
		height: 100vh;
		background-color: #000;
		color: white;
		overflow: hidden;
		position: relative;
	}
	
	/* 视频轮播容器 */
	.video-swiper {
		width: 100%;
		height: 100vh;
		touch-action: pan-y;
	}
	
	/* 视频播放器 - 占满全屏 */
	.video-player {
		width: 100%;
		height: 100vh;
		position: relative;
		background-color: #000;
		touch-action: pan-y;
	}
	
	/* 确保页面根元素也是黑色背景 */
	page {
		background-color: #000;
	}
	
	/* 确保所有可能的滚动区域都是黑色背景 */
	::-webkit-scrollbar {
		background-color: #000;
	}
	
	::-webkit-scrollbar-thumb {
		background-color: rgba(255, 255, 255, 0.2);
		border-radius: 10rpx;
	}
	
	::-webkit-scrollbar-track {
		background-color: #000;
	}
	
	.video {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	
	/* 视频覆盖层 */
			.video-overlay {
				position: absolute;
				top: 0;
				left: 0;
				width: 100%;
				height: 100%;
				display: flex;
				flex-direction: column;
				justify-content: space-between;
				pointer-events: none;
				transition: all 0.3s ease;
			}
			
			/* 控制按钮隐藏状态 */
			.video-overlay.controls-hidden {
				opacity: 0;
			}
			
			/* 顶部导航栏 */
			.top-bar {
				transition: all 0.3s ease;
			}
			
			/* 右侧功能按钮栏 */
			.right-controls {
				transition: all 0.3s ease;
			}
			
			/* 底部控制栏 */
			.bottom-bar {
				transition: all 0.3s ease;
			}
			
			/* 中央播放/暂停按钮 */
			.play-pause-center {
				transition: all 0.3s ease;
			}
	
	/* 顶部导航栏 */
	.top-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 40rpx 30rpx 20rpx;
		background: linear-gradient(to bottom, rgba(0, 0, 0, 0.7), transparent);
		z-index: 10;
	}
	
	/* 返回首页按钮 */
	.back-home-button {
			display: flex;
			align-items: center;
			padding: 10rpx 20rpx;
			background-color: rgba(0, 0, 0, 0.5);
			border-radius: 40rpx;
			pointer-events: auto;
			transition: all 0.3s ease;
			backdrop-filter: blur(10rpx);
		}
		
		.back-home-button:hover {
			background-color: rgba(0, 0, 0, 0.5);
			transform: scale(1.05);
		}
	
	.back-icon {
		color: #fff;
		font-size: 40rpx;
		font-weight: bold;
		margin-right: 5rpx;
	}
	
	.back-text {
		color: #fff;
		font-size: 28rpx;
		font-weight: 500;
	}
	
	/* 剧集标题 */
	.episode-title {
		color: #fff;
		font-size: 32rpx;
		font-weight: bold;
		text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
	}
	
	/* 占位 */
	.placeholder {
		width: 120rpx;
	}
	
	/* 中央播放/暂停按钮 */
	.play-pause-center {
		position: absolute;
		top: 50%;
		left: 50%;
		transform: translate(-50%, -50%);
		width: 150rpx;
		height: 150rpx;
		border-radius: 50%;
		background-color: rgba(0, 0, 0, 0.5);
		display: flex;
		justify-content: center;
		align-items: center;
		pointer-events: auto;
		opacity: 0;
		transition: all 0.3s ease;
		z-index: 5;
		backdrop-filter: blur(10rpx);
		box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.3);
	}
	
	.play-pause-center.show {
		opacity: 1;
	}
	
	.play-pause-center:hover {
		background-color: rgba(0, 0, 0, 0.5);
		transform: translate(-50%, -50%) scale(1.1);
	}
	
	.play-icon {
		color: #fff;
		font-size: 80rpx;
		font-weight: bold;
		margin-left: 10rpx;
	}
	
	/* 右侧功能按钮栏 */
	.right-controls {
		position: absolute;
		right: 30rpx;
		top: 50%;
		transform: translateY(-50%);
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 40rpx;
		pointer-events: auto;
		z-index: 10;
	}
	
	/* 功能按钮项 */
	.control-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 10rpx;
		cursor: pointer;
		transition: all 0.3s ease;
	}
	
	.control-item:hover {
		transform: scale(1.1);
	}
	
	.control-item:active {
		transform: scale(0.95);
	}
	
	.control-icon {
		font-size: 50rpx;
		color: #fff;
		filter: drop-shadow(0 2rpx 4rpx rgba(0, 0, 0, 0.5));
	}
	
	.control-text {
		font-size: 24rpx;
		color: #fff;
		background-color: rgba(0, 0, 0, 0.5);
		padding: 5rpx 15rpx;
		border-radius: 20rpx;
		white-space: nowrap;
		backdrop-filter: blur(10rpx);
	}
	
	/* 底部控制栏 */
	.bottom-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent);
		pointer-events: auto;
		z-index: 10;
	}
	
	/* 剧集信息 */
	.episode-info {
		display: flex;
		flex-direction: column;
		gap: 10rpx;
	}
	
	.episode-name {
		font-size: 32rpx;
		font-weight: bold;
		color: #fff;
		text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
	}
	
	.episode-desc {
		font-size: 24rpx;
		color: rgba(255, 255, 255, 0.8);
	}
	
	/* 进度条容器 */
	.progress-container {
		position: absolute;
		bottom: 100rpx;
		left: 30rpx;
		right: 30rpx;
		display: flex;
		align-items: center;
		gap: 20rpx;
		pointer-events: auto;
		z-index: 11;
	}
	
	/* 时间文本 */
	.time-text {
		font-size: 24rpx;
		color: #fff;
		min-width: 80rpx;
		text-align: center;
		text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
	}
	
	/* 进度条 */
	.progress-bar {
		flex: 1;
		height: 80rpx;
		display: flex;
		align-items: center;
		cursor: pointer;
		-webkit-tap-highlight-color: transparent;
		user-select: none;
	}
	
	/* 进度条轨道 */
	.progress-track {
		position: relative;
		width: 100%;
		height: 6rpx;
		background-color: rgba(255, 255, 255, 0.3);
		border-radius: 3rpx;
		overflow: hidden;
	}
	
	/* 缓存部分 */
	.progress-buffered {
		position: absolute;
		top: 0;
		left: 0;
		height: 100%;
		background-color: rgba(255, 255, 255, 0.5);
		border-radius: 3rpx;
		transition: width 0.3s ease;
	}
	
	/* 已播放部分 */
	.progress-played {
		position: absolute;
		top: 0;
		left: 0;
		height: 100%;
		background-color: #ff4d4f;
		border-radius: 3rpx;
		transition: width 0.1s ease;
	}
	
	/* 滑块 */
	.progress-handle {
		position: absolute;
		top: 50%;
		transform: translate(-50%, -50%);
		width: 20rpx;
		height: 20rpx;
		background-color: #fff;
		border-radius: 50%;
		box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.3);
		cursor: pointer;
		transition: all 0.2s ease;
		z-index: 100;
		-webkit-tap-highlight-color: transparent;
	}
	
	/* 禁用默认的点击高亮效果 */
	.progress-track {
		-webkit-tap-highlight-color: transparent;
		tap-highlight-color: transparent;
		user-select: none;
		-webkit-user-select: none;
		-moz-user-select: none;
		-ms-user-select: none;
	}
	
	/* 缓存和播放部分也禁用高亮 */
	.progress-buffered,
	.progress-played {
		-webkit-tap-highlight-color: transparent;
		tap-highlight-color: transparent;
		user-select: none;
	}
	
	/* 滑块悬停效果 */
	.progress-handle:hover {
		transform: translate(-50%, -50%) scale(1.2);
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.4);
	}
	
	/* 进度条点击区域 */
	.progress-track::before {
		content: '';
		position: absolute;
		top: -20rpx;
		left: 0;
		width: 100%;
		height: 52rpx;
	}
	
	/* 倍速控制 */
	.speed-control {
		position: relative;
		padding: 15rpx 25rpx;
		background-color: rgba(0, 0, 0, 0.5);
		border-radius: 30rpx;
		cursor: pointer;
		transition: all 0.3s ease;
		backdrop-filter: blur(10rpx);
	}
	
	.speed-control:hover {
		background-color: rgba(0, 0, 0, 0.5);
		transform: scale(1.05);
	}
	
	.speed-text {
		font-size: 28rpx;
		font-weight: bold;
		color: #fff;
	}
	
	/* 倍速选择菜单 */
	.speed-menu {
		position: absolute;
		bottom: 100%;
		right: 0;
		margin-bottom: 20rpx;
		background-color: rgba(0, 0, 0, 0.65);
		border-radius: 15rpx;
		padding: 10rpx;
		min-width: 120rpx;
		z-index: 20;
		backdrop-filter: blur(10rpx);
		box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.3);
	}
	
	.speed-item {
		padding: 15rpx 25rpx;
		text-align: center;
		border-radius: 10rpx;
		cursor: pointer;
		transition: all 0.3s ease;
	}
	
	.speed-item:hover {
		background-color: rgba(255, 255, 255, 0.2);
		transform: scale(1.05);
	}
	
	.speed-item.active {
		background-color: rgba(255, 255, 255, 0.3);
		font-weight: bold;
	}
	
	/* 剧集选择列表 */
	.episode-list-container {
		position: absolute;
		bottom: -100%;
		left: 0;
		width: 100%;
		height: 50%;
		background-color: rgba(0, 0, 0, 0.65);
		transition: bottom 0.3s ease;
		z-index: 30;
		backdrop-filter: blur(20rpx);
		box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.3);
	}
	
	.episode-list-container.show {
		bottom: 0;
	}
	
	.episode-list-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		border-bottom: 1rpx solid rgba(255, 255, 255, 0.2);
	}
	
	.list-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #fff;
	}
	
	.close-btn {
		font-size: 40rpx;
		color: #fff;
		cursor: pointer;
		transition: all 0.3s ease;
	}
	
	.close-btn:hover {
		transform: scale(1.2);
	}
	
	.episode-scroll {
		height: calc(100% - 100rpx);
		overflow-y: auto;
		padding: 20rpx;
	}
	
	/* 剧集网格 */
	.episode-grid {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 20rpx;
	}
	
	.episode-item {
		padding: 25rpx 0;
		background-color: rgba(255, 255, 255, 0.2);
		border-radius: 15rpx;
		text-align: center;
		cursor: pointer;
		transition: all 0.3s ease;
	}
	
	.episode-item:hover {
		background-color: rgba(255, 255, 255, 0.3);
		transform: scale(1.05);
	}
	
	.episode-item:active {
		transform: scale(0.95);
	}
	
	.episode-item.current {
		background-color: rgba(255, 255, 255, 0.5);
		box-shadow: 0 4rpx 12rpx rgba(255, 255, 255, 0.3);
	}
	
	.episode-item.watched {
		background-color: rgba(255, 255, 255, 0.1);
	}
	
	.episode-number {
		font-size: 32rpx;
		font-weight: bold;
		color: #fff;
	}
	
	/* 评论容器 */
	.comments-container {
		position: absolute;
		bottom: -100%;
		left: 0;
		width: 100%;
		height: 50%;
		background-color: rgba(0, 0, 0, 0.65);
		transition: bottom 0.3s ease;
		z-index: 31; /* 比剧集列表高1 */
		backdrop-filter: blur(20rpx);
		box-shadow: 0 -4rpx 20rpx rgba(0, 0, 0, 0.3);
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}

	.comments-container.show {
		bottom: 0;
	}
	
	.comments-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		border-bottom: 1rpx solid rgba(255, 255, 255, 0.2);
	}
	
	.comments-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #fff;
	}
	
	.comments-list {
			overflow-y: auto;
			padding: 20rpx;
			flex: 1;
			min-height: 0;
			pointer-events: auto;
		}

	.no-comments {
		display: flex;
		justify-content: center;
		align-items: center;
		height: 300rpx;
		color: rgba(255, 255, 255, 0.6);
		font-size: 28rpx;
	}

	.comment-item {
		display: flex;
		gap: 20rpx;
		padding: 20rpx 0;
		border-bottom: 1rpx solid rgba(255, 255, 255, 0.2);
		transition: all 0.3s ease;
	}

	.comment-item:hover {
		background-color: rgba(255, 255, 255, 0.15);
		padding-left: 10rpx;
		padding-right: 10rpx;
		border-radius: 15rpx;
		pointer-events: auto;
	}

	.comment-avatar {
		width: 70rpx;
		height: 70rpx;
		border-radius: 50%;
		background-color: rgba(255, 255, 255, 0.3);
		display: flex;
		justify-content: center;
		align-items: center;
		flex-shrink: 0;
	}

	.avatar-text {
		font-size: 32rpx;
		font-weight: bold;
		color: #fff;
	}

	.comment-content {
		flex: 1;
		min-width: 0;
	}

	.comment-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 10rpx;
	}

	.comment-username {
		font-size: 28rpx;
		font-weight: 600;
		color: #fff;
	}

	.comment-time {
		font-size: 22rpx;
		color: rgba(255, 255, 255, 0.6);
	}

	.comment-text {
		font-size: 26rpx;
		color: rgba(255, 255, 255, 0.9);
		line-height: 1.5;
		margin-bottom: 15rpx;
		word-wrap: break-word;
	}

	.comment-actions {
		display: flex;
		align-items: center;
	}

	.like-btn {
		font-size: 24rpx;
		color: rgba(255, 255, 255, 0.6);
		cursor: pointer;
		display: flex;
		align-items: center;
		gap: 5rpx;
		transition: all 0.3s ease;
	}

	.like-btn:hover {
		color: #fff;
		transform: scale(1.1);
	}

	/* 评论输入区域 */
	.comment-input-area {
		display: flex;
		align-items: center;
		gap: 20rpx;
		padding: 20rpx 30rpx;
		border-top: 1rpx solid rgba(255, 255, 255, 0.2);
		background-color: rgba(0, 0, 0, 0.5);
		position: relative;
		z-index: 9999;
		box-shadow: 0 -2rpx 10rpx rgba(0, 0, 0, 0.1);
	}
	
	.comment-input {
			flex: 1;
			padding: 15rpx 25rpx;
			background-color: rgba(255, 255, 255, 0.2);
			border: none;
			border-radius: 50rpx;
			color: #fff;
			font-size: 26rpx;
			backdrop-filter: blur(10rpx);
			-webkit-appearance: none;
			appearance: none;
			outline: none;
			pointer-events: auto;
			min-height: 60rpx;
		}
		
		.comment-input:focus {
			outline: 2rpx solid rgba(255, 255, 255, 0.5);
			box-shadow: 0 0 10rpx rgba(255, 255, 255, 0.3);
		}
	
	.comment-input::placeholder {
		color: rgba(255, 255, 255, 0.6);
	}
	
	.send-btn {
			padding: 15rpx 30rpx;
			background-color: rgba(255, 255, 255, 0.3);
			border: none;
			border-radius: 50rpx;
			color: #fff;
			font-size: 26rpx;
			font-weight: 600;
			cursor: pointer;
			transition: all 0.3s ease;
			backdrop-filter: blur(10rpx);
			-webkit-appearance: none;
			appearance: none;
			pointer-events: auto;
			min-height: 60rpx;
			display: flex;
			align-items: center;
			justify-content: center;
		}
	
	.send-btn:hover:not(:disabled) {
		background-color: rgba(255, 255, 255, 0.5);
		transform: scale(1.05);
	}
	
	.send-btn:disabled {
		opacity: 0.5;
		cursor: not-allowed;
	}
	
	/* 滚动条样式 */
	::-webkit-scrollbar {
		width: 8rpx;
	}
	
	::-webkit-scrollbar-track {
		background: rgba(255, 255, 255, 0.1);
	}
	
	::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.3);
		border-radius: 4rpx;
	}
	
	::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.5);
	}
	
	/* 适配不同屏幕 */
	@media screen and (max-width: 375px) {
		.episode-grid {
			grid-template-columns: repeat(4, 1fr);
			gap: 15rpx;
		}
		
		.control-icon {
			font-size: 45rpx;
		}
		
		.control-text {
			font-size: 22rpx;
		}
	}
</style>