<template>
	<view class="category-container">
		<view class="category-list">
			<view v-for="category in categories" :key="category.id" class="category-item" @click="selectCategory(category)">
				<view class="category-icon">{{ category.icon }}</view>
				<text class="category-name">{{ category.name }}</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				categories: [
					{ id: "1", name: "都市", icon: "🏙️" },
					{ id: "2", name: "古装", icon: "👑" },
					{ id: "3", name: "悬疑", icon: "🔍" },
					{ id: "4", name: "科幻", icon: "🚀" },
					{ id: "5", name: "喜剧", icon: "😂" },
					{ id: "6", name: "动作", icon: "💥" },
					{ id: "7", name: "爱情", icon: "❤️" },
					{ id: "8", name: "奇幻", icon: "🧙" }
				]
			}
		},
		onLoad() {
			this.loadCategories();
		},
		methods: {
			loadCategories() {
				// 调用后端接口获取分类列表
				uni.request({
					url: 'http://localhost:8081/api/v1/category/list',
					method: 'GET',
					success: (res) => {
						console.log('分类列表请求成功:', res);
						// 后端只返回成功标志，使用本地模拟数据
					},
					fail: (err) => {
						console.log('分类列表请求失败:', err);
					}
				});
			},
			selectCategory(category) {
				// 跳转到分类详情页
				uni.switchTab({
					url: `/pages/index/index?categoryId=${category.id}&categoryName=${category.name}`
				});
			}
		}
	}
</script>

<style>
	.category-container {
		padding: 20rpx;
	}
	
	.category-list {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 30rpx;
	}
	
	.category-item {
		display: flex;
		flex-direction: column;
		align-items: center;
		padding: 20rpx;
		background-color: #f5f5f5;
		border-radius: 10rpx;
	}
	
	.category-icon {
		font-size: 60rpx;
		margin-bottom: 10rpx;
	}
	
	.category-name {
		font-size: 24rpx;
		color: #333;
	}
</style>