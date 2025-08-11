<template>
  <div class="login-bg">
    <div class="login-form-wrapper">
      <div class="form-card">
        <h1 class="form-title">管理员登录</h1>
        <form @submit.prevent="handleAdminLogin">
          <div class="form-group">
            <label class="form-label" for="adminUsername">用户名</label>
            <input
              id="adminUsername"
              v-model="form.username"
              type="text"
              class="form-input"
              placeholder="请输入管理员用户名"
              required
            />
          </div>
          <div class="form-group">
            <label class="form-label" for="adminPassword">密码</label>
            <input
              id="adminPassword"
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
            :class="{ loading: loading }"
            :disabled="loading"
          >
            {{ loading ? '登录中...' : '登录' }}
          </button>
        </form>
        <div v-if="message" :class="messageClass">
          {{ message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import request from '../../utils/request'

const router = useRouter()
const form = reactive({
  username: '',
  password: ''
})
const loading = ref(false)
const message = ref('')
const messageClass = computed(() => {
  return message.value.includes('成功') ? 'success-message' : 'error-message'
})

const handleAdminLogin = async () => {
  if (!form.username || !form.password) {
    message.value = '请填写完整信息！'
    return
  }
  loading.value = true
  try {
    const res = await request.post('/admin/login', {
      username: form.username,
      password: form.password
    })
    if (res.code === 200) {
      message.value = '登录成功，正在跳转...'
      setTimeout(() => {
        router.push('/admin')
      }, 800)
    } else {
      message.value = res.msg || '用户名或密码错误'
    }
  } catch (e) {
    message.value = '网络错误，登录失败'
  } finally {
    loading.value = false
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