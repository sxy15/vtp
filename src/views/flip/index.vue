<template>
  <div class="flip-container">
    <div class="flip-list">
      <div v-for="(item, i) in counts" :key="item" :data-flip-key="`flip-${i}`" class="flip-item" draggable="true">
        {{ item }}
      </div>
    </div>
  </div>
</template>
<script setup lang="ts">
import { onMounted } from 'vue';
import { draggable } from './draggable'

 const counts = Array.from({ length: 10 }, (_, i) => i + 1)

 onMounted(() => {
  draggable()
 })
</script>

<style scoped lang="scss">
.flip-container {
  width: 100vw;
  height: 100vh;
}

.flip-list {
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  height: 100%;
  gap: 10px;
}

.flip-item {
  width: 200px;
  height: 30px;
  background-color: #eec7c7;
  color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  border-radius: 5px;

  &.moving {
    background-color: #c7eec7;
    border: 1px solid #77c777;
  }
}
</style>
