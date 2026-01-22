<template>
	<view class="detail-container">
		<!-- 加载中状态 -->
		<view v-if="loading" class="loading-container">
			<view class="loading-icon"></view>
			<text>加载中...</text>
		</view>
		
		<!-- 错误状态 -->
		<view v-else-if="error" class="error-container">
			<text class="error-icon">⚠️</text>
			<text class="error-message">{{ error }}</text>
			<button class="retry-btn" @click="reloadData">重试</button>
		</view>
		
		<!-- 详情内容 -->
		<view v-else-if="Object.keys(dramaInfo).length > 0">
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
				<view v-if="episodes.length > 0" class="episode-list">
					<view v-for="episode in episodes" :key="episode.id" class="episode-item" @click="playEpisode(episode.episodeNumber)">
						<text class="episode-number">第{{ episode.episodeNumber }}集</text>
						<text class="episode-title">{{ episode.title }}</text>
						<text class="episode-status">{{ episode.watched ? '已观看' : '未观看' }}</text>
					</view>
				</view>
				<view v-else class="no-episodes">
					<text>暂无剧集信息</text>
				</view>
			</view>
		</view>
		
		<!-- 空状态 -->
		<view v-else class="empty-container">
			<text class="empty-icon">📺</text>
			<text class="empty-message">暂无短剧信息</text>
		</view>
	</view>
</template>

<script>
	import { getDramaDetail } from '../../api/drama.js';
	import { getEpisodes } from '../../api/episode.js';
	import { isFavorited, addFavorite, removeFavorite } from '../../api/favorite.js';
	import { addHistory } from '../../api/history.js';
	export default {
		data() {
			return {
				dramaId: '',
				dramaInfo: {},
				episodes: [],
				isFavorited: false,
				loading: false,
				error: ''
			}
		},
		onLoad(options) {
				this.dramaId = options.id;
				// 保存传入的cover参数，用于保持图片一致性
				if (options.cover) {
					this.dramaInfo.cover = decodeURIComponent(options.cover);
				}
				this.reloadData();
			},
		methods: {
			reloadData() {
				// 重置状态
				this.loading = true;
				this.error = '';
				// 保存当前的cover值，避免被重置
				const currentCover = this.dramaInfo.cover;
				this.dramaInfo = {};
				this.episodes = [];
				
				// 并行加载数据
				Promise.all([
					this.loadDramaDetail(currentCover),
					this.loadEpisodes(),
					this.checkFavoriteStatus()
				]).finally(() => {
					this.loading = false;
				});
			},
			loadDramaDetail(currentCover) {
				return new Promise((resolve) => {
					// 使用api/drama.js中的getDramaDetail方法获取短剧详情
					getDramaDetail(this.dramaId)
						.then((data) => {
							console.log('短剧详情请求成功:', data);
							if (data) {
								// 保存后端返回的数据
								this.dramaInfo = data;
								// 如果有currentCover值，保留它以保持图片一致性
								if (currentCover) {
									this.dramaInfo.cover = currentCover;
								}
							} else {
								this.error = '获取短剧详情失败';
								// 如果有currentCover值，仍然保留它
								if (currentCover) {
									this.dramaInfo = {
										cover: currentCover
									};
								}
							}
							resolve();
						})
						.catch((err) => {
							console.log('短剧详情请求失败:', err);
							this.error = '网络错误，请检查网络连接';
							// 如果有currentCover值，仍然保留它
							if (currentCover) {
								this.dramaInfo = {
									cover: currentCover
								};
							}
							resolve();
						});
				});
			},
			loadEpisodes() {
				return new Promise((resolve) => {
					// 使用api/episode.js中的getEpisodes方法获取剧集列表
					getEpisodes(this.dramaId)
						.then((data) => {
							console.log('剧集列表请求成功:', data);
							if (data) {
								this.episodes = data;
							}
							resolve();
						})
						.catch((err) => {
							console.log('剧集列表请求失败:', err);
							resolve();
						});
				});
			},
			checkFavoriteStatus() {
				return new Promise((resolve) => {
					// 先设置默认值为false
					this.isFavorited = false;
					
					// 使用api/favorite.js中的isFavorited方法检查收藏状态
					isFavorited(this.dramaId)
						.then((data) => {
							console.log('收藏状态检查成功:', data);
							this.isFavorited = data.data;
              console.log('this.isFavorited',this.isFavorited)
							resolve();
						})
						.catch((err) => {
							console.log('收藏状态检查失败:', err);
							resolve();
						});
				});
			},
			toggleFavorite() {
				// 使用api/favorite.js中的方法添加或移除收藏
				const favoritePromise = this.isFavorited ? removeFavorite(this.dramaId) : addFavorite(this.dramaId);
				
				favoritePromise
					.then((data) => {
						console.log(this.isFavorited ? '取消收藏请求成功:' : '添加收藏请求成功:', data);
						// 更新Vuex store
						if (this.isFavorited) {
							this.$store.commit('favorite/REMOVE_FAVORITE', this.dramaId);
						} else {
							this.$store.commit('favorite/ADD_FAVORITE', this.dramaInfo);
						}
						// 更新本地状态
						this.isFavorited = !this.isFavorited;
					})
					.catch((err) => {
						console.log(this.isFavorited ? '取消收藏请求失败:' : '添加收藏请求失败:', err);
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
				
				// 使用api/history.js中的addHistory方法记录观看历史
				addHistory(historyItem)
					.then((data) => {
						console.log('记录观看历史成功:', data);
						// 更新Vuex store，同步到个人中心
						this.$store.dispatch('history/addHistoryItem', historyItem);
					})
					.catch((err) => {
						console.log('记录观看历史失败:', err);
					});
			}
		}
	}
</script>

<style>
	.detail-container {
		padding: 20rpx;
		min-height: 100vh;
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
	
	/* 加载中状态 */
	.loading-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 100rpx 0;
		gap: 20rpx;
	}
	
	.loading-icon {
		display: inline-block;
		width: 60rpx;
		height: 60rpx;
		border: 4rpx solid #ccc;
		border-top: 4rpx solid #007AFF;
		border-radius: 50%;
		animation: spin 1s linear infinite;
	}
	
	@keyframes spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}
	
	/* 错误状态 */
	.error-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 100rpx 0;
		gap: 20rpx;
		text-align: center;
	}
	
	.error-icon {
		font-size: 80rpx;
		margin-bottom: 20rpx;
	}
	
	.error-message {
		font-size: 28rpx;
		color: #666;
		margin-bottom: 30rpx;
		padding: 0 40rpx;
	}
	
	.retry-btn {
		padding: 15rpx 40rpx;
		background-color: #007AFF;
		color: white;
		border-radius: 30rpx;
		font-size: 24rpx;
	}
	
	/* 空状态 */
	.empty-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 100rpx 0;
		gap: 20rpx;
		text-align: center;
	}
	
	.empty-icon {
		font-size: 80rpx;
		margin-bottom: 20rpx;
	}
	
	.empty-message {
		font-size: 28rpx;
		color: #666;
		padding: 0 40rpx;
	}
	
	/* 无剧集状态 */
	.no-episodes {
		padding: 60rpx 0;
		text-align: center;
		color: #999;
		font-size: 24rpx;
		background-color: #f9f9f9;
		border-radius: 10rpx;
	}
</style>