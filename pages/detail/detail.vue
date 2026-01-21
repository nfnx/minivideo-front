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
	import { getDramaById } from '../../data/mockData.js';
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
					} else {
						// 后端数据不可用时，使用模拟数据作为后备
						console.log('后端数据不可用，使用模拟数据');
						const drama = getDramaById(this.dramaId);
						if (drama) {
							this.dramaInfo = drama;
						}
					}
				},
				fail: (err) => {
					console.log('短剧详情请求失败，使用模拟数据:', err);
					// 请求失败时，使用模拟数据作为后备
					const drama = getDramaById(this.dramaId);
					if (drama) {
						this.dramaInfo = drama;
					}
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
					} else {
						// 后端数据不可用时，使用模拟数据作为后备
						console.log('后端数据不可用，使用模拟数据');
						this.episodes = this.getMockEpisodes();
					}
				},
				fail: (err) => {
					console.log('剧集列表请求失败，使用模拟数据:', err);
					// 请求失败时，使用模拟数据作为后备
					this.episodes = this.getMockEpisodes();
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
					} else {
						// 后端数据不可用时，使用本地存储作为后备
						console.log('后端数据不可用，使用本地存储');
						const favorites = uni.getStorageSync('favorites') || [];
						this.isFavorited = favorites.includes(this.dramaId);
					}
				},
				fail: (err) => {
					console.log('收藏状态检查失败，使用本地存储:', err);
					// 请求失败时，使用本地存储作为后备
					const favorites = uni.getStorageSync('favorites') || [];
					this.isFavorited = favorites.includes(this.dramaId);
				}
			});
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
							// 更新Vuex store
							this.$store.commit('favorite/REMOVE_FAVORITE', this.dramaId);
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
							// 更新Vuex store
							this.$store.commit('favorite/ADD_FAVORITE', this.dramaInfo);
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
				// 记录观看历史
				let history = uni.getStorageSync('history') || [];
				// 移除已存在的记录
				history = history.filter(item => item.id !== this.dramaId);
				// 添加到历史记录开头
				const historyItem = {
					id: this.dramaId,
					title: this.dramaInfo.title,
					cover: this.dramaInfo.cover,
					lastWatchTime: new Date().toISOString()
				};
				history.unshift(historyItem);
				// 限制历史记录数量
				if (history.length > 20) {
					history = history.slice(0, 20);
				}
				uni.setStorageSync('history', history);
				// 更新Vuex store，同步到个人中心
				this.$store.dispatch('history/addHistoryItem', historyItem);
			},
			getMockEpisodes() {
				const episodes = [];
				for (let i = 1; i <= this.dramaInfo.totalEpisodes; i++) {
					episodes.push({
						id: i.toString(),
						dramaId: this.dramaId,
						episodeNumber: i,
						title: `第${i}集：${this.getEpisodeTitle(i)}`,
						videoUrl: `/static/mp4/${i}.mp4`,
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