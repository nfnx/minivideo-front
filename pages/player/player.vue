<template>
	<view class="player-container">
		<view class="video-player" @touchstart="onTouchStart" @touchend="onTouchEnd">
			<video
				id="videoPlayer"
				src="http://wxsnsdy.tc.qq.com/105/20210/snsdyvideodownload?filekey=30280201010421301f0201690402534804102ca905ce620b1241b726bc41dcff44e00204012882540400&bizid=1023&hy=SH&fileparam=302c020101042530230204136ffd93020457e3c4ff02024ef202031e8d7f02030f42400204045a320a0201000400"
				autoplay
				class="video"
				@error="onVideoError"
				@loadedmetadata="onVideoLoaded"
				@play="onVideoPlay"
				@pause="onVideoPause"
				@click="togglePlayPause"
			></video>
			<!-- 视频覆盖层 -->
			<view class="video-overlay">
				<!-- 返回按钮 -->
				<view class="back-button" @click="goBackHome">
					<text class="back-arrow">←</text>
				</view>
				<!-- 播放/暂停按钮 -->
				<view class="play-pause-button" :class="{ 'show': showPlayButton }" @click="togglePlayPause">
					<text class="play-icon">▶</text>
				</view>
			</view>
		</view>
		<!-- 剧集信息和控制按钮 -->
		<view class="player-info">
			<text class="current-episode-info">第{{ currentEpisode.episodeNumber }}集: {{ currentEpisode.title }}</text>
		</view>
		
		<!-- 底部剧集选择列表 -->
		<view class="episode-list-container">
			<view class="episode-list-header">
				<text class="list-title">剧集选择</text>
			</view>
			<view class="episode-grid">
				<view
					v-for="episode in episodes"
					:key="episode.id"
					class="episode-item"
					:class="{ 'current': episode.episodeNumber === currentEpisode.episodeNumber, 'watched': episode.watched }"
					@click="playSpecificEpisode(episode.episodeNumber)"
				>
					<text class="episode-number">{{ episode.episodeNumber }}</text>
				</view>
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
				totalEpisodes: 20,
				currentEpisode: {
					id: "1",
					dramaId: "",
					episodeNumber: 1,
					title: "第一集：相遇",
					videoUrl: "http://wxsnsdy.tc.qq.com/105/20210/snsdyvideodownload?filekey=30280201010421301f0201690402534804102ca905ce620b1241b726bc41dcff44e00204012882540400&bizid=1023&hy=SH&fileparam=302c020101042530230204136ffd93020457e3c4ff02024ef202031e8d7f02030f42400204045a320a0201000400",
					duration: 600
				},
				episodes: [],
				videoUrl: "http://wxsnsdy.tc.qq.com/105/20210/snsdyvideodownload?filekey=30280201010421301f0201690402534804102ca905ce620b1241b726bc41dcff44e00204012882540400&bizid=1023&hy=SH&fileparam=302c020101042530230204136ffd93020457e3c4ff02024ef202031e8d7f02030f42400204045a320a0201000400",
				playStatus: '初始化中',
				showPlayButton: false,
				videoContext: null,
				touchStartY: 0,
				touchEndY: 0
			}
		},
		onLoad(options) {
			this.dramaId = options.id || options.dramaId;
			this.currentEpisodeNumber = parseInt(options.episodeNumber) || 1;
			this.loadEpisodes();
		},
		onReady() {
			// 获取视频上下文
			this.videoContext = uni.createVideoContext('videoPlayer');
		},
		methods: {
			loadEpisodes() {
				// 调用后端接口获取剧集列表
				uni.request({
					url: `${API_BASE_URL}/episode/list/${this.dramaId}`,
					method: 'GET',
					success: (res) => {
						console.log('剧集列表请求成功:', res);
						// 后端只返回成功标志，使用本地模拟数据
						this.episodes = this.getMockEpisodes();
						this.updateCurrentEpisode();
					},
					fail: (err) => {
						console.log('剧集列表请求失败:', err);
						// 使用本地模拟数据
						this.episodes = this.getMockEpisodes();
						this.updateCurrentEpisode();
					}
				});
			},
			updateCurrentEpisode() {
				const episode = this.episodes.find(e => e.episodeNumber === this.currentEpisodeNumber);
				if (episode) {
					this.currentEpisode = episode;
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
			},
			getMockEpisodes() {
				const episodes = [];
				for (let i = 1; i <= this.totalEpisodes; i++) {
					episodes.push({
						id: i.toString(),
						dramaId: this.dramaId,
						episodeNumber: i,
						title: `第${i}集：${this.getEpisodeTitle(i)}`,
						videoUrl: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
						duration: 600,
						watched: i <= this.currentEpisodeNumber
					});
				}
				return episodes;
			},
			onVideoError(e) {
				console.log('视频播放错误:', e);
				this.playStatus = '播放错误';
				uni.showToast({
					title: '视频加载失败',
					icon: 'none'
				});
			},
			onVideoLoaded(e) {
				console.log('视频加载成功:', e);
				this.playStatus = '加载成功';
				uni.showToast({
					title: '视频加载成功',
					icon: 'success'
				});
			},
			onVideoPlay(e) {
				console.log('视频开始播放:', e);
				this.playStatus = '正在播放';
			},
			onVideoPause(e) {
				console.log('视频暂停:', e);
				this.playStatus = '已暂停';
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
				uni.navigateBack({
					delta: 1
				});
			},
			// 切换播放/暂停
			togglePlayPause() {
				if (this.playStatus === '正在播放') {
					this.videoContext.pause();
					this.showPlayButton = true;
					// 1.5秒后自动隐藏播放按钮
					setTimeout(() => {
						this.showPlayButton = false;
					}, 1500);
				} else {
					this.videoContext.play();
					this.showPlayButton = false;
				}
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
				const swipeThreshold = 50; // 滑动阈值
				
				if (Math.abs(deltaY) > swipeThreshold) {
					if (deltaY < 0) {
						// 向上滑动，下一集
						this.playNextEpisode();
					} else {
						// 向下滑动，上一集
						this.playPreviousEpisode();
					}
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
	
	.player-container {
		width: 100vw;
		height: 100vh;
		display: flex;
		flex-direction: column;
		background-color: #000;
		color: white;
		overflow: hidden;
	}
	
	/* 视频播放器样式 - 占满整个屏幕 */
	.video-player {
		width: 100%;
		height: 100vh;
		position: relative;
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
		justify-content: center;
		align-items: center;
		pointer-events: none;
	}
	
	/* 返回按钮 */
	.back-button {
		position: absolute;
		top: 40rpx;
		left: 30rpx;
		width: 70rpx;
		height: 70rpx;
		border-radius: 50%;
		background-color: rgba(0, 0, 0, 0.3);
		display: flex;
		justify-content: center;
		align-items: center;
		pointer-events: auto;
		z-index: 10;
	}
	
	.back-arrow {
		color: rgba(255, 255, 255, 0.8);
		font-size: 50rpx;
		font-weight: bold;
	}
	
	/* 播放/暂停按钮 */
	.play-pause-button {
		width: 150rpx;
		height: 150rpx;
		border-radius: 50%;
		background-color: rgba(0, 0, 0, 0.4);
		display: flex;
		justify-content: center;
		align-items: center;
		pointer-events: auto;
		opacity: 0;
		transition: opacity 0.3s ease;
	}
	
	.play-pause-button.show {
		opacity: 1;
	}
	
	.play-icon {
		color: rgba(255, 255, 255, 0.9);
		font-size: 80rpx;
		font-weight: bold;
		margin-left: 10rpx;
	}
	
	/* 剧集信息 */
	.player-info {
		position: absolute;
		bottom: 150rpx;
		left: 0;
		width: 100%;
		padding: 20rpx 30rpx;
		text-align: center;
		background: linear-gradient(to top, rgba(0, 0, 0, 0.7), transparent);
		z-index: 10;
	}
	
	.current-episode-info {
		font-size: 32rpx;
		font-weight: bold;
		color: #fff;
		text-shadow: 0 2rpx 4rpx rgba(0, 0, 0, 0.5);
	}
	
	/* 底部剧集选择列表 */
	.episode-list-container {
		position: absolute;
		bottom: 0;
		left: 0;
		width: 100%;
		max-height: 300rpx;
		overflow-y: auto;
		background-color: rgba(0, 0, 0, 0.9);
		z-index: 20;
	}
	
	.episode-list-header {
		padding: 20rpx 30rpx;
		border-bottom: 1rpx solid #333;
	}
	
	.list-title {
		font-size: 32rpx;
		font-weight: bold;
		color: #fff;
	}
	
	.episode-grid {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 15rpx;
		padding: 20rpx;
	}
	
	.episode-item {
		padding: 20rpx 0;
		background-color: #333;
		border-radius: 10rpx;
		text-align: center;
		cursor: pointer;
		transition: background-color 0.3s ease;
	}
	
	.episode-item:hover {
		background-color: #555;
	}
	
	.episode-item.current {
		background-color: #007AFF;
	}
	
	.episode-item.watched {
		background-color: #4CAF50;
	}
	
	.episode-number {
		font-size: 28rpx;
		font-weight: bold;
	}

</style>