<script>
	export default {
		onLaunch: function() {
			console.log('App Launch')
		},
		onShow: function() {
			console.log('App Show')
		},
		onHide: function() {
			console.log('App Hide')
		}
	}
</script>

<style>
	/*每个页面公共css */
	
	/* 全局动画效果 */
	@keyframes fadeIn {
		from {
			opacity: 0;
			transform: translateY(20rpx);
		}
		to {
			opacity: 1;
			transform: translateY(0);
		}
	}
	
	@keyframes slideInLeft {
		from {
			opacity: 0;
			transform: translateX(-30rpx);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}
	
	@keyframes slideInRight {
		from {
			opacity: 0;
			transform: translateX(30rpx);
		}
		to {
			opacity: 1;
			transform: translateX(0);
		}
	}
	
	@keyframes pulse {
		0% {
			transform: scale(1);
		}
		50% {
			transform: scale(1.05);
		}
		100% {
			transform: scale(1);
		}
	}
	
	/* 全局过渡效果 */
	.page-enter-active,
	.page-leave-active {
		transition: all 0.3s ease;
	}
	
	.page-enter-from {
		opacity: 0;
		transform: translateY(20rpx);
	}
	
	.page-leave-to {
		opacity: 0;
		transform: translateY(-20rpx);
	}
	
	/* 全局样式重置 */
	* {
		box-sizing: border-box;
		margin: 0;
		padding: 0;
	}
	
	body {
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
		font-size: 28rpx;
		line-height: 1.5;
		color: #4a4a4a;
		background-color: #ffffff;
	}
	
	/* 全局链接样式 */
	a {
		color: #8a9fd1;
		text-decoration: none;
		transition: color 0.3s ease;
	}
	
	a:hover {
		color: #6b7fb8;
	}
	
	/* 全局按钮样式 */
	button {
		font-family: inherit;
		font-size: inherit;
		line-height: inherit;
		border: none;
		outline: none;
		cursor: pointer;
		transition: all 0.3s ease;
	}
	
	/* 全局输入框样式 */
	input {
		font-family: inherit;
		font-size: inherit;
		line-height: inherit;
		border: none;
		outline: none;
		background: transparent;
	}
	
	/* 全局滚动条样式 */
	::-webkit-scrollbar {
		width: 6rpx;
		height: 6rpx;
	}

	::-webkit-scrollbar-track {
		background: #f1f1f1;
		border-radius: 3rpx;
	}

	::-webkit-scrollbar-thumb {
		background: #c1c1c1;
		border-radius: 3rpx;
	}

	::-webkit-scrollbar-thumb:hover {
		background: #a8a8a8;
	}

	/* TabBar样式覆盖 */
	.uni-tab-bar .uni-tab-item-text {
		font-size: 36rpx !important;
		color: #999999 !important;
		font-weight: normal !important;
	}

	/* TabBar选中状态样式 */
	.uni-tab-bar .uni-tab-item.uni-tab-item-active .uni-tab-item-text {
		font-size: 40rpx !important;
		color: #000000 !important;
		font-weight: bold !important;
	}

	/* 微信小程序TabBar样式覆盖 */
	.tabbar .tabbar-item .tabbar-icon-text {
		font-size: 36rpx !important;
		color: #999999 !important;
		font-weight: normal !important;
	}

	.tabbar .tabbar-item.active .tabbar-icon-text {
		font-size: 40rpx !important;
		color: #000000 !important;
		font-weight: bold !important;
	}

	/* 支付宝小程序TabBar样式覆盖 */
	.tab-bar .tab-item .tab-item-label {
		font-size: 36rpx !important;
		color: #999999 !important;
		font-weight: normal !important;
	}

	.tab-bar .tab-item.active .tab-item-label {
		font-size: 40rpx !important;
		color: #000000 !important;
		font-weight: bold !important;
	}
</style>
