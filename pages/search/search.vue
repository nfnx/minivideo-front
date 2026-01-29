<template>
	<view class="search-container">
		<!-- 自定义底部栏 -->
		<tab-bar :current-index="3" />
		
		<!-- 搜索栏 -->
		<view class="search-bar">
			<view class="search-input">
				<text class="search-icon">🔍</text>
				<input 
					type="text" 
					v-model="keyword" 
					placeholder="搜索短剧名称" 
					class="input" 
					@confirm="search"
				/>
				<text v-if="keyword" class="clear-btn" @click="clearKeyword">×</text>
			</view>
			<button class="search-btn" @click="search">搜索</button>
		</view>
		
		<!-- 搜索历史 -->
		<view v-if="searchHistory.length > 0 && !isSearching" class="search-history">
			<view class="history-header">
				<text class="history-title">搜索历史</text>
				<text class="clear-history" @click="clearSearchHistory">清空</text>
			</view>
			<view class="history-tags">
				<text 
					v-for="(history, index) in searchHistory" 
					:key="index" 
					class="history-tag"
					@click="searchByHistory(history)"
				>
					{{ history }}
					<text class="delete-tag" @click.stop="deleteHistory(index)">×</text>
				</text>
			</view>
		</view>
		
		<!-- 搜索结果 -->
		<view v-if="isSearching && searchResults.length > 0" class="search-results">
			<view class="results-header">
				<text class="results-count">找到 {{ searchResults.length }} 个相关结果</text>
			</view>
			<drama-card 
								v-for="drama in searchResults" 
								:key="drama.id" 
								:drama="drama" 
								@click="goToDetail(drama.id, drama.cover)"
							></drama-card>
			
			<!-- 加载更多 -->
			<view v-if="hasMoreResults" class="load-more">
				<view class="load-more-btn" @click="loadMore">
					<text v-if="loading">加载中...</text>
					<text v-else>加载更多</text>
				</view>
			</view>
			
			<view v-else-if="searchResults.length > 0" class="no-more">
				<text>已加载全部内容</text>
			</view>
		</view>
		
		<!-- 无结果 -->
		<view v-else-if="isSearching && keyword" class="no-results">
			<empty-state 
				icon="🔍"
				text="未找到相关短剧"
			></empty-state>
		</view>
		
		<!-- 热门搜索 -->
		<view v-else-if="hotTags.length > 0 && !isSearching" class="hot-search">
			<text class="hot-title">热门搜索</text>
			<view class="hot-tags">
				<text v-for="(tag, index) in hotTags" :key="index" class="hot-tag" @click="searchByTag(tag)">{{ tag }}</text>
			</view>
		</view>
	</view>
</template>

<script>
	import { mapState, mapGetters, mapActions } from 'vuex';
	import tabBar from '../../components/tab-bar/tab-bar.vue';
import DramaCard from '../../components/DramaCard.vue';
import Loading from '../../components/Loading.vue';
import EmptyState from '../../components/EmptyState.vue';

export default {
	name: 'Search',
	components: {
		DramaCard,
		Loading,
		EmptyState,
		tabBar
	},
	data() {
		return {
			keyword: '',
			hotTags: ['都市爱情', '古装玄幻', '悬疑推理', '科幻未来', '喜剧搞笑'],
			searchHistory: [],
			isSearching: false // 控制是否显示搜索结果的状态变量
		}
	},
	computed: {
		...mapState('drama', ['loading', 'error']),
		...mapGetters('drama', ['getSearchResults', 'hasMoreResults', 'getPagination']),
		
		// 别名，方便在模板中使用
		searchResults() {
			return this.getSearchResults;
		},
		pagination() {
			return this.getPagination;
		}
	},
	onLoad() {
		// 加载搜索历史
		this.loadSearchHistory();
	},
	methods: {
		...mapActions('drama', ['searchDramas']),
		
		// 搜索
		async search() {
			if (!this.keyword.trim()) {
				// 清空搜索结果
				this.$store.commit('drama/SET_SEARCH_RESULTS', []);
				// 显示提示
				uni.showToast({
					title: '请输入想要搜索的短剧',
					icon: 'none',
					duration: 2000
				});
				return;
			}
			
			// 设置搜索状态为true
			this.isSearching = true;
			
			// 添加到搜索历史
			this.addToSearchHistory(this.keyword.trim());
			
			// 执行搜索
			await this.searchDramas({
				keyword: this.keyword.trim(),
				page: 1,
				pageSize: 10
			});
		},
		
		// 加载更多
		async loadMore() {
			if (!this.keyword.trim() || this.loading || !this.hasMoreResults) return;
			
			// 执行加载更多
			await this.searchDramas({
				keyword: this.keyword.trim(),
				page: this.pagination.currentPage + 1,
				pageSize: this.pagination.pageSize
			});
		},
		
		// 通过标签搜索
		searchByTag(tag) {
			this.keyword = tag;
			this.search();
		},
		
		// 通过历史记录搜索
		searchByHistory(history) {
			this.keyword = history;
			this.search();
		},
		
		// 清空关键词
		clearKeyword() {
			this.keyword = '';
			this.isSearching = false;
			// 清空搜索结果
			this.$store.commit('drama/SET_SEARCH_RESULTS', []);
		},
		
		// 跳转到详情页
    goToDetail(dramaId, cover) {
      uni.navigateTo({
        url: `/pages/detail/detail?id=${dramaId}&cover=${encodeURIComponent(cover)}`
      });
    },
		
		// 加载搜索历史
		loadSearchHistory() {
			try {
				const history = uni.getStorageSync('searchHistory');
				if (history) {
					this.searchHistory = JSON.parse(history);
				}
			} catch (error) {
				console.error('加载搜索历史失败:', error);
				this.searchHistory = [];
			}
		},
		
		// 添加到搜索历史
		addToSearchHistory(keyword) {
			// 移除重复项
			const index = this.searchHistory.indexOf(keyword);
			if (index > -1) {
				this.searchHistory.splice(index, 1);
			}
			
			// 添加到开头
			this.searchHistory.unshift(keyword);
			
			// 限制最多保存10条
			if (this.searchHistory.length > 10) {
				this.searchHistory.pop();
			}
			
			// 保存到本地存储
			this.saveSearchHistory();
		},
		
		// 删除单条搜索历史
		deleteHistory(index) {
			this.searchHistory.splice(index, 1);
			this.saveSearchHistory();
		},
		
		// 清空搜索历史
		clearSearchHistory() {
			uni.showModal({
				title: '确认清空',
				content: '确定要清空所有搜索历史吗？',
				confirmText: '清空',
				cancelText: '取消',
				success: (res) => {
					if (res.confirm) {
						this.searchHistory = [];
						this.saveSearchHistory();
					}
				}
			});
		},
		
		// 保存搜索历史到本地存储
		saveSearchHistory() {
			try {
				uni.setStorageSync('searchHistory', JSON.stringify(this.searchHistory));
			} catch (error) {
				console.error('保存搜索历史失败:', error);
			}
		},
		
		// 触底加载更多
		onReachBottom() {
			this.loadMore();
		}
	}
}
</script>

<style scoped>
	.search-container {
			padding: 20rpx 20rpx 140rpx;
			background-color: #ffffff;
			min-height: 100vh;
		}
	
	.search-bar {
		display: flex;
		align-items: center;
		margin-bottom: 20rpx;
		padding: 20rpx 0;
		background-color: #fff;
		border-radius: 10rpx;
		padding: 20rpx;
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
	
	.clear-btn {
		font-size: 30rpx;
		color: #999;
		padding: 0 10rpx;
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
	
	/* 搜索历史 */
	.search-history {
		background-color: #fff;
		border-radius: 10rpx;
		padding: 20rpx;
		margin-bottom: 20rpx;
	}
	
	.history-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 20rpx;
	}
	
	.history-title {
		font-size: 32rpx;
		font-weight: bold;
	}
	
	.clear-history {
		font-size: 24rpx;
		color: #999;
	}
	
	.history-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 15rpx;
	}
	
	.history-tag {
		padding: 10rpx 20rpx;
		background-color: #f5f5f5;
		border-radius: 20rpx;
		font-size: 24rpx;
		color: #666;
		display: flex;
		align-items: center;
		gap: 8rpx;
	}
	
	.delete-tag {
		font-size: 24rpx;
		color: #999;
	}
	
	/* 搜索结果 */
	.search-results {
		background-color: #fff;
		border-radius: 10rpx;
		padding: 20rpx;
		margin-bottom: 20rpx;
	}
	
	.results-header {
		margin-bottom: 20rpx;
		padding-bottom: 15rpx;
		border-bottom: 1rpx solid #eee;
	}
	
	.results-count {
		font-size: 24rpx;
		color: #666;
	}
	
	/* 无结果 */
	.no-results {
		background-color: #fff;
		border-radius: 10rpx;
		padding: 100rpx 0;
		margin-bottom: 20rpx;
	}
	
	/* 热门搜索 */
	.hot-search {
		background-color: #fff;
		border-radius: 10rpx;
		padding: 20rpx;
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
	
	/* 加载更多 */
	.load-more {
		padding: 30rpx 0;
		text-align: center;
	}
	
	.load-more-btn {
		padding: 15rpx 30rpx;
		background-color: #f5f5f5;
		border-radius: 30rpx;
		font-size: 24rpx;
		color: #666;
		display: inline-block;
	}
	
	/* 没有更多 */
	.no-more {
		padding: 30rpx 0;
		text-align: center;
		font-size: 24rpx;
		color: #999;
	}
</style>