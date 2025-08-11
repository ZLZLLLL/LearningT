<template>
  <div class="orders-page">
    <h2>我的订单</h2>
    <el-tabs v-model="activeTab">
      <el-tab-pane label="购买记录" name="purchase">
        <el-table :data="orders" style="width: 100%" v-loading="loadingOrders">
          <el-table-column label="课程名称">
            <template #default="{ row }">
              <span v-if="row.Course">{{ row.Course.title }}</span>
              <span v-else>（已下架/无信息）</span>
            </template>
          </el-table-column>
          <el-table-column label="讲师">
            <template #default="{ row }">
              <span v-if="row.Course && row.Course.Teacher">{{ row.Course.Teacher.name }}</span>
              <span v-else>--</span>
            </template>
          </el-table-column>
          <el-table-column prop="price" label="金额" />
          <el-table-column label="购买时间">
            <template #default="{ row }">
              {{ formatTime(row.purchaseTime) }}
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          v-if="ordersTotal > ordersLimit"
          :total="ordersTotal"
          :page-size="ordersLimit"
          :current-page="ordersPage"
          @current-change="fetchOrders"
          layout="prev, pager, next"
          style="margin-top: 16px; text-align: right;"
        />
      </el-tab-pane>
      <el-tab-pane label="订单历史" name="orders">
        <el-table :data="orders" style="width: 100%" v-loading="loadingOrders">
          <el-table-column prop="id" label="订单号" />
          <el-table-column label="课程名称">
            <template #default="{ row }">
              <span v-if="row.Course">{{ row.Course.title }}</span>
              <span v-else>（已下架/无信息）</span>
            </template>
          </el-table-column>
          <el-table-column label="讲师">
            <template #default="{ row }">
              <span v-if="row.Course && row.Course.Teacher">{{ row.Course.Teacher.name }}</span>
              <span v-else>--</span>
            </template>
          </el-table-column>
          <el-table-column prop="price" label="金额" />
          <el-table-column label="下单时间">
            <template #default="{ row }">
              {{ formatTime(row.purchaseTime) }}
            </template>
          </el-table-column>
        </el-table>
        <el-pagination
          v-if="ordersTotal > ordersLimit"
          :total="ordersTotal"
          :page-size="ordersLimit"
          :current-page="ordersPage"
          @current-change="fetchOrders"
          layout="prev, pager, next"
          style="margin-top: 16px; text-align: right;"
        />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import request from '../utils/request'

const activeTab = ref('purchase')

// 订单历史（合并购买记录和订单历史）
const orders = ref([])
const ordersPage = ref(1)
const ordersLimit = 10
const ordersTotal = ref(0)
const loadingOrders = ref(false)

const fetchOrders = async (page = 1) => {
  loadingOrders.value = true
  try {
    const res = await request.get('/user/orders', {
      params: { page, limit: ordersLimit }
    })
    if (res.code === 200 && res.data) {
      orders.value = Array.isArray(res.data.list) ? res.data.list : []
      ordersTotal.value = res.data.total || 0
      ordersPage.value = page
    } else {
      orders.value = []
      ordersTotal.value = 0
    }
  } finally {
    loadingOrders.value = false
  }
}

function formatTime(time) {
  if (!time) return '--'
  const d = new Date(time)
  if (isNaN(d.getTime())) return time
  return d.toLocaleString()
}

onMounted(() => {
  fetchOrders(1)
})
</script>

<style scoped>
.orders-page {
  width: 100%;
  padding: 40px;
  background: #fff;
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.10);
  margin-top: 40px;
}
</style> 