<template>
	<view class="player-container">
		<!-- 视频播放器 -->
		<view class="video-player" @touchstart="onTouchStart" @touchend="onTouchEnd" @click="togglePlayPause">
			<video
					id="videoPlayer"
					:src="currentEpisode.videoUrl"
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
				></video>
			
			<!-- 视频覆盖层 -->
			<view class="video-overlay">
				<!-- 顶部导航栏 -->
				<view class="top-bar">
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
				<view class="play-pause-center" :class="{ 'show': showPlayButton }" @click.stop="togglePlayPause">
					<text class="play-icon">{{ isPlaying ? '❚❚' : '▶' }}</text>
				</view>
				
				<!-- 右侧功能按钮栏 -->
				<view class="right-controls">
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
				<view class="bottom-bar">
					<!-- 剧集信息 -->
					<view class="episode-info">
						<text class="episode-name">{{ currentEpisode.title }}</text>
						<text class="episode-desc">精彩内容，不容错过</text>
					</view>
					
					<!-- 进度条 -->
					<view class="progress-container" @click.stop>
						<!-- 当前时间 -->
						<text class="time-text">{{ currentTimeFormatted }}</text>
						
						<!-- 进度条滑块 -->
						<view class="progress-bar">
							<slider 
								v-model="progress" 
								:min="0" 
								:max="100" 
								:activeColor="'#ff4d4f'" 
								:backgroundColor="'rgba(255,255,255,0.3)'"
								:dot-size="10"
								@changing.stop="onProgressChanging"
								@change.stop="onProgressChanged"
								@click.stop="onProgressBarClick"
							></slider>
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
							'current': episode.episodeNumber === currentEpisode.episodeNumber, 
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
					@confirm="handleConfirm"
					:focus="inputFocus"
				/>
				<button class="send-btn" @click="sendComment">发送</button>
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
				touchStartY: 0,
				touchEndY: 0,
				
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
				
				// 视频进度相关属性
				currentTime: 0,
				duration: 0,
				progress: 0,
				
				// 评论数据
				comments: [
					{
						id: 1,
						userName: "用户123",
						content: "剧情太精彩了！",
						time: "2小时前",
						likeCount: 123,
						isLiked: false
					},
					{
						id: 2,
						userName: "追剧达人",
						content: "演员演技在线，期待下一集！",
						time: "4小时前",
						likeCount: 89,
						isLiked: true
					}
				],
				newComment: "",
				inputFocus: false
			}
		},
		onLoad(options) {
				this.dramaId = options.id || options.dramaId;
				this.currentEpisodeNumber = parseInt(options.episodeNumber) || 1;
				console.log('onLoad - Current episode number:', this.currentEpisodeNumber);
				console.log('onLoad - Current video URL:', this.currentEpisode.videoUrl);
				this.loadEpisodes();
			},
		onReady() {
			// 获取视频上下文
			this.videoContext = uni.createVideoContext('videoPlayer');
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
								this.updateCurrentEpisode();
								// 打印episodes
								console.log('episodes:', this.episodes);
							},
							fail: (err) => {
								console.log('剧集列表请求失败:', err);
								// 使用本地模拟数据
								this.episodes = this.getMockEpisodes();
								this.updateCurrentEpisode();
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
								// 打印episodes
								console.log('episodes:', this.episodes);
							},
							fail: (err) => {
								console.log('剧集列表请求失败:', err);
								// 使用本地模拟数据
								this.episodes = this.getMockEpisodes();
								this.updateCurrentEpisode();
								// 打印episodes
								console.log('episodes:', this.episodes);
							}
						});
					}
				});
			},
			updateCurrentEpisode() {
				const episode = this.episodes.find(e => e.episodeNumber === this.currentEpisodeNumber);
				if (episode) {
					// 保存当前剧集信息
					this.currentEpisode = episode;
					
					// 重置视频播放状态
					this.isPlaying = false;
					this.playbackRate = 1.0;
					this.showSpeedMenu = false;
					this.showEpisodeList = false;
					this.showCommentsPanel = false;
					
					// 重新加载视频并从头播放 - 优化播放控制顺序
					setTimeout(() => {
						try {
							// 先暂停当前播放（如果正在播放）
							this.videoContext.pause();
						} catch (e) {
							// 忽略暂停错误
						}
						
						// 延迟一小段时间确保暂停完成
						setTimeout(() => {
							try {
								// 设置播放位置为0（从头开始）
								this.videoContext.seek(0);
								// 重新设置播放速率
								this.videoContext.playbackRate(this.playbackRate);
								// 开始播放新视频
								this.videoContext.play();
								this.isPlaying = true;
							} catch (e) {
								console.log('视频播放控制错误:', e);
							}
						}, 100);
					}, 200);
				}
			},
			playPreviousEpisode() {
				if (this.currentEpisodeNumber > 1) {
					this.currentEpisodeNumber--;
					this.updateCurrentEpisode();
				}
			},
			playNextEpisode() {
				if (this.currentEpisodeNumber < this.totalEpisodes) {
					this.currentEpisodeNumber++;
					this.updateCurrentEpisode();
				}
			},
			playSpecificEpisode(episodeNumber) {
				this.currentEpisodeNumber = episodeNumber;
				this.updateCurrentEpisode();
				this.showEpisodeList = false;
			},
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
			
			// 格式化时间为 MM:SS 格式
			formatTime(seconds) {
				if (!seconds || isNaN(seconds)) {
					return '00:00';
				}
				const minutes = Math.floor(seconds / 60);
				const remainingSeconds = Math.floor(seconds % 60);
				return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
			},
			
			// 进度条滑动过程中实时更新
			onProgressChanging(e) {
				// UniApp 滑块事件传递的是对象，需要提取 value
				const value = e.detail.value;
				// 滑动过程中，通过计算更新当前时间显示
				this.currentTime = (value * this.duration) / 100;
				// 更新进度值
				this.progress = value;
			},
			
			// 进度条滑动结束后，定位到指定位置
			onProgressChanged(e) {
				// UniApp 滑块事件传递的是对象，需要提取 value
				const value = e.detail.value;
				if (this.duration > 0) {
					const seekTime = (value * this.duration) / 100;
					this.videoContext.seek(seekTime);
					this.currentTime = seekTime;
					this.progress = value;
					
					// 强制继续播放
					this.videoContext.play();
					// 更新播放状态
					this.isPlaying = true;
				}
			},
			
			// 点击进度条跳转
			onProgressBarClick(e) {
				// UniApp 滑块点击事件传递的是对象，需要提取 value
				const value = e.detail.value;
				if (this.duration > 0) {
					const seekTime = (value * this.duration) / 100;
					this.videoContext.seek(seekTime);
					this.currentTime = seekTime;
					this.progress = value;
					
					// 强制继续播放
					this.videoContext.play();
					// 更新播放状态
					this.isPlaying = true;
				}
			},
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
						this.videoContext = uni.createVideoContext('videoPlayer');
						this.videoContext.play();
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
			
			// 视频播放时间更新事件
			onVideoTimeUpdate(e) {
				// 更新当前播放时间
				this.currentTime = e.detail.currentTime;
				// 计算进度百分比
				if (this.duration > 0) {
					this.progress = (this.currentTime / this.duration) * 100;
				}
			},
			onVideoPlay(e) {
				console.log('视频开始播放:', e);
				this.playStatus = '正在播放';
				this.isPlaying = true;
			},
			onVideoPause(e) {
				console.log('视频暂停:', e);
				this.playStatus = '已暂停';
				this.isPlaying = false;
			},
			getEpisodeTitle(episodeNumber) {
				const titles = [
					"相遇", "相识", "相知", "相爱", "误会", "和解", "热恋", "考验", "分离", "重逢",
					"求婚", "婚礼", "蜜月", "生活", "挑战", "成长", "危机", "解决", "幸福", "结局"
				];
				return titles[episodeNumber - 1] || `剧情发展${episodeNumber}`;
			},
			// 返回首页
			goBackHome() {
				uni.switchTab({
					url: '/pages/index/index'
				});
			},
			// 切换播放/暂停
			togglePlayPause() {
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
			},
			// 触摸开始事件
			onTouchStart(e) {
				this.touchStartY = e.touches[0].clientY;
			},
			// 触摸结束事件
			onTouchEnd(e) {
				this.touchEndY = e.changedTouches[0].clientY;
				this.handleSwipeGesture();
			},
			// 处理滑动手势
			handleSwipeGesture() {
				const deltaY = this.touchEndY - this.touchStartY;
				const swipeThreshold = 100; // 滑动阈值
				
				if (Math.abs(deltaY) > swipeThreshold) {
					// 关闭所有弹窗
					this.showEpisodeList = false;
					this.showCommentsPanel = false;
					this.showSpeedMenu = false;
					
					if (deltaY < 0) {
						// 向上滑动，下一集
						this.playNextEpisode();
						uni.showToast({
							title: `第${this.currentEpisodeNumber}集`,
							icon: 'none'
						});
					} else {
						// 向下滑动，上一集
						this.playPreviousEpisode();
						uni.showToast({
							title: `第${this.currentEpisodeNumber}集`,
							icon: 'none'
						});
					}
				}
			},
			
			// 新添加的方法
			// 切换点赞状态
			toggleLike() {
				this.isLiked = !this.isLiked;
				this.likeCount += this.isLiked ? 1 : -1;
				uni.showToast({
					title: this.isLiked ? '已点赞' : '取消点赞',
					icon: 'success'
				});
			},
			
			// 显示评论面板
			showComments() {
				// 确保状态正确更新
				this.showCommentsPanel = true;
				this.showEpisodeList = false;
				this.showSpeedMenu = false;
				this.inputFocus = true; // 设置输入框焦点
				
				// 防止自动隐藏播放按钮
				clearTimeout(this.hidePlayButtonTimer);
				this.showPlayButton = false;
			},
			
			// 隐藏评论面板
			hideComments() {
				// 确保状态正确更新
				this.showCommentsPanel = false;
				this.inputFocus = false; // 移除输入框焦点
				// 确保其他面板不会被意外影响
				this.showSpeedMenu = false;
			},
			
			// 切换剧集列表
			toggleEpisodeList() {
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
				this.showSpeedMenu = !this.showSpeedMenu;
				this.showEpisodeList = false;
				this.showCommentsPanel = false;
			},
			
			// 设置播放速度
			setPlaybackRate(rate) {
				this.playbackRate = rate;
				this.videoContext.playbackRate(rate);
				this.showSpeedMenu = false;
				uni.showToast({
					title: `${rate}x`,
					icon: 'none'
				});
			},
			
			// 点赞评论
			likeComment(commentId) {
				const comment = this.comments.find(c => c.id === commentId);
				if (comment) {
					comment.isLiked = !comment.isLiked;
					comment.likeCount += comment.isLiked ? 1 : -1;
				}
			},
			
			// 发送评论
			sendComment() {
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
				
				// 创建新评论
				const newComment = {
					id: Date.now(),
					userName: "当前用户",
					content: commentContent,
					time: "刚刚",
					likeCount: 0,
					isLiked: false
				};
				
				// 添加到评论列表（模拟发布成功）
				this.comments.unshift(newComment);
				// 更新评论数量
				this.commentCount++;
				// 清空输入框
				this.newComment = "";
				
				// 显示成功提示
				uni.showToast({
					title: '评论成功',
					icon: 'success',
					duration: 1500
				});
				
				// 自动滚动到底部查看新评论
				setTimeout(() => {
					// 获取评论列表元素
					const commentsList = uni.createSelectorQuery().in(this).select('.comments-list');
					commentsList.scrollOffset((res) => {
						// 滚动到顶部查看新评论
						commentsList.scrollToLocation({
							top: 0,
							duration: 300
						});
					}).exec();
				}, 100);
			},
			
			// 处理输入框确认事件
			handleConfirm() {
				this.sendComment(); // 直接调用发送评论
			},
			
			// 视频播放结束事件
			onVideoEnded() {
				console.log('视频播放结束');
				this.isPlaying = false;
				
				// 检查是否有下一集
				if (this.currentEpisodeNumber < this.totalEpisodes) {
					// 自动播放下一集
					this.currentEpisodeNumber++;
					this.updateCurrentEpisode();
					uni.showToast({
						title: `正在播放第${this.currentEpisodeNumber}集`,
						icon: 'none'
					});
				} else {
					// 全部剧集播放完毕
					uni.showToast({
						title: '已播放完所有剧集',
						icon: 'success'
					});
				}
			}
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
	
	/* 视频播放器 - 占满全屏 */
	.video-player {
		width: 100%;
		height: 100vh;
		position: relative;
		background-color: #000;
		touch-action: pan-y;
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
		transition: opacity 0.3s ease;
		z-index: 5;
	}
	
	.play-pause-center.show {
		opacity: 1;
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
	}
	
	.control-icon {
		font-size: 50rpx;
		color: #fff;
	}
	
	.control-text {
		font-size: 24rpx;
		color: #fff;
		background-color: rgba(0, 0, 0, 0.5);
		padding: 5rpx 15rpx;
		border-radius: 20rpx;
		white-space: nowrap;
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
	}
	
	/* 调整滑块样式 */
	.progress-bar slider {
		width: 100%;
		height: 80rpx;
	}
	
	/* 倍速控制 */
	.speed-control {
		position: relative;
		padding: 15rpx 25rpx;
		background-color: rgba(255, 255, 255, 0.2);
		border-radius: 30rpx;
		cursor: pointer;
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
		background-color: rgba(0, 0, 0, 0.9);
		border-radius: 15rpx;
		padding: 10rpx;
		min-width: 120rpx;
		z-index: 20;
	}
	
	.speed-item {
		padding: 15rpx 25rpx;
		text-align: center;
		border-radius: 10rpx;
		cursor: pointer;
		transition: background-color 0.2s ease;
	}
	
	.speed-item.active {
		background-color: rgba(255, 255, 255, 0.2);
	}
	
	/* 剧集选择列表 */
	.episode-list-container {
		position: absolute;
		bottom: -100%;
		left: 0;
		width: 100%;
		height: 70%;
		background-color: rgba(0, 0, 0, 0.95);
		transition: bottom 0.3s ease;
		z-index: 30;
	}
	
	.episode-list-container.show {
		bottom: 0;
	}
	
	.episode-list-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		border-bottom: 1rpx solid #333;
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
		background-color: #333;
		border-radius: 15rpx;
		text-align: center;
		cursor: pointer;
		transition: all 0.3s ease;
	}
	
	.episode-item:hover {
		background-color: #555;
		transform: scale(1.05);
	}
	
	.episode-item.current {
		background-color: #FF6B6B;
		box-shadow: 0 4rpx 12rpx rgba(255, 107, 107, 0.5);
	}
	
	.episode-item.watched {
		background-color: #4ECDC4;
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
		height: 80%;
		background-color: rgba(0, 0, 0, 0.95);
		transition: bottom 0.3s ease;
		z-index: 31; /* 比剧集列表高1 */
	}
	
	.comments-container.show {
		bottom: 0;
	}
	
	.comments-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		padding: 30rpx;
		border-bottom: 1rpx solid #333;
	}
	
	.comments-title {
		font-size: 36rpx;
		font-weight: bold;
		color: #fff;
	}
	
	.comments-list {
		height: calc(100% - 200rpx);
		overflow-y: auto;
		padding: 20rpx;
	}
	
	.comment-item {
		display: flex;
		gap: 20rpx;
		padding: 20rpx 0;
		border-bottom: 1rpx solid #333;
	}
	
	.comment-avatar {
		width: 70rpx;
		height: 70rpx;
		border-radius: 50%;
		background-color: #FF6B6B;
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
	}
	
	/* 评论输入区域 */
	.comment-input-area {
		display: flex;
		align-items: center;
		gap: 20rpx;
		padding: 20rpx 30rpx;
		border-top: 1rpx solid #333;
		background-color: rgba(0, 0, 0, 0.8);
	}
	
	.comment-input {
		flex: 1;
		padding: 20rpx 30rpx;
		background-color: rgba(255, 255, 255, 0.1);
		border: none;
		border-radius: 50rpx;
		color: #fff;
		font-size: 28rpx;
	}
	
	.send-btn {
		padding: 20rpx 40rpx;
		background-color: #FF6B6B;
		border: none;
		border-radius: 50rpx;
		color: #fff;
		font-size: 28rpx;
		font-weight: 600;
		cursor: pointer;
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