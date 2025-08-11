<template>
  <div class="my-center-bg">
    <el-card class="my-center-card">
      <div class="my-center-header">
        <div class="my-center-userinfo-wrap">
          <el-avatar :size="80" src="/src/image/tx.jpg" />
          <div class="my-center-userinfo">
            <div class="my-center-nick">{{ userName }} <el-tag type="success" size="small">正式会员</el-tag></div>
            <div class="my-center-uid">SID: {{ userSID }}</div>
          </div>
        </div>
      </div>
      <div class="my-center-balance-center">
        <div class="my-center-balance">
          <div class="my-center-balance-label">账户余额</div>
          <div class="my-center-balance-amount">￥<span>{{ balance.toFixed(2) }}</span></div>
          <div class="my-recharge-fixed">
            <el-button v-for="amt in [100,200,500,1000]" :key="amt" :type="rechargeAmount===amt?'primary':'default'" @click="rechargeAmount=amt">￥{{ amt }}</el-button>
          </div>
          <div class="my-recharge-custom">
            <span>自定义：</span>
            <el-input-number v-model="rechargeAmount" :min="1" :max="10000" size="small" />
          </div>
          <el-button type="success" class="my-recharge-btn" @click="handleRecharge">立即充值</el-button>
          <div v-if="rechargeMsg" class="my-recharge-msg">{{ rechargeMsg }}</div>
        </div>
      </div>
      <el-divider />
      <div class="my-center-quick">
        <el-card class="my-center-quick-item" shadow="hover">
          <el-icon><User /></el-icon>
          <div>我的资料</div>
        </el-card>
        <el-card class="my-center-quick-item" shadow="hover">
          <el-icon><StarFilled /></el-icon>
          <div>我的课程</div>
        </el-card>
        <el-card class="my-center-quick-item" shadow="hover">
          <el-icon><Tickets /></el-icon>
          <div>我的订单</div>
        </el-card>
        <el-card class="my-center-quick-item" shadow="hover">
          <el-icon><Bell /></el-icon>
          <div>我的消息</div>
        </el-card>
      </div>
    </el-card>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { ElAvatar, ElCard, ElButton, ElTag, ElDivider, ElInputNumber, ElMessage } from 'element-plus'
import { User, StarFilled, Tickets, Bell } from '@element-plus/icons-vue'
import request from '../utils/request'

const props = defineProps({
  userInfo: { type: Object, default: () => ({}) }
})

const userName = computed(() => props.userInfo.name || '小明同学')
const userSID = computed(() => props.userInfo.studentId || '12345678')
const balance = ref(0)
const rechargeAmount = ref(100)
const rechargeMsg = ref('')

// 查询余额
const fetchBalance = async () => {
  try {
    const res = await request.get('/user/balance')
    if (res && (res.code === 200 || res.success)) {
      // 兼容后端返回字符串，始终转为数字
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

// 充值
const handleRecharge = async () => {
  if (!rechargeAmount.value || rechargeAmount.value <= 0) {
    rechargeMsg.value = '请输入正确的充值金额'
    return
  }
  try {
    const res = await request.post('/user/recharge', { amount: rechargeAmount.value })
    if (res && (res.code === 200 || res.success)) {
      balance.value = res.balance ?? (res.data?.balance ?? balance.value)
      rechargeMsg.value = `充值成功！当前余额：￥${balance.value.toFixed(2)}`
    } else {
      rechargeMsg.value = res.msg || '充值失败'
    }
  } catch (e) {
    rechargeMsg.value = '网络错误，充值失败'
  }
}

onMounted(fetchBalance)
</script>

<style scoped>
.my-center-bg {
  width: 100vw;
  min-height: 100vh;
  background: #f4f5f7;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  padding-top: 48px;
}
.my-center-card {
  width: 700px;
  border-radius: 18px;
  box-shadow: 0 2px 12px rgba(102, 126, 234, 0.10);
  padding: 36px 38px 32px 38px;
}
.my-center-header {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  margin-bottom: 18px;
}
.my-center-userinfo-wrap {
  display: flex;
  align-items: center;
  gap: 32px;
}
.my-center-userinfo {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.my-center-nick {
  font-size: 22px;
  font-weight: bold;
  color: #222;
  display: flex;
  align-items: center;
  gap: 10px;
}
.my-center-uid {
  color: #888;
  font-size: 15px;
}
.my-center-balance-center {
  display: flex;
  justify-content: center;
  margin-bottom: 18px;
}
.my-center-balance {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
}
.my-center-balance-label {
  color: #888;
  font-size: 15px;
}
.my-center-balance-amount {
  color: #667eea;
  font-size: 22px;
  font-weight: bold;
  margin-bottom: 2px;
}
.my-center-balance-amount span {
  font-size: 28px;
}
.my-recharge-fixed {
  display: flex;
  gap: 12px;
  margin: 10px 0 8px 0;
}
.my-recharge-custom {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}
.my-recharge-btn {
  border-radius: 20px;
  font-size: 16px;
  margin-bottom: 8px;
}
.my-recharge-msg {
  color: #67c23a;
  font-size: 15px;
  margin-top: 8px;
}
.my-center-quick {
  display: flex;
  gap: 32px;
  margin-top: 18px;
  justify-content: space-between;
}
.my-center-quick-item {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  font-size: 16px;
  padding: 18px 0 10px 0;
  border-radius: 14px;
  cursor: pointer;
  transition: box-shadow 0.2s;
}
.my-center-quick-item .el-icon {
  font-size: 28px;
  color: #667eea;
}
</style> 