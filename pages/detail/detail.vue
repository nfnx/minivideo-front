<template>
	<view class="detail-container">
		<view class="drama-header">
			<image :src="dramaInfo.cover" class="drama-cover" mode="aspectFill"></image>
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
	export default {
		data() {
			return {
				dramaId: '',
				dramaInfo: {},
				episodes: [],
				isFavorited: false
			}
		},
		onLoad(options) {
				this.dramaId = options.id;
				this.loadDramaDetail();
				this.loadEpisodes();
				this.checkFavoriteStatus();
			},
		methods: {
			loadDramaDetail() {
				// 先清空数据，准备从后端获取
				this.dramaInfo = {};
				
				// 调用后端接口获取短剧详情
				uni.request({
					url: `${API_BASE_URL}/drama/detail/${this.dramaId}`,
					method: 'GET',
					success: (res) => {
						console.log('短剧详情请求成功:', res);
						if (res.data && res.data.success && res.data.data) {
							this.dramaInfo = res.data.data;
						}
					},
					fail: (err) => {
						console.log('短剧详情请求失败:', err);
					}
				});
			},
			loadEpisodes() {
				// 先清空数据，准备从后端获取
				this.episodes = [];
				
				// 调用后端接口获取剧集列表
				uni.request({
					url: `${API_BASE_URL}/episode/list/${this.dramaId}`,
					method: 'GET',
					success: (res) => {
						console.log('剧集列表请求成功:', res);
						if (res.data && res.data.success && res.data.data) {
							// 使用后端返回的数据
							this.episodes = res.data.data;
						}
					},
					fail: (err) => {
						console.log('剧集列表请求失败:', err);
					}
				});
			},
			checkFavoriteStatus() {
				// 先设置默认值为false
				this.isFavorited = false;
				
				// 调用后端接口获取最新的收藏状态
				uni.request({
					url: `${API_BASE_URL}/favorite/check`,
					method: 'GET',
					data: { dramaId: this.dramaId },
					success: (res) => {
						console.log('收藏状态检查成功:', res);
						if (res.data && res.data.success) {
							this.isFavorited = res.data.data;
						}
					},
					fail: (err) => {
						console.log('收藏状态检查失败:', err);
					}
				});
			},
			toggleFavorite() {
				// 调用后端取消收藏接口
				uni.request({
					url: this.isFavorited ? `${API_BASE_URL}/favorite/remove` : `${API_BASE_URL}/favorite/add`,
					method: 'POST',
					data: { dramaId: this.dramaId },
					success: (res) => {
						console.log(this.isFavorited ? '取消收藏请求成功:' : '添加收藏请求成功:', res);
						if (res.data && res.data.success) {
							// 更新Vuex store
							if (this.isFavorited) {
								this.$store.commit('favorite/REMOVE_FAVORITE', this.dramaId);
							} else {
								this.$store.commit('favorite/ADD_FAVORITE', this.dramaInfo);
							}
							// 更新本地状态
							this.isFavorited = !this.isFavorited;
						}
					},
					fail: (err) => {
						console.log(this.isFavorited ? '取消收藏请求失败:' : '添加收藏请求失败:', err);
					}
				});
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
				// 记录观看历史
				const historyItem = {
					id: this.dramaId,
					title: this.dramaInfo.title,
					cover: this.dramaInfo.cover,
					lastWatchTime: new Date().toISOString()
				};
				// 调用后端添加历史记录接口
				uni.request({
					url: `${API_BASE_URL}/history/add`,
					method: 'POST',
					data: historyItem,
					success: (res) => {
						console.log('添加历史记录请求成功:', res);
						// 更新Vuex store，同步到个人中心
						this.$store.dispatch('history/addHistoryItem', historyItem);
					},
					fail: (err) => {
						console.log('添加历史记录请求失败:', err);
					}
				});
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