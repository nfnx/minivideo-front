<template>
	<view class="content">
		<image class="logo" src="/static/logo.png"></image>
		<view class="text-area">
			<text class="title">{{title}}</text>
		</view>
		<button class="test-btn" @click="testConnection">测试前后端连接</button>
		<view v-if="responseData" class="response-area">
			<text class="response-title">后端响应:</text>
			<text class="response-content">{{responseMessage}}</text>
		</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				title: 'Hello',
				responseData: null,
				responseMessage: ''
			}
		},
		onLoad() {

		},
		methods: {
			testConnection() {
				uni.request({
					url: 'http://localhost:8081/api/test/ping',
					method: 'GET',
					success: (res) => {
						console.log('请求成功:', res);
						this.responseData = res.data;
						this.responseMessage = res.data.message + ' - ' + res.data.data;
					},
					fail: (err) => {
						console.log('请求失败:', err);
						this.responseData = { success: false };
						this.responseMessage = '连接失败，请检查后端服务是否运行';
					}
				});
			}
		}
	}
</script>

<style>
	.content {
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
	}

	.logo {
		height: 200rpx;
		width: 200rpx;
		margin-top: 200rpx;
		margin-left: auto;
		margin-right: auto;
		margin-bottom: 50rpx;
	}

	.text-area {
		display: flex;
		justify-content: center;
	}

	.title {
		font-size: 36rpx;
		color: #8f8f94;
	}
	
	.test-btn {
		margin-top: 50rpx;
		padding: 20rpx 40rpx;
		background-color: #007AFF;
		color: white;
		border-radius: 10rpx;
		font-size: 32rpx;
	}
	
	.response-area {
		margin-top: 50rpx;
		padding: 30rpx;
		background-color: #f5f5f5;
		border-radius: 10rpx;
		width: 80%;
		text-align: center;
	}
	
	.response-title {
		font-size: 28rpx;
		color: #333;
		display: block;
		margin-bottom: 10rpx;
	}
	
	.response-content {
		font-size: 24rpx;
		color: #666;
		display: block;
	}
</style>
