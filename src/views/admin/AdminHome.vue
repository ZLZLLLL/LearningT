<template>
  <div class="admin-layout">
    <header class="admin-header">
      <div class="admin-logo">课程管理后台</div>
      <nav class="admin-nav">
        <span class="nav-item active" @click="refreshCourses">课程管理</span>
      </nav>
    </header>
    <main class="admin-main">
      <AdminCourses ref="coursesRef" />
    </main>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import AdminCourses from './AdminCourses.vue'

const coursesRef = ref(null)
const refreshCourses = () => {
  if (coursesRef.value && coursesRef.value.fetchCourses) {
    coursesRef.value.fetchCourses()
  }
}
</script>

<style scoped>
.admin-layout {
  min-height: 100vh;
  background: #f4f5f7;
  display: flex;
  flex-direction: column;
}
.admin-header {
  width: 100vw;
  height: 64px;
  background: #fff;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.08);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 48px;
}
.admin-logo {
  font-size: 22px;
  font-weight: bold;
  color: #667eea;
  letter-spacing: 2px;
}
.admin-nav {
  display: flex;
  gap: 32px;
}
.nav-item {
  font-size: 18px;
  color: #888;
  padding: 6px 18px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}
.nav-item.active {
  background: #667eea;
  color: #fff;
  font-weight: bold;
}
.admin-main {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 48px 0 0 0;
}
</style> 