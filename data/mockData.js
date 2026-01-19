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
  { id: "8", name: "奇幻", icon: "🧙" },
  { id: "9", name: "纪录片", icon: "📹" }
];

// Banner数据
export const banners = [
  {
    image: "https://picsum.photos/750/300?random=1",
    title: "都市爱情故事",
    description: "热播短剧，不容错过"
  },
  {
    image: "https://picsum.photos/750/300?random=2",
    title: "古装玄幻剧",
    description: "穿越时空的爱恋"
  },
  {
    image: "https://picsum.photos/750/300?random=3",
    title: "悬疑推理剧",
    description: "烧脑剧情，等你来解"
  }
];

// 短剧数据
export const dramas = [
  {
    id: "1",
    title: "都市爱情故事",
    cover: "https://picsum.photos/300/400?random=1",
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
    cover: "https://picsum.photos/300/400?random=2",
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
    cover: "https://picsum.photos/300/400?random=3",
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
    cover: "https://picsum.photos/300/400?random=4",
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
    cover: "https://picsum.photos/300/400?random=5",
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
    cover: "https://picsum.photos/300/400?random=6",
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
      videoUrl: `https://picsum.photos/640/360?random=${i}`,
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
  const allDramas = generateMoreDramas(50);
  return allDramas.find(drama => drama.id === dramaId);
};

// 搜索短剧
export const searchDramas = (keyword) => {
  return dramas.filter(drama => 
    drama.title.includes(keyword) || 
    drama.description.includes(keyword) || 
    drama.category.includes(keyword)
  );
};

// 分页搜索短剧
export const getPagedSearchDramas = (keyword, page = 1, pageSize = 10) => {
  const allDramas = generateMoreDramas(50);
  const filteredDramas = allDramas.filter(drama => 
    drama.title.includes(keyword) || 
    drama.description.includes(keyword) || 
    drama.category.includes(keyword)
  );
  return getPagedData(filteredDramas, page, pageSize);
};

// 推荐短剧
export const getRecommendedDramas = () => {
  return dramas.slice(0, 4);
};

// 生成更多模拟短剧数据
export const generateMoreDramas = (count = 50) => {
  const newDramas = [];
  const categories = ['都市', '古装', '悬疑', '科幻', '喜剧', '动作', '爱情', '奇幻'];
  
  for (let i = dramas.length + 1; i <= dramas.length + count; i++) {
    const category = categories[Math.floor(Math.random() * categories.length)];
    newDramas.push({
      id: i.toString(),
      title: `${category}短剧${i}`,
      cover: `https://picsum.photos/300/400?random=${i}`,
      description: `这是一部精彩的${category}短剧，讲述了扣人心弦的故事。`,
      category: category,
      totalEpisodes: Math.floor(Math.random() * 20) + 10,
      playCount: Math.floor(Math.random() * 100000) + 1000,
      rate: (Math.random() * 1.5 + 3.5).toFixed(1),
      updateTime: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString()
    });
  }
  
  return [...dramas, ...newDramas];
};

// 生成分页数据
export const getPagedData = (data, page = 1, pageSize = 10) => {
  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const items = data.slice(start, end);
  
  return {
    data: items,
    currentPage: page,
    pageSize: pageSize,
    totalItems: data.length,
    totalPages: Math.ceil(data.length / pageSize)
  };
};

// 获取分页推荐短剧
export const getPagedRecommendedDramas = (page = 1, pageSize = 10) => {
  const allDramas = generateMoreDramas(50);
  return getPagedData(allDramas, page, pageSize);
};

// 获取分页分类短剧
export const getPagedDramasByCategory = (categoryId, page = 1, pageSize = 10) => {
  const allDramas = generateMoreDramas(50);
  const categoryMap = {
    "1": "都市",
    "2": "古装",
    "3": "悬疑",
    "4": "科幻",
    "5": "喜剧",
    "6": "动作",
    "7": "爱情",
    "8": "奇幻"
  };
  const filteredDramas = allDramas.filter(drama => drama.category === categoryMap[categoryId]);
  return getPagedData(filteredDramas, page, pageSize);
};

// 本地存储操作
export const storage = {
  // 获取收藏列表
  getFavorites: () => {
    return uni.getStorageSync('favorites') || [];
  },
  
  // 获取分页收藏列表
  getPagedFavorites: (page = 1, pageSize = 10) => {
    const allFavorites = uni.getStorageSync('favorites') || [];
    const allDramas = generateMoreDramas(50);
    
    // 过滤出收藏的短剧
    const favoritedDramas = allFavorites.map(id => 
      allDramas.find(drama => drama.id === id)
    ).filter(Boolean); // 移除undefined
    
    return getPagedData(favoritedDramas, page, pageSize);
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
  
  // 获取分页观看历史
  getPagedHistory: (page = 1, pageSize = 10) => {
    const history = uni.getStorageSync('history') || [];
    return getPagedData(history, page, pageSize);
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
    if (history.length > 100) {
      history = history.slice(0, 100);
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