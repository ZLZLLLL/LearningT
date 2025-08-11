<template>
  <div class="home-grid-section">
    <div class="grid-container">
      <div v-for="(item, idx) in items" :key="idx" class="grid-item">
        <img :src="item.img" class="grid-img" />
        <div class="grid-info">
          <div class="grid-title">{{ item.title }}</div>
          <div class="grid-desc">{{ item.desc }}</div>
          <el-button v-if="item.btn" type="primary" size="small" class="grid-btn">{{ item.btn }}</el-button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  items: {
    type: Array,
    default: () => [
      {
        img: '/src/image/1.jpg',
        title: '精品课程推荐',
        desc: '优质内容，助力成长',
        btn: '立即查看'
      },
      {
        img: '/src/image/2.jpg',
        title: '名师风采',
        desc: '权威讲师，专业指导',
        btn: '了解更多'
      },
      {
        img: '/src/image/3.jpg',
        title: '学习社区',
        desc: '交流互动，共同进步',
        btn: '加入社区'
      },
      {
        img: '/src/image/4.jpg',
        title: '成长档案',
        desc: '记录每一次进步',
        btn: '查看档案'
      }
    ]
  }
})
</script>

<style scoped>
.home-grid-section {
  width: 100vw;
  display: flex;
  justify-content: center;
  background: #f8f9fa;
  padding: 32px 0 32px 0;
}
.grid-container {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-template-rows: 1fr 1fr;
  gap: 32px;
  width: 90vw;
  max-width: 1400px;
  min-width: 600px;
}
.grid-item {
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.10);
  overflow: hidden;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  padding: 0 0 18px 0;
  position: relative;
  min-height: 260px;
}
.grid-img {
  width: 100%;
  height: 180px;
  object-fit: cover;
  border-bottom: 1px solid #f0f0f0;
}
.grid-info {
  padding: 18px 24px 0 24px;
  width: 100%;
  text-align: center;
}
.grid-title {
  font-size: 22px;
  font-weight: bold;
  color: #222;
  margin-bottom: 8px;
}
.grid-desc {
  color: #666;
  font-size: 16px;
  margin-bottom: 14px;
}
.grid-btn {
  border-radius: 18px;
  font-size: 15px;
}
</style> 