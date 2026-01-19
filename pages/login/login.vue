<template>
  <view class="login-container">
    <view class="login-header">
      <text class="login-title">短剧管理系统</text>
      <text class="login-subtitle">管理员登录</text>
    </view>
    
    <view class="login-form">
      <view class="form-item">
        <text class="form-label">用户名</text>
        <input type="text" v-model="username" placeholder="请输入用户名" class="form-input" />
      </view>
      
      <view class="form-item">
        <text class="form-label">密码</text>
        <input type="password" v-model="password" placeholder="请输入密码" class="form-input" />
      </view>
      
      <button class="login-btn" @click="login">登录</button>
      
      <button class="wechat-login-btn" @click="wechatLogin">
        <text class="wechat-icon">💬</text>
        <text>微信登录</text>
      </button>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Login',
  data() {
    return {
      username: '',
      password: ''
    };
  },
  onLoad() {
    // 检查是否已登录
    const userInfo = uni.getStorageSync('userInfo');
    if (userInfo) {
      uni.navigateTo({ url: '/pages/admin/admin' });
    }
  },
  methods: {
    login() {
      // 表单验证
      if (!this.username || !this.password) {
        uni.showToast({
          title: '请输入用户名和密码',
          icon: 'none'
        });
        return;
      }
      
      // TODO: 调用后端登录API
      // 模拟登录成功
      const mockUserInfo = {
        id: 'admin001',
        name: this.username,
        role: 'admin'
      };
      
      // 保存登录状态
      uni.setStorageSync('userInfo', mockUserInfo);
      
      uni.showToast({
        title: '登录成功',
        icon: 'success'
      });
      
      // 跳转到管理页面
      setTimeout(() => {
        uni.navigateTo({ url: '/pages/admin/admin' });
      }, 1500);
    },
    wechatLogin() {
      // 微信登录
      uni.login({
        provider: 'weixin',
        success: (res) => {
          console.log('微信登录成功:', res);
          
          // 获取用户信息
          uni.getUserInfo({
            provider: 'weixin',
            success: (userResult) => {
              console.log('获取用户信息成功:', userResult);
              
              // TODO: 调用后端微信登录API
              const mockUserInfo = {
                id: 'wechat001',
                name: userResult.userInfo.nickName,
                avatar: userResult.userInfo.avatarUrl,
                role: 'user'
              };
              
              // 保存登录状态
              uni.setStorageSync('userInfo', mockUserInfo);
              
              uni.showToast({
                title: '登录成功',
                icon: 'success'
              });
              
              // 跳转到首页
              setTimeout(() => {
                uni.switchTab({ url: '/pages/index/index' });
              }, 1500);
            },
            fail: (userError) => {
              console.error('获取用户信息失败:', userError);
              uni.showToast({
                title: '授权失败',
                icon: 'none'
              });
            }
          });
        },
        fail: (loginError) => {
          console.error('微信登录失败:', loginError);
          uni.showToast({
            title: '登录失败',
            icon: 'none'
          });
        }
      });
    }
  }
};
</script>

<style scoped>
.login-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 60rpx 40rpx;
  min-height: 100vh;
  background-color: #f5f5f5;
}

.login-header {
  text-align: center;
  margin-bottom: 60rpx;
}

.login-title {
  font-size: 48rpx;
  font-weight: bold;
  color: #007AFF;
  display: block;
  margin-bottom: 20rpx;
}

.login-subtitle {
  font-size: 28rpx;
  color: #666;
  display: block;
}

.login-form {
  width: 100%;
  max-width: 500rpx;
  background-color: white;
  padding: 40rpx;
  border-radius: 20rpx;
  box-shadow: 0 0 20rpx rgba(0, 0, 0, 0.1);
}

.form-item {
  margin-bottom: 40rpx;
}

.form-label {
  display: block;
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
  color: #333;
}

.form-input {
  width: 100%;
  height: 80rpx;
  border: 2rpx solid #eee;
  border-radius: 10rpx;
  padding: 0 20rpx;
  font-size: 28rpx;
  box-sizing: border-box;
}

.login-btn {
  width: 100%;
  height: 80rpx;
  background-color: #007AFF;
  color: white;
  font-size: 32rpx;
  font-weight: bold;
  border-radius: 40rpx;
  margin-bottom: 30rpx;
}

.wechat-login-btn {
  width: 100%;
  height: 80rpx;
  background-color: #07C160;
  color: white;
  font-size: 32rpx;
  font-weight: bold;
  border-radius: 40rpx;
  display: flex;
  align-items: center;
  justify-content: center;
}

.wechat-icon {
  font-size: 32rpx;
  margin-right: 10rpx;
}
</style>