<template>
	<view class="detail-container">
		<!-- 顶部栏 -->
		<top-bar 
			type="detail" 
			:dramaInfo="dramaInfo" 
			:isFavorited="isFavorited"
			:showBack="true"
			@playEpisode="playEpisode"
			@toggleFavorite="toggleFavorite"
		/>

    <!-- 自定义底部栏 -->
    <tab-bar :current-index="1" />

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
		<scroll-view v-else-if="Object.keys(dramaInfo).length > 0" class="scrollable-content" scroll-y scroll-x="false">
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
		</scroll-view>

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
	import tabBar from '../../components/tab-bar/tab-bar.vue';
	import TopBar from '../../components/top-bar/TopBar.vue';
	export default {
		components: {
		tabBar,
		TopBar
	},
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
							console.log('收藏状态检查成功this.isFavorited = data;:', data);
							this.isFavorited = data;
              console.log('this.isFavoritedthis.isFavorited = data;',this.isFavorited)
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
					url: `/pages/player/player?dramaId=${this.dramaId}&episodeId=${episodeNumber}`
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
			padding: 370rpx 0 120rpx;
			background-color: #ffffff;
			min-height: 100vh;
		}

	/* 隐藏滚动条 */
	::-webkit-scrollbar {
		display: none;
		width: 0;
		height: 0;
	}

	.scrollable-content {
		padding: 20rpx;
		height: 100%;
		overflow-y: auto;
		overflow-x: hidden;
		width: 100%;
		max-width: 100%;
		box-sizing: border-box;
	}
	
	/* drama-header 样式已移至顶部栏组件 */
	
	.episodes-section {
		margin-top: 30rpx;
		width: 100%;
		max-width: 100%;
		box-sizing: border-box;
	}
	
	.section-title {
		font-size: 32rpx;
		font-weight: 600;
		margin-bottom: 20rpx;
		display: block;
		color: #4a4a4a;
		position: relative;
		padding-left: 12rpx;
	}
	
	.section-title::before {
		content: '';
		position: absolute;
		left: 0;
		top: 50%;
		transform: translateY(-50%);
		width: 4rpx;
		height: 24rpx;
		background-color: #8a9fd1;
		border-radius: 2rpx;
	}
	
	.episode-list {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 16rpx;
		width: 100%;
		max-width: 100%;
		overflow: hidden;
		box-sizing: border-box;
	}
	
	.episode-item {
		padding: 12rpx 8rpx;
		background-color: #f5f5f5;
		border-radius: 12rpx;
		text-align: center;
		transition: all 0.3s ease;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
		cursor: pointer;
	}
	
	.episode-item:active {
		transform: translateY(2rpx);
		box-shadow: 0 1rpx 4rpx rgba(0,0,0,0.05);
	}
	
	.episode-number {
		font-size: 24rpx;
		font-weight: 600;
		margin-bottom: 5rpx;
		display: block;
		color: #4a4a4a;
	}
	
	.episode-title {
		font-size: 20rpx;
		color: #6a6a6a;
		margin-bottom: 5rpx;
		display: block;
		line-height: 1.2;
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}
	
	.episode-status {
		font-size: 18rpx;
		color: #9a9a9a;
		display: block;
	}
	
	/* 加载中状态 */
	.loading-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 120rpx 0;
		gap: 20rpx;
		background-color: #fff;
		border-radius: 16rpx;
		margin: 20rpx 0;
		box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.08);
	}
	
	.loading-icon {
		display: inline-block;
		width: 60rpx;
		height: 60rpx;
		border: 4rpx solid #e0e0e0;
		border-top: 4rpx solid #8a9fd1;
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
		padding: 120rpx 0;
		gap: 20rpx;
		text-align: center;
		background-color: #fff;
		border-radius: 16rpx;
		margin: 20rpx 0;
		box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.08);
	}
	
	.error-icon {
		font-size: 80rpx;
		margin-bottom: 20rpx;
	}
	
	.error-message {
		font-size: 28rpx;
		color: #6a6a6a;
		margin-bottom: 30rpx;
		padding: 0 40rpx;
	}
	
	.retry-btn {
		padding: 15rpx 40rpx;
		background-color: #8a9fd1;
		color: white;
		border-radius: 30rpx;
		font-size: 24rpx;
		transition: all 0.3s ease;
		box-shadow: 0 4rpx 12rpx rgba(138, 159, 209, 0.3);
	}
	
	.retry-btn:active {
		transform: translateY(2rpx);
		box-shadow: 0 2rpx 6rpx rgba(138, 159, 209, 0.3);
	}
	
	/* 空状态 */
	.empty-container {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		padding: 120rpx 0;
		gap: 20rpx;
		text-align: center;
		background-color: #fff;
		border-radius: 16rpx;
		margin: 20rpx 0;
		box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.08);
	}
	
	.empty-icon {
		font-size: 80rpx;
		margin-bottom: 20rpx;
	}
	
	.empty-message {
		font-size: 28rpx;
		color: #6a6a6a;
		padding: 0 40rpx;
	}
	
	/* 无剧集状态 */
	.no-episodes {
		padding: 60rpx 0;
		text-align: center;
		color: #9a9a9a;
		font-size: 24rpx;
		background-color: #f5f5f5;
		border-radius: 12rpx;
		margin-top: 20rpx;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	}
</style>