<template>
	<view class="profile-container">
		<view class="user-info">
			<view class="avatar">
				<text class="avatar-text">用户</text>
			</view>
			<view class="user-details">
				<text class="user-name">微信用户</text>
				<text class="user-id">ID: 123456789</text>
			</view>
		</view>
		<view class="profile-menu">
			<view class="menu-section">
				<text class="section-title">我的内容</text>
				<view class="menu-item" @click="goToFavorites">
					<text class="menu-icon">⭐</text>
					<text class="menu-text">我的收藏</text>
					<text class="menu-arrow">→</text>
				</view>
				<view class="menu-item" @click="goToHistory">
					<text class="menu-icon">📺</text>
					<text class="menu-text">观看历史</text>
					<text class="menu-arrow">→</text>
				</view>
			</view>
			<view class="menu-section">
				<text class="section-title">设置</text>
				<view class="menu-item" @click="clearCache">
					<text class="menu-icon">🗑️</text>
					<text class="menu-text">清除缓存</text>
					<text class="menu-arrow">→</text>
				</view>
				<view class="menu-item" @click="aboutUs">
					<text class="menu-icon">ℹ️</text>
					<text class="menu-text">关于我们</text>
					<text class="menu-arrow">→</text>
				</view>
			</view>
		</view>
		<view class="favorites-list" v-if="showFavorites">
			<text class="list-title">我的收藏</text>
			<view v-if="favorites.length > 0" class="drama-list">
				<view v-for="drama in favorites" :key="drama.id" class="drama-item" @click="goToDetail(drama.id)">
					<image src="@/static/logo.png" class="drama-cover" mode="aspectFill"></image>
					<view class="drama-info">
						<text class="drama-title">{{ drama.title }}</text>
						<text class="drama-meta">{{ drama.category }} | {{ drama.totalEpisodes }}集</text>
					</view>
				</view>
			</view>
			<view v-else class="empty-state">
				<text>暂无收藏内容</text>
			</view>
		</view>
		<view class="history-list" v-if="showHistory">
			<text class="list-title">观看历史</text>
			<view v-if="history.length > 0" class="drama-list">
				<view v-for="item in history" :key="item.id" class="drama-item" @click="goToDetail(item.id)">
					<image :src="item.cover" class="drama-cover" mode="aspectFill"></image>
					<view class="drama-info">
						<text class="drama-title">{{ item.title }}</text>
						<text class="drama-meta">{{ item.lastWatchTime }}</text>
					</view>
				</view>
			</view>
			<view v-else class="empty-state">
				<text>暂无观看历史</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				showFavorites: false,
				showHistory: false,
				favorites: [],
				history: []
			}
		},
		onLoad() {
			this.loadFavorites();
			this.loadHistory();
		},
		methods: {
			loadFavorites() {
				// 调用后端接口获取收藏列表
				uni.request({
					url: 'http://localhost:8081/api/v1/favorite/list',
					method: 'GET',
					success: (res) => {
						console.log('收藏列表请求成功:', res);
						// 后端只返回成功标志，使用本地存储数据
						this.getLocalFavorites();
					},
					fail: (err) => {
						console.log('收藏列表请求失败:', err);
						this.getLocalFavorites();
					}
				});
			},
			loadHistory() {
				// 调用后端接口获取历史记录
				uni.request({
					url: 'http://localhost:8081/api/v1/history/list',
					method: 'GET',
					success: (res) => {
						console.log('历史记录请求成功:', res);
						// 后端只返回成功标志，使用本地存储数据
						this.getLocalHistory();
					},
					fail: (err) => {
						console.log('历史记录请求失败:', err);
						this.getLocalHistory();
					}
				});
			},
			getLocalFavorites() {
				const favoriteIds = uni.getStorageSync('favorites') || [];
				// 模拟收藏数据
				this.favorites = favoriteIds.map(id => ({
					id: id,
					title: `收藏的短剧${id}`,
					cover: `https://via.placeholder.com/300x400?prompt=favorite%20drama%20${id}&image_size=portrait_4_3`,
					category: "都市",
					totalEpisodes: 20
				}));
			},
			getLocalHistory() {
				this.history = uni.getStorageSync('history') || [];
			},
			goToFavorites() {
				this.showFavorites = true;
				this.showHistory = false;
			},
			goToHistory() {
				this.showFavorites = false;
				this.showHistory = true;
			},
			goToDetail(dramaId) {
				uni.navigateTo({
					url: `/pages/detail/detail?id=${dramaId}`
				});
			},
			clearCache() {
				uni.clearStorageSync();
				uni.showToast({
					title: '缓存已清除',
					icon: 'success'
				});
				this.favorites = [];
				this.history = [];
			},
			aboutUs() {
				uni.showModal({
					title: '关于我们',
					content: '微信短剧小程序 v1.0.0\n专注于提供优质短剧内容',
					showCancel: false
				});
			}
		}
	}
</script>

<style>
	.profile-container {
		padding: 20rpx;
		background-color: #f5f5f5;
		min-height: 100vh;
	}
	
	.user-info {
		display: flex;
		align-items: center;
		padding: 30rpx;
		background-color: white;
		border-radius: 20rpx;
		margin-bottom: 20rpx;
	}
	
	.avatar {
		width: 120rpx;
		height: 120rpx;
		border-radius: 60rpx;
		background-color: #007AFF;
		display: flex;
		align-items: center;
		justify-content: center;
		margin-right: 30rpx;
	}
	
	.avatar-text {
		font-size: 48rpx;
		color: white;
		font-weight: bold;
	}
	
	.user-details {
		flex: 1;
	}
	
	.user-name {
		font-size: 36rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
		display: block;
	}
	
	.user-id {
		font-size: 24rpx;
		color: #999;
		display: block;
	}
	
	.profile-menu {
		background-color: white;
		border-radius: 20rpx;
		margin-bottom: 20rpx;
	}
	
	.menu-section {
		padding: 20rpx;
	}
	
	.section-title {
		font-size: 28rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
		display: block;
		color: #666;
	}
	
	.menu-item {
		display: flex;
		align-items: center;
		padding: 25rpx 0;
		border-bottom: 1rpx solid #f0f0f0;
	}
	
	.menu-item:last-child {
		border-bottom: none;
	}
	
	.menu-icon {
		font-size: 32rpx;
		margin-right: 20rpx;
	}
	
	.menu-text {
		flex: 1;
		font-size: 32rpx;
	}
	
	.menu-arrow {
		font-size: 24rpx;
		color: #999;
	}
	
	.favorites-list,
	.history-list {
		background-color: white;
		border-radius: 20rpx;
		padding: 20rpx;
		margin-top: 20rpx;
	}
	
	.list-title {
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
		display: block;
	}
	
	.drama-list {
		display: flex;
		flex-direction: column;
		gap: 20rpx;
	}
	
	.drama-item {
		display: flex;
		padding: 20rpx;
		background-color: #f9f9f9;
		border-radius: 10rpx;
	}
	
	.drama-cover {
		width: 120rpx;
		height: 160rpx;
		border-radius: 10rpx;
		margin-right: 20rpx;
	}
	
	.drama-info {
		flex: 1;
		display: flex;
		flex-direction: column;
		justify-content: space-between;
	}
	
	.drama-title {
		font-size: 28rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
	}
	
	.drama-meta {
		font-size: 24rpx;
		color: #999;
	}
	
	.empty-state {
		text-align: center;
		padding: 100rpx 0;
		color: #999;
		font-size: 28rpx;
	}
</style>