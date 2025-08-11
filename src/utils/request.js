import axios from 'axios'
import { ElMessage } from 'element-plus'

const service = axios.create({
  baseURL: '/api', // 统一代理前缀
  timeout: 10000,
  withCredentials: true // 自动携带cookie
})

// 请求拦截器
service.interceptors.request.use(
  config => {
    // 可在此添加token等
    return config
  },
  error => {
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  response => {
    return response.data
  },
  error => {
    if (error.response) {
      if (error.response.status === 401) {
        ElMessage.error('未登录或登录已过期，请重新登录')
      } else {
        ElMessage.error(error.response.data?.msg || '请求出错')
      }
    } else {
      ElMessage.error('网络错误，请检查后端服务')
    }
    return Promise.reject(error)
  }
)

export default service 