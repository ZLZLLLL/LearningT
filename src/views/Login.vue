<template>
  <div class="login-bg">
    <div class="login-form-wrapper">
      <div class="form-card">
        <h1 class="form-title">登录</h1>
        <div class="login-switch">
          <span :class="{active: !isAdmin}" @click="isAdmin = false">学生登录</span>
          <span :class="{active: isAdmin}" @click="isAdmin = true">管理员登录</span>
        </div>
        <form v-if="!isAdmin" @submit.prevent="handleLogin">
          <div class="form-group">
            <label class="form-label" for="studentId">学号</label>
            <input
              id="studentId"
              v-model="form.studentId"
              type="text"
              class="form-input"
              placeholder="请输入学号"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label" for="password">密码</label>
            <input
              id="password"
              v-model="form.password"
              type="password"
              class="form-input"
              placeholder="请输入密码"
              required
            />
          </div>
          <button 
            type="submit" 
            class="form-button"
            :class="{ loading: authStore.loading }"
            :disabled="authStore.loading"
          >
            {{ authStore.loading ? '登录中...' : '登录' }}
          </button>
        </form>
        <form v-else @submit.prevent="handleAdminLogin">
          <div class="form-group">
            <label class="form-label" for="adminId">管理员账号</label>
            <input
              id="adminId"
              v-model="adminForm.adminId"
              type="text"
              class="form-input"
              placeholder="请输入管理员账号"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label" for="adminPassword">密码</label>
            <input
              id="adminPassword"
              v-model="adminForm.password"
              type="password"
              class="form-input"
              placeholder="请输入密码"
              required
            />
          </div>
          <button 
            type="submit" 
            class="form-button"
            :class="{ loading: adminLoading }"
            :disabled="adminLoading"
          >
            {{ adminLoading ? '登录中...' : '登录' }}
          </button>
        </form>
        <div v-if="message" :class="messageClass">
          {{ message }}
        </div>
        <div class="form-switch" v-if="!isAdmin">
          还没有账号？
          <router-link to="/register">立即注册</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/auth'
import request from '../utils/request'

const router = useRouter()
const authStore = useAuthStore()

const isAdmin = ref(false)
const form = reactive({
  studentId: '',
  password: ''
})
const adminForm = reactive({
  adminId: '',
  password: ''
})
const adminLoading = ref(false)
const message = ref('')
const messageClass = computed(() => {
  return message.value.includes('成功') ? 'success-message' : 'error-message'
})

const handleLogin = async () => {
  if (!form.studentId || !form.password) {
    message.value = '请填写完整信息！'
    return
  }
  const result = await authStore.login(form.studentId, form.password)
  message.value = result.message
  if (result.success) {
    router.push('/home')
  }
}

const handleAdminLogin = async () => {
  if (!adminForm.adminId || !adminForm.password) {
    message.value = '请填写完整信息！'
    return
  }
  adminLoading.value = true
  try {
    const res = await request.post('/admin/login', {
      adminId: adminForm.adminId,
      password: adminForm.password
    })
    if (res.code === 200) {
      message.value = '管理员登录成功，正在跳转...'
      setTimeout(() => {
        router.push('/admin')
      }, 1000)
    } else {
      message.value = res.msg || '管理员登录失败'
    }
  } catch (e) {
    message.value = '网络错误，管理员登录失败'
  } finally {
    adminLoading.value = false
  }
}
</script>

<style scoped>
.login-bg {
  min-height: 100vh;
  min-width: 100vw;
  background: url('/src/image/3.jpg') center center/cover no-repeat;
  display: flex;
  align-items: center;
  justify-content: center;
}
.login-form-wrapper {
  width: 100vw;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}
.form-card {
  width: 420px;
  max-width: 92vw;
  background: rgba(255,255,255,0.68);
  border-radius: 22px;
  padding: 32px 38px 28px 38px;
  box-shadow: none;
  display: flex;
  flex-direction: column;
  align-items: center;
}
.form-title {
  text-align: center;
  margin-bottom: 36px;
  color: #222;
  font-size: 32px;
  font-weight: 800;
  letter-spacing: 2px;
}
.login-switch {
  display: flex;
  justify-content: center;
  gap: 32px;
  margin-bottom: 28px;
}
.login-switch span {
  cursor: pointer;
  font-size: 18px;
  color: #888;
  padding: 6px 22px;
  border-radius: 10px;
  transition: background 0.2s, color 0.2s;
}
.login-switch .active {
  background: #667eea;
  color: #fff;
  font-weight: bold;
}
.form-group {
  margin-bottom: 26px;
  width: 100%;
}
.form-label {
  display: block;
  margin-bottom: 10px;
  color: #555;
  font-weight: 500;
  font-size: 16px;
}
.form-input {
  width: 100%;
  min-width: 180px;
  max-width: 380px;
  padding: 16px 20px;
  border: 2px solid #e1e5e9;
  border-radius: 10px;
  font-size: 20px;
  transition: all 0.3s ease;
  background: #f8f9fa;
}
.form-input:focus {
  outline: none;
  border-color: #667eea;
  background: white;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.10);
}
.form-button {
  width: 100%;
  min-width: 180px;
  max-width: 380px;
  padding: 16px;
  background: linear-gradient(90deg, #667eea 0%, #5ec6fa 100%);
  color: white;
  border: none;
  border-radius: 12px;
  font-size: 18px;
  font-weight: 700;
  cursor: pointer;
  transition: all 0.3s ease;
  margin-top: 10px;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.10);
}
.form-button:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(102, 126, 234, 0.18);
}
.form-switch {
  text-align: center;
  margin-top: 24px;
  color: #666;
  font-size: 15px;
}
.form-switch a {
  color: #667eea;
  text-decoration: none;
  font-weight: 600;
  margin-left: 5px;
}
.form-switch a:hover {
  text-decoration: underline;
}
.demo-info {
  display: none !important;
}
.error-message {
  color: #e74c3c;
  font-size: 15px;
  margin-top: 8px;
  text-align: center;
}
.success-message {
  color: #27ae60;
  font-size: 15px;
  margin-top: 8px;
  text-align: center;
}
.loading {
  opacity: 0.7;
  pointer-events: none;
}
</style> 