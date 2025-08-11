<template>
  <div class="home-layout">
    <AppSidebar
      :user-name="userName"
      :active-tab="currentTab"
      :nav-items="navItems"
      @tab-change="goTab"
      @title-click="goHome"
    />
    <main class="main-content">
      <div v-if="$route.name === 'HomeWelcome'" class="welcome-content">
        <div class="hero-section align-with-grid">
          <div class="hero-text">
            <h1 class="hero-title">在线课程学习系统</h1>
            <div class="hero-desc">精选优质课程 · 名师在线授课 · 随时随地学习</div>
            <div class="hero-sub">涵盖编程、设计、商业、语言等多个领域，助你提升技能，实现职业发展</div>
            <el-button type="primary" size="large" class="hero-btn">立即选课</el-button>
          </div>
          <div class="hero-img">
            <img src="/src/image/1.jpg" alt="示意图" />
          </div>
        </div>
        <div class="carousel-wrapper align-with-grid">
          <el-carousel height="420px" :interval="3500" arrow="never" indicator-position="outside">
            <el-carousel-item v-for="img in images" :key="img">
              <img :src="img" class="carousel-img" />
            </el-carousel-item>
          </el-carousel>
        </div>
        <HomeGridSection class="align-with-grid" style="margin-top: 32px;" />
      </div>
      <router-view v-else :user-info="userInfo" />
    </main>
    <footer class="project-footer">
      <div class="footer-main">
        <div class="footer-cols">
          <div class="footer-col">
            <div class="footer-title">系统介绍</div>
            <div class="footer-link">学生选课系统</div>
            <div class="footer-link">高效 · 智能 · 美观</div>
            <div class="footer-link">前后端分离设计</div>
          </div>
          <div class="footer-col">
            <div class="footer-title">技术栈</div>
            <div class="footer-link">前端：Vue3 + Vite</div>
            <div class="footer-link">UI：Element Plus</div>
            <div class="footer-link">后端：Koa</div>
            <div class="footer-link">数据库：MySQL</div>
          </div>
          <div class="footer-col">
            <div class="footer-title">开发团队</div>
            <div class="footer-link">指导老师：王老师、胡老师</div>
            <div class="footer-link">开发成员：张乐、刘宇恒、赵淑林、卢颖</div>
            <div class="footer-link">项目时间：2025年6月</div>
          </div>
          <div class="footer-col">
            <div class="footer-title">联系我们</div>
            <div class="footer-link">邮箱：3030875439@qq.com</div>
            <div class="footer-link">电话：400-123-4567</div>
            <div class="footer-link">学校：成都东软学院</div>
          </div>
        </div>
        <div class="footer-extra">
          <span>本系统仅用于课程学习与演示</span>
        </div>
        <div class="footer-copyright">
          <span>Copyright © 2025 在线课程学习系统. 保留所有权利。</span>
          <span class="footer-links">
            <a href="#">隐私政策</a> | <a href="#">使用条款</a> | <a href="#">联系我们</a>
          </span>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup>
import { ref, onMounted, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import AppSidebar from '../components/AppSidebar.vue'
import HomeGridSection from '../components/HomeGridSection.vue'

const userName = ref('')
const userInfo = ref({})
const router = useRouter()
const route = useRoute()

const navItems = [
  { key: 'purchased', label: '已购课程' },
  { key: 'shop', label: '在售课程' },
  { key: 'cart', label: '购物车' },
  { key: 'my', label: '我的' },
  { key: 'orders', label: '订单' }
]

const currentTab = ref('welcome')

const tabNameMap = {
  HomeWelcome: 'welcome',
  PurchasedCourses: 'purchased',
  ShopCourses: 'shop',
  Cart: 'cart',
  My: 'my',
  Orders: 'orders'
}

watch(
  () => route.name,
  (name) => {
    currentTab.value = tabNameMap[name] || 'welcome'
  },
  { immediate: true }
)

const goTab = (tab) => {
  const nameMap = {
    welcome: 'HomeWelcome',
    purchased: 'PurchasedCourses',
    shop: 'ShopCourses',
    cart: 'Cart',
    my: 'My',
    orders: 'Orders'
  }
  router.push({ name: nameMap[tab] })
}

const goHome = () => {
  router.push({ name: 'HomeWelcome' })
}

const images = [
  '/src/image/1.jpg',
  '/src/image/2.jpg',
  '/src/image/3.jpg',
  '/src/image/4.jpg'
]

onMounted(async () => {
  try {
    const res = await fetch('/api/user/current', { credentials: 'include' })
    if (res.status === 401) {
      userInfo.value = {}
      userName.value = '同学'
      return
    }
    const result = await res.json()
    if (result && result.success && result.data) {
      userInfo.value = result.data
      userName.value = result.data.name
    } else {
      userInfo.value = {}
      userName.value = '同学'
    }
  } catch (e) {
    userInfo.value = {}
    userName.value = '同学'
  }
})
</script>

<style scoped>
.home-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100vw;
  background: #f8f9fa;
}
.main-content {
  flex: 1;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  background: #f8f9fa;
  margin-top: 60px;
}
.welcome-content {
  text-align: center;
  width: 100%;
  margin-top: 40px;
}
.hero-section.align-with-grid {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
  margin: 48px auto 48px auto;
}
.hero-text {
  flex: 1;
  text-align: left;
}
.hero-title {
  font-size: 38px;
  color: #333;
  margin-bottom: 18px;
  margin-top: 32px;
}
.hero-desc {
  color: #666;
  font-size: 20px;
  margin: 8px 0;
}
.hero-sub {
  color: #666;
  font-size: 16px;
  margin: 8px 0;
}
.hero-img {
  width: 320px;
  min-width: 220px;
  max-width: 320px;
}
.hero-img img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 24px rgba(102, 126, 234, 0.10);
}
.carousel-wrapper.align-with-grid {
  margin-top: 0;
}
.carousel-img {
  width: 100%;
  height: 320px;
  object-fit: cover;
  border-radius: 12px;
  box-shadow: 0 4px 24px rgba(102, 126, 234, 0.10);
}
:deep(.el-carousel__indicators--horizontal) {
  bottom: 4px !important;
}
.project-footer {
  width: 100vw;
  background: #fff;
  border-top: 1px solid #ececec;
  margin-top: 40px;
  padding: 0;
}
.footer-main {
  max-width: 1600px;
  min-width: 900px;
  margin: 0 auto;
  padding: 32px 32px 18px 32px;
}
.footer-cols {
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  gap: 48px;
  margin-bottom: 18px;
}
.footer-col {
  flex: 1;
  min-width: 180px;
}
.footer-title {
  font-weight: bold;
  font-size: 18px;
  margin-bottom: 10px;
  color: #333;
}
.footer-link {
  color: #666;
  font-size: 15px;
  margin-bottom: 6px;
}
.footer-extra {
  color: #888;
  font-size: 14px;
  margin-bottom: 8px;
  text-align: center;
}
.footer-copyright {
  color: #aaa;
  font-size: 14px;
  text-align: center;
  margin-bottom: 0;
}
.footer-links a {
  color: #888;
  margin: 0 6px;
  text-decoration: none;
}
.section-feature {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 60px;
  margin: 48px auto 32px auto;
  max-width: 900px;
}
.feature-left {
  flex: 1;
  text-align: left;
}
.feature-title {
  font-size: 38px;
  color: #333;
  margin-bottom: 18px;
  margin-top: 32px;
}
.feature-desc {
  color: #666;
  font-size: 20px;
  margin: 8px 0;
}
.feature-btn {
  margin-top: 20px;
}
.feature-right {
  flex: 1;
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
}
.feature-img {
  width: 320px;
  height: 180px;
  object-fit: cover;
  border-radius: 14px;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.10);
}
.align-with-grid {
  width: 90vw;
  max-width: 1400px;
  min-width: 600px;
  margin: 0 auto;
}
</style> 