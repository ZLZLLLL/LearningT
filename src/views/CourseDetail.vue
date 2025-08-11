<template>
  <div class="bili-detail-page" v-if="course">
    <div class="bili-detail-main">
      <div class="bili-detail-left">
        <div class="bili-detail-title">{{ course.title }}</div>
        <div class="bili-detail-video-wrap">
          <img :src="courseImageUrl" class="bili-detail-video-img" alt="课程图片" />
        </div>
        <div class="bili-detail-icons">
          <div class="bili-icon-item">
            <el-icon><Promotion /></el-icon>
            <span>{{ course.likes || 1000 }}</span>
          </div>
          <div class="bili-icon-item">
            <el-icon><Money /></el-icon>
            <span>{{ course.coins || 500 }}</span>
          </div>
          <div class="bili-icon-item">
            <el-icon><StarFilled /></el-icon>
            <span>{{ course.favorites || 300 }}</span>
          </div>
          <div class="bili-icon-item">
            <el-icon><Share /></el-icon>
            <span>{{ course.shares || 100 }}</span>
          </div>
        </div>
        <div class="bili-comment-section">
          <div class="bili-comment-header">
            <span class="bili-comment-title">评论 <span class="bili-comment-count">3109</span></span>
            <span class="bili-comment-sort">最热 | 最新</span>
          </div>
          <div class="bili-comment-input-wrap">
            <img class="bili-comment-avatar" src="../image/tx.jpg" />
            <el-input class="bili-comment-input" placeholder="这里是评论区，不是无人区:)" />
            <el-button type="primary" class="bili-comment-btn">发布</el-button>
          </div>
          <div class="bili-comment-list">
            <div v-for="comment in comments" :key="comment.id" class="bili-comment-item">
              <img class="bili-comment-avatar" src="../image/tx.jpg" />
              <div class="bili-comment-content-wrap">
                <div class="bili-comment-user-row">
                  <span class="bili-comment-nick">{{ comment.nick }}</span>
                  <span class="bili-comment-time">{{ comment.time }}</span>
                </div>
                <div class="bili-comment-content">{{ comment.content }}</div>
                <div class="bili-comment-actions">
                  <span class="bili-comment-action"><el-icon><StarFilled /></el-icon> {{ comment.likes }}</span>
                  <span class="bili-comment-action"><el-icon><Share /></el-icon> 回复</span>
                </div>
                <div v-if="comment.replies && comment.replies.length" class="bili-comment-replies">
                  <div v-for="reply in comment.replies" :key="reply.id" class="bili-comment-reply-item">
                    <span class="bili-comment-nick">{{ reply.nick }}</span>：{{ reply.content }}
                    <span class="bili-comment-time">{{ reply.time }}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="bili-detail-right">
        <div class="bili-detail-teacher">教师：{{ course.Teacher?.name || '未知' }}</div>
        <div class="bili-detail-desc">课程描述：{{ course.description }}</div>
      </div>
    </div>
  </div>
  <div v-else class="loading">加载中...</div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute } from 'vue-router'
import { StarFilled, Share, Promotion, Money } from '@element-plus/icons-vue'
import request from '../utils/request'

const route = useRoute()
const course = ref(null)
const comments = ref([
  {
    id: 1,
    avatar: 'https://i0.hdslb.com/bfs/face/6b6b6b6b6b6b6b6b6b6b6b6b6b6b6b6b6b6b6b6b.jpg',
    nick: '狂战护马铃薯',
    content: '挺好的，没有挂上热点，那些芯片专家们都去转职做组北赛道解说员了，评论区就比较平静🐵',
    time: '2025-06-18 03:48',
    likes: 2115,
    replies: [
      { id: 11, nick: '藤咲夏鱼', content: '并非平静😏', time: '2025-06-18 07:51' },
      { id: 12, nick: '空宝XY', content: '昨平静呢，评论区一大堆，随便👀一眼都是', time: '2025-06-18 09:14' }
    ]
  },
  {
    id: 2,
    avatar: 'https://i0.hdslb.com/bfs/face/7c7c7c7c7c7c7c7c7c7c7c7c7c7c7c7c7c7c7c7c.jpg',
    nick: '跑路的刺螈鱼',
    content: '这个认真的吗🐱🐱🐱🐱',
    time: '2025-06-18 11:38',
    likes: 738,
    replies: [
      { id: 21, nick: 'CxySean', content: '他以为霍军是大善人，花135亿清了2500个大学坐办公室刷抖音，然后台积电自动生成芯片就送过来了🥰', time: '2025-06-18 11:40' },
      { id: 22, nick: 'djjjsjds', content: '说实话这些模拟电里面都有学😂', time: '2025-06-18 12:03' }
    ]
  }
])

// 添加计算属性来处理图片路径
const courseImageUrl = computed(() => {
  if (!course.value?.image) return ''
  // 如果是相对路径，使用import.meta.url来解析
  if (course.value.image.startsWith('../')) {
    return new URL(course.value.image, import.meta.url).href
  }
  return course.value.image
})

const fetchCourseDetail = async () => {
  const courseId = route.params.courseId
  if (!courseId) return
  try {
    const res = await request.get(`/course/${courseId}`)
    if (res.code === 200 && res.data) {
      course.value = res.data
    } else {
      course.value = null
    }
  } catch (e) {
    course.value = null
  }
}

onMounted(fetchCourseDetail)
</script>

<style scoped>
.bili-detail-page {
  width: 100vw;
  min-height: 100vh;
  background: #f4f5f7;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 40px;
}
.bili-detail-main {
  display: flex;
  flex-direction: row;
  gap: 48px;
  width: 90vw;
  max-width: 1600px;
  background: transparent;
}
.bili-detail-left {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 0 0 75%;
  max-width: 75%;
}
.bili-detail-title {
  font-size: 28px;
  font-weight: bold;
  color: #222;
  margin-bottom: 24px;
  text-align: left;
  padding-left: 4px;
}
.bili-detail-video-wrap {
  width: 100%;
  aspect-ratio: 16/9;
  background: #000;
  border-radius: 16px;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0;
}
.bili-detail-video-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  background: #000;
  display: block;
}
.bili-detail-icons {
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  margin: 28px 0 0 0;
  padding: 0 12px;
}
.bili-icon-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  color: #888;
  font-size: 15px;
  flex: 1;
}
.bili-icon-item .el-icon {
  font-size: 22px;
  margin-bottom: 2px;
}
.bili-detail-right {
  flex: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-start;
  margin-top: 8px;
  background: #fff;
  border-radius: 10px;
  padding: 28px 24px;
  box-shadow: 0 2px 8px rgba(102,126,234,0.06);
  min-width: 280px;
  max-width: 340px;
}
.bili-detail-teacher {
  font-size: 18px;
  color: #444;
  margin-bottom: 18px;
}
.bili-detail-desc {
  font-size: 17px;
  color: #555;
  line-height: 1.7;
}
.loading {
  text-align: center;
  font-size: 20px;
  color: #888;
  margin-top: 100px;
}
.bili-comment-section {
  width: 100%;
  background: #fff;
  border-radius: 12px;
  margin: 38px 0 0 0;
  box-shadow: 0 2px 8px rgba(102,126,234,0.06);
  padding: 24px 32px 32px 32px;
}
.bili-comment-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}
.bili-comment-title {
  font-size: 20px;
  font-weight: bold;
  color: #222;
}
.bili-comment-count {
  color: #888;
  font-size: 16px;
  margin-left: 6px;
}
.bili-comment-sort {
  color: #888;
  font-size: 15px;
}
.bili-comment-input-wrap {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 24px;
}
.bili-comment-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  object-fit: cover;
  background: #eee;
}
.bili-comment-input {
  flex: 1;
  min-height: 40px;
}
.bili-comment-btn {
  margin-left: 8px;
  border-radius: 20px;
}
.bili-comment-list {
  margin-top: 8px;
}
.bili-comment-item {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  margin-bottom: 28px;
}
.bili-comment-content-wrap {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.bili-comment-user-row {
  display: flex;
  align-items: center;
  gap: 12px;
}
.bili-comment-nick {
  font-weight: bold;
  color: #1677ff;
  font-size: 16px;
}
.bili-comment-time {
  color: #aaa;
  font-size: 13px;
  margin-left: 8px;
}
.bili-comment-content {
  font-size: 16px;
  color: #222;
  margin-bottom: 2px;
}
.bili-comment-actions {
  display: flex;
  gap: 18px;
  color: #888;
  font-size: 15px;
  margin-bottom: 2px;
}
.bili-comment-action {
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 4px;
}
.bili-comment-replies {
  margin-top: 8px;
  padding-left: 12px;
  border-left: 2px solid #f0f0f0;
}
.bili-comment-reply-item {
  font-size: 15px;
  color: #555;
  margin-bottom: 4px;
}
</style> 