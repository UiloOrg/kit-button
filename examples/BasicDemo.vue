<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-row">
    <UButton variant="primary">保存</UButton>
    <UButton>取消</UButton>
    <UButton variant="ghost">稍后</UButton>
    <UButton variant="danger">删除</UButton>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
