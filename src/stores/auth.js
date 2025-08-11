import { defineStore } from 'pinia'
import { ref } from 'vue'
import { getApiUrl, API_CONFIG } from '../config/api'

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const isAuthenticated = ref(false)
  const loading = ref(false)

  const login = async (studentId, password) => {
    loading.value = true
    try {
      const response = await fetch(getApiUrl(API_CONFIG.ENDPOINTS.LOGIN), {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        credentials: 'include', // ✅ 关键：允许跨域携带 Cookie（配合后端 credentials:true）
        body: JSON.stringify({
          studentId,
          password
        })
      })
  
      const result = await response.json()
  
      if (result.code === 200) {
        user.value = result.data
        isAuthenticated.value = true
        localStorage.setItem('isAuthenticated', 'true')
        localStorage.setItem('user', JSON.stringify(result.data))
  
        return { success: true, message: result.msg || '登录成功！' }
      } else {
        return { success: false, message: result.msg || '登录失败！' }
      }
    } catch (error) {
      
      console.error('登录请求失败:', error)
      return { success: false, message: '网络错误，请检查后端服务是否启动！' }
    } finally {
      loading.value = false
    }
  }
  

  const register = async (username, email, password) => {
    loading.value = true
    
    try {
      // 这里可以添加注册API调用
      // 暂时保持原有的模拟逻辑
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      return { success: true, message: '注册功能暂未实现，请联系管理员！' }
    } catch (error) {
      return { success: false, message: '注册失败，请重试！' }
    } finally {
      loading.value = false
    }
  }

  const logout = () => {
    user.value = null
    isAuthenticated.value = false
    localStorage.removeItem('isAuthenticated')
    localStorage.removeItem('user')
  }

  const checkAuth = () => {
    const storedAuth = localStorage.getItem('isAuthenticated')
    const storedUser = localStorage.getItem('user')
    
    if (storedAuth === 'true' && storedUser) {
      isAuthenticated.value = true
      user.value = JSON.parse(storedUser)
    }
  }

  return {
    user,
    isAuthenticated,
    loading,
    login,
    register,
    logout,
    checkAuth
  }
}) 