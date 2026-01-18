// 模拟数据管理文件

// 分类数据
export const categories = [
  { id: "1", name: "都市", icon: "🏙️" },
  { id: "2", name: "古装", icon: "👑" },
  { id: "3", name: "悬疑", icon: "🔍" },
  { id: "4", name: "科幻", icon: "🚀" },
  { id: "5", name: "喜剧", icon: "😂" },
  { id: "6", name: "动作", icon: "💥" },
  { id: "7", name: "爱情", icon: "❤️" },
  { id: "8", name: "奇幻", icon: "🧙" }
];

// Banner数据
export const banners = [
  {
    image: "https://via.placeholder.com/750x300?prompt=drama%20banner%201&image_size=landscape_16_9",
    title: "都市爱情故事",
    description: "热播短剧，不容错过"
  },
  {
    image: "https://via.placeholder.com/750x300?prompt=drama%20banner%202&image_size=landscape_16_9",
    title: "古装玄幻剧",
    description: "穿越时空的爱恋"
  },
  {
    image: "https://via.placeholder.com/750x300?prompt=drama%20banner%203&image_size=landscape_16_9",
    title: "悬疑推理剧",
    description: "烧脑剧情，等你来解"
  }
];

// 短剧数据
export const dramas = [
  {
    id: "1",
    title: "都市爱情故事",
    cover: "https://via.placeholder.com/300x400?prompt=urban%20romance%20drama%20cover&image_size=portrait_4_3",
    description: "讲述都市男女的爱情故事，充满浪漫与温馨，展现了现代年轻人的情感生活和职场挑战。",
    category: "都市",
    totalEpisodes: 20,
    playCount: 12345,
    rate: 4.8,
    updateTime: "2026-01-13"
  },
  {
    id: "2",
    title: "古装玄幻剧",
    cover: "https://via.placeholder.com/300x400?prompt=ancient%20fantasy%20drama%20cover&image_size=portrait_4_3",
    description: "穿越时空的爱恋，讲述现代女孩穿越到古代的奇幻故事，充满了浪漫与冒险。",
    category: "古装",
    totalEpisodes: 18,
    playCount: 9876,
    rate: 4.6,
    updateTime: "2026-01-12"
  },
  {
    id: "3",
    title: "悬疑推理剧",
    cover: "https://via.placeholder.com/300x400?prompt=mystery%20drama%20cover&image_size=portrait_4_3",
    description: "烧脑剧情，讲述刑警与心理学家联手破解连环杀人案的故事，充满了悬疑与惊悚。",
    category: "悬疑",
    totalEpisodes: 24,
    playCount: 8765,
    rate: 4.9,
    updateTime: "2026-01-11"
  },
  {
    id: "4",
    title: "科幻未来剧",
    cover: "https://via.placeholder.com/300x400?prompt=sci-fi%20drama%20cover&image_size=portrait_4_3",
    description: "未来世界的冒险，讲述人类与人工智能的关系，充满了科技与想象。",
    category: "科幻",
    totalEpisodes: 16,
    playCount: 7654,
    rate: 4.7,
    updateTime: "2026-01-10"
  },
  {
    id: "5",
    title: "喜剧搞笑剧",
    cover: "https://via.placeholder.com/300x400?prompt=comedy%20drama%20cover&image_size=portrait_4_3",
    description: "轻松搞笑的家庭喜剧，讲述一家人的日常生活趣事，充满了欢声笑语。",
    category: "喜剧",
    totalEpisodes: 22,
    playCount: 6543,
    rate: 4.5,
    updateTime: "2026-01-09"
  },
  {
    id: "6",
    title: "动作冒险剧",
    cover: "https://via.placeholder.com/300x400?prompt=action%20drama%20cover&image_size=portrait_4_3",
    description: "刺激的动作冒险，讲述特种兵执行任务的故事，充满了紧张与刺激。",
    category: "动作",
    totalEpisodes: 14,
    playCount: 5432,
    rate: 4.6,
    updateTime: "2026-01-08"
  }
];

// 剧集数据生成函数
export const generateEpisodes = (dramaId, totalEpisodes) => {
  const episodes = [];
  const titles = [
    "相遇", "相识", "相知", "相爱", "误会", "和解", "热恋", "考验", "分离", "重逢",
    "求婚", "婚礼", "蜜月", "生活", "挑战", "成长", "危机", "解决", "幸福", "结局"
  ];
  
  for (let i = 1; i <= totalEpisodes; i++) {
    episodes.push({
      id: i.toString(),
      dramaId: dramaId,
      episodeNumber: i,
      title: `第${i}集：${titles[i - 1] || `剧情发展${i}`}`,
      videoUrl: `https://via.placeholder.com/640x360?prompt=drama%20episode%20${i}&image_size=landscape_16_9`,
      duration: 600,
      watched: i <= 2 // 模拟前两集已观看
    });
  }
  
  return episodes;
};

// 热门搜索标签
export const hotTags = ['都市爱情', '古装玄幻', '悬疑推理', '科幻未来', '喜剧搞笑'];

// 根据分类获取短剧
export const getDramasByCategory = (categoryId) => {
  return dramas.filter(drama => {
    // 这里简化处理，实际应该根据分类ID匹配
    const categoryMap = {
      "1": "都市",
      "2": "古装",
      "3": "悬疑",
      "4": "科幻",
      "5": "喜剧",
      "6": "动作"
    };
    return drama.category === categoryMap[categoryId];
  });
};

// 根据ID获取短剧
export const getDramaById = (dramaId) => {
  return dramas.find(drama => drama.id === dramaId);
};

// 搜索短剧
export const searchDramas = (keyword) => {
  return dramas.filter(drama => 
    drama.title.includes(keyword) || 
    drama.description.includes(keyword) || 
    drama.category.includes(keyword)
  );
};

// 推荐短剧
export const getRecommendedDramas = () => {
  return dramas.slice(0, 4);
};

// 本地存储操作
export const storage = {
  // 获取收藏列表
  getFavorites: () => {
    return uni.getStorageSync('favorites') || [];
  },
  
  // 添加收藏
  addFavorite: (dramaId) => {
    const favorites = uni.getStorageSync('favorites') || [];
    if (!favorites.includes(dramaId)) {
      favorites.push(dramaId);
      uni.setStorageSync('favorites', favorites);
    }
    return favorites;
  },
  
  // 移除收藏
  removeFavorite: (dramaId) => {
    const favorites = uni.getStorageSync('favorites') || [];
    const newFavorites = favorites.filter(id => id !== dramaId);
    uni.setStorageSync('favorites', newFavorites);
    return newFavorites;
  },
  
  // 检查是否收藏
  isFavorited: (dramaId) => {
    const favorites = uni.getStorageSync('favorites') || [];
    return favorites.includes(dramaId);
  },
  
  // 获取观看历史
  getHistory: () => {
    return uni.getStorageSync('history') || [];
  },
  
  // 添加观看历史
  addHistory: (drama) => {
    let history = uni.getStorageSync('history') || [];
    // 移除已存在的记录
    history = history.filter(item => item.id !== drama.id);
    // 添加到历史记录开头
    history.unshift({
      ...drama,
      lastWatchTime: new Date().toISOString()
    });
    // 限制历史记录数量
    if (history.length > 20) {
      history = history.slice(0, 20);
    }
    uni.setStorageSync('history', history);
    return history;
  },
  
  // 清除观看历史
  clearHistory: () => {
    uni.setStorageSync('history', []);
    return [];
  }
};