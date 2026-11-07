# UButton Button

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Base action control with variants, sizes, loading and block layout.

- Category：Basic
- Since：0.1.0
- Docs：[button](../../../docs/en/components/button.md)

## Install

```bash
pnpm add @uilo/kit-button
```

Import styles：

```ts
import '@uilo/kit-button/style.css';
```

## Usage

```vue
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
```

## API

### Props

| Prop        | Type            | Default       | Description                                            |
| ----------- | --------------- | ------------- | ------------------------------------------------------ |
| `disabled?` | `boolean`       | `false`       | Whether interaction is disabled.                       |
| `loading?`  | `boolean`       | `false`       | Show a loading indicator and prevent duplicate clicks. |
| `block?`    | `boolean`       | `false`       | Fill the parent width, useful on narrow forms.         |
| `type?`     | `'button'       | 'submit'`     | `'button'`                                             | Native button type. |
| `variant?`  | `ButtonVariant` | `'secondary'` | Visual hierarchy.                                      |
| `size?`     | `ButtonSize`    | `'md'`        | Control height.                                        |

### Events

| Event   | Payload               | Description                                               |
| ------- | --------------------- | --------------------------------------------------------- |
| `click` | `[event: MouseEvent]` | Emitted on click; disabled or loading states do not emit. |

### Slots

| Slot         | Description    |
| ------------ | -------------- |
| `default`    | Button label.  |
| `icon`       | Leading icon.  |
| `icon-right` | Trailing icon. |

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `SizesDemo.en-US.vue`: Sizes and states
