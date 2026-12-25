# useVqList

Returns [`VqList`](/components/data/vq-list) typed for your items, so that its slots get your item type. It works exactly like `VqList`.

## Type Parameter

`useVqList<TItem>()`, where `TItem` is the type of an item.

## Returns

The component, a `VqListComponent<TItem>`. Call it in `<script setup>`, and use the result in the template. Its `default` and `load-more` slots get `VqListSlotProps<TItem>`.

## Example

```vue
<script setup lang="ts">
import { useVqList } from "@qnx/vuetify";

interface Post {
  id: number;
  title: string;
}

const PostList = useVqList<Post>();
</script>

<template>
  <PostList action="posts">
    <template #default="{ items }">
      <v-list-item v-for="post in items" :key="post.id" :title="post.title" />
    </template>
  </PostList>
</template>
```
