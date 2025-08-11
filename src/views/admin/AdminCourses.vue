<template>
  <div class="admin-courses">
    <div class="header-row">
      <h2 class="title">课程管理</h2>
      <div class="search-box">
        <el-input v-model="searchTitle" placeholder="搜索课程名" class="search-input" clearable @keyup.enter="handleSearch" @clear="handleSearch">
          <template #prefix>
            <el-icon><Search /></el-icon>
          </template>
        </el-input>
        <el-input v-model="searchTeacher" placeholder="搜索教师名" class="search-input" clearable @keyup.enter="handleSearch" @clear="handleSearch">
          <template #prefix>
            <el-icon><User /></el-icon>
          </template>
        </el-input>
        <el-button type="primary" @click="handleSearch">搜索</el-button>
        <el-button @click="handleReset">重置</el-button>
      </div>
      <el-button type="primary" @click="openAdd">新增课程</el-button>
    </div>
    <div class="course-list">
      <div v-for="course in courses" :key="course.courseId" class="course-card">
        <img :src="course.image" class="course-img" alt="课程图片" />
        <div class="course-info">
          <div class="course-title">{{ course.title }}</div>
          <div class="course-teacher">{{ course.teacherName || course.teacher || (course.Teacher && course.Teacher.name) }}</div>
          <div class="course-price">￥{{ course.price }}</div>
          <div class="course-actions">
            <el-button type="primary" size="small" @click="openEdit(course)">编辑</el-button>
            <el-button type="danger" size="small" @click="handleDelete(course)">删除</el-button>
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
    <!-- 新增/编辑弹窗 -->
    <el-dialog v-model="showEdit" :title="editMode ? '编辑课程' : '新增课程'">
      <el-form :model="editForm" label-width="80px">
        <el-form-item label="课程名">
          <el-input v-model="editForm.title" required />
        </el-form-item>
        <el-form-item label="教师">
          <el-select v-model="editForm.teacherId" placeholder="请选择教师" filterable style="width:100%">
            <el-option v-for="t in teachers" :key="t.id" :label="t.name" :value="t.id" />
          </el-select>
        </el-form-item>
        <el-form-item label="简介">
          <el-input v-model="editForm.description" required />
        </el-form-item>
        <el-form-item label="价格">
          <el-input v-model="editForm.price" required />
        </el-form-item>
        <el-form-item label="图片URL">
          <el-input v-model="editForm.image" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showEdit = false">取消</el-button>
        <el-button type="primary" @click="submitEdit">确定</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted, computed } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { Search, User } from '@element-plus/icons-vue'
import request from '../../utils/request'

const page = ref(1)
const limit = 8
const total = ref(0)
const courses = ref([])
const searchTitle = ref('')
const searchTeacher = ref('')

const showEdit = ref(false)
const editMode = ref(false)
const editForm = reactive({
  courseId: '',
  title: '',
  teacherId: '',
  description: '',
  price: '',
  image: ''
})
const teachers = ref([])

// 添加计算属性来处理图片路径
const getImageUrl = (imagePath) => {
  if (!imagePath) return ''
  // 如果是相对路径，使用import.meta.url来解析
  if (imagePath.startsWith('../')) {
    return new URL(imagePath, import.meta.url).href
  }
  return imagePath
}

const fetchTeachers = async () => {
  try {
    const res = await request.get('/admin/teachers')
    if ((res.code === 0 || res.code === 200) && Array.isArray(res.data)) {
      teachers.value = res.data
    } else {
      teachers.value = []
      ElMessage.error(res.msg || '获取教师列表失败')
    }
  } catch (e) {
    teachers.value = []
    ElMessage.error('网络错误，获取教师列表失败')
  }
}

const fetchCourses = async () => {
  try {
    const params = { page: page.value, limit }
    if (searchTitle.value.trim()) params.title = searchTitle.value.trim()
    if (searchTeacher.value.trim()) params.teacherName = searchTeacher.value.trim()
    const res = await request.get('/admin/courses', { params })
    if (res.code === 200 && res.data) {
      courses.value = Array.isArray(res.data.list) ? res.data.list : []
      total.value = res.data.total || 0
    } else {
      courses.value = []
      total.value = 0
      ElMessage.error(res.msg || '获取课程失败')
    }
  } catch (e) {
    courses.value = []
    total.value = 0
    ElMessage.error('网络错误，获取课程失败')
  }
}

const handlePageChange = (val) => {
  page.value = val
  fetchCourses()
}

const openAdd = async () => {
  editMode.value = false
  Object.assign(editForm, {
    courseId: '', title: '', teacherId: '', description: '', price: '', image: ''
  })
  await fetchTeachers()
  showEdit.value = true
}

const openEdit = async (course) => {
  editMode.value = true
  await fetchTeachers()
  try {
    const res = await request.get(`/admin/course/${course.courseId}`)
    if (res.code === 200 && res.data) {
      Object.assign(editForm, res.data)
      // 兼容后端返回teacherId/teacher/Teacher
      if (!editForm.teacherId) {
        if (res.data.teacherId) editForm.teacherId = res.data.teacherId
        else if (res.data.Teacher && res.data.Teacher.id) editForm.teacherId = res.data.Teacher.id
      }
      showEdit.value = true
    } else {
      ElMessage.error(res.msg || '获取课程信息失败')
    }
  } catch (e) {
    ElMessage.error('网络错误，获取课程信息失败')
  }
}

const submitEdit = async () => {
  if (!editForm.title || !editForm.teacherId || !editForm.price) {
    ElMessage.error('请填写完整信息')
    return
  }
  try {
    if (editMode.value) {
      // 更新，传 courseId
      const res = await request.post('/admin/course/update', { ...editForm })
      if (res.code === 200) {
        ElMessage.success('更新成功')
        showEdit.value = false
        fetchCourses()
      } else {
        ElMessage.error(res.msg || '更新失败')
      }
    } else {
      // 新增，不传 courseId
      const { courseId, ...addData } = editForm
      const res = await request.post('/admin/course/add', addData)
      if (res.code === 200) {
        ElMessage.success('新增成功')
        showEdit.value = false
        fetchCourses()
      } else {
        ElMessage.error(res.msg || '新增失败')
      }
    }
  } catch (e) {
    ElMessage.error('网络错误，操作失败')
  }
}

const handleDelete = async (course) => {
  try {
    await ElMessageBox.confirm(
      `确定要删除课程"${course.title}"吗？`,
      '确认删除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    const res = await request.post('/admin/course/delete', { courseId: course.courseId })
    if (res.code === 200) {
      ElMessage.success('删除成功')
      fetchCourses()
    } else {
      ElMessage.error(res.msg || '删除失败')
    }
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error('网络错误，删除失败')
    }
  }
}

const handleSearch = () => {
  page.value = 1
  fetchCourses()
}

const handleReset = () => {
  searchTitle.value = ''
  searchTeacher.value = ''
  page.value = 1
  fetchCourses()
}

onMounted(fetchCourses)
</script>

<style scoped>
.admin-courses {
  width: 90vw;
  max-width: 1400px;
  min-width: 600px;
  margin: 0 auto;
  padding: 32px 0 0 0;
}
.header-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
}
.title {
  font-size: 26px;
  font-weight: 700;
  color: #333;
}
.course-list {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  margin-bottom: 32px;
}
.course-card {
  width: 320px;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.10);
  padding: 0 0 18px 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  transition: box-shadow 0.2s;
}
.course-card:hover {
  box-shadow: 0 4px 24px rgba(102, 126, 234, 0.13);
}
.course-img {
  width: 100%;
  height: 160px;
  object-fit: cover;
  border-radius: 18px 18px 0 0;
  background: #f0f0f0;
}
.course-info {
  width: 100%;
  padding: 18px 24px 0 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-start;
}
.course-title {
  font-size: 18px;
  font-weight: bold;
  color: #222;
  margin-bottom: 2px;
}
.course-teacher {
  color: #888;
  font-size: 15px;
}
.course-price {
  color: #667eea;
  font-size: 17px;
  font-weight: bold;
  margin-bottom: 8px;
}
.course-actions {
  display: flex;
  gap: 12px;
  margin-top: 8px;
}
.pagination {
  margin: 32px 0 0 0;
  display: flex;
  justify-content: center;
}
.search-box {
  display: flex;
  gap: 12px;
  align-items: center;
  margin-right: 24px;
}
.search-input {
  width: 180px;
}
</style> 