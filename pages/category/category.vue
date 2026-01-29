<template>
	<view class="category-container">
		<!-- 自定义底部栏 -->
		<tab-bar :current-index="1" />
		
		<!-- 分类导航 -->
		<scroll-view scroll-x class="category-nav">
			<view 
				v-for="category in categories" 
				:key="category.id" 
				class="category-nav-item"
				:class="{ 'active': isCategorySelected(category.id) }"
				@click="handleSelectCategory(category)"
			>
				<view class="category-icon">{{ category.icon }}</view>
				<text class="category-name">{{ category.name }}</text>
			</view>
		</scroll-view>
		
		<!-- 分类短剧列表 -->
		<view class="category-content">
			<loading :visible="loading && categoryDramas.length === 0" message="加载中..." v-if="loading && categoryDramas.length === 0"></loading>
			
			<view v-else-if="categoryDramas.length > 0" class="drama-list">
				<drama-card 
								v-for="drama in categoryDramas" 
								:key="drama.id" 
								:drama="drama" 
								@click="goToDetail(drama.id, drama.cover)"
							></drama-card>
			</view>
			
			<!-- 加载更多 -->
			<view v-if="loading && categoryDramas.length > 0" class="loading-more">
				<view class="loading-icon"></view>
				<text>加载中...</text>
			</view>
			
			<view v-else-if="!hasMoreResults && categoryDramas.length > 0" class="no-more">
				<text>已加载全部内容</text>
			</view>
			
			<empty-state 
				v-else-if="!loading"
				icon="tv"
				text="该分类下暂无短剧"
			></empty-state>
		</view>
	</view>
</template>

<script>
import { mapState, mapGetters, mapActions } from 'vuex';
import DramaCard from '../../components/DramaCard.vue';
import Loading from '../../components/Loading.vue';
import EmptyState from '../../components/EmptyState.vue';
import tabBar from '../../components/tab-bar/tab-bar.vue';

export default {
	name: 'Category',
	components: {
		DramaCard,
		Loading,
		EmptyState,
		tabBar
	},
	computed: {
			...mapState('category', ['error']),
			...mapState('drama', ['loading']),
			...mapGetters('category', ['getCategories', 'getSelectedCategory']),
			...mapGetters('drama', ['getCategoryDramas', 'getPagination', 'hasMoreResults']),
			
			// 别名，方便在模板中使用
			categories() {
				return this.getCategories;
			},
			selectedCategory() {
				return this.getSelectedCategory;
			},
			categoryDramas() {
				return this.getCategoryDramas;
			},
			pagination() {
				return this.getPagination;
			}
		},
	onLoad(options) {
		// 初始化数据
		this.initData(options);
	},
	methods: {
			...mapActions('category', ['fetchCategories', 'selectCategory']),
			...mapActions('drama', ['fetchDramasByCategory', 'loadMoreCategoryDramas']),
			
			// 初始化数据
			async initData(options) {
				// 获取分类列表
				await this.fetchCategories();
				
				// 优先使用Vuex中存储的选中分类
				if (this.selectedCategory && this.categories.length > 0) {
					// 检查Vuex中存储的分类是否存在于当前分类列表中
					const category = this.categories.find(c => c.id === this.selectedCategory.id);
					if (category) {
						await this.fetchDramasByCategory({ categoryId: category.id, page: 1, pageSize: 10 });
					} else {
						// 如果找不到，则默认选中第一个分类
						await this.selectCategory(this.categories[0]);
						await this.fetchDramasByCategory({ categoryId: this.categories[0].id, page: 1, pageSize: 10 });
					}
				} 
				// 兼容旧的query参数方式（仅作为后备）
				else if (options.categoryId && this.categories.length > 0) {
					const category = this.categories.find(c => c.id === options.categoryId);
					if (category) {
						await this.selectCategory(category);
						await this.fetchDramasByCategory({ categoryId: category.id, page: 1, pageSize: 10 });
					} else {
						// 如果找不到指定的分类，则默认选中第一个分类
						await this.selectCategory(this.categories[0]);
						await this.fetchDramasByCategory({ categoryId: this.categories[0].id, page: 1, pageSize: 10 });
					}
				} 
				// 默认情况
				else if (this.categories.length > 0) {
					// 默认选中第一个分类
					await this.selectCategory(this.categories[0]);
					await this.fetchDramasByCategory({ categoryId: this.categories[0].id, page: 1, pageSize: 10 });
				}
			},
			
			// 选择分类
			async handleSelectCategory(category) {
				await this.selectCategory(category);
				await this.fetchDramasByCategory({ categoryId: category.id, page: 1, pageSize: 10 });
			},
			
			// 触底加载更多
			onReachBottom() {
				if (this.selectedCategory && this.hasMoreResults && !this.loading) {
					this.loadMoreCategoryDramas(this.selectedCategory.id);
				}
			},
			
			// 跳转到详情页
			goToDetail(dramaId, cover) {
				uni.navigateTo({
					url: `/pages/detail/detail?id=${dramaId}&cover=${encodeURIComponent(cover)}`
				});
			},
			
			// 检查分类是否被选中
			isCategorySelected(categoryId) {
				return this.selectedCategory && this.selectedCategory.id === categoryId;
			}
	}
};
</script>

<style scoped>
.category-container {
			display: flex;
			flex-direction: column;
			min-height: 100vh;
			background-color: #ffffff;
			overflow: hidden;
			padding-bottom: 120rpx;
		}

/* 分类导航 */
.category-nav {
	white-space: nowrap;
	padding: 16rpx;
	background-color: #fff;
	border-bottom: 1rpx solid #e8e8e8;
	box-shadow: 0 2rpx 8rpx rgba(0,0,0,0.05);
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
	font-size: 50rpx;
	margin-bottom: 8rpx;
}

.category-name {
	font-size: 24rpx;
	color: #4a4a4a;
}

.category-nav-item.active .category-name {
	color: #fff;
}

/* 分类内容 */
.category-content {
	flex: 1;
	padding: 20rpx;
	overflow-y: auto;
}

/* 短剧列表 */
.drama-list {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 24rpx;
	}
	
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