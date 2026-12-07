<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">尺寸</h3>
      <div class="example-row">
        <UButton size="sm">小号</UButton>
        <UButton size="md">中号</UButton>
        <UButton size="lg">大号</UButton>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">加载状态</h3>
      <UButton loading>处理中</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">禁用状态</h3>
      <UButton disabled>不可用</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">块级按钮</h3>
      <UButton block>块级按钮</UButton>
    </section>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: min(100%, var(--uilo-size-360));
}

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
