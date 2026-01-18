<template>
	<view class="search-container">
		<view class="search-bar">
			<view class="search-input">
				<text class="search-icon">🔍</text>
				<input type="text" v-model="keyword" placeholder="搜索短剧名称" class="input" />
			</view>
			<button class="search-btn" @click="search">搜索</button>
		</view>
		<view v-if="searchResults.length > 0" class="search-results">
			<view v-for="drama in searchResults" :key="drama.id" class="drama-item" @click="goToDetail(drama.id)">
				<image src="@/static/logo.png" class="drama-cover" mode="aspectFill"></image>
				<view class="drama-info">
					<text class="drama-title">{{ drama.title }}</text>
					<text class="drama-desc">{{ drama.description }}</text>
					<text class="drama-meta">{{ drama.category }} | {{ drama.totalEpisodes }}集</text>
				</view>
			</view>
		</view>
		<view v-else-if="keyword" class="no-results">
			<text>未找到相关短剧</text>
		</view>
		<view v-else class="hot-search">
			<text class="hot-title">热门搜索</text>
			<view class="hot-tags">
				<text v-for="(tag, index) in hotTags" :key="index" class="hot-tag" @click="searchByTag(tag)">{{ tag }}</text>
			</view>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				keyword: '',
				searchResults: [],
				hotTags: ['都市爱情', '古装玄幻', '悬疑推理', '科幻未来', '喜剧搞笑']
			}
		},
		methods: {
			search() {
				if (!this.keyword.trim()) return;
				
				// 调用后端搜索接口
				uni.request({
					url: `http://localhost:8081/api/v1/drama/search?keyword=${encodeURIComponent(this.keyword)}`,
					method: 'GET',
					success: (res) => {
						console.log('搜索请求成功:', res);
						// 后端只返回成功标志，使用本地模拟数据
						this.searchResults = this.getMockSearchResults();
					},
					fail: (err) => {
						console.log('搜索请求失败:', err);
						// 使用本地模拟数据
						this.searchResults = this.getMockSearchResults();
					}
				});
			},
			searchByTag(tag) {
				this.keyword = tag;
				this.search();
			},
			goToDetail(dramaId) {
				uni.navigateTo({
					url: `/pages/detail/detail?id=${dramaId}`
				});
			},
			getMockSearchResults() {
				return [
					{
						id: "1",
						title: "都市爱情故事",
						cover: "https://via.placeholder.com/300x400?prompt=urban%20romance%20drama%20cover&image_size=portrait_4_3",
						description: "讲述都市男女的爱情故事，充满浪漫与温馨",
						category: "都市",
						totalEpisodes: 20
					},
					{
						id: "2",
						title: "现代都市情感剧",
						cover: "https://via.placeholder.com/300x400?prompt=modern%20city%20drama%20cover&image_size=portrait_4_3",
						description: "都市职场人的情感纠葛与成长",
						category: "都市",
						totalEpisodes: 18
					}
				];
			}
		}
	}
</script>

<style>
	.search-container {
		padding: 20rpx;
	}
	
	.search-bar {
		display: flex;
		align-items: center;
		margin-bottom: 30rpx;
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
	}
	
	.search-icon {
		font-size: 24rpx;
		margin-right: 10rpx;
		color: #999;
	}
	
	.input {
		flex: 1;
		height: 100%;
		font-size: 28rpx;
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
	
	.search-results {
		margin-top: 20rpx;
	}
	
	.drama-item {
		display: flex;
		padding: 20rpx;
		border-bottom: 1rpx solid #eee;
	}
	
	.drama-cover {
		width: 150rpx;
		height: 200rpx;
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
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 10rpx;
	}
	
	.drama-desc {
		font-size: 24rpx;
		color: #666;
		margin-bottom: 10rpx;
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
	
	.drama-meta {
		font-size: 20rpx;
		color: #999;
	}
	
	.no-results {
		text-align: center;
		padding: 100rpx 0;
		color: #999;
		font-size: 28rpx;
	}
	
	.hot-search {
		margin-top: 30rpx;
	}
	
	.hot-title {
		font-size: 32rpx;
		font-weight: bold;
		margin-bottom: 20rpx;
		display: block;
	}
	
	.hot-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 15rpx;
	}
	
	.hot-tag {
		padding: 10rpx 20rpx;
		background-color: #f5f5f5;
		border-radius: 20rpx;
		font-size: 24rpx;
		color: #666;
	}
</style>