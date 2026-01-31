<template>
	<view class="top-bar" :class="{ 'detail-type': type === 'detail' }">
		<!-- 首页样式 -->
		<view v-if="type === 'home'" class="home-top">
			<text class="app-title">云端微剧</text>
			<view class="search-input" @click="goToSearch">
				<text class="search-icon">🔍</text>
				<text class="search-placeholder">搜索短剧名称</text>
			</view>
		</view>
		
		<!-- 分类页面样式 -->
		<view v-if="type === 'category'" class="category-top">
			<text class="page-title">分类</text>
			<scroll-view scroll-x class="category-nav">
				<view 
					v-for="category in categories" 
					:key="category.id" 
					class="category-nav-item"
					:class="{ 'active': isCategorySelected(category.id) }"
					@click="$emit('selectCategory', category)"
				>
					<image :src="getCategoryIcon(category.name)" class="category-icon" mode="aspectFit"></image>
					<text class="category-name">{{ category.name.substring(0, 3) }}</text>
				</view>
			</scroll-view>
		</view>
		
		<!-- 搜索页面样式 -->
		<view v-if="type === 'search'" class="search-top">
			<!-- 搜索标题 -->
			<text class="search-title">搜索</text>
			<!-- 带返回按钮的搜索页面头部 -->
			<view v-if="showBack" class="search-header-with-back">
				<view v-if="showBack" class="back-btn" @click="handleBack">
					<image src="../../static/icons/左箭头 (1).png" class="back-icon" mode="aspectFit"></image>
				</view>
			</view>
			<view class="search-bar">
				<view class="search-input">
					<text class="search-icon">🔍</text>
					<input 
						type="text" 
						v-model="localKeyword" 
						placeholder="搜索短剧名称" 
						class="input" 
						@confirm="handleSearch"
					/>
					<text v-if="localKeyword" class="clear-btn" @click="clearKeyword">×</text>
				</view>
				<button class="search-btn" @click="handleSearch">搜索</button>
			</view>
		</view>
		
		<!-- 详情页面样式 -->
		<view v-if="type === 'detail'" class="detail-top">
			<!-- 详情标题 -->
			<text class="detail-title">剧集详情</text>
			<!-- 带返回按钮的详情页面头部 -->
			<view v-if="showBack" class="detail-header-with-back">
				<view class="back-btn" @click="handleBack">
					<image src="../../static/icons/左箭头 (1).png" class="back-icon" mode="aspectFit"></image>
				</view>
			</view>
			<view class="drama-header">
				<image :src="dramaInfo.cover" class="drama-cover" mode="aspectFill"></image>
				<view class="drama-info">
					<text class="drama-title">{{ dramaInfo.title }}</text>
					<text class="drama-desc">{{ dramaInfo.description }}</text>
					<view class="drama-meta">
						<text class="meta-item">{{ dramaInfo.category }}</text>
						<text class="meta-item">{{ dramaInfo.totalEpisodes }}集</text>
						<text class="meta-item">{{ dramaInfo.playCount }}次播放</text>
					</view>
					<view class="drama-actions">
						<button class="action-btn play-btn" @click="$emit('playEpisode', 1)">立即播放</button>
						<button class="action-btn favorite-btn" @click="$emit('toggleFavorite')" :class="{ 'favorited': isFavorited }">
							{{ isFavorited ? '已收藏' : '收藏' }}
						</button>
					</view>
				</view>
			</view>
		</view>
		
		<!-- 个人中心样式 -->
		<view v-if="type === 'profile'" class="profile-top">
			<view class="user-info">
				<view class="avatar">
					<text class="avatar-text">用户</text>
				</view>
				<view class="user-details">
					<text class="user-name">微信用户</text>
					<text class="user-id">ID: 123456789</text>
				</view>
			</view>
		</view>
		
		<!-- 默认样式 -->
		<view v-if="type === 'default'" class="default-top">
			<!-- 带返回按钮的默认页面头部 -->
			<view v-if="showBack" class="default-header-with-back">
				<view class="back-btn" @click="handleBack">
					<image src="../../static/icons/左箭头 (1).png" class="back-icon" mode="aspectFit"></image>
				</view>
			</view>
			<text class="page-title">{{ title }}</text>
		</view>
	</view>
</template>

<script>
export default {
	name: 'TopBar',
	props: {
		type: {
			type: String,
			default: 'default'
		},
		title: {
			type: String,
			default: ''
		},
		showBack: {
			type: Boolean,
			default: false
		},
		keyword: {
			type: String,
			default: ''
		},
		dramaInfo: {
			type: Object,
			default: () => ({})
		},
		isFavorited: {
			type: Boolean,
			default: false
		},
		categories: {
			type: Array,
			default: () => []
		},
		selectedCategory: {
			type: Object,
			default: null
		}
	},
	data() {
		return {
			localKeyword: this.keyword
		};
	},
	watch: {
		keyword(newVal) {
			this.localKeyword = newVal;
		}
	},
	methods: {
		// 获取分类图标路径
		getCategoryIcon(categoryName) {
			// 定义分类名称到图标文件名的映射
			const iconMap = {
				'动作': '动作.png',
				'古装': '古装 汉服 - 袄裙.png',
				'奇幻': '奇幻.png',
				'悬疑': '悬疑.png',
				'喜剧': '爆笑喜剧.png',
				'爱情': '爱情，情侣.png',
				'科幻': '科幻.png',
				'记录片': '记录片.png',
				'都市': '都市.png'
			};
			
			// 获取图标文件名，如果没有匹配的则使用默认图标
			const iconFileName = iconMap[categoryName.substring(0, 3)] || '记录片.png';
			return `/static/categories/${iconFileName}`;
		},

		handleBack() {
			uni.navigateBack()
		},
		goToSearch() {
			uni.redirectTo({
				url: '/pages/search/search'
			})
		},
		handleSearch() {
			if (this.localKeyword.trim()) {
				this.$emit('search', this.localKeyword.trim())
			}
		},
		clearKeyword() {
			this.localKeyword = ''
			this.$emit('clearSearch')
		},
		isCategorySelected(categoryId) {
			return this.selectedCategory && this.selectedCategory.id === categoryId
		}
	}
}
</script>

<style scoped>
.top-bar {
	background-color: #ffffff;
	box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	z-index: 100;
	position: fixed;
	top: 0;
	left: 0;
	right: 0;
}

/* 通用返回按钮 */
.back-btn {
	padding: 20rpx;
}

.back-icon {
	width: 30rpx;
	height: 30rpx;
	vertical-align: middle;
}

/* 带返回按钮的头部容器 */
.search-header-with-back,
.detail-header-with-back,
.default-header-with-back {
	position: absolute;
	top: 0;
	left: 0;
	z-index: 10;
}

/* 首页样式 */
.home-top {
	padding: 20rpx;
}

.app-title {
	font-size: 36rpx;
	font-weight: 600;
	color: #4a4a4a;
	margin-bottom: 20rpx;
	display: block;
	text-align: center;
}

.search-input {
	display: flex;
	align-items: center;
	background-color: #f0f0f0;
	border-radius: 30rpx;
	padding: 18rpx 20rpx;
	box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
	transition: all 0.3s ease;
}

.search-input:active {
	background-color: #ebebeb;
	transform: translateY(2rpx);
}

.search-icon {
	font-size: 24rpx;
	margin-right: 10rpx;
	color: #9a9a9a;
}

.search-placeholder {
	font-size: 28rpx;
	color: #9a9a9a;
}

/* 分类页面样式 */
.category-top {
	padding: 20rpx;
}

.page-title {
	font-size: 36rpx;
	font-weight: 600;
	color: #4a4a4a;
	margin-bottom: 20rpx;
	display: block;
	text-align: center;
}

.category-nav {
	white-space: nowrap;
	padding: 16rpx 0;
}

.category-nav::-webkit-scrollbar {
	display: none;
	width: 0;
	height: 0;
}

.category-nav-item {
	display: inline-flex;
	flex-direction: column;
	align-items: center;
	padding: 18rpx 28rpx;
	margin-right: 20rpx;
	cursor: pointer;
	border-radius: 12rpx;
	transition: all 0.3s ease;
	background-color: #fff;
	box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
}

.category-nav-item:active {
	transform: translateY(2rpx);
	box-shadow: 0 1rpx 4rpx rgba(0,0,0,0.05);
}

.category-nav-item.active {
	background-color: #8a9fd1;
	color: #fff;
	box-shadow: 0 4rpx 12rpx rgba(138, 159, 209, 0.3);
}

.category-icon {
		width: 50rpx;
		height: 50rpx;
		margin-bottom: 8rpx;
	}

.category-name {
	font-size: 24rpx;
	color: #4a4a4a;
}

.category-nav-item.active .category-name {
	color: #fff;
}

/* 搜索页面样式 */
.search-top {
	padding: 20rpx;
}

.search-title {
	font-size: 36rpx;
	font-weight: 600;
	color: #4a4a4a;
	margin-bottom: 20rpx;
	display: block;
	text-align: center;
}

.search-bar {
	display: flex;
	align-items: center;
}

.search-input {
	flex: 1;
	display: flex;
	align-items: center;
	background-color: #f5f5f5;
	border-radius: 25rpx;
	padding: 0 20rpx;
	height: 60rpx;
	margin-right: 10rpx;
	position: relative;
}

.input {
	flex: 1;
	height: 100%;
	font-size: 28rpx;
}

.clear-btn {
	font-size: 30rpx;
	color: #999;
}

.search-btn {
	width: 100rpx;
	height: 60rpx;
	line-height: 60rpx;
	text-align: center;
	background-color: #007AFF;
	color: white;
	border-radius: 25rpx;
	font-size: 28rpx;
}

/* 详情页面样式 */
.detail-top {
	padding: 20rpx 20rpx 10rpx;
}

.detail-title {
	font-size: 36rpx;
	font-weight: 600;
	color: #4a4a4a;
	margin-bottom: 20rpx;
	display: block;
	text-align: center;
}

.detail-type {
	box-shadow: none;
}

.drama-header {
	display: flex;
	margin-bottom: 0rpx;
	background-color: #fff;
	border-radius: 16rpx;
	padding: 20rpx;
	box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.08);
}

.drama-cover {
	width: 200rpx;
	height: 280rpx;
	border-radius: 16rpx;
	margin-right: 20rpx;
	box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.1);
	overflow: hidden;
}

.drama-info {
	flex: 1;
	display: flex;
	flex-direction: column;
}

.drama-title {
	font-size: 36rpx;
	font-weight: 600;
	margin-bottom: 15rpx;
	color: #4a4a4a;
	line-height: 1.3;
}

.drama-desc {
	font-size: 24rpx;
	color: #6a6a6a;
	margin-bottom: 20rpx;
	line-height: 1.4;
	flex: 1;
}

.drama-meta {
	display: flex;
	flex-wrap: wrap;
	gap: 12rpx;
	margin-bottom: 20rpx;
}

.meta-item {
	font-size: 20rpx;
	color: #9a9a9a;
	background-color: #f0f0f0;
	padding: 6rpx 16rpx;
	border-radius: 18rpx;
	transition: all 0.3s ease;
}

.drama-actions {
	display: flex;
	gap: 15rpx;
	margin-top: 10rpx;
}

.action-btn {
	flex: 1;
	height: 64rpx;
	border-radius: 32rpx;
	font-size: 28rpx;
	transition: all 0.3s ease;
	box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.1);
	display: flex;
	align-items: center;
	justify-content: center;
}

.action-btn:active {
	transform: translateY(2rpx);
	box-shadow: 0 1rpx 4rpx rgba(0,0,0,0.1);
}

.play-btn {
	background-color: #8a9fd1;
	color: white;
	box-shadow: 0 4rpx 12rpx rgba(138, 159, 209, 0.3);
}

.favorite-btn {
	background-color: #f0f0f0;
	color: #4a4a4a;
}

.favorite-btn.favorited {
	background-color: #e8a87c;
	color: white;
	box-shadow: 0 4rpx 12rpx rgba(232, 168, 124, 0.3);
}

/* 个人中心样式 */
.profile-top {
	padding: 40rpx 20rpx;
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
	color: #4a4a4a;
}

.user-id {
	font-size: 24rpx;
	color: #999;
	display: block;
}

/* 默认样式 */
.default-top {
	padding: 20rpx;
}

.page-title {
	font-size: 32rpx;
	font-weight: 600;
	color: #4a4a4a;
	display: block;
}
</style>