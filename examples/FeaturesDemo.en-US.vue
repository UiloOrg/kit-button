<script setup lang="ts">
import { UIconChevronDown, UIconRefresh, UIconSearch } from '@uilo/kit-icon';

import { UButton } from '@uilo/kit-button';

const submit = (): void => undefined;
</script>

<template>
  <form class="button-features" @submit.prevent="submit">
    <section class="demo-item">
      <h3 class="demo-item__title">Icon button</h3>
      <UButton
        type="submit"
        label="Save"
        loading
        loading-label="Submitting"
        loading-size="sm"
        loading-color="var(--uilo-color-text-inverse)"
        :icon="UIconSearch"
        :icon-right="UIconChevronDown"
        :loading-icon="UIconRefresh"
      />
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Link button</h3>
      <UButton tag="a" href="#features">Link button</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Disabled link</h3>
      <UButton tag="a" href="#features" disabled>Disabled link</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Secondary button</h3>
      <UButton autofocus variant="secondary">Autofocus</UButton>
    </section>
  </form>
</template>

<style scoped>
.button-features {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--uilo-space-3);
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
