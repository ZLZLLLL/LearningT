// API配置文件
export const API_CONFIG = {
  // 后端服务地址
  BASE_URL: 'http://localhost:5000',
  
  // API端点
  ENDPOINTS: {
    LOGIN: '/api/user/login',
    REGISTER: '/api/user/register',
    LOGOUT: '/api/user/logout',
    USER_INFO: '/api/user/info'
  }
}

// 获取完整的API URL
export const getApiUrl = (endpoint) => {
  return `${API_CONFIG.BASE_URL}${endpoint}`
} 