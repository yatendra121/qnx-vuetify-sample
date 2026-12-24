# VqListLoadMoreBtn

The Load more button of a [`VqList`](/components/data/vq-list), to place or restyle yourself. Wraps Vuetify's [`VBtn`](https://vuetifyjs.com/en/api/v-btn/).

A `VqList` shows one below its items. When you put one in the list, the list leaves out its own. The button shows a spinner while a page loads, and disappears once every item is loaded. Outside a `VqList` it does nothing.

## Props

None of its own. It takes any `VBtn` prop, event, and slot. `color` is `primary` by default, and the label comes from the [locale](/composables/set-vq-locale).

## Example

```vue
<script setup>
import { VqList, VqListLoadMoreBtn } from "@qnx/vuetify";
</script>

<template>
  <VqList action="posts">
    <template #default="{ items }">
      <v-list-item v-for="post in items" :key="post.id" :title="post.title" />
      <VqListLoadMoreBtn block variant="tonal">More posts</VqListLoadMoreBtn>
    </template>
  </VqList>
</template>
```
