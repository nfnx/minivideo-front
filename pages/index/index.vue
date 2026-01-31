<template>
	<view class="index-container">
		<!-- 顶部栏 -->
		<top-bar type="home" />
		
		<!-- 自定义底部栏 -->
		<tab-bar :current-index="0" />
		
		<view class="banner-section">
			<swiper class="banner-swiper" autoplay interval="3000" circular>
				<swiper-item v-for="(banner, index) in banners" :key="index" @click="goToDetail(banner.id, banner.image)">
					<image :src="banner.image" class="banner-image" mode="aspectFill"></image>
					<view class="banner-content">
						<text class="banner-title">{{ banner.title }}</text>
					</view>
				</swiper-item>
			</swiper>
		</view>
		
		<view class="category-section">
			<text class="section-title">分类</text>
			<scroll-view scroll-x class="category-nav">
				<view 
					v-for="category in categories" 
					:key="category.id" 
					class="category-nav-item"
					@click="goToCategory(category.id, category.name)"
				>
					<image :src="getCategoryIcon(category.name)" class="category-icon" mode="aspectFit"></image>
					<text class="category-name">{{ category.name.substring(0, 3) }}</text>
				</view>
			</scroll-view>
		</view>
		
		<view class="recommend-section">
			<text class="section-title">推荐短剧</text>
			<view class="drama-list">
				<view v-for="drama in recommendedDramas" :key="drama.id" class="drama-item" @click="goToDetail(drama.id, drama.cover)">
								<image :src="drama.cover" class="drama-cover" mode="aspectFill"></image>
								<text class="drama-title">{{ drama.title }}</text>
								<text class="drama-info">{{ drama.totalEpisodes }}集 | {{ drama.playCount }}次播放</text>
							</view>
			</view>
			
			<!-- 加载更多 -->
			<view v-if="loading && recommendedDramas.length > 0" class="loading-more">
				<view class="loading-icon"></view>
				<text>加载中...</text>
			</view>
			
			<view v-else-if="!hasMoreResults && recommendedDramas.length > 0" class="no-more">
				<text>已加载全部内容</text>
			</view>
		</view>
	</view>
</template>

<script>
	import { mapState, mapGetters, mapActions } from 'vuex';
	import { API_BASE_URL } from '../../api/index.js';
	import tabBar from '../../components/tab-bar/tab-bar.vue';
	import TopBar from '../../components/top-bar/TopBar.vue';
	export default {
		components: {
		tabBar,
		TopBar
	},
		computed: {
			...mapState('category', ['categories']),
			...mapState('drama', ['loading']),
			...mapGetters('drama', ['getRecommendedDramas', 'getPagination', 'hasMoreResults']),
			
			// 别名，方便在模板中使用
			recommendedDramas() {
				return this.getRecommendedDramas;
			},
			pagination() {
				return this.getPagination;
			},
			// 使用推荐短剧中的前3个作为轮播图
			banners() {
				return this.recommendedDramas.slice(0, 3).map(drama => ({
					id: drama.id,
					image: drama.cover,
					title: drama.title,
					description: drama.description
				}));
			}
		},
		data() {
			return {
				activeCategory: null
			}
		},
		onLoad(options) {
			// 加载分类数据
			this.fetchCategories();
			
			// 如果从分类页面跳转携带了分类ID，则使用该分类
			if (options.categoryId) {
				this.activeCategory = options.categoryId;
				this.loadDramasByCategory();
			} else {
				this.loadRecommendedDramas();
			}
		},
		onShow() {
      // 从任何页面返回首页时，都要重置分页状态并重新加载推荐内容
      this.activeCategory = null;
      this.loadRecommendedDramas();
	  },
		methods: {
		...mapActions('drama', ['fetchRecommendedDramas', 'fetchDramasByCategory', 'loadMoreRecommendedDramas', 'loadMoreCategoryDramas']),
		...mapActions('category', ['fetchCategories', 'selectCategory']),
		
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
      console.log("categoryName",categoryName)
			// 获取图标文件名，如果没有匹配的则使用默认图标
			const iconFileName = iconMap[categoryName.substring(0, 3)] || '记录片.png';
      console.log("iconFileName",iconFileName);
			return `/static/categories/${iconFileName}`;
		},
		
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
				uni.redirectTo({
					url: '/pages/search/search'
				});
			},
			goToCategory(categoryId, categoryName) {
				// 使用Vuex存储选中的分类，避免switchTab传递query参数的限制
				this.$store.dispatch('category/selectCategory', {
					id: categoryId,
					name: categoryName
				});
				uni.redirectTo({
					url: '/pages/category/category'
				});
			},
			goToDetail(dramaId, cover) {
				uni.navigateTo({
					url: `/pages/detail/detail?id=${dramaId}&cover=${encodeURIComponent(cover)}`
				});
			},

			// 选择分类
			async handleSelectCategory(category) {
				this.activeCategory = category.id;
				await this.selectCategory(category);
				await this.fetchDramasByCategory({ categoryId: category.id, page: 1, pageSize: 10 });
			}
		}
	}
</script>

<style>
	.index-container {
		padding: 200rpx 20rpx 140rpx;
		background-color: #ffffff;
		min-height: 100vh;
	}
	
	.index-container::-webkit-scrollbar {
		display: none;
		width: 0;
		height: 0;
	}
	
	/* 隐藏滚动条 */
	::-webkit-scrollbar {
		display: none;
		width: 0;
		height: 0;
	}
	
	.search-input {
		display: flex;
		align-items: center;
		background-color: #f0f0f0;
		border-radius: 30rpx;
		padding: 18rpx 20rpx;
		margin: 20rpx 0;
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
	
	.banner-section {
		margin-bottom: 30rpx;
	}
	
	.banner-swiper {
		height: 320rpx;
		border-radius: 16rpx;
		overflow: hidden;
		box-shadow: 0 4rpx 12rpx rgba(0,0,0,0.08);
	}
	
	.banner-image {
		width: 100%;
		height: 100%;
		transition: transform 0.5s ease;
	}
	
	.banner-swiper:hover .banner-image {
		transform: scale(1.02);
	}
	
	.banner-content {
		position: absolute;
		bottom: 0;
		left: 0;
		right: 0;
		padding: 24rpx;
		background: linear-gradient(transparent, rgba(0,0,0,0.5));
		color: white;
	}
	
	.banner-title {
		font-size: 32rpx;
		font-weight: 600;
		margin-bottom: 8rpx;
		display: block;
		text-shadow: 0 2rpx 4rpx rgba(0,0,0,0.3);
	}
	
	.banner-desc {
		font-size: 24rpx;
		display: block;
		opacity: 0.9;
	}
	
	.category-section {
		margin-bottom: 30rpx;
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
		width: 60rpx;
		height: 60rpx;
		margin-bottom: 12rpx;
	}

	.category-name {
		font-size: 24rpx;
		color: #4a4a4a;
	}

	.category-nav-item.active .category-name {
		color: #fff;
	}
	
	.recommend-section {
		margin-bottom: 40rpx;
	}
	
	.drama-list {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 24rpx;
	}
	
	.drama-item {
		display: flex;
		flex-direction: column;
		background-color: #fff;
		border-radius: 12rpx;
		padding: 16rpx;
		box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
		transition: all 0.3s ease;
	}
	
	.drama-item:active {
		transform: translateY(2rpx);
		box-shadow: 0 1rpx 4rpx rgba(0,0,0,0.05);
	}
	
	.drama-cover {
			width: 100%;
			height: 360rpx;
			border-radius: 16rpx;
			margin-bottom: 12rpx;
			overflow: hidden;
		}
	
	.drama-title {
		font-size: 28rpx;
		font-weight: 600;
		margin-bottom: 6rpx;
		color: #4a4a4a;
		line-height: 1.3;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	
	.drama-info {
		font-size: 20rpx;
		color: #9a9a9a;
		display: flex;
		align-items: center;
		gap: 12rpx;
	}
	
	/* 加载更多和无更多数据样式 */
	.loading-more,
	.no-more {
		text-align: center;
		padding: 40rpx 0;
		color: #9a9a9a;
		font-size: 26rpx;
		display: flex;
		align-items: center;
		justify-content: center;
		gap: 10rpx;
		width: 100%;
		margin: 0 auto;
		clear: both;
	}

	/* 加载动画效果 */
	.loading-icon {
		display: inline-block;
		width: 36rpx;
		height: 36rpx;
		border: 2rpx solid #e0e0e0;
		border-top: 2rpx solid #8a9fd1;
		border-radius: 50%;
		animation: spin 1s linear infinite;
		margin-right: 10rpx;
		vertical-align: middle;
	}

	@keyframes spin {
		0% { transform: rotate(0deg); }
		100% { transform: rotate(360deg); }
	}
</style>