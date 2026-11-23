<script setup lang="ts">
import { UIcon } from '@uilo/kit-icon';

import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-stack">
    <div class="example-row">
      <UButton plain>朴素</UButton>
      <UButton variant="primary" plain>主要</UButton>
      <UButton variant="danger" plain>危险</UButton>
    </div>
    <div class="example-row">
      <UButton round>圆角</UButton>
      <UButton variant="primary" round>主要</UButton>
      <UButton dashed>虚线</UButton>
    </div>
    <div class="example-row">
      <UButton link>链接</UButton>
      <UButton text>文字</UButton>
      <UButton variant="primary" circle aria-label="搜索">
        <template #icon><UIcon name="search" /></template>
      </UButton>
    </div>
  </div>
</template>

<style scoped>
.example-stack {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--uilo-space-3);
}

.example-row {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-2);
}
</style>
