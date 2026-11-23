<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">Primary button</h3>
      <UButton variant="primary">Save</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Secondary button</h3>
      <UButton>Cancel</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Ghost button</h3>
      <UButton variant="ghost">Later</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Danger button</h3>
      <UButton variant="danger">Delete</UButton>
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
