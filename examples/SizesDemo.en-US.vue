<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-column">
    <section class="demo-item">
      <h3 class="demo-item__title">Sizes</h3>
      <div class="example-row">
        <UButton size="sm">Small</UButton>
        <UButton size="md">Medium</UButton>
        <UButton size="lg">Large</UButton>
      </div>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Loading</h3>
      <UButton loading>Processing</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled</h3>
      <UButton disabled>Unavailable</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Block</h3>
      <UButton block>Block button</UButton>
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
