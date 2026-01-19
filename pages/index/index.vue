<template>
	<view class="index-container">
		
		<view class="search-input" @click="goToSearch">
			<text class="search-icon">🔍</text>
			<text class="search-placeholder">搜索短剧名称</text>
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
						<image :src="drama.cover" class="drama-cover" mode="aspectFill"></image>
						<text class="drama-title">{{ drama.title }}</text>
						<text class="drama-info">{{ drama.totalEpisodes }}集 | {{ drama.playCount }}次播放</text>
					</view>
					
					<!-- 加载更多 -->
					<view v-if="loading && recommendedDramas.length > 0" class="loading-more">
						<text>加载中...</text>
					</view>
					
					<view v-else-if="!hasMoreResults && recommendedDramas.length > 0" class="no-more">
						<text>已加载全部内容</text>
					</view>
			</view>
		</view>
	</view>
</template>

<script>
	import { mapState, mapGetters, mapActions } from 'vuex';
	import { API_BASE_URL } from '../../api/index.js';
	export default {
		computed: {
			...mapState('category', ['categories', 'loading']),
			...mapGetters('drama', ['getRecommendedDramas', 'getPagination', 'hasMoreResults']),
			
			// 别名，方便在模板中使用
			recommendedDramas() {
				return this.getRecommendedDramas;
			},
			pagination() {
				return this.getPagination;
			}
		},
		data() {
			return {
				banners: [
					{
						image: "https://picsum.photos/750/300?random=1",
						title: "都市爱情故事",
						description: "热播短剧，不容错过"
					},
					{
						image: "https://picsum.photos/750/300?random=2",
						title: "古装玄幻剧",
						description: "穿越时空的爱恋"
					},
					{
						image: "https://picsum.photos/750/300?random=3",
						title: "悬疑推理剧",
						description: "烧脑剧情，等你来解"
					}
				],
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
			...mapActions('drama', ['fetchRecommendedDramas', 'fetchDramasByCategory', 'loadMoreRecommendedDramas', 'loadMoreCategoryDramas']),
			...mapActions('category', ['fetchCategories']),
			
			loadRecommendedDramas() {
				// 使用Vuex action获取推荐短剧
				this.fetchRecommendedDramas({ page: 1, pageSize: 10 });
			},
			
			loadDramasByCategory() {
				// 使用Vuex action获取分类短剧
				this.fetchDramasByCategory({
					categoryId: this.activeCategory,
					page: 1,
					pageSize: 10
				});
			},
			
			// 触底加载更多
			onReachBottom() {
				if (!this.loading && this.hasMoreResults) {
					if (this.activeCategory) {
						this.loadMoreCategoryDramas(this.activeCategory);
					} else {
						this.loadMoreRecommendedDramas();
					}
				}
			},
			
			// 下拉刷新
			onPullDownRefresh() {
				if (this.activeCategory) {
					this.fetchDramasByCategory({
						categoryId: this.activeCategory,
						page: 1,
						pageSize: 10
					}).then(() => {
						uni.stopPullDownRefresh();
					});
				} else {
					this.fetchRecommendedDramas({ page: 1, pageSize: 10 }).then(() => {
						uni.stopPullDownRefresh();
					});
				}
			},
			goToSearch() {
				uni.switchTab({
					url: '/pages/search/search'
				});
			},
			goToCategory(categoryId, categoryName) {
				// 使用Vuex存储选中的分类，避免switchTab传递query参数的限制
				this.$store.dispatch('category/selectCategory', {
					id: categoryId,
					name: categoryName
				});
				uni.switchTab({
					url: '/pages/category/category'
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
	
	.search-input {
		display: flex;
		align-items: center;
		background-color: #e5e5e5;
		border-radius: 30rpx;
		padding: 15rpx 20rpx;
		margin: 20rpx 0;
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
	
	/* 加载更多和无更多数据样式 */
	.loading-more,
	.no-more {
		text-align: center;
		padding: 30rpx 0;
		color: #999;
		font-size: 26rpx;
	}
</style>