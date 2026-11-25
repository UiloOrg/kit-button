# UButton 按钮

[English](https://github.com/UiloOrg/kit-button/blob/main/README.md) | 简体中文

> 自动生成，请修改组件 `<script>` 块的 TSDoc、`src/i18n/*.json` 文案或 `package.json` 的 `uilo` 后运行 `pnpm docs:gen`。

触发动作的基础控件，支持变体、尺寸、加载态与块级布局。

- 分类：基础
- 起始版本：0.1.0
- 仓库：[UiloOrg/kit-button](https://github.com/UiloOrg/kit-button)

## 安装

```bash
pnpm add @uilo/kit-button
```

## 使用

```vue
<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
</script>

<template>
  <div class="example-row">
    <section class="demo-item">
      <h3 class="demo-item__title">主要按钮</h3>
      <UButton variant="primary">保存</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">次级按钮</h3>
      <UButton>取消</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">幽灵按钮</h3>
      <UButton variant="ghost">稍后</UButton>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">危险按钮</h3>
      <UButton variant="danger">删除</UButton>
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
```

## 示例

- `BasicDemo.vue`：基础用法
- `FeaturesDemo.vue`：图标与链接
- `ShapesDemo.vue`：形状与样式
- `SizesDemo.vue`：尺寸与状态

## API

### 属性

| 属性            | 类型                              | 默认值        | 说明                                          |
| --------------- | --------------------------------- | ------------- | --------------------------------------------- |
| `disabled?`     | `boolean`                         | `false`       | 是否禁用交互。                                |
| `loading?`      | `boolean`                         | `false`       | 展示加载指示并阻止重复点击。                  |
| `loadingSize?`  | `'sm' \| 'md' \| 'lg'`            | `—`           | 加载指示尺寸。                                |
| `loadingColor?` | `string`                          | `—`           | 加载指示颜色；仅接受 `--uilo-*` token 变量。  |
| `block?`        | `boolean`                         | `false`       | 是否占满父容器宽度，窄屏表单常用。            |
| `type?`         | `'button' \| 'submit' \| 'reset'` | `'button'`    | 原生按钮类型。                                |
| `variant?`      | `ButtonVariant`                   | `'secondary'` | 视觉层级。                                    |
| `size?`         | `ButtonSize`                      | `'md'`        | 控件高度。                                    |
| `plain?`        | `boolean`                         | `false`       | 朴素按钮：浅背景、主题色文字与边框。          |
| `link?`         | `boolean`                         | `false`       | 链接按钮：无背景与边框，仅主题色文字。        |
| `text?`         | `boolean`                         | `false`       | 文字按钮：无背景与边框，悬停显示浅背景。      |
| `round?`        | `boolean`                         | `false`       | 胶囊圆角。                                    |
| `circle?`       | `boolean`                         | `false`       | 圆形图标按钮，常配合 icon 插槽与 aria-label。 |
| `dashed?`       | `boolean`                         | `false`       | 虚线边框。                                    |
| `autofocus?`    | `boolean`                         | `false`       | 原生 autofocus。                              |
| `tag?`          | `string`                          | `'button'`    | 渲染标签，如 button、a、div。                 |
| `label?`        | `string`                          | `—`           | 按钮文本；未传默认插槽时使用。                |
| `loadingLabel?` | `string`                          | `—`           | 加载态文本；替代 `label` 展示。               |
| `icon?`         | `Component`                       | `—`           | 左侧图标组件。                                |
| `iconRight?`    | `Component`                       | `—`           | 右侧图标组件。                                |
| `loadingIcon?`  | `Component`                       | `—`           | 加载图标组件；未传时使用内置 spinner。        |

### 事件

| 事件    | 参数                  | 说明                               |
| ------- | --------------------- | ---------------------------------- |
| `click` | `[event: MouseEvent]` | 点击时触发；禁用或加载态下不触发。 |

### 插槽

| 插槽         | 参数 | 说明                                   |
| ------------ | ---- | -------------------------------------- |
| `default`    | —    | 按钮文本。                             |
| `icon`       | —    | 左侧图标。                             |
| `icon-right` | —    | 右侧图标。                             |
| `loading`    | —    | 自定义加载指示，默认使用内置 spinner。 |

### 类型定义

#### `ButtonVariant`

按钮视觉层级。primary 只用于页面主操作，danger 只用于破坏性操作。

```ts
'primary' | 'secondary' | 'ghost' | 'danger';
```

#### `ButtonSize`

控件密度，对应 28 / 32 / 36px 高度。

```ts
'sm' | 'md' | 'lg';
```
