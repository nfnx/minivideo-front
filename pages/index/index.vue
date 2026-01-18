<template>
	<view class="index-container">
		<view class="search-bar">
			<view class="search-input" @click="goToSearch">
				<text class="search-icon">🔍</text>
				<text class="search-placeholder">搜索短剧名称</text>
			</view>
		</view>
		<view class="banner-section">
			<swiper class="banner-swiper" autoplay interval="3000" circular>
				<swiper-item v-for="(banner, index) in banners" :key="index">
					<image src="@/static/logo.png" class="banner-image" mode="aspectFill"></image>
					<view class="banner-content">
						<text class="banner-title">{{ banner.title }}</text>
						<text class="banner-desc">{{ banner.description }}</text>
					</view>
				</swiper-item>
			</swiper>
		</view>
		<view class="category-section">
			<text class="section-title">分类</text>
			<view class="category-list">
				<view v-for="category in categories" :key="category.id" class="category-item" @click="goToCategory(category.id, category.name)">
					<view class="category-icon">{{ category.icon }}</view>
					<text class="category-name">{{ category.name }}</text>
				</view>
			</view>
		</view>
		<view class="recommend-section">
			<text class="section-title">推荐短剧</text>
			<view class="drama-list">
				<view v-for="drama in recommendedDramas" :key="drama.id" class="drama-item" @click="goToDetail(drama.id)">
					<image src="@/static/logo.png" class="drama-cover" mode="aspectFill"></image>
					<text class="drama-title">{{ drama.title }}</text>
					<text class="drama-info">{{ drama.totalEpisodes }}集 | {{ drama.playCount }}次播放</text>
				</view>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				banners: [
					{
						image: "https://via.placeholder.com/750x300?prompt=drama%20banner%201&image_size=landscape_16_9",
						title: "都市爱情故事",
						description: "热播短剧，不容错过"
					},
					{
						image: "https://via.placeholder.com/750x300?prompt=drama%20banner%202&image_size=landscape_16_9",
						title: "古装玄幻剧",
						description: "穿越时空的爱恋"
					},
					{
						image: "https://via.placeholder.com/750x300?prompt=drama%20banner%203&image_size=landscape_16_9",
						title: "悬疑推理剧",
						description: "烧脑剧情，等你来解"
					}
				],
				categories: [
					{ id: "1", name: "都市", icon: "🏙️" },
					{ id: "2", name: "古装", icon: "👑" },
					{ id: "3", name: "悬疑", icon: "🔍" },
					{ id: "4", name: "科幻", icon: "🚀" },
					{ id: "5", name: "喜剧", icon: "😂" }
				],
				recommendedDramas: [],
				activeCategory: null
			}
		},
		onLoad(options) {
			// 如果从分类页面跳转携带了分类ID，则使用该分类
			if (options.categoryId) {
				this.activeCategory = options.categoryId;
				this.loadDramasByCategory();
			} else {
				this.loadRecommendedDramas();
			}
		},
		methods: {
			loadRecommendedDramas() {
				// 调用后端接口获取推荐短剧
				uni.request({
					url: 'http://localhost:8081/api/v1/drama/recommend',
					method: 'GET',
					success: (res) => {
						console.log('推荐短剧请求成功:', res);
						// 后端只返回成功标志，使用本地模拟数据
						this.recommendedDramas = this.getMockRecommendedDramas();
					},
					fail: (err) => {
						console.log('推荐短剧请求失败:', err);
						// 使用本地模拟数据
						this.recommendedDramas = this.getMockRecommendedDramas();
					}
				});
			},
			loadDramasByCategory() {
				// 调用后端接口获取分类短剧
				uni.request({
					url: `http://localhost:8081/api/v1/drama/category/${this.activeCategory}`,
					method: 'GET',
					success: (res) => {
						console.log('分类短剧请求成功:', res);
						// 后端只返回成功标志，使用本地模拟数据
						this.recommendedDramas = this.getMockCategoryDramas();
					},
					fail: (err) => {
						console.log('分类短剧请求失败:', err);
						// 使用本地模拟数据
						this.recommendedDramas = this.getMockCategoryDramas();
					}
				});
			},
			getMockRecommendedDramas() {
				return [
					{
						id: "1",
						title: "都市爱情故事",
						cover: "https://via.placeholder.com/300x400?prompt=urban%20romance%20drama%20cover&image_size=portrait_4_3",
						category: "都市",
						totalEpisodes: 20,
						playCount: 12345,
						rate: 4.8
					},
					{
						id: "2",
						title: "古装玄幻剧",
						cover: "https://via.placeholder.com/300x400?prompt=ancient%20fantasy%20drama%20cover&image_size=portrait_4_3",
						category: "古装",
						totalEpisodes: 18,
						playCount: 9876,
						rate: 4.6
					},
					{
						id: "3",
						title: "悬疑推理剧",
						cover: "https://via.placeholder.com/300x400?prompt=mystery%20drama%20cover&image_size=portrait_4_3",
						category: "悬疑",
						totalEpisodes: 24,
						playCount: 8765,
						rate: 4.9
					},
					{
						id: "4",
						title: "科幻未来剧",
						cover: "https://via.placeholder.com/300x400?prompt=sci-fi%20drama%20cover&image_size=portrait_4_3",
						category: "科幻",
						totalEpisodes: 16,
						playCount: 7654,
						rate: 4.7
					}
				];
			},
			getMockCategoryDramas() {
				// 根据分类ID返回对应的短剧
				const categoryMap = {
					"1": [
						{
							id: "1",
							title: "都市爱情故事",
							cover: "https://via.placeholder.com/300x400?prompt=urban%20romance%20drama%20cover&image_size=portrait_4_3",
							category: "都市",
							totalEpisodes: 20,
							playCount: 12345,
							rate: 4.8
						},
						{
							id: "5",
							title: "现代都市情感剧",
							cover: "https://via.placeholder.com/300x400?prompt=modern%20city%20drama%20cover&image_size=portrait_4_3",
							category: "都市",
							totalEpisodes: 18,
							playCount: 6543,
							rate: 4.5
						}
					],
					"2": [
						{
							id: "2",
							title: "古装玄幻剧",
							cover: "https://via.placeholder.com/300x400?prompt=ancient%20fantasy%20drama%20cover&image_size=portrait_4_3",
							category: "古装",
							totalEpisodes: 18,
							playCount: 9876,
							rate: 4.6
						},
						{
							id: "6",
							title: "宫廷秘史",
							cover: "https://via.placeholder.com/300x400?prompt=palace%20drama%20cover&image_size=portrait_4_3",
							category: "古装",
							totalEpisodes: 22,
							playCount: 7890,
							rate: 4.7
						}
					],
					"3": [
						{
							id: "3",
							title: "悬疑推理剧",
							cover: "https://via.placeholder.com/300x400?prompt=mystery%20drama%20cover&image_size=portrait_4_3",
							category: "悬疑",
							totalEpisodes: 24,
							playCount: 8765,
							rate: 4.9
						}
					],
					"4": [
						{
							id: "4",
							title: "科幻未来剧",
							cover: "https://via.placeholder.com/300x400?prompt=sci-fi%20drama%20cover&image_size=portrait_4_3",
							category: "科幻",
							totalEpisodes: 16,
							playCount: 7654,
							rate: 4.7
						}
					],
					"5": [
						{
							id: "7",
							title: "喜剧搞笑剧",
							cover: "https://via.placeholder.com/300x400?prompt=comedy%20drama%20cover&image_size=portrait_4_3",
							category: "喜剧",
							totalEpisodes: 20,
							playCount: 5432,
							rate: 4.4
						}
					]
				};
				
				return categoryMap[this.activeCategory] || this.getMockRecommendedDramas();
			},
			goToSearch() {
				uni.switchTab({
					url: '/pages/search/search'
				});
			},
			goToCategory(categoryId, categoryName) {
				uni.switchTab({
					url: `/pages/category/category?categoryId=${categoryId}&categoryName=${categoryName}`
				});
			},
			goToDetail(dramaId) {
				uni.navigateTo({
					url: `/pages/detail/detail?id=${dramaId}`
				});
			}
		}
	}
</script>

<style>
	.index-container {
		padding: 0 20rpx 20rpx;
		background-color: #f5f5f5;
		min-height: 100vh;
	}
	
	.search-bar {
		padding: 20rpx 0;
	}
	
	.search-input {
		display: flex;
		align-items: center;
		background-color: #e5e5e5;
		border-radius: 30rpx;
		padding: 15rpx 20rpx;
	}
	
	.search-icon {
		font-size: 24rpx;
		margin-right: 10rpx;
		color: #999;
	}
	
	.search-placeholder {
		font-size: 28rpx;
		color: #999;
	}
	
	.banner-section {
		margin-bottom: 30rpx;
	}
	
	.banner-swiper {
		height: 300rpx;
		border-radius: 15rpx;
		overflow: hidden;
	}
	
	.banner-image {
		width: 100%;
		height: 100%;
	}
	
	.banner-content {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 20rpx;
		background: linear-gradient(transparent, rgba(0,0,0,0.7));
		color: white;
	}
	
	.banner-title {
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
		display: block;
	}
	
	.banner-desc {
		font-size: 24rpx;
		display: block;
	}
	
	.category-section {
		margin-bottom: 30rpx;
	}
	
	.section-title {
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
		display: block;
	}
	
	.category-list {
		display: grid;
		grid-template-columns: repeat(5, 1fr);
		gap: 20rpx;
	}
	
	.category-item {
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	
	.category-icon {
		font-size: 60rpx;
		margin-bottom: 10rpx;
	}
	
	.category-name {
		font-size: 24rpx;
		color: #333;
	}
	
	.recommend-section {
		margin-bottom: 30rpx;
	}
	
	.drama-list {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 20rpx;
	}
	
	.drama-item {
		display: flex;
		flex-direction: column;
	}
	
	.drama-cover {
		width: 100%;
		height: 300rpx;
		border-radius: 10rpx;
		margin-bottom: 10rpx;
	}
	
	.drama-title {
		font-size: 28rpx;
		font-weight: bold;
		margin-bottom: 5rpx;
	}
	
	.drama-info {
		font-size: 20rpx;
		color: #999;
	}
</style>
