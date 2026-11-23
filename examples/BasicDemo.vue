<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">主要按钮</h3>
      <UButton variant="primary">保存</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">次级按钮</h3>
      <UButton>取消</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">幽灵按钮</h3>
      <UButton variant="ghost">稍后</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">危险按钮</h3>
      <UButton variant="danger">删除</UButton>
    </section>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}

.demo-item {
  display: grid;
  justify-items: start;
  flex: 1 1 100%;
  gap: var(--uilo-space-2);
  min-width: 0;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}
</style>
