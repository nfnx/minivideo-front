<template>
  <view class="admin-container">
    <view class="admin-header">
      <text class="admin-title">管理后台</text>
      <button class="logout-btn" @click="logout">退出登录</button>
    </view>
    
    <view class="admin-menu">
      <view class="menu-item active">内容管理</view>
      <view class="menu-item">用户管理</view>
      <view class="menu-item">分类管理</view>
    </view>
    
    <view class="admin-content">
      <view class="content-header">
        <text class="content-title">短剧列表</text>
        <button class="add-btn" @click="addDrama">添加短剧</button>
      </view>
      
      <view class="drama-list">
        <view v-for="drama in dramas" :key="drama.id" class="drama-item">
          <image :src="drama.cover" class="drama-cover"></image>
          <view class="drama-info">
            <text class="drama-title">{{ drama.title }}</text>
            <text class="drama-meta">{{ drama.category }} | {{ drama.totalEpisodes }}集</text>
          </view>
          <view class="drama-actions">
            <button class="edit-btn" @click="editDrama(drama.id)">编辑</button>
            <button class="delete-btn" @click="deleteDrama(drama.id)">删除</button>
          </view>
        </view>
      </view>
    </view>
  </view>
</template>

<script>
export default {
  name: 'Admin',
  data() {
    return {
      dramas: []
    };
  },
  onLoad() {
    this.checkLogin();
    this.loadDramas();
  },
  methods: {
    checkLogin() {
      // 检查是否登录
      const userInfo = uni.getStorageSync('userInfo');
      if (!userInfo) {
        uni.navigateTo({ url: '/pages/login/login' });
      }
    },
    logout() {
      uni.removeStorageSync('userInfo');
      uni.navigateTo({ url: '/pages/login/login' });
    },
    loadDramas() {
      // 加载短剧列表
      // TODO: 调用后端API获取短剧列表
      this.dramas = [];
    },
    addDrama() {
      // 添加短剧
      uni.navigateTo({ url: '/pages/admin/edit-drama' });
    },
    editDrama(dramaId) {
      // 编辑短剧
      uni.navigateTo({ url: `/pages/admin/edit-drama?id=${dramaId}` });
    },
    deleteDrama(dramaId) {
      // 删除短剧
      uni.showModal({
        title: '确认删除',
        content: '确定要删除这部短剧吗？',
        success: (res) => {
          if (res.confirm) {
            // TODO: 调用后端API删除短剧
            console.log('删除短剧:', dramaId);
          }
        }
      });
    }
  }
};
</script>

<style scoped>
.admin-container {
  min-height: 100vh;
  background-color: #f5f5f5;
  padding: 20rpx;
}

.admin-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: white;
  padding: 20rpx;
  border-radius: 10rpx;
  margin-bottom: 20rpx;
}

.admin-title {
  font-size: 32rpx;
  font-weight: bold;
}

.logout-btn {
  background-color: #ff6b6b;
  color: white;
  border-radius: 20rpx;
  padding: 0 30rpx;
  height: 50rpx;
  line-height: 50rpx;
  font-size: 24rpx;
}

.admin-menu {
  display: flex;
  background-color: white;
  border-radius: 10rpx;
  margin-bottom: 20rpx;
  overflow: hidden;
}

.menu-item {
  flex: 1;
  padding: 20rpx;
  text-align: center;
  font-size: 28rpx;
  color: #666;
  cursor: pointer;
}

.menu-item.active {
  color: #007AFF;
  border-bottom: 3rpx solid #007AFF;
}

.admin-content {
  background-color: white;
  border-radius: 10rpx;
  padding: 20rpx;
}

.content-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20rpx;
}

.content-title {
  font-size: 28rpx;
  font-weight: bold;
}

.add-btn {
  background-color: #007AFF;
  color: white;
  border-radius: 20rpx;
  padding: 0 30rpx;
  height: 50rpx;
  line-height: 50rpx;
  font-size: 24rpx;
}

.drama-list {
  display: flex;
  flex-direction: column;
  gap: 20rpx;
}

.drama-item {
  display: flex;
  align-items: center;
  padding: 20rpx;
  border: 1rpx solid #eee;
  border-radius: 10rpx;
}

.drama-cover {
  width: 120rpx;
  height: 160rpx;
  border-radius: 10rpx;
  margin-right: 20rpx;
}

.drama-info {
  flex: 1;
}

.drama-title {
  font-size: 28rpx;
  font-weight: bold;
  margin-bottom: 10rpx;
}

.drama-meta {
  font-size: 24rpx;
  color: #999;
}

.drama-actions {
  display: flex;
  flex-direction: column;
  gap: 10rpx;
}

.edit-btn {
  background-color: #007AFF;
  color: white;
  border-radius: 20rpx;
  padding: 0 20rpx;
  height: 40rpx;
  line-height: 40rpx;
  font-size: 20rpx;
}

.delete-btn {
  background-color: #ff6b6b;
  color: white;
  border-radius: 20rpx;
  padding: 0 20rpx;
  height: 40rpx;
  line-height: 40rpx;
  font-size: 20rpx;
}
</style>