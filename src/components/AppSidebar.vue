<template>
  <header class="app-topbar">
    <div class="app-topbar-title" @click="$emit('title-click')">欢迎{{ userName }}同学</div>
    <nav class="app-topbar-nav">
      <div
        v-for="item in navItems"
        :key="item.key"
        class="app-topbar-item"
        :class="{ active: activeTab === item.key }"
        @click="$emit('tab-change', item.key)"
      >
        {{ item.label }}
      </div>
    </nav>
  </header>
</template>

<script setup>
const props = defineProps({
  userName: String,
  activeTab: String,
  navItems: {
    type: Array,
    default: () => []
  }
})
</script>

<style scoped>
.app-topbar {
  width: 100vw;
  height: 60px;
  background: #fff;
  border-bottom: 1px solid #e1e5e9;
  box-shadow: 0 2px 8px rgba(102,126,234,0.04);
  padding-bottom: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 100;
  padding: 0 0;
}
.app-topbar-title {
  font-size: 18px;
  font-weight: bold;
  color: #4f5bd5;
  letter-spacing: 2px;
  margin-right: 48px;
  cursor: pointer;
  user-select: none;
  transition: color 0.2s;
}
.app-topbar-title:hover {
  color: #222;
}
.app-topbar-nav {
  display: flex;
  gap: 24px;
}
.app-topbar-item {
  font-size: 15px;
  color: #555;
  padding: 4px 14px;
  border-radius: 8px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
}
.app-topbar-item.active {
  background: #667eea;
  color: #fff;
  font-weight: bold;
  box-shadow: 0 2px 8px rgba(102,126,234,0.10);
}
.app-topbar-item:hover {
  background: #667eea;
  color: #fff;
  box-shadow: 0 2px 8px rgba(102,126,234,0.10);
}
</style> 