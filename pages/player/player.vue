<template>
	<view class="player-container">
		<view class="video-player">
			<video
				src="http://wxsnsdy.tc.qq.com/105/20210/snsdyvideodownload?filekey=30280201010421301f0201690402534804102ca905ce620b1241b726bc41dcff44e00204012882540400&bizid=1023&hy=SH&fileparam=302c020101042530230204136ffd93020457e3c4ff02024ef202031e8d7f02030f42400204045a320a0201000400"
				controls
				autoplay
				class="video"
				@error="onVideoError"
				@loadedmetadata="onVideoLoaded"
				@play="onVideoPlay"
				@pause="onVideoPause"
			></video>
		</view>
		<view class="debug-info">
			<text>视频URL: {{ videoUrl }}</text>
			<text>播放状态: {{ playStatus }}</text>
		</view>
		<view class="player-controls">
			<view class="episode-info">
				<text class="current-episode">第{{ currentEpisode.episodeNumber }}集</text>
				<text class="episode-title">{{ currentEpisode.title }}</text>
			</view>
			<view class="control-buttons">
				<button class="control-btn" @click="playPreviousEpisode" :disabled="currentEpisode.episodeNumber === 1">上一集</button>
				<button class="control-btn" @click="playNextEpisode" :disabled="currentEpisode.episodeNumber === totalEpisodes">下一集</button>
			</view>
		</view>
		<view class="episode-list">
			<text class="list-title">剧集选择</text>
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
				playStatus: '初始化中'
			}
		},
		onLoad(options) {
			this.dramaId = options.id || options.dramaId;
			this.currentEpisodeNumber = parseInt(options.episodeNumber) || 1;
			this.loadEpisodes();
		},
		methods: {
			loadEpisodes() {
				// 调用后端接口获取剧集列表
				uni.request({
					url: `http://localhost:8081/api/v1/episode/list/${this.dramaId}`,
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
			}
		}
	}
</script>

<style>
	.player-container {
		height: 100vh;
		display: flex;
		flex-direction: column;
		background-color: #000;
		color: white;
	}
	
	.video-player {
		flex: 1;
		background-color: #000;
	}
	
	.video {
		width: 100%;
		height: 100%;
	}
	
	.player-controls {
		padding: 20rpx;
		background-color: #111;
		border-top: 1rpx solid #333;
	}
	
	.episode-info {
		margin-bottom: 15rpx;
	}
	
	.current-episode {
		font-size: 32rpx;
		font-weight: bold;
		margin-right: 20rpx;
	}
	
	.episode-title {
		font-size: 28rpx;
		color: #ccc;
	}
	
	.control-buttons {
		display: flex;
		gap: 20rpx;
	}
	
	.control-btn {
		flex: 1;
		height: 60rpx;
		border-radius: 30rpx;
		font-size: 28rpx;
		background-color: #333;
		color: white;
	}
	
	.control-btn:disabled {
		opacity: 0.5;
	}
	
	.episode-list {
		padding: 20rpx;
		background-color: #111;
		border-top: 1rpx solid #333;
	}
	
	.list-title {
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
		display: block;
	}
	
	.episode-grid {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 15rpx;
	}
	
	.episode-item {
		width: 100%;
		padding: 20rpx 0;
		background-color: #333;
		border-radius: 10rpx;
		text-align: center;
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
		
		.debug-info {
			padding: 20rpx;
			background-color: #222;
			color: #fff;
			font-size: 24rpx;
			line-height: 40rpx;
		}

</style>