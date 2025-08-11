<template>
  <div class="container">
    <div class="form-card">
      <h1 class="form-title">注册</h1>
      
      <form @submit.prevent="handleRegister">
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
          <label class="form-label" for="name">姓名</label>
          <input
            id="name"
            v-model="form.name"
            type="text"
            class="form-input"
            placeholder="请输入姓名"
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
        <div class="form-group">
          <label class="form-label" for="confirmPassword">确认密码</label>
          <input
            id="confirmPassword"
            v-model="form.confirmPassword"
            type="password"
            class="form-input"
            placeholder="请再次输入密码"
            required
          />
        </div>
        <button 
          type="submit" 
          class="form-button"
          :class="{ loading: loading }"
          :disabled="loading"
        >
          {{ loading ? '注册中...' : '注册' }}
        </button>
      </form>
      <div v-if="message" :class="messageClass">
        {{ message }}
      </div>
      <div class="form-switch">
        已有账号？
        <router-link to="/login">立即登录</router-link>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue'
import { useRouter } from 'vue-router'
import request from '../utils/request'

const router = useRouter()
const form = reactive({
  studentId: '',
  name: '',
  password: '',
  confirmPassword: ''
})
const loading = ref(false)
const message = ref('')
const messageClass = computed(() => {
  return message.value.includes('成功') ? 'success-message' : 'error-message'
})

const validateForm = () => {
  if (!form.studentId || !form.name || !form.password || !form.confirmPassword) {
    message.value = '请填写完整信息！'
    return false
  }
  if (form.password !== form.confirmPassword) {
    message.value = '两次输入的密码不一致！'
    return false
  }
  if (form.password.length < 6) {
    message.value = '密码长度至少6位！'
    return false
  }
  return true
}

const handleRegister = async () => {
  if (!validateForm()) return
  loading.value = true
  try {
    const res = await request.post('/user/register', {
      studentId: form.studentId,
      name: form.name,
      password: form.password
    })
    if (res.code === 200) {
      message.value = '注册成功，正在跳转登录...'
      setTimeout(() => {
        router.push('/login')
      }, 1500)
    } else {
      message.value = res.msg || '注册失败'
    }
  } catch (e) {
    message.value = '网络错误，注册失败'
  } finally {
    loading.value = false
  }
}
</script> 