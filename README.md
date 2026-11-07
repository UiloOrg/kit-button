# UButton 按钮

> 自动生成，请修改 `src/*.types.ts` 的 TSDoc 或 `src/meta.ts` 后运行 `pnpm docs:gen`。

触发动作的基础控件，支持变体、尺寸、加载态与块级布局。

- 分类：基础
- 起始版本：0.1.0
- 文档：[button](../../../docs/components/button.md)

## 安装

```bash
pnpm add @uilo/kit-button
```

按需引入样式：

```ts
import '@uilo/kit-button/style.css';
```

## 使用

```vue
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
```

## API

### 属性

| 属性        | 类型            | 默认值        | 说明                               |
| ----------- | --------------- | ------------- | ---------------------------------- |
| `disabled?` | `boolean`       | `false`       | 是否禁用交互。                     |
| `loading?`  | `boolean`       | `false`       | 展示加载指示并阻止重复点击。       |
| `block?`    | `boolean`       | `false`       | 是否占满父容器宽度，窄屏表单常用。 |
| `type?`     | `'button'       | 'submit'`     | `'button'`                         | 原生按钮类型。 |
| `variant?`  | `ButtonVariant` | `'secondary'` | 视觉层级。                         |
| `size?`     | `ButtonSize`    | `'md'`        | 控件高度。                         |

### 事件

| 事件    | 参数                  | 说明                               |
| ------- | --------------------- | ---------------------------------- |
| `click` | `[event: MouseEvent]` | 点击时触发；禁用或加载态下不触发。 |

### 插槽

| 插槽         | 说明       |
| ------------ | ---------- |
| `default`    | 按钮文本。 |
| `icon`       | 左侧图标。 |
| `icon-right` | 右侧图标。 |

## 示例

- `BasicDemo.vue`：基础用法
- `SizesDemo.vue`：尺寸与状态
