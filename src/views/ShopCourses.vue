<template>
  <div class="shop-courses">
    <div class="header">
      <h2 class="title">在售课程</h2>
      <div class="search-box">
        <el-input
          v-model="searchTitle"
          placeholder="搜索课程名"
          class="search-input"
          clearable
          @keyup.enter="handleSearch"
          @clear="handleSearch"
        >
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-input
          v-model="searchTeacher"
          placeholder="搜索教师名"
          class="search-input"
          clearable
          @keyup.enter="handleSearch"
          @clear="handleSearch"
        >
          <template #prefix>
            <el-icon><User /></el-icon>
          </template>
        </el-input>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </div>
    </div>
    <div class="carousel-card-section" v-if="courses.length">
      <el-carousel :interval="0" arrow="always" type="card" height="400px" indicator-position="outside">
        <el-carousel-item v-for="course in courses.slice(0, 6)" :key="course.courseId">
          <div class="apple-card">
            <img :src="getImageUrl(course.image)" class="apple-card-img-large" alt="课程图片" />
            <div class="apple-card-title-large">{{ course.title }}</div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
    <div class="product-list">
      <div v-for="course in courses" :key="course.courseId" class="course-card">
        <img :src="getImageUrl(course.image)" class="course-img" alt="课程图片" />
        <div class="course-info">
          <div class="course-title">{{ course.title }}</div>
          <div class="course-teacher">{{ course.teacher }}</div>
          <div class="course-price">￥{{ course.price }}</div>
          <div class="course-actions">
            <el-button type="primary" size="large" class="round-btn" @click="handleBuy(course)">购买</el-button>
            <el-button type="success" size="large" class="round-btn" style="margin-left: 20px;" @click="handleAddToCart(course)">加入购物车</el-button>
          </div>
        </div>
      </div>
    </div>
    <el-pagination
      v-if="total > limit"
      background
      layout="prev, pager, next"
      :total="total"
      :page-size="limit"
      :current-page="page"
      @current-change="handlePageChange"
      class="pagination"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { Search, User } from '@element-plus/icons-vue'
import request from '../utils/request'

const props = defineProps({
  userInfo: { type: Object, default: () => ({}) }
})

const page = ref(1)
const limit = 12 // 每页12个
const total = ref(0)
const courses = ref([])
const searchTitle = ref('')
const searchTeacher = ref('')

// 添加计算属性来处理图片路径
const getImageUrl = (imagePath) => {
  if (!imagePath) return ''
  // 如果是相对路径，使用import.meta.url来解析
  if (imagePath.startsWith('../')) {
    return new URL(imagePath, import.meta.url).href
  }
  return imagePath
}

const fetchCourses = async () => {
  try {
    // 构建查询参数
    const params = new URLSearchParams({
      page: page.value.toString(),
      limit: limit.toString(),
      userId: props.userInfo.id || ''
    })
    
    // 添加搜索条件
    if (searchTitle.value.trim()) {
      params.append('title', searchTitle.value.trim())
    }
    if (searchTeacher.value.trim()) {
      params.append('teacherName', searchTeacher.value.trim())
    }
    
    const res = await fetch(`/api/shop/courses?${params.toString()}`)
    const result = await res.json()
    if (result.code === 200 && result.data) {
      total.value = result.data.total
      courses.value = result.data.list
    } else {
      ElMessage.error(result.msg || '获取课程失败')
    }
  } catch (e) {
    ElMessage.error('网络错误，获取课程失败')
  }
}

const handlePageChange = (val) => {
  page.value = val
  fetchCourses()
}

const handleSearch = () => {
  page.value = 1 // 重置到第一页
  fetchCourses()
}

const handleReset = () => {
  searchTitle.value = ''
  searchTeacher.value = ''
  page.value = 1
  fetchCourses()
}

const handleBuy = async (course) => {
  try {
    const res = await request.post('/user/purchase', {
      courseIds: [course.courseId],
      clearCart: false
    })
    if (res.code === 200) {
      ElMessage.success('购买成功！')
      // 可选：刷新余额、已购课程等
    } else {
      ElMessage.error(res.msg || '购买失败')
    }
  } catch (e) {
    ElMessage.error('网络错误，购买失败')
  }
}

const handleAddToCart = async (course) => {
  try {
    const res = await request.post('/cart/add', {
      courseId: course.courseId
    })
    if (res.code === 200) {
      ElMessage.success('加入购物车成功！')
    } else {
      ElMessage.error(res.msg || '加入购物车失败')
    }
  } catch (e) {
    ElMessage.error('网络错误，加入购物车失败')
  }
}

const handleView = (course) => {
  // 跳转到课程详情页
  // 你可以根据实际路由调整
  // router.push({ name: 'CourseDetail', params: { courseId: course.courseId } })
  window.open(`/course-detail/${course.courseId}`, '_blank')
}

onMounted(fetchCourses)
</script>

<style scoped>
.shop-courses {
  width: 100%;
  padding: 24px 0 0 0;
}
.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding: 0 24px;
}
.title {
  font-size: 26px;
  font-weight: 700;
  color: #333;
  margin: 0;
}
.search-box {
  display: flex;
  gap: 12px;
  align-items: center;
}
.search-input {
  width: 200px;
}
.carousel-card-section {
  max-width: 1200px;
  margin: 0 auto 36px auto;
  padding: 0 24px;
}
.apple-card-img-large {
  width: 92%;
  height: 240px;
  object-fit: cover;
  border-radius: 18px;
  margin: 0 auto 18px auto;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.10);
  display: block;
}
.apple-card-title-large {
  font-size: 22px;
  font-weight: bold;
  color: #222;
  text-align: center;
}
.product-list {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 36px 28px;
  justify-content: flex-start;
  padding: 0 24px;
}
.course-card {
  width: 100%;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.10);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: box-shadow 0.2s;
  min-height: 340px;
}
.course-card:hover {
  box-shadow: 0 8px 32px rgba(102, 126, 234, 0.18);
}
.course-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  background: #f0f0f0;
}
.course-info {
  padding: 20px 20px 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  flex: 1;
  justify-content: space-between;
}
.course-title {
  font-size: 20px;
  font-weight: 700;
  color: #222;
  margin-bottom: 2px;
}
.course-teacher {
  font-size: 16px;
  color: #888;
}
.course-price {
  font-size: 18px;
  color: #1677ff;
  font-weight: 700;
  margin-top: 8px;
}
.course-actions {
  display: flex;
  flex-direction: row;
  margin-top: 12px;
}
.round-btn {
  border-radius: 22px !important;
  font-size: 15px;
  padding: 7px 22px;
  font-weight: 500;
}
.search-box .el-button {
  border-radius: 22px !important;
  font-size: 15px;
  font-weight: 500;
  background: #1677ff;
  color: #fff;
  border: none;
  transition: background 0.2s;
}
.search-box .el-button:hover {
  background: #0056b3;
}
.pagination {
  margin: 32px 0 0 0;
  text-align: center;
}
</style> 