<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-column">
    <div class="example-row">
      <UButton size="sm">小号</UButton>
      <UButton size="md">中号</UButton>
      <UButton size="lg">大号</UButton>
    </div>
    <UButton loading>处理中</UButton>
    <UButton disabled>不可用</UButton>
    <UButton block>块级按钮</UButton>
  </div>
</template>

<style scoped>
.example-column {
  display: grid;
  gap: var(--uilo-space-3);
  max-width: 360px;
}

.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
