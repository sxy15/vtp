<template>
  <div class="flip-container">
    <div class="flip-list">
      <div 
        v-for="(item, i) in counts" 
        :key="item" 
        :data-flip-key="`flip-${i}`" 
        class="flip-item" 
        draggable="true"
      >
        {{ item }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import { draggable } from './draggable'

const counts = ref(Array.from({ length: 10 }, (_, i) => i + 1))

onMounted(() => {
  draggable()
})
</script>

<style scoped lang="scss">
.flip-container {
  width: 100vw;
  height: 100vh;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
}

.flip-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  background-color: #f5f5f5;
  border-radius: 10px;
  position: relative; // 重要：为指示线提供定位上下文
}

.flip-item {
  width: 200px;
  height: 30px;
  background-color: #eec7c7;
  color: #333;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 5px;
  font-weight: bold;
  cursor: move;
  user-select: none;
  transition: background-color 0.2s ease;
  position: relative;

  &.moving {
    background-color: rgba(119, 199, 119, 0.5) !important;
    opacity: 0.7;
  }

  &:hover {
    background-color: #e0b3b3;
  }
  
  // 拖拽时的手型光标
  &[draggable="true"]:active {
    cursor: grabbing;
  }
}

// 插入指示线样式
.flip-insert-indicator {
  // 样式已在JS中动态设置
  // 添加平滑过渡效果
  transition: opacity 0.15s ease, top 0.15s ease, left 0.15s ease, width 0.15s ease !important;
  
  // 添加一个小动画效果
  animation: indicator-pulse 1.5s infinite;
}

@keyframes indicator-pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(76, 175, 80, 0.4);
  }
  70% {
    box-shadow: 0 0 0 3px rgba(76, 175, 80, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(76, 175, 80, 0);
  }
}

// 添加一些视觉反馈
.flip-item:hover::before {
  content: '';
  position: absolute;
  top: -2px;
  left: -2px;
  right: -2px;
  bottom: -2px;
  border: 2px dashed rgba(119, 199, 119, 0.5);
  border-radius: 7px;
  pointer-events: none;
}
</style>
