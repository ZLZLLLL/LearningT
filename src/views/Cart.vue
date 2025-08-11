<template>
  <div class="cart">
    <h2 class="title">购物车</h2>
    <div v-if="cartItems.length === 0" class="empty-cart">
      <el-empty description="购物车是空的，快去选购课程吧！" />
    </div>
    <div v-else class="cart-content">
      <div class="cart-toolbar">
        <el-checkbox :indeterminate="isIndeterminate" v-model="checkAll" @change="handleCheckAll">全选</el-checkbox>
        <el-button type="primary" size="small" @click="fetchCartList" style="margin-left: 16px;">刷新</el-button>
      </div>
      <div class="cart-list">
        <div v-for="item in cartItems" :key="item.courseId" class="cart-item">
          <div class="cart-checkbox">
            <el-checkbox v-model="selectedIds" :label="item.courseId">
              <span class="hide-label"></span>
            </el-checkbox>
          </div>
          <img :src="item.image" class="course-img" alt="课程图片" />
          <div class="course-info">
            <div class="course-title">{{ item.title }}</div>
            <div class="course-teacher">{{ item.teacher }}</div>
            <div class="course-price">￥{{ item.price }}</div>
          </div>
          <div class="cart-actions">
            <el-button type="danger" size="large" @click="handleRemove(item)">移除</el-button>
          </div>
        </div>
      </div>
      <div class="cart-summary">
        <div class="summary-item">
          <span>已选课程数：</span>
          <span class="summary-value">{{ selectedCount }}</span>
        </div>
        <div class="summary-item">
          <span>总价：</span>
          <span class="summary-value total-price">￥{{ selectedTotalPrice }}</span>
        </div>
        <el-button type="success" size="large" :disabled="selectedIds.length === 0" @click="handleCheckout">
          结算
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import request from '../utils/request'

const props = defineProps({
  userInfo: { type: Object, default: () => ({}) }
})

const cartItems = ref([])
const selectedIds = ref([])
const checkAll = ref(false)
const isIndeterminate = ref(false)
const balance = ref(0)

// 动态计算已选课程数和总价
const selectedCount = computed(() => selectedIds.value.length)
const selectedTotalPrice = computed(() => {
  return cartItems.value
    .filter(item => selectedIds.value.includes(item.courseId))
    .reduce((sum, item) => sum + Number(item.price), 0)
})

// 添加计算属性来处理图片路径
const getImageUrl = (imagePath) => {
  if (!imagePath) return ''
  // 如果是相对路径，使用import.meta.url来解析
  if (imagePath.startsWith('../')) {
    return new URL(imagePath, import.meta.url).href
  }
  return imagePath
}

// 获取购物车列表
const fetchCartList = async () => {
  try {
    const res = await request.get('/cart/list')
    console.log('cart/list接口响应', res)
    if (res.code === 200 && res.data && Array.isArray(res.data.list)) {
      console.log('cartItems.list', res.data.list)
      cartItems.value = res.data.list
      // 保持勾选同步
      const allIds = res.data.list.map(i => i.courseId)
      selectedIds.value = selectedIds.value.filter(id => allIds.includes(id))
      updateCheckStatus()
    } else {
      cartItems.value = []
      selectedIds.value = []
      ElMessage.error(res.msg || '获取购物车失败')
    }
  } catch (e) {
    ElMessage.error('网络错误，获取购物车失败')
  }
}

// 全选/取消全选
const handleCheckAll = (val) => {
  if (val) {
    selectedIds.value = cartItems.value.map(i => i.courseId)
  } else {
    selectedIds.value = []
  }
  updateCheckStatus()
}

// 监听selectedIds变化，更新全选/半选状态
const updateCheckStatus = () => {
  const len = selectedIds.value.length
  checkAll.value = len === cartItems.value.length && len > 0
  isIndeterminate.value = len > 0 && len < cartItems.value.length
}

// 结算
const handleCheckout = async () => {
  if (selectedIds.value.length === 0) {
    ElMessage.warning('请先勾选要结算的课程')
    return
  }
  try {
    const res = await request.post('/user/purchase', {
      courseIds: selectedIds.value,
      clearCart: true
    })
    if (res.code === 200) {
      ElMessage.success('支付成功！')
      fetchCartList()
      selectedIds.value = []
    } else {
      ElMessage.error(res.msg || '支付失败')
    }
  } catch (e) {
    ElMessage.error('网络错误，支付失败')
  }
}

// 移除购物车课程
const handleRemove = async (item) => {
  try {
    await ElMessageBox.confirm(
      `确定要从购物车中移除课程"${item.title}"吗？`,
      '确认移除',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    )
    const res = await request.post('/cart/remove', { courseId: item.courseId })
    if (res.code === 200) {
      ElMessage.success('移除成功')
      fetchCartList()
    } else {
      ElMessage.error(res.msg || '移除失败')
    }
  } catch (e) {
    if (e !== 'cancel') {
      ElMessage.error('网络错误，移除失败')
    }
  }
}

// 获取余额
const fetchBalance = async () => {
  try {
    const res = await request.get('/user/balance')
    if (res && (res.code === 200 || res.success)) {
      // 兼容后端 balance 为字符串
      balance.value = parseFloat(res.data?.balance ?? res.balance ?? 0)
    } else {
      balance.value = 0
      ElMessage.error(res.msg || '获取余额失败')
    }
  } catch (e) {
    balance.value = 0
    ElMessage.error('网络错误，获取余额失败')
  }
}

// 监听勾选变化，保持全选/半选状态
watch(selectedIds, updateCheckStatus)

onMounted(fetchCartList)
onMounted(fetchBalance)
</script>

<style scoped>
.cart {
  width: 100vw;
  min-height: 100vh;
  background: #f4f5f7;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 48px 0 0 0;
}
.title {
  font-size: 28px;
  font-weight: 800;
  margin-bottom: 32px;
  color: #222;
  text-align: center;
  letter-spacing: 2px;
  padding-left: 0;
}
.empty-cart {
  padding: 80px 24px;
  background: #fff;
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.10);
  margin-top: 32px;
}
.cart-content {
  width: 90vw;
  max-width: 1400px;
  min-width: 600px;
  margin: 0 auto 40px auto;
  background: transparent;
  border-radius: 0;
  box-shadow: none;
  padding: 0;
}
.cart-toolbar {
  display: flex;
  align-items: center;
  margin-bottom: 18px;
  gap: 18px;
  justify-content: flex-start;
}
.cart-list {
  display: flex;
  flex-direction: column;
  gap: 24px;
  margin-bottom: 36px;
}
.cart-item {
  display: flex;
  align-items: center;
  background: #f8f9fa;
  border-radius: 14px;
  padding: 18px 24px;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.06);
  transition: box-shadow 0.2s, background 0.2s;
  border: 1.5px solid #e6e8f0;
}
.cart-item:hover {
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.13);
  background: #f0f4ff;
}
.course-img {
  width: 120px;
  height: 80px;
  object-fit: cover;
  border-radius: 10px;
  background: #f0f0f0;
  margin-right: 24px;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.06);
}
.course-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.course-title {
  font-size: 19px;
  font-weight: 700;
  color: #222;
  margin-bottom: 2px;
}
.course-teacher {
  font-size: 15px;
  color: #888;
}
.course-price {
  font-size: 17px;
  color: #667eea;
  font-weight: 800;
}
.cart-actions {
  display: flex;
  gap: 12px;
}
.cart-actions .el-button {
  border-radius: 18px;
  font-size: 15px;
  padding: 8px 22px;
}
.cart-summary {
  background: #f8f9fa;
  border-radius: 14px;
  padding: 28px 32px;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.06);
  display: flex;
  flex-direction: row;
  gap: 32px;
  align-items: center;
  justify-content: flex-end;
  margin-top: 18px;
}
.summary-item {
  display: flex;
  gap: 10px;
  font-size: 16px;
  color: #666;
}
.summary-value {
  font-weight: 700;
  color: #333;
}
.total-price {
  font-size: 22px;
  color: #667eea;
}
.cart-checkbox {
  margin-right: 18px;
  display: flex;
  align-items: center;
}
.hide-label {
  display: none !important;
}
</style> 