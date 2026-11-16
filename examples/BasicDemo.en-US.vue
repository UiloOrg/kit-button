<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-row">
    <UButton variant="primary">Save</UButton>
    <UButton>Cancel</UButton>
    <UButton variant="ghost">Later</UButton>
    <UButton variant="danger">Delete</UButton>
  </div>
</template>

<style scoped>
.example-row {
  display: flex;
  flex-wrap: wrap;
  gap: var(--uilo-space-2);
}
</style>
