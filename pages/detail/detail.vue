<template>
	<view class="detail-container">
		<view class="drama-header">
			<image src="@/static/logo.png" class="drama-cover" mode="aspectFill"></image>
			<view class="drama-info">
				<text class="drama-title">{{ dramaInfo.title }}</text>
				<text class="drama-desc">{{ dramaInfo.description }}</text>
				<view class="drama-meta">
					<text class="meta-item">{{ dramaInfo.category }}</text>
					<text class="meta-item">{{ dramaInfo.totalEpisodes }}集</text>
					<text class="meta-item">{{ dramaInfo.playCount }}次播放</text>
					<text class="meta-item">评分 {{ dramaInfo.rate }}</text>
				</view>
				<view class="drama-actions">
					<button class="action-btn play-btn" @click="playEpisode(1)">立即播放</button>
					<button class="action-btn favorite-btn" @click="toggleFavorite" :class="{ 'favorited': isFavorited }">
						{{ isFavorited ? '已收藏' : '收藏' }}
					</button>
				</view>
			</view>
		</view>
		<view class="episodes-section">
			<text class="section-title">剧集列表</text>
			<view class="episode-list">
				<view v-for="episode in episodes" :key="episode.id" class="episode-item" @click="playEpisode(episode.episodeNumber)">
					<text class="episode-number">第{{ episode.episodeNumber }}集</text>
					<text class="episode-title">{{ episode.title }}</text>
					<text class="episode-status">{{ episode.watched ? '已观看' : '未观看' }}</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { API_BASE_URL } from '../../api/index.js';
	import { mapState, mapGetters, mapActions } from 'vuex';
	export default {
		computed: {
			...mapGetters('favorite', ['isFavorited']),
			...mapState('favorite', ['loading'])
		},
		data() {
			return {
				dramaId: '',
				dramaInfo: {
					id: "1",
					title: "都市爱情故事",
					cover: "https://picsum.photos/300/400?random=1",
					description: "讲述都市男女的爱情故事，充满浪漫与温馨，展现了现代年轻人的情感生活和职场挑战。",
					category: "都市",
					totalEpisodes: 20,
					playCount: 12345,
					rate: 4.8,
					updateTime: "2026-01-13"
				},
				episodes: []
			}
		},
		onLoad(options) {
				this.dramaId = options.id;
				this.loadDramaDetail();
				this.loadEpisodes();
				this.checkFavoriteStatus();
				// 页面加载时自动记录历史记录
				this.recordHistory();
			},
		methods: {
			loadDramaDetail() {
				// 调用后端接口获取短剧详情
				uni.request({
					url: `${API_BASE_URL}/drama/detail/${this.dramaId}`,
					method: 'GET',
					success: (res) => {
						console.log('短剧详情请求成功:', res);
						// 后端只返回成功标志，使用本地模拟数据
					},
					fail: (err) => {
						console.log('短剧详情请求失败:', err);
					}
				});
			},
			loadEpisodes() {
				// 调用后端接口获取剧集列表
				uni.request({
					url: `${API_BASE_URL}/episode/list/${this.dramaId}`,
					method: 'GET',
					success: (res) => {
						console.log('剧集列表请求成功:', res);
						// 后端只返回成功标志，使用本地模拟数据
						this.episodes = this.getMockEpisodes();
					},
					fail: (err) => {
						console.log('剧集列表请求失败:', err);
					}
				});
			},
			checkFavoriteStatus() {
				// 检查是否已收藏
				const favorites = uni.getStorageSync('favorites') || [];
				this.isFavorited = favorites.includes(this.dramaId);
			},
			toggleFavorite() {
				let favorites = uni.getStorageSync('favorites') || [];
				
				if (this.isFavorited) {
					// 取消收藏
					favorites = favorites.filter(id => id !== this.dramaId);
					// 调用后端取消收藏接口
					uni.request({
						url: `${API_BASE_URL}/favorite/remove`,
						method: 'POST',
						data: { dramaId: this.dramaId },
						success: (res) => {
							console.log('取消收藏请求成功:', res);
						},
						fail: (err) => {
							console.log('取消收藏请求失败:', err);
						}
					});
				} else {
					// 添加收藏
					favorites.push(this.dramaId);
					// 调用后端添加收藏接口
					uni.request({
						url: `${API_BASE_URL}/favorite/add`,
						method: 'POST',
						data: { dramaId: this.dramaId },
						success: (res) => {
							console.log('添加收藏请求成功:', res);
						},
						fail: (err) => {
							console.log('添加收藏请求失败:', err);
						}
					});
				}
				
				uni.setStorageSync('favorites', favorites);
				this.isFavorited = !this.isFavorited;
			},
			playEpisode(episodeNumber) {
				// 跳转到播放页
				uni.navigateTo({
					url: `/pages/player/player?id=${this.dramaId}&episodeNumber=${episodeNumber}`
				});
				
				// 记录播放历史
				this.recordHistory();
			},
			recordHistory() {
				// 简单的历史记录实现
				let history = uni.getStorageSync('history') || [];
				// 移除已存在的记录
				history = history.filter(item => item.id !== this.dramaId);
				// 添加到历史记录开头
				history.unshift({
					id: this.dramaId,
					title: this.dramaInfo.title,
					cover: this.dramaInfo.cover,
					lastWatchTime: new Date().toISOString()
				});
				// 限制历史记录数量
				if (history.length > 20) {
					history = history.slice(0, 20);
				}
				uni.setStorageSync('history', history);
			},
			getMockEpisodes() {
				const episodes = [];
				for (let i = 1; i <= this.dramaInfo.totalEpisodes; i++) {
					episodes.push({
						id: i.toString(),
						dramaId: this.dramaId,
						episodeNumber: i,
						title: `第${i}集：${this.getEpisodeTitle(i)}`,
						videoUrl: `https://picsum.photos/640/360?random=${i}`,
						duration: 600,
						watched: i <= 2 // 模拟前两集已观看
					});
				}
				return episodes;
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
	.detail-container {
		padding: 20rpx;
	}
	
	.drama-header {
		display: flex;
		margin-bottom: 30rpx;
	}
	
	.drama-cover {
		width: 200rpx;
		height: 280rpx;
		border-radius: 10rpx;
		margin-right: 20rpx;
	}
	
	.drama-info {
		flex: 1;
		display: flex;
		flex-direction: column;
	}
	
	.drama-title {
		font-size: 36rpx;
		font-weight: bold;
		margin-bottom: 15rpx;
	}
	
	.drama-desc {
		font-size: 24rpx;
		color: #666;
		margin-bottom: 20rpx;
		line-height: 1.4;
	}
	
	.drama-meta {
		display: flex;
		flex-wrap: wrap;
		gap: 15rpx;
		margin-bottom: 20rpx;
	}
	
	.meta-item {
		font-size: 20rpx;
		color: #999;
		background-color: #f5f5f5;
		padding: 5rpx 15rpx;
		border-radius: 15rpx;
	}
	
	.drama-actions {
		display: flex;
		gap: 15rpx;
	}
	
	.action-btn {
		flex: 1;
		height: 60rpx;
		border-radius: 30rpx;
		font-size: 28rpx;
	}
	
	.play-btn {
		background-color: #007AFF;
		color: white;
	}
	
	.favorite-btn {
		background-color: #f5f5f5;
		color: #333;
	}
	
	.favorite-btn.favorited {
		background-color: #FF6B6B;
		color: white;
	}
	
	.episodes-section {
		margin-top: 30rpx;
	}
	
	.section-title {
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
		display: block;
	}
	
	.episode-list {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 15rpx;
	}
	
	.episode-item {
		padding: 20rpx;
		background-color: #f5f5f5;
		border-radius: 10rpx;
		text-align: center;
	}
	
	.episode-number {
		font-size: 24rpx;
		font-weight: bold;
		margin-bottom: 5rpx;
		display: block;
	}
	
	.episode-title {
		font-size: 20rpx;
		color: #666;
		margin-bottom: 5rpx;
		display: block;
	}
	
	.episode-status {
		font-size: 18rpx;
		color: #999;
		display: block;
	}
</style>