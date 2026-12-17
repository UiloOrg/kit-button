<script setup lang="ts">
import { ref } from 'vue';

import { UButton } from '@uilo/kit-button';

const clicks = ref(0);
const parentClicks = ref(0);

const increment = (): void => {
  clicks.value += 1;
};

const onWrapperClick = (): void => {
  parentClicks.value += 1;
};
</script>

<template>
  <section id="coverage-button">
    <div id="coverage-button-wrapper" @click="onWrapperClick">
      <UButton id="coverage-button-enabled" variant="primary" @click="increment">计数</UButton>
      <UButton id="coverage-button-disabled" disabled @click="increment">禁用计数</UButton>
      <UButton id="coverage-button-link" tag="a" href="#blocked-link" disabled @click="increment">
        禁用链接
      </UButton>
    </div>
    <p id="coverage-button-count">按钮点击：{{ clicks }}</p>
    <p id="coverage-button-parent">冒泡点击：{{ parentClicks }}</p>
  </section>
</template>
