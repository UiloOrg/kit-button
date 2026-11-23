# UButton Button

> Auto-generated. Edit TSDoc in `src/*.types.ts` or `src/meta.ts`, then run `pnpm docs:gen`.

Base action control with variants, sizes, loading and block layout.

- Category：Basic
- Since：0.1.0
- Repository：[UiloOrg/kit-button](https://github.com/UiloOrg/kit-button)

## Install

```bash
pnpm add @uilo/kit-button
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

## Examples

- `BasicDemo.en-US.vue`: Basic usage
- `FeaturesDemo.en-US.vue`: Advanced usage
- `ShapesDemo.en-US.vue`: Shapes and styles
- `SizesDemo.en-US.vue`: Sizes and states

## API

### Props

| Prop            | Type            | Default       | Description                                                        |
| --------------- | --------------- | ------------- | ------------------------------------------------------------------ |
| `disabled?`     | `boolean`       | `false`       | Whether interaction is disabled.                                   |
| `loading?`      | `boolean`       | `false`       | Show a loading indicator and prevent duplicate clicks.             |
| `loadingSize?`  | `'sm'           | 'md'          | 'lg'`                                                              | `—`        | —                   |
| `loadingColor?` | `string`        | `—`           | —                                                                  |
| `block?`        | `boolean`       | `false`       | Fill the parent width, useful on narrow forms.                     |
| `type?`         | `'button'       | 'submit'      | 'reset'`                                                           | `'button'` | Native button type. |
| `variant?`      | `ButtonVariant` | `'secondary'` | Visual hierarchy.                                                  |
| `size?`         | `ButtonSize`    | `'md'`        | Control height.                                                    |
| `plain?`        | `boolean`       | `false`       | Plain button with tinted background and accent text.               |
| `link?`         | `boolean`       | `false`       | Link-style button without background or border.                    |
| `text?`         | `boolean`       | `false`       | Text-style button with a subtle hover background.                  |
| `round?`        | `boolean`       | `false`       | Fully rounded corners.                                             |
| `circle?`       | `boolean`       | `false`       | Circular icon-only button; pair with the icon slot and aria-label. |
| `dashed?`       | `boolean`       | `false`       | Dashed border.                                                     |
| `autofocus?`    | `boolean`       | `false`       | Native autofocus attribute.                                        |
| `tag?`          | `string`        | `'button'`    | Rendered element tag.                                              |
| `label?`        | `string`        | `—`           | Button text when the default slot is omitted.                      |
| `loadingLabel?` | `string`        | `—`           | Text shown while loading; replaces label.                          |
| `icon?`         | `Component`     | `—`           | Left icon component.                                               |
| `iconRight?`    | `Component`     | `—`           | Right icon component.                                              |
| `loadingIcon?`  | `Component`     | `—`           | Loading icon component; defaults to the built-in spinner.          |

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
| `loading`    | —              |
