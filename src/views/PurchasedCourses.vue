<template>
  <div class="purchased-courses">
    <div class="header">
      <h2 class="title">已购课程</h2>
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
    <div class="carousel-card-section" v-if="purchasedCourses.length">
      <el-carousel :interval="0" arrow="always" type="card" height="340px" indicator-position="outside">
        <el-carousel-item v-for="course in purchasedCourses.slice(0, 6)" :key="course.courseId">
          <div class="apple-card">
            <img :src="getImageUrl(course.image)" class="apple-card-img-large" alt="课程图片" />
            <div class="apple-card-title-large">{{ course.title }}</div>
          </div>
        </el-carousel-item>
      </el-carousel>
    </div>
    <div class="course-list">
      <div v-for="course in purchasedCourses" :key="course.courseId" class="course-card">
        <img :src="getImageUrl(course.image)" class="course-img" alt="课程图片" />
        <div class="course-info">
          <div class="course-title">{{ course.title }}</div>
          <div class="course-teacher">{{ course.teacher }}</div>
          <div class="course-price">￥{{ course.price }}</div>
          <div class="course-actions">
            <el-button type="primary" size="large" @click="handleView(course)">查看</el-button>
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
import { useRouter } from 'vue-router'

const props = defineProps({
  userInfo: { type: Object, default: () => ({}) }
})

const page = ref(1)
const limit = 11 // 每页8个
const total = ref(0)
const purchasedCourses = ref([])
const searchTitle = ref('')
const searchTeacher = ref('')
const router = useRouter()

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
  if (!props.userInfo.id) {
    ElMessage.error('用户id不能为空，请先登录')
    return
  }
  try {
    // 构建查询参数
    const params = new URLSearchParams({
      page: page.value.toString(),
      limit: limit.toString(),
      userId: props.userInfo.id
    })
    
    // 添加搜索条件
    if (searchTitle.value.trim()) {
      params.append('title', searchTitle.value.trim())
    }
    if (searchTeacher.value.trim()) {
      params.append('teacherName', searchTeacher.value.trim())
    }
    
    const res = await fetch(`/api/shop/courses?${params.toString()}`, {
      credentials: 'include'
    })
    const result = await res.json()
    if (result.code === 200 && result.data) {
      total.value = result.data.total
      purchasedCourses.value = result.data.list.filter(c => c.purchased === 1)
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

const handleView = (course) => {
  router.push({ name: 'CourseDetail', params: { courseId: course.courseId } })
}

const handleReplay = (course) => {
  if (!props.userInfo.id) {
    ElMessage.error('用户id不能为空，请先登录')
    return
  }
  // 这里可以实现重学逻辑
  ElMessage.success(`用户${props.userInfo.id} 重新学习了课程${course.title}`)
}

onMounted(fetchCourses)
</script>

<style scoped>
.purchased-courses {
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
.course-list {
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
  color: #667eea;
  font-weight: 700;
  margin-top: 8px;
}
.course-actions {
  display: flex;
  flex-direction: row;
  margin-top: 12px;
}
.pagination {
  margin: 32px 0 0 0;
  text-align: center;
}
.carousel-card-section {
  max-width: 1200px;
  margin: 0 auto 36px auto;
  padding: 0 24px;
}
.apple-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  background: #f8f9fa;
  border-radius: 22px;
  box-shadow: 0 4px 24px rgba(102, 126, 234, 0.10);
  padding: 24px 18px 18px 18px;
  height: 300px;
  transition: box-shadow 0.2s;
}
.apple-card-img-large {
  width: 90%;
  height: 180px;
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
</style> 